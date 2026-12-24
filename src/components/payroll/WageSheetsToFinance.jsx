/**
 * "Wage Sheets to Finance" in the payroll screen of Crewing: one row per vessel
 * for a month, what still stops it, and the button that sends it to Finance.
 *
 * Crew Payroll in Finance checks the sheet, and can return it. A returned sheet is
 * corrected in the wage records and sent again from here.
 */
import React, { useCallback, useEffect, useId, useState } from 'react';
import { Button, Card, Dialog, FieldList, Note, Notice, RecordTable, Stack } from '../risk/parts';
import { badgeColumn, buttonsColumn, textColumn } from '../risk/recordColumns';
import { dayFromToday, formatMoney, formatMonth, isOpen } from '../risk/rules';
import { roleLabel } from '../risk/roles';
import { loadWageSheets, sendWageSheet } from '../../services/financeApi';
import { loadPayroll } from '../../services/payrollWiring';
import { monthOf, peopleWith, wageSheetsOf } from './wageSheets';

const PAGE_SIZE = 200; // the most the server sends at once

/** Every wage record of a month. The server filters by the text of the period, which older records write differently. */
async function loadWageRecords(period) {
  const records = [];
  for (let page = 1; ; page += 1) {
    // eslint-disable-next-line no-await-in-loop -- the next page is only known to exist after this one
    const answer = await loadPayroll({ kind: 'wage', page, limit: PAGE_SIZE });
    const rows = answer?.records || [];
    records.push(...rows);
    if (rows.length === 0 || records.length >= (answer.pagination?.total ?? 0)) break;
  }
  return records.filter((record) => (record.kind || 'wage') === 'wage' && monthOf(record.period) === period);
}

export const wageSheetApi = { loadWageRecords, loadWageSheets, sendWageSheet };

/** Where the sheet of a vessel stands: at Finance, back from Finance, ready, or what is missing. */
function standingOf({ problem, sheet }, sent) {
  const atFinance = sent.find((item) => item.vessel === sheet.vessel && item.period === sheet.period && item.status !== 'Rejected');
  const isBack = atFinance?.status === 'Returned' && atFinance.owner?.role === 'CREW';
  if (atFinance && !isBack) {
    const place = isOpen(atFinance) ? `With ${roleLabel(atFinance.owner?.role)}` : 'Paid';
    return { label: `${atFinance.id} · ${place}`, tone: isOpen(atFinance) ? 'brand' : 'success' };
  }
  if (problem) return { label: problem, tone: 'warning' };
  if (isBack) return { label: `Returned: ${atFinance.returnReason}`, tone: 'danger', canSend: true };
  return { label: 'Ready to send', canSend: true };
}

export default function WageSheetsToFinance({ api = wageSheetApi }) {
  const [period, setPeriod] = useState(() => dayFromToday().slice(0, 7));
  const [state, setState] = useState({ rows: null, error: '', financeError: '' });
  const [sending, setSending] = useState(null);
  const [message, setMessage] = useState('');
  const monthId = useId();

  const load = useCallback(async () => {
    const [records, sent] = await Promise.allSettled([api.loadWageRecords(period), api.loadWageSheets(period)]);
    if (records.status === 'rejected') return { rows: [], error: 'Could not load the wage records.', financeError: '' };
    const { items, loans } = sent.status === 'fulfilled' ? sent.value : { items: [], loans: [] };
    return {
      rows: wageSheetsOf(records.value, period, loans).map((row) => ({ ...row, standing: standingOf(row, items) })),
      error: '',
      financeError: sent.status === 'rejected' ? sent.reason.message : '',
    };
  }, [api, period]);

  useEffect(() => {
    let left = false;
    setState({ rows: null, error: '', financeError: '' });
    load().then((next) => {
      if (!left) setState(next);
    });
    return () => {
      left = true;
    };
  }, [load]);

  const { rows, error, financeError } = state;
  const money = (name) => ({ sheet }) => formatMoney(sheet[name]);
  const right = { align: 'right' };

  const onSent = async (text) => {
    setSending(null);
    setMessage(text);
    setState(await load());
  };

  return (
    <Card
      title="Wage Sheets to Finance"
      actions={
        <span className="flex items-center gap-2 !text-xs">
          <label htmlFor={monthId}>Month</label>
          <input id={monthId} type="month" required value={period} onChange={(event) => event.target.value && setPeriod(event.target.value)} />
        </span>
      }
    >
      <Stack>
        <Note>One sheet per vessel and month. It can be sent when every wage record of the vessel is approved.</Note>
        {financeError ? <Notice tone="warning">{financeError} Wage sheets cannot be sent yet.</Notice> : null}
        {error ? <Notice tone="warning">{error}</Notice> : null}
        {message ? <p role="status" className="!text-xs font-semibold text-dx-success">{message}</p> : null}
        {rows ? (
          <RecordTable
            title={`Wage sheets ${formatMonth(period)}`}
            rows={rows}
            rowKey={({ key }) => key}
            emptyMessage="No wage records for this month"
            columns={[
              textColumn('vessel', 'Vessel', ({ sheet }) => sheet.vessel),
              textColumn('crewCount', 'Crew', ({ sheet }) => sheet.crewCount, right),
              textColumn('grossPay', 'Gross', money('grossPay'), right),
              textColumn('deductions', 'Deductions', money('deductions'), right),
              textColumn('netPay', 'Net', money('netPay'), right),
              textColumn('masterCash', 'Of which cash drawn on board', money('masterCash'), right),
              badgeColumn('standing', 'Status', ({ standing }) => standing),
              buttonsColumn((row) =>
                row.standing.canSend ? (
                  <Button small primary icon="fa-paper-plane" disabled={Boolean(financeError)} onClick={() => setSending(row.sheet)}>
                    Send to Finance
                  </Button>
                ) : null
              ),
            ]}
          />
        ) : (
          <Note>Loading…</Note>
        )}
      </Stack>
      {sending ? <SendDialog sheet={sending} send={api.sendWageSheet} onClose={() => setSending(null)} onSent={onSent} /> : null}
    </Card>
  );
}

