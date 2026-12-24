/**
 * ContractsScreen — the one screen for crew contracts and job offer letters,
 * in every HR/Crewing portal. Pass the portal's role; the screen shows what
 * that role may do (see workflow.js):
 *
 *   <ContractsScreen role="crewing-officer" />   drafts, submits, records signatures
 *   <ContractsScreen role="crew-supt" />         checks or returns
 *   <ContractsScreen role="crewing-manager" />   approves, returns or cancels
 *   <ContractsScreen role="hr-director" />       views everything (also crewing-asst, fleet/md director)
 *
 * With a v2 session, the signed-in user's role (roleKey) is used instead of the prop.
 *
 * WHY one screen: there were separate contract screens and an OTB letter
 * modal that saved only in the browser. Now every document and every step is
 * stored on the server with who, when and why.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { DataTable, Pagination, Select } from '../../ui';
import { formatDateTime } from '../../ui/report/reportExport';
import { listContracts, getContract, createContract, updateContract, contractAction, contractsErrorMessage } from '../../services/contractsApi';
import { getSessionUser } from '../../services/v2/apiV2Client';
import ContractForm from './ContractForm';
import ContractDetail from './ContractDetail';
import { ACTIONS, DOCUMENT_KINDS, STAGE_LABEL, canCreate, formatDay } from './workflow';

/** Stages where this role has work to do (cancel alone doesn't count). */
export function stagesNeedingAction(role) {
  const out = new Set();
  Object.entries(ACTIONS).forEach(([id, a]) => {
    if (id !== 'cancel') (a.allowed[role] || []).forEach((s) => out.add(s));
  });
  return [...out];
}

const TABS = [
  { id: 'mine', label: 'Needs my action' },
  { id: 'open', label: 'In progress', stages: ['draft', 'supt_review', 'manager_approval', 'with_crew'] },
  { id: 'signed', label: 'Signed', stages: ['signed'] },
  { id: 'cancelled', label: 'Cancelled', stages: ['cancelled'] },
  { id: 'all', label: 'All' },
];

const KIND_OPTIONS = [{ value: '', label: 'All documents' }, ...Object.entries(DOCUMENT_KINDS).map(([value, label]) => ({ value, label }))];

const COLUMNS = [
  { key: 'ref', label: 'Ref', render: (r) => r.ref || r.id },
  { key: 'kind', label: 'Document', render: (r) => DOCUMENT_KINDS[r.kind] || r.kind, exportValue: (r) => DOCUMENT_KINDS[r.kind] || r.kind },
  { key: 'crewName', label: 'Crew member' },
  { key: 'rank', label: 'Rank' },
  { key: 'vesselName', label: 'Vessel' },
  { key: 'startDate', label: 'Start', render: (r) => formatDay(r.startDate) || '—', exportValue: (r) => formatDay(r.startDate) },
  { key: 'stage', label: 'Step', render: (r) => STAGE_LABEL[r.stage] || r.stage, exportValue: (r) => STAGE_LABEL[r.stage] || r.stage },
  {
    key: 'updatedAt',
    label: 'Last change',
    render: (r) => (r.updatedAt ? `${formatDateTime(r.updatedAt)}${r.updatedBy?.name ? `, ${r.updatedBy.name}` : ''}` : '—'),
    exportValue: (r) => (r.updatedAt ? `${formatDateTime(r.updatedAt)} ${r.updatedBy?.name || ''}`.trim() : ''),
  },
];

