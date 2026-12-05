/**
 * Forms hub: every form of the client, department by department, in one screen
 * that every portal uses (vessel ranks and office roles alike).
 *
 * WHY one shared screen: the old portals each carried their own copy of the
 * same forms, and office portals let staff fill vessel reports. Here the server
 * decides what each role may start and see, so the same screen shows a Chief
 * Officer the garbage handover receipt to fill, and the environmental officer
 * the same receipt to review.
 *
 * Layout: department tabs (vessel forms by category, office forms by department),
 * a view (waiting on me, my forms, everything I can see), filters, and the
 * standard compact table with server paging and A4 / Excel export. A row opens
 * the record with its history thread.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { DataTable, Pagination, Select } from '../../ui';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { getMyVessels, listFormRecords, listFormTemplates, startFormRecord } from '../../services/v2/formsApi';
import { Button, Field, Panel, ScreenHeader, TextInput } from '../client-admin/parts';
import useServerList from '../client-admin/useServerList';
import RecordView from './RecordView';
import { hubTabs, statusShort } from './formRules';

const DEPARTMENT_NAMES = { QHS: 'QHSE', TEC: 'Technical', CRW: 'HR & Crewing', PUR: 'Purchasing', FIN: 'Finance', WHS: 'Warehouse', ADM: 'Administration' };

const VIEWS = [
  { value: 'waiting', label: 'Waiting on me' },
  { value: 'mine', label: 'Started by me' },
  { value: 'all', label: 'All I can see' },
];

const STATUSES = [
  { value: '', label: 'All statuses' },
  { value: 'draft', label: 'Draft' },
  { value: 'submitted', label: 'Submitted' },
  { value: 'under_review', label: 'Under review' },
  { value: 'returned', label: 'Returned' },
  { value: 'closed', label: 'Closed' },
  { value: 'void', label: 'Cancelled' },
];

const day = (iso) => (iso ? new Date(iso).toLocaleDateString() : '—');
const dayStart = (d) => (d ? new Date(`${d}T00:00:00Z`).toISOString() : '');
const dayAfter = (d) => (d ? new Date(new Date(`${d}T00:00:00Z`).getTime() + 86400000).toISOString() : '');

/** Picks a form the user's role may start, and the vessel for vessel forms. */
function NewFormPanel({ templates, raiseFrom, onStarted, onClose }) {
  const [templateId, setTemplateId] = useState('');
  const [vessels, setVessels] = useState([]);
  const [vesselId, setVesselId] = useState('');
  const [busy, setBusy] = useState(false);
  const chosen = templates.find((t) => t.id === templateId);

  useEffect(() => {
    getMyVessels()
      .then((r) => {
        setVessels(r.items || []);
        if ((r.items || []).length === 1) setVesselId(r.items[0].id);
      })
      .catch(() => setVessels([]));
  }, []);

  const options = templates.map((t) => ({
    value: t.id,
    label: `${t.side === 'vessel' ? t.category : DEPARTMENT_NAMES[t.departmentCode] || t.departmentCode} · ${t.title}`,
  }));

  const start = async () => {
    setBusy(true);
    try {
      const rec = await startFormRecord({
        templateId,
        ...(vesselId ? { vesselId } : {}),
        ...(raiseFrom ? { raisedFromRecordId: raiseFrom.id } : {}),
      });
      onStarted(rec.id);
    } catch (e) {
      toast.error(v2ErrorMessage(e, 'Could not start the form'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Panel
      title={raiseFrom ? `Raise a follow-up form from ${raiseFrom.reference}` : 'New form'}
      onClose={onClose}
      footer={
        <>
          <Button kind="secondary" onClick={onClose}>Cancel</Button>
          <Button onClick={start} disabled={busy || !templateId || (chosen?.side === 'vessel' && !vesselId)}>Start</Button>
        </>
      }
    >
      <div className="sm:col-span-2">
        <Select label="Form" value={templateId} onChange={setTemplateId} options={[{ value: '', label: options.length ? 'Choose a form' : 'Your role has no forms to start' }, ...options]} />
      </div>
      {chosen && (chosen.side === 'vessel' || vessels.length) ? (
        <Select
          label={chosen.side === 'vessel' ? 'Vessel' : 'Vessel (optional)'}
          value={vesselId}
          onChange={setVesselId}
          options={[{ value: '', label: 'Choose' }, ...vessels.map((v) => ({ value: v.id, label: v.name }))]}
        />
      ) : null}
      {chosen?.legalReference ? <p className="!text-xs text-dx-muted sm:col-span-2">Basis: {chosen.legalReference}</p> : null}
    </Panel>
  );
}

export default function FormsHubScreen() {
  const [catalogue, setCatalogue] = useState([]);
  const [startable, setStartable] = useState([]);
  const [tab, setTab] = useState('');
  const [view, setView] = useState('waiting');
  const [templateId, setTemplateId] = useState('');
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [openId, setOpenId] = useState(null);
  const [newForm, setNewForm] = useState(null); // null | { raiseFrom }

  useEffect(() => {
    Promise.all([listFormTemplates(), listFormTemplates({ startable: 'true' })])
      .then(([all, mine]) => {
        setCatalogue(all.items || []);
        setStartable(mine.items || []);
      })
      .catch((e) => toast.error(v2ErrorMessage(e, 'Could not load the forms catalogue')));
  }, []);

  const tabs = useMemo(() => [
    ...hubTabs(catalogue, 'vessel').map((c) => ({ id: `vessel:${c}`, label: `Vessel · ${c}` })),
    ...hubTabs(catalogue, 'office').map((d) => ({ id: `office:${d}`, label: DEPARTMENT_NAMES[d] || d })),
  ], [catalogue]);

  const [tabSide, tabValue] = tab ? tab.split(':') : ['', ''];
  const filters = {
    side: tabSide,
    ...(tabSide === 'vessel' ? { category: tabValue } : {}),
    ...(tabSide === 'office' ? { departmentCode: tabValue } : {}),
    templateId,
    status,
    search,
    from: dayStart(from),
    to: dayAfter(to),
    waitingOnMe: view === 'waiting' ? 'true' : '',
    mine: view === 'mine' ? 'true' : '',
  };
  const list = useServerList(listFormRecords, filters);

  const formsInTab = catalogue.filter((t) => !tab || (t.side === tabSide && (tabSide === 'vessel' ? t.category === tabValue : t.departmentCode === tabValue)));

  const opened = useCallback((id) => {
    setNewForm(null);
    setOpenId(id);
  }, []);

  if (openId) {
    return (
      <RecordView
        recordId={openId}
        onClose={() => { setOpenId(null); list.reload(); }}
        onChanged={list.reload}
        onRaise={(rec) => { setOpenId(null); setNewForm({ raiseFrom: rec }); }}
      />
    );
  }

  const columns = [
    { key: 'reference', label: 'Reference', width: '170px', render: (r) => r.reference || 'Draft' },
    { key: 'title', label: 'Form', render: (r) => r.template.title, exportValue: (r) => r.template.title },
    { key: 'vessel', label: 'Vessel', render: (r) => r.vessel?.name || '—', exportValue: (r) => r.vessel?.name || '' },
    { key: 'createdBy', label: 'Raised by', render: (r) => r.createdBy.name, exportValue: (r) => r.createdBy.name },
    { key: 'updatedAt', label: 'Last change', width: '100px', render: (r) => day(r.updatedAt), exportValue: (r) => day(r.updatedAt) },
    { key: 'status', label: 'Status', render: statusShort, exportValue: statusShort },
  ];

  const tabLabel = tabs.find((t) => t.id === tab)?.label || 'All departments';

  return (
    <section className="!space-y-3 !p-4 text-dx-text">
      <ScreenHeader title="Forms" subtitle="Fill and save any form any time. Every submitted form keeps its full history.">
        <Button onClick={() => setNewForm({})} disabled={!startable.length}>New form</Button>
      </ScreenHeader>

      <nav aria-label="Departments" className="flex flex-wrap gap-1 border-b border-dx-border !text-xs">
        {[{ id: '', label: 'All departments' }, ...tabs].map((t) => (
          <button
            key={t.id || 'all'}
            type="button"
            onClick={() => { setTab(t.id); setTemplateId(''); }}
            className={`-mb-px border-b-2 !px-3 !py-2 ${tab === t.id ? 'border-dx-brand font-semibold text-dx-text' : 'border-transparent text-dx-muted hover:text-dx-text'}`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {newForm ? (
        <NewFormPanel
          templates={newForm.raiseFrom ? startable : startable.filter((t) => formsInTab.some((x) => x.id === t.id))}
          raiseFrom={newForm.raiseFrom}
          onStarted={opened}
          onClose={() => setNewForm(null)}
        />
      ) : null}

      <div className="flex flex-wrap items-end gap-2">
        <Select label="View" value={view} onChange={setView} options={VIEWS} />
        <Select label="Form" value={templateId} onChange={setTemplateId} options={[{ value: '', label: 'All forms' }, ...formsInTab.map((t) => ({ value: t.id, label: t.title }))]} />
        <Select label="Status" value={status} onChange={setStatus} options={STATUSES} />
        <Field label="From"><TextInput type="date" value={from} onChange={setFrom} /></Field>
        <Field label="To"><TextInput type="date" value={to} onChange={setTo} /></Field>
        <Field label="Search"><TextInput value={search} onChange={setSearch} placeholder="Reference or form name" /></Field>
      </div>

      {list.error ? <p className="!text-xs text-dx-danger">{list.error}</p> : null}
      <DataTable
        columns={columns}
        rows={list.rows}
        loading={list.loading}
        paginate={false}
        onRowClick={(r) => setOpenId(r.id)}
        emptyMessage={view === 'waiting' ? 'Nothing is waiting on you' : 'No forms match these filters'}
        report={{ title: `Forms · ${tabLabel}`, subtitle: `${VIEWS.find((v) => v.value === view).label}, ${list.total} records` }}
      />
      <Pagination page={list.page} pageSize={list.pageSize} total={list.total} onPageChange={list.setPage} onPageSizeChange={list.setPageSize} />
    </section>
  );
}