function SendDialog({ sheet, send, onClose, onSent }) {
  const [payDate, setPayDate] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const id = useId();
  const newLoans = peopleWith(sheet.crew, 'carriedOver');
  const unpaid = peopleWith(sheet.crew, 'loanUnpaid');

  const submit = async () => {
    if (!payDate) {
      setError('Choose the pay date');
      return;
    }
    setIsSending(true);
    try {
      const { message } = await send({ ...sheet, payDate, note });
      onSent(message);
    } catch (failure) {
      setError(failure.message);
      setIsSending(false);
    }
  };

  return (
    <Dialog
      title={`Send wage sheet · ${sheet.vessel}`}
      icon="fa-paper-plane"
      onClose={onClose}
      footer={
        <>
          <Note>Crew Payroll checks → Financial Controller approves → Treasury pays</Note>
          <Button onClick={onClose}>Cancel</Button>
          <Button primary disabled={isSending} onClick={submit}>Send to Finance</Button>
        </>
      }
    >
      <Stack>
        <FieldList
          fields={[
            ['Month', formatMonth(sheet.period)],
            ['Crew', sheet.crewCount],
            ['Gross', formatMoney(sheet.grossPay)],
            ['Deductions', formatMoney(sheet.deductions)],
            ['Of which earlier loans', peopleWith(sheet.crew, 'loanDeducted') || 'None'],
            ['Net payable', formatMoney(sheet.netPay)],
            ['Of which cash drawn on board', formatMoney(sheet.masterCash)],
            ['Of which allotments', formatMoney(sheet.allotments)],
          ]}
        />
        {newLoans ? (
          <Notice tone="warning">
            {`More cash than wages left: ${newLoans}. The Financial Controller has to approve this as a loan.`}
          </Notice>
        ) : null}
        {unpaid ? (
          <Notice tone="warning">{`Signs off and still owes: ${unpaid}. The final pay does not cover it; the Financial Controller will see this.`}</Notice>
        ) : null}
        <div>
          <label htmlFor={`${id}-date`} className="!mb-1 block !text-xs font-medium text-dx-muted">Pay date *</label>
          <input id={`${id}-date`} type="date" value={payDate} onChange={(event) => setPayDate(event.target.value)} />
        </div>
        <div>
          <label htmlFor={`${id}-note`} className="!mb-1 block !text-xs font-medium text-dx-muted">Notes for Finance</label>
          <textarea
            id={`${id}-note`}
            rows={3}
            className="w-full rounded-[var(--dx-radius-sm)] border border-dx-border-strong bg-dx-surface !px-3 !py-1.5 !text-[13px]"
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
        </div>
        {error ? <p role="alert" className="!text-xs font-semibold text-dx-danger">{error}</p> : null}
      </Stack>
    </Dialog>
  );
}