export default function ContractsScreen({ role: roleProp, title = 'Contracts & Offer Letters' }) {
  // The signed-in v2 user's role wins: it is what the server will check.
  const role = getSessionUser()?.roleKey || roleProp;
  const myStages = useMemo(() => stagesNeedingAction(role), [role]);
  const [tab, setTab] = useState(myStages.length ? 'mine' : 'open');
  const [kind, setKind] = useState('');
  const [q, setQ] = useState('');
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(25); // paged on the server: a large fleet has thousands of documents
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [editing, setEditing] = useState(null); // {} for new, doc for edit
  const [busy, setBusy] = useState(false);

  const stagesForTab = tab === 'mine' ? myStages : TABS.find((t) => t.id === tab)?.stages;

  const load = useCallback(() => {
    setLoading(true);
    const params = { kind: kind || undefined, q: q.trim() || undefined, stage: stagesForTab ? stagesForTab.join(',') : undefined, page, pageSize };
    return listContracts(params)
      .then((res) => {
        setRows(res?.items || []);
        setTotal(res?.total || 0);
      })
      .catch((err) => {
        setRows([]);
        setTotal(0);
        toast.error(contractsErrorMessage(err, 'Could not load contracts'));
      })
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, q, tab, page, pageSize]);

  useEffect(() => setPage(1), [kind, q, tab, pageSize]); // new filter: back to page 1

  useEffect(() => {
    const t = setTimeout(load, 250); // wait for typing to pause before searching
    return () => clearTimeout(t);
  }, [load]);

  const open = (row) =>
    getContract(row.id)
      .then(setSelected)
      .catch((err) => toast.error(contractsErrorMessage(err, 'Could not open this document')));

  const save = (values) => {
    setBusy(true);
    const req = editing?.id ? updateContract(editing.id, values) : createContract(values);
    return req
      .then((doc) => {
        toast.success(editing?.id ? 'Draft updated' : 'Draft saved');
        setEditing(null);
        setSelected(doc || null);
        load();
      })
      .catch((err) => toast.error(contractsErrorMessage(err, 'Could not save the draft')))
      .finally(() => setBusy(false));
  };

  const act = (actionId, reason) => {
    setBusy(true);
    return contractAction(selected.id, actionId, reason)
      .then((doc) => {
        toast.success(`${ACTIONS[actionId].label}: done`);
        setSelected(doc || null);
        load();
      })
      .catch((err) => {
        toast.error(contractsErrorMessage(err, 'The action was not saved'));
        throw err;
      })
      .finally(() => setBusy(false));
  };

  const tabs = myStages.length ? TABS : TABS.filter((t) => t.id !== 'mine');
  const tabLabel = tabs.find((t) => t.id === tab)?.label;

  return (
    <section className="!space-y-3 !p-4 text-dx-text">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="!text-base font-semibold">{title}</h2>
          <p className="!text-xs text-dx-muted">Crewing Officer drafts, Crew Superintendent checks, Crewing Manager approves, crew signs.</p>
        </div>
        {canCreate(role) && !editing ? (
          <button type="button" onClick={() => { setSelected(null); setEditing({}); }} className="rounded bg-dx-brand !px-3 !py-1.5 !text-xs font-medium text-white hover:bg-dx-brand-dark">
            New draft
          </button>
        ) : null}
      </header>

      {editing ? (
        <ContractForm initial={editing.id ? editing : null} saving={busy} onSave={save} onCancel={() => setEditing(null)} />
      ) : null}

      {selected && !editing ? (
        <ContractDetail doc={selected} role={role} busy={busy} onAction={act} onEdit={() => setEditing(selected)} onClose={() => setSelected(null)} />
      ) : null}

      <div className="flex flex-wrap items-end gap-3">
        <div role="tablist" className="flex flex-wrap gap-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded border !px-3 !py-1.5 !text-xs ${tab === t.id ? 'border-dx-text font-semibold text-dx-text' : 'border-dx-border text-dx-muted hover:bg-dx-surface-2'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="!ml-auto flex flex-wrap items-end gap-3">
          <Select label="Document" value={kind} onChange={setKind} options={KIND_OPTIONS} />
          <label className="flex flex-col gap-1">
            <span className="!text-xs font-medium text-dx-muted">Search</span>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Crew, rank, vessel or ref"
              className="w-56 rounded border border-dx-border !px-2 !py-1.5 !text-xs"
            />
          </label>
        </div>
      </div>

      <DataTable
        columns={COLUMNS}
        rows={rows}
        loading={loading}
        onRowClick={open}
        paginate={false}
        emptyMessage={tab === 'mine' ? 'Nothing is waiting for you.' : 'No documents match these filters.'}
        // Print/PDF/Excel cover the rows on this page; narrow with filters or raise "Rows" for a full report.
        report={{
          title,
          subtitle: [tabLabel, KIND_OPTIONS.find((o) => o.value === kind)?.label, q.trim() && `Search: ${q.trim()}`].filter(Boolean).join(' · '),
        }}
      />
      {total > 0 ? (
        <Pagination page={page} pageSize={pageSize} total={total} onPageChange={setPage} onPageSizeChange={setPageSize} />
      ) : null}
    </section>
  );
}
