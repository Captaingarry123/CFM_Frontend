/**
 * Vessel Hub: split the fleet between staff, following the org chart.
 *
 * Example: 100 vessels, 5 crewing officers → about 20 each in area Crewing;
 * 3 technical superintendents in area Technical; marine superintendents in
 * Marine & operations; safety and vetting in QHSE areas.
 *
 * WHY it works this way:
 * - Each vessel has exactly one owner per area at a time. The database enforces
 *   this, so the hub can never show two crewing officers on one vessel.
 * - "Without owner" shows the gaps: vessels nobody in that area is responsible for.
 * - Assigning is all-or-nothing: if one vessel in the selection fails, none change,
 *   so a half-finished split never happens.
 * - Moving vessels from one person to another is a transfer: the old ownership
 *   ends and the new one starts on the same date, with a reason. Both stay in
 *   the vessel's history.
 * - Only people whose role owns vessels in the chosen area appear in the list
 *   (e.g. crewing officers for Crewing).
 */
import React, { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { DataTable, Pagination, Select } from '../../ui';
import { bulkAssign, dayStart, getVesselHub, listUsers, transferVessels } from '../../services/v2/clientAdminApi';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import useServerList from './useServerList';
import { Button, Field, ScreenHeader, TextArea, TextInput, useReferenceData } from './parts';

const today = () => new Date().toISOString().slice(0, 10);

/** Decides which action a selection allows: assign (no owners), transfer (all owned), or neither (mixed). */
export function selectionAction(selected, areaCode) {
  if (!selected.length) return 'none';
  const owned = selected.filter((v) => v.owners?.[areaCode]?.owner);
  if (owned.length === 0) return 'assign';
  if (owned.length === selected.length) return 'transfer';
  return 'mixed';
}

/** Loads every active person who can own vessels in an area (at most 200; enough for one area's staff). */
function useAreaPeople(areaCode) {
  const [people, setPeople] = useState([]);
  useEffect(() => {
    let cancelled = false;
    setPeople([]);
    if (!areaCode) return undefined;
    listUsers({ assignmentArea: areaCode, status: 'active', pageSize: 200 })
      .then((r) => !cancelled && setPeople(r.items || []))
      .catch((e) => !cancelled && toast.error(v2ErrorMessage(e, 'Could not load staff for this area')));
    return () => {
      cancelled = true;
    };
  }, [areaCode]);
  return people;
}

function ActionBar({ areaCode, areaName, selected, people, onDone, onClear }) {
  const action = selectionAction(selected, areaCode);
  const [toUserId, setToUserId] = useState('');
  const [date, setDate] = useState(today());
  const [reason, setReason] = useState('');
  const [saving, setSaving] = useState(false);

  if (action === 'none') return null;

  const submit = async () => {
    setSaving(true);
    const vesselIds = selected.map((v) => v.id);
    try {
      if (action === 'assign') {
        await bulkAssign({ userId: toUserId, areaCode, vesselIds, validFrom: dayStart(date) });
      } else {
        await transferVessels({ areaCode, vesselIds, toUserId, effectiveFrom: dayStart(date), reason });
      }
      const name = people.find((p) => p.id === toUserId)?.fullName || 'the selected person';
      toast.success(`${vesselIds.length} vessel(s) ${action === 'assign' ? 'assigned' : 'transferred'} to ${name}`);
      setReason('');
      onDone();
    } catch (e) {
      toast.error(v2ErrorMessage(e, 'Nothing was changed'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-wrap items-end gap-3 rounded-[var(--dx-radius)] border border-dx-brand bg-dx-surface-2 !p-3">
      <div className="!text-xs">
        <div className="font-semibold">{selected.length} selected</div>
        <button type="button" className="text-dx-muted underline" onClick={onClear}>Clear</button>
      </div>
      {action === 'mixed' ? (
        <p className="!text-xs text-dx-warning">
          Your selection mixes vessels with and without a {areaName} owner. Select only unowned vessels to assign,
          or only owned vessels to transfer.
        </p>
      ) : (
        <>
          <Select
            label={action === 'assign' ? `Assign to (${areaName})` : `Transfer to (${areaName})`}
            value={toUserId}
            onChange={setToUserId}
            placeholder="Choose a person"
            options={people.map((p) => ({ value: p.id, label: `${p.fullName} — ${p.roleName}` }))}
          />
          <Field label={action === 'assign' ? 'From' : 'Effective from'}>
            <TextInput type="date" value={date} onChange={setDate} />
          </Field>
          {action === 'transfer' ? (
            <div className="min-w-[240px] flex-1">
              <Field label="Reason (required)"><TextArea rows={1} value={reason} onChange={setReason} placeholder="e.g. Rebalancing workload" /></Field>
            </div>
          ) : null}
          <Button onClick={submit} disabled={saving || !toUserId || !date || (action === 'transfer' && reason.trim().length < 5)}>
            {saving ? 'Saving…' : action === 'assign' ? 'Assign' : 'Transfer'}
          </Button>
        </>
      )}
    </div>
  );
}

export default function VesselHubScreen() {
  const { refData } = useReferenceData();
  const [areaCode, setAreaCode] = useState('CRW');
  const [unassignedOnly, setUnassignedOnly] = useState('false');
  const [selectedIds, setSelectedIds] = useState(() => new Set());
  const list = useServerList(getVesselHub, { areaCode, unassignedOnly }, 50);
  const people = useAreaPeople(areaCode);
  const [gaps, setGaps] = useState(null);

  const areaOptions = useMemo(() => (refData?.areas || []).map((a) => ({ value: a.code, label: a.name })), [refData]);
  const areaName = areaOptions.find((a) => a.value === areaCode)?.label || areaCode;

  // A new page, area or filter starts with nothing selected, so an action never hits rows the user can't see.
  useEffect(() => setSelectedIds(new Set()), [areaCode, unassignedOnly, list.page, list.pageSize]);

  // How many vessels have no owner in this area (shown even when the filter is off).
  useEffect(() => {
    let cancelled = false;
    getVesselHub({ areaCode, unassignedOnly: 'true', pageSize: 1 })
      .then((r) => !cancelled && setGaps(r.total))
      .catch(() => !cancelled && setGaps(null));
    return () => {
      cancelled = true;
    };
  }, [areaCode, list.rows]);

  const selected = list.rows.filter((v) => selectedIds.has(v.id));
  const toggle = (id) =>
    setSelectedIds((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  const allOnPage = list.rows.length > 0 && list.rows.every((v) => selectedIds.has(v.id));
  const toggleAll = () => setSelectedIds(allOnPage ? new Set() : new Set(list.rows.map((v) => v.id)));

  const ownerOf = (v) => v.owners?.[areaCode]?.owner?.name || '';
  const coverOf = (v) => v.owners?.[areaCode]?.cover?.name || '';

  const columns = [
    {
      key: 'select',
      label: <input type="checkbox" aria-label="Select all vessels on this page" checked={allOnPage} onChange={toggleAll} />,
      width: '32px',
      render: (v) => (
        <input type="checkbox" aria-label={`Select ${v.name}`} checked={selectedIds.has(v.id)} onChange={() => toggle(v.id)} onClick={(e) => e.stopPropagation()} />
      ),
      export: false, // a checkbox means nothing on paper
    },
    { key: 'name', label: 'Vessel' },
    { key: 'code', label: 'Code', width: '70px' },
    { key: 'imo', label: 'IMO', width: '90px' },
    {
      key: 'owner',
      label: `${areaName} owner`,
      render: (v) => ownerOf(v) || <span className="font-medium text-dx-danger">No owner</span>,
      exportValue: (v) => ownerOf(v) || 'No owner',
    },
    {
      key: 'cover',
      label: 'Covering today',
      render: (v) => coverOf(v) || '—',
      exportValue: (v) => coverOf(v) || '',
    },
  ];

  const workloadRows = (list.extra?.workload || []).filter((w) => w.areaCode === areaCode);

  return (
    <section className="!space-y-3 !p-4 text-dx-text">
      <ScreenHeader title="Vessel Hub" subtitle="Who is responsible for each vessel, per department area.">
        <Select label="Area" value={areaCode} onChange={setAreaCode} options={areaOptions} />
        <Select
          label="Show"
          value={unassignedOnly}
          onChange={setUnassignedOnly}
          options={[
            { value: 'false', label: 'All vessels' },
            { value: 'true', label: 'Without owner only' },
          ]}
        />
      </ScreenHeader>

      <div className="grid gap-3 lg:grid-cols-[1fr_280px]">
        <div className="!space-y-3">
          <ActionBar
            areaCode={areaCode}
            areaName={areaName}
            selected={selected}
            people={people}
            onClear={() => setSelectedIds(new Set())}
            onDone={() => {
              setSelectedIds(new Set());
              list.reload();
            }}
          />
          {list.error ? <p className="!text-xs text-dx-danger">{list.error}</p> : null}
          <DataTable
            columns={columns}
            rows={list.rows}
            loading={list.loading}
            paginate={false}
            emptyMessage={unassignedOnly === 'true' ? `Every vessel has a ${areaName} owner` : 'No active vessels yet'}
            report={{ title: `Vessel Hub — ${areaName}`, subtitle: `${unassignedOnly === 'true' ? 'Without owner only' : 'All vessels'}, page ${list.page}` }}
          />
          <Pagination page={list.page} pageSize={list.pageSize} total={list.total} onPageChange={list.setPage} onPageSizeChange={list.setPageSize} />
        </div>

        <aside className="!space-y-3">
          <div className="rounded-[var(--dx-radius)] border border-dx-border bg-dx-surface !p-3">
            <div className="!text-xs text-dx-muted">Vessels without a {areaName} owner</div>
            <div className={`!text-2xl font-semibold ${gaps ? 'text-dx-danger' : 'text-dx-success'}`}>{gaps ?? '—'}</div>
          </div>
          <div className="rounded-[var(--dx-radius)] border border-dx-border bg-dx-surface !p-3">
            <div className="!mb-2 !text-xs font-semibold text-dx-muted">Workload ({areaName})</div>
            {workloadRows.length ? (
              <ul className="!space-y-1 !text-xs">
                {workloadRows.map((w) => (
                  <li key={w.userId} className="flex justify-between">
                    <span>{w.name}</span>
                    <span className="font-semibold">{w.vessels}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="!text-xs text-dx-muted">Nobody owns vessels in this area yet.</p>
            )}
            {people.length > workloadRows.length ? (
              <p className="!mt-2 !text-xs text-dx-muted">
                {people.length - workloadRows.length} more {areaName.toLowerCase()} staff with no vessels.
              </p>
            ) : null}
          </div>
        </aside>
      </div>
    </section>
  );
}
