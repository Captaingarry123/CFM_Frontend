/**
 * Department Reports: which reports this position sends, receives and reads, and
 * which of them did not come.
 *
 * WHY: reports went up one line only, so the Fleet Director never saw a technical
 * report, and nobody could see that a report was missing. The server decides from
 * the company's positions who sends what to whom, and who gets a copy.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Badge, Button, Card, Figures, LinkButton, RecordTable, Screen } from '../../components/risk/parts';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { getDepartmentReports, listRecords, raiseRecord } from '../../services/v2/managementApi';
import WorkflowRecordView from '../inbox/WorkflowRecordView';
import NewLoginGate from '../shared/NewLoginGate';
import { Field, TextArea, TextInput } from '../client-admin/parts';
import { cell, Choice, SendPanel, Tabs } from './fields';
import { countOf, labelOf, periodText, RATINGS, reportBody, reportProblems, REPORT_STATUS, reportViews } from './managementRules';

const date = (iso) => (iso ? new Date(iso).toLocaleDateString() : '');
const TITLE = 'Department Reports';
const STATUS_TONE = { missing: 'danger', returned: 'warning', 'in-review': 'brand', received: 'success' };

const COLUMNS = [
  { key: 'title', label: 'Report', render: (r) => (r.record?.id ? <LinkButton>{r.title}</LinkButton> : r.title), exportValue: (r) => r.title },
  { key: 'from', label: 'From', ...cell((r) => [r.from.roleName, r.from.names.join(', ')].filter(Boolean).join(': ')) },
  { key: 'to', label: 'To', ...cell((r) => r.to?.roleName) },
  { key: 'period', label: 'Period', ...cell((r) => periodText(r.period)) },
  { key: 'due', label: 'Due', render: (r) => <span className="whitespace-nowrap">{date(r.dueAt)}</span>, exportValue: (r) => date(r.dueAt) },
  { key: 'status', label: 'Status', render: (r) => <Badge tone={STATUS_TONE[r.status]}>{REPORT_STATUS[r.status]}</Badge>, exportValue: (r) => REPORT_STATUS[r.status] },
  { key: 'rating', label: 'Overall', ...cell((r) => r.record?.rating && labelOf(RATINGS, r.record.rating)) },
  { key: 'headline', label: 'Main message', ...cell((r) => r.record?.headline) },
];

const HISTORY = [
  { key: 'title', label: 'Report', render: (r) => <LinkButton>{r.title}</LinkButton>, exportValue: (r) => r.title },
  { key: 'ref', label: 'Reference', ...cell((r) => r.ref) },
  { key: 'by', label: 'Sent by', ...cell((r) => r.raisedBy?.name) },
  { key: 'sent', label: 'Sent', ...cell((r) => date(r.createdAt)) },
  { key: 'rating', label: 'Overall', ...cell((r) => labelOf(RATINGS, r.data.rating)) },
  { key: 'headline', label: 'Main message', ...cell((r) => r.data.headline) },
];

/** Every accepted report this person may read, newest first. Loaded only when its tab is opened. */
function History({ onOpen }) {
  const [list, setList] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    let cancelled = false;
    listRecords('DRP', 'done')
      .then((r) => !cancelled && setList(r))
      .catch((e) => !cancelled && setError(v2ErrorMessage(e, 'Could not load the accepted reports')));
    return () => {
      cancelled = true;
    };
  }, []);
  if (error) return <p role="alert" className="!text-xs">{error}</p>;
  return (
    <>
      {list && list.total > list.items.length ? <p className="!text-xs">Showing the latest {list.items.length} of {list.total}.</p> : null}
      <RecordTable title={`${TITLE}: accepted`} columns={HISTORY} rows={list?.items || []} loading={!list} searchable onRowClick={(r) => onOpen(r.id)} emptyMessage="No accepted reports yet" />
    </>
  );
}

