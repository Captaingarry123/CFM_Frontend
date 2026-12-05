/**
 * Vessels: add the client's fleet and keep vessel details right.
 *
 * WHY the rules on this screen:
 * - The 4-character vessel code goes into every vessel-side reference number
 *   (VSL-RANK-TYPE-YY-NNNN), so it must be unique within the client.
 * - An IMO number is unique worldwide: the server refuses a second vessel with
 *   the same IMO, even in another client's account.
 * - Changing code, IMO or status (active, laid up, sold) needs a reason, which
 *   goes into the vessel's history. Vessels are never deleted; a sold vessel
 *   keeps its records.
 */
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { DataTable, Pagination, Select } from '../../ui';
import { createVessel, listVessels, updateVessel } from '../../services/v2/clientAdminApi';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import HistoryPanel from './HistoryPanel';
import useServerList from './useServerList';
import { Button, Field, Panel, ScreenHeader, StatusBadge, TextArea, TextInput } from './parts';

const STATUS = [
  { value: 'active', label: 'Active' },
  { value: 'laid_up', label: 'Laid up' },
  { value: 'sold', label: 'Sold' },
];

const empty = { code: '', imo: '', name: '', flag: '', vesselType: '', status: 'active', reason: '' };

function VesselForm({ vessel, onDone, onClose }) {
  const editing = Boolean(vessel);
  const [form, setForm] = useState(editing ? { ...empty, ...vessel, flag: vessel.flag || '', vesselType: vessel.vesselType || '', reason: '' } : empty);
  const [saving, setSaving] = useState(false);
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: k === 'code' ? v.toUpperCase() : v }));
  const needsReason = editing && (form.code !== vessel.code || form.imo !== vessel.imo || form.status !== vessel.status);

  const submit = async () => {
    setSaving(true);
    try {
      if (editing) {
        const body = {};
        ['code', 'imo', 'name', 'status'].forEach((k) => form[k] !== vessel[k] && (body[k] = form[k]));
        if (form.flag !== (vessel.flag || '')) body.flag = form.flag || null;
        if (form.vesselType !== (vessel.vesselType || '')) body.vesselType = form.vesselType || null;
        if (!Object.keys(body).length) {
          toast('Nothing changed');
          setSaving(false);
          return;
        }
        if (needsReason) body.reason = form.reason;
        await updateVessel(vessel.id, body);
      } else {
        await createVessel({
          code: form.code,
          imo: form.imo,
          name: form.name,
          ...(form.flag ? { flag: form.flag } : {}),
          ...(form.vesselType ? { vesselType: form.vesselType } : {}),
        });
      }
      toast.success(editing ? 'Saved' : `${form.name} added`);
      onDone();
    } catch (e) {
      toast.error(v2ErrorMessage(e, 'Could not save the vessel'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Panel
      title={editing ? `Edit ${vessel.name}` : 'New vessel'}
      onClose={onClose}
      footer={
        <>
          <Button kind="secondary" onClick={onClose}>{editing ? 'Close' : 'Cancel'}</Button>
          <Button onClick={submit} disabled={saving || !form.code || !form.imo || !form.name || (needsReason && form.reason.trim().length < 5)}>
            {saving ? 'Saving…' : editing ? 'Save changes' : 'Add vessel'}
          </Button>
        </>
      }
    >
      <Field label="Vessel name"><TextInput value={form.name} onChange={set('name')} /></Field>
      <Field label="Vessel code" hint="4 letters or digits, e.g. MVAU. Used in reference numbers.">
        <TextInput value={form.code} onChange={set('code')} maxLength={4} />
      </Field>
      <Field label="IMO number" hint="7 digits."><TextInput value={form.imo} onChange={set('imo')} maxLength={7} inputMode="numeric" /></Field>
      <Field label="Flag"><TextInput value={form.flag} onChange={set('flag')} /></Field>
      <Field label="Vessel type"><TextInput value={form.vesselType} onChange={set('vesselType')} placeholder="e.g. Bulk carrier" /></Field>
      {editing ? <Select label="Status" value={form.status} onChange={set('status')} options={STATUS} /> : null}
      {needsReason ? (
        <div className="sm:col-span-2">
          <Field label="Reason for changing code, IMO or status" hint="Required. Stored in the vessel history.">
            <TextArea value={form.reason} onChange={set('reason')} />
          </Field>
        </div>
      ) : null}
    </Panel>
  );
}

export default function VesselsScreen() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [mode, setMode] = useState(null);
  const list = useServerList(listVessels, { search, status });

  const columns = [
    { key: 'name', label: 'Vessel' },
    { key: 'code', label: 'Code', width: '70px' },
    { key: 'imo', label: 'IMO', width: '90px' },
    { key: 'vesselType', label: 'Type', render: (r) => r.vesselType || '—' },
    { key: 'flag', label: 'Flag', render: (r) => r.flag || '—' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} />, exportValue: (r) => r.status },
  ];

  const done = () => {
    setMode(null);
    list.reload();
  };

  return (
    <section className="!space-y-3 !p-4 text-dx-text">
      <ScreenHeader title="Vessels" subtitle="The client's fleet. Owners per department are set in the Vessel Hub.">
        <Field label="Search"><TextInput value={search} onChange={setSearch} placeholder="Name, code or IMO" /></Field>
        <Select label="Status" value={status} onChange={setStatus} options={[{ value: '', label: 'All statuses' }, ...STATUS]} />
        <Button onClick={() => setMode('new')}>
          <i className="fa-solid fa-ship !mr-1" aria-hidden="true" /> New vessel
        </Button>
      </ScreenHeader>

      {mode === 'new' ? <VesselForm onDone={done} onClose={() => setMode(null)} /> : null}
      {mode && mode !== 'new' ? (
        <div className="!space-y-3">
          <VesselForm key={mode.id} vessel={mode} onDone={done} onClose={() => setMode(null)} />
          <HistoryPanel entityType="vessel" entityId={mode.id} title={mode.name} />
        </div>
      ) : null}

      {list.error ? <p className="!text-xs text-dx-danger">{list.error}</p> : null}
      <DataTable
        columns={columns}
        rows={list.rows}
        loading={list.loading}
        paginate={false}
        onRowClick={(r) => setMode(r)}
        emptyMessage="No vessels yet. Add the first one with New vessel."
        report={{ title: 'Vessels', subtitle: `Page ${list.page}, ${list.total} vessels` }}
      />
      <Pagination page={list.page} pageSize={list.pageSize} total={list.total} onPageChange={list.setPage} onPageSizeChange={list.setPageSize} />
    </section>
  );
}
