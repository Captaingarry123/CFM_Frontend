/**
 * The dashboard of every rank portal: what waits for this person, and when the ship
 * last did the things an inspector asks about.
 *
 * WHY only form records: they are the only figures the server has from the ship. The
 * old dashboards showed a made-up position, crew count and readiness score. Add a
 * figure here when the server can answer it, not before.
 */
import React, { useCallback, useEffect, useState } from 'react';
import { DashboardPage, DashboardSection, DataTable } from '../../ui';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { listFormRecords } from '../../services/v2/formsApi';
import NewLoginGate from '../shared/NewLoginGate';
import PostedList from './PostedList';
import RecordView from './RecordView';
import { FORM_DIALOGS, onFormSent } from './formDialogs';
import { latestSent, statusShort, summaryOf } from './formRules';

const LAST_DONE = [
  ['Emergency drill', ['drill']],
  ['Safety committee meeting', ['meeting']],
  ['Life-saving and fire equipment check', ['safetyEquipment']],
  ['Toolbox talk', ['toolbox']],
  ['Noon report', ['noon']],
  ['Garbage record', ['garbage']],
];
/** Posted for everyone, and not every rank has a page for it. */
const POSTED_TODAY = ['workPlanDeck', 'workPlanEngine', 'workPlanGalley', 'menu'].flatMap((f) => FORM_DIALOGS[f].starterKeys);
const SHOWN = 50;
const day = (iso) => (iso ? new Date(iso).toLocaleDateString() : '—');

async function loadDashboard() {
  const [waiting, returned, drafts, open, ...last] = await Promise.all([
    listFormRecords({ waitingOnMe: 'true', pageSize: SHOWN }),
    listFormRecords({ mine: 'true', status: 'returned', pageSize: SHOWN }),
    listFormRecords({ mine: 'true', status: 'draft', pageSize: 1 }),
    listFormRecords({ open: 'true', pageSize: 1 }),
    // The server sorts by the last change, so the newest one sent is picked from the first page.
    ...LAST_DONE.map(([, forms]) => listFormRecords({ sent: 'true', starterKeys: forms.flatMap((f) => FORM_DIALOGS[f].starterKeys).join(','), pageSize: 25 })),
  ]);
  return {
    waiting, returned, drafts: drafts.total, open: open.total, loadedAt: new Date(),
    last: LAST_DONE.map(([name], i) => ({ id: name, name, record: latestSent(last[i].items) })),
  };
}

const COLUMNS = [
  { key: 'name', label: 'Record' },
  { key: 'sent', label: 'Last sent', width: '110px', render: (r) => (r.record ? day(r.record.submittedAt) : 'None found') },
  { key: 'about', label: 'About', render: (r) => (r.record ? summaryOf(r.record.values) : '—') },
  { key: 'by', label: 'Sent by', render: (r) => r.record?.createdBy.name || '—' },
  { key: 'status', label: 'Status', render: (r) => (r.record ? statusShort(r.record) : '—') },
];

function Board() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [openId, setOpenId] = useState(null);

  const load = useCallback(() => {
    loadDashboard()
      .then((d) => { setData(d); setError(''); })
      .catch((e) => { setData(null); setError(v2ErrorMessage(e, 'Could not load the dashboard')); });
  }, []);
  useEffect(load, [load]);
  useEffect(() => onFormSent(load), [load]);

  if (openId) return <RecordView recordId={openId} onClose={() => { setOpenId(null); load(); }} onChanged={load} />;
  // A failed load must not read as "nothing waits for you".
  if (error) return <p role="alert" className="!p-4 !text-xs">{error}</p>;

  const action = (what) => (r) => ({
    id: r.id, title: `${r.template.title}, ${r.reference}`, due: day(r.submittedAt),
    meta: `${what} · ${summaryOf(r.values)} · ${r.createdBy.name}`, onClick: () => setOpenId(r.id),
  });
  const hidden = data ? data.waiting.total + data.returned.total - data.waiting.items.length - data.returned.items.length : 0;
  return (
    <DashboardPage
      title="Dashboard"
      subtitle={hidden ? `${hidden} more wait for you in the Live Inbox.` : 'From the forms sent on this ship that your position may read.'}
      loading={!data}
      updatedAt={data?.loadedAt}
      stats={[
        { id: 'waiting', label: 'Waiting for me', value: data?.waiting.total },
        { id: 'returned', label: 'Sent back to me', value: data?.returned.total },
        { id: 'drafts', label: 'My drafts', value: data?.drafts },
        { id: 'open', label: 'Open on the ship', value: data?.open },
      ]}
      actions={data ? [...data.waiting.items.map(action('To review')), ...data.returned.items.map(action('Sent back to you'))] : []}
    >
      <DashboardSection title="Last sent from this ship">
        <DataTable columns={COLUMNS} rows={data?.last || []} loading={!data} paginate={false} onRowClick={(r) => r.record && setOpenId(r.record.id)} />
      </DashboardSection>
      <div className="!space-y-3"><PostedList starterKeys={POSTED_TODAY} onOpen={setOpenId} optional /></div>
    </DashboardPage>
  );
}

export default function ShipDashboard() {
  return (
    <NewLoginGate title="Dashboard" intro="Sign in with your new DexCentral login to see what waits for you.">
      {() => <Board />}
    </NewLoginGate>
  );
}
