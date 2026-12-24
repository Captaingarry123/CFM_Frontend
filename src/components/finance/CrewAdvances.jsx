/** Cash each crew member drew on board in a month, from the cash account the Master signed. */
import React from 'react';
import { Note, Notice, RecordTable, Stack } from '../risk/parts';
import { textColumn } from '../risk/recordColumns';
import { formatDate, formatMoney } from '../risk/rules';
import { useWorkspace } from '../risk/workspaceContext';
import { crewCashRule, describeExcess, earlierAdvances, excessOf, isMaster, usdOf } from './crewCash';

const paidOut = ({ currency, amount, rate }) => (currency && currency !== 'USD' ? `${currency} ${amount} at ${rate}` : '—');

const COLUMNS = [
  { key: 'name', label: 'Crew member' },
  textColumn('rank', 'Rank', ({ rank }) => rank || '—'),
  textColumn('date', 'Date', ({ date }) => formatDate(date)),
  textColumn('port', 'Port', ({ port }) => port || '—'),
  textColumn('paidOut', 'Paid in other currency', paidOut),
  textColumn('usd', 'Advance USD', (line) => formatMoney(usdOf(line)), { align: 'right' }),
  textColumn('reason', 'Reason', ({ reason }) => reason || '—'),
];

/** `account` is a record of the workflow "Master's Cash Account", or undefined when there is none yet. */
export default function CrewAdvances({ account }) {
  const { model } = useWorkspace();
  if (!account) return <Note>There is no approved cash account from the Master for this month yet.</Note>;
  const { advances, period, advancesTotal } = account.data;
  const elsewhere = earlierAdvances(model.ofWorkflow('WF-MCA'), period, account.id);

  return (
    <Stack>
      {excessOf(advances, crewCashRule(model.approvalRules), elsewhere).map((excess, index) => (
        // eslint-disable-next-line react/no-array-index-key -- two advances of one person can read the same
        <Notice key={index} tone="warning">
          {`${describeExcess(excess)}. Reason: ${excess.reason || 'none given'}.`}
          {isMaster(excess) ? " This is the Master's own advance, so the Financial Controller decides." : ''}
        </Notice>
      ))}
      <RecordTable
        title={`Crew advances ${account.vessel}`}
        rows={advances}
        rowKey={(line) => advances.indexOf(line)}
        columns={COLUMNS}
        emptyMessage="No advances this month"
      />
      <Note>{`Total ${formatMoney(advancesTotal)} · ${account.id}`}</Note>
    </Stack>
  );
}