function ReportForm({ report, onSent, onClose }) {
  const [v, setV] = useState({ period: report.periods[0], figures: {} });
  const set = (key) => (value) => setV((cur) => ({ ...cur, [key]: value }));
  const send = async () => {
    await raiseRecord(reportBody(report, v));
    toast.success('Report sent');
    onSent();
  };
  return (
    <SendPanel title={report.title} problems={reportProblems(v)} onSend={send} onClose={onClose}>
      <Choice label="Period" options={report.periods.map((p) => ({ value: p, label: periodText(p) }))} value={v.period} onChange={set('period')} />
      <Choice label="Overall" options={RATINGS} value={v.rating} onChange={set('rating')} />
      <div className="sm:col-span-2">
        <Field label="Main message" hint="One sentence your manager must remember"><TextInput value={v.headline} onChange={set('headline')} maxLength={300} /></Field>
      </div>
      {report.figures.map((f) => (
        <Field key={f.key} label={f.label}>
          <TextInput type="number" step="any" placeholder="Leave empty if not known" value={v.figures[f.key]} onChange={(n) => set('figures')({ ...v.figures, [f.key]: n })} />
        </Field>
      ))}
      <Field label="What went well (optional)"><TextArea rows={3} value={v.highlights} onChange={set('highlights')} /></Field>
      <Field label={v.rating && v.rating !== 'on-track' ? 'Problems' : 'Problems (optional)'}><TextArea rows={3} value={v.problems} onChange={set('problems')} /></Field>
      <Field label="Decisions needed (optional)"><TextArea rows={3} value={v.decisionsNeeded} onChange={set('decisionsNeeded')} /></Field>
    </SendPanel>
  );
}

function Reports() {
  const [board, setBoard] = useState(null);
  const [error, setError] = useState('');
  const [tab, setTab] = useState(null);
  const [writing, setWriting] = useState(null);
  const [openedId, setOpenedId] = useState(null);

  const load = useCallback(() => {
    getDepartmentReports()
      .then((r) => { setBoard(r); setError(''); })
      .catch((e) => setError(v2ErrorMessage(e, 'Could not load the reports')));
  }, []);
  useEffect(load, [load]);

  const views = useMemo(() => reportViews(board?.items), [board]);
  if (openedId) {
    return <WorkflowRecordView recordId={openedId} backLabel="Back to reports" onClose={() => { setOpenedId(null); load(); }} onChanged={load} />;
  }

  const items = board?.items || [];
  const history = tab === 'history';
  const view = views.find((x) => x.id === tab) || views[0];
  const toReview = views.find((x) => x.id === 'review')?.rows || [];
  const count = (rows, status) => (board ? countOf(rows, status) : '—');

  return (
    <Screen
      title={TITLE}
      subtitle="Reports your position sends, receives or reads"
      actions={
        <>
          <Button icon="fa-rotate" onClick={load}>Refresh</Button>
          {(board?.mine || []).filter((r) => r.periods.length).map((r) => (
            <Button key={r.reportKey} primary icon="fa-pen" onClick={() => setWriting(r)}>Write {r.title.toLowerCase()}</Button>
          ))}
        </>
      }
    >
      {writing ? (
        <ReportForm key={writing.reportKey} report={writing} onClose={() => setWriting(null)} onSent={() => { setWriting(null); setTab('send'); load(); }} />
      ) : null}
      {error ? <p role="alert" className="!text-xs">{error}</p> : null}
      {board || !error ? (
        <>
          <Figures
            columns={4}
            items={[
              { label: 'Missing', value: count(items, 'missing'), detail: 'Due date has passed', tone: countOf(items, 'missing') ? 'danger' : undefined },
              { label: 'Waiting for me to accept', value: count(toReview, 'in-review') },
              { label: 'Received', value: count(items, 'received'), detail: 'Latest period' },
              { label: 'Nobody in the position', value: count(items, 'nobody'), detail: 'No report can come' },
            ]}
          />
          <Card>
            <div className="!space-y-3">
              <Tabs
                label="Report lists"
                tabs={[...views.map((x) => ({ id: x.id, label: `${x.label} (${x.rows.length})` })), { id: 'history', label: 'Accepted, all periods' }]}
                value={history ? 'history' : view?.id}
                onChange={setTab}
              />
              {history ? (
                <History onOpen={setOpenedId} />
              ) : (
                <RecordTable
                  title={view ? `${TITLE}: ${view.label}` : TITLE}
                  columns={COLUMNS}
                  rows={view?.rows || []}
                  rowKey={(r) => r.id}
                  loading={!board}
                  searchable
                  onRowClick={(r) => r.record?.id && setOpenedId(r.record.id)}
                  emptyMessage="Your position does not send or receive reports"
                />
              )}
            </div>
          </Card>
        </>
      ) : null}
    </Screen>
  );
}

export default function DepartmentReportsScreen({ showSignOut }) {
  return (
    <NewLoginGate title={TITLE} intro="Sign in with your new DexCentral login to send and read reports." showSignOut={showSignOut}>
      {() => <Reports />}
    </NewLoginGate>
  );
}
