/**
 * Suppliers: the one list of companies the client buys from.
 *
 * WHY one list: a typed name that is misspelled counts as another supplier, which
 * hides split purchases and lets a blocked company return under a slightly other
 * name. So a like name is asked about, and double entries can be merged.
 *
 * WHY nobody can set the status here: Purchasing chooses suppliers, so it may not
 * also clear them. Risk & Compliance does, through the screening that starts with
 * every new entry. Bank details are not kept here either; Finance verifies those.
 */
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Badge, Card, Screen } from '../../components/risk/parts';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { addSupplier, listSuppliers, mergeSupplier, screenSupplier, updateSupplier } from '../../services/v2/suppliersApi';
import { DataTable, Pagination, Select } from '../../ui';
import HistoryPanel from '../client-admin/HistoryPanel';
import { Button, Field, Panel, TextArea, TextInput } from '../client-admin/parts';
import useServerList from '../client-admin/useServerList';
import { CountryPicker, DoubleQuestion, SupplierMatches, useSupplierSearch } from './fields';
import { changesOf, doubleIn, FIELDS, isOtherCompany, newSupplier, STATUSES, summaryOf, supplierProblems } from './supplierRules';

const REASON = 5; // letters; the server asks the same
const isReason = (text) => text.trim().length >= REASON;
const TONE = { new: 'warning', suspended: 'danger', blacklisted: 'danger' };
const dayOf = (iso) => (iso ? new Date(`${iso.slice(0, 10)}T00:00:00`).toLocaleDateString() : '—');
const screeningOf = (s) => (s.screening ? `In progress: ${s.screening}` : `Next: ${dayOf(s.nextScreening)}`);

const COLUMNS = [
  { key: 'name', label: 'Supplier', render: (s) => <button type="button" className="!p-0 text-left !text-dx-brand hover:underline">{s.name}</button>, exportValue: (s) => s.name },
  { key: 'countryName', label: 'Country' },
  { key: 'supplies', label: 'Supplies', render: (s) => s.supplies || '—' },
  { key: 'contactName', label: 'Contact', render: (s) => s.contactName || '—' },
  { key: 'statusText', label: 'Status', render: (s) => <Badge tone={TONE[s.status]}>{s.statusText}</Badge>, exportValue: (s) => s.statusText },
  { key: 'nextScreening', label: 'Screening', render: screeningOf, exportValue: screeningOf },
];

/** Runs one request at a time and keeps what went wrong. */
function useSave() {
  const [state, setState] = useState({ busy: false, error: '', found: null });
  const save = async (request) => {
    setState({ busy: true, error: '', found: null });
    try {
      await request();
    } catch (e) {
      const found = doubleIn(e);
      setState({ busy: false, found, error: found ? '' : v2ErrorMessage(e, 'Could not save') });
    }
  };
  return { ...state, save, clearQuestion: () => setState((s) => ({ ...s, found: null })) };
}

const Problem = ({ children }) => (children ? <p role="alert" className="!text-xs !text-dx-danger sm:col-span-2">{children}</p> : null);

function SupplierForm({ supplier, onDone, onClose }) {
  const [v, setV] = useState(supplier || {});
  const [reason, setReason] = useState('');
  const { busy, error, found, save, clearQuestion } = useSave();
  const set = (key) => (value) => { clearQuestion(); setV((cur) => ({ ...cur, [key]: value })); };
  const changes = supplier ? changesOf(supplier, v) : {};
  const isLocked = Boolean(supplier && !supplier.usable);
  const missing = [...supplierProblems(v), supplier && !Object.keys(changes).length && 'a change', supplier && !isReason(reason) && 'Reason'].filter(Boolean);

  const send = (confirmedNew) => save(async () => {
    const sure = confirmedNew ? { confirmedNew } : {};
    const saved = supplier ? await updateSupplier(supplier.id, { ...changes, reason: reason.trim(), ...sure }) : await addSupplier({ ...newSupplier(v), ...sure });
    toast.success(supplier ? 'Saved' : `${saved.name} added`);
    onDone(saved);
  });

  return (
    <Panel
      title={supplier ? `Change ${supplier.name}` : 'New supplier'}
      onClose={onClose}
      footer={
        <>
          {missing.length ? <span className="self-center !text-xs !text-dx-muted">Still needed: {missing.join(', ')}</span> : null}
          <Button kind="secondary" disabled={busy} onClick={onClose}>Cancel</Button>
          <Button disabled={busy || missing.length > 0} onClick={() => send(false)}>{busy ? 'Saving…' : supplier ? 'Save changes' : 'Add supplier'}</Button>
        </>
      }
    >
      {isLocked ? <p className="!text-xs !text-dx-muted sm:col-span-2">The name, country and registration number of a blocked supplier cannot be changed.</p> : null}
      {isLocked ? null : <Field label="Company name" hint="The full name, as on its invoice"><TextInput value={v.name} onChange={set('name')} maxLength={200} /></Field>}
      {isLocked ? null : <CountryPicker value={v.country} onChange={set('country')} />}
      {FIELDS.filter((f) => !(isLocked && f.key === 'registrationNo')).map(({ key, label, hint, ...input }) => (
        <Field key={key} label={label} hint={hint}><TextInput value={v[key]} onChange={set(key)} {...input} /></Field>
      ))}
      {supplier ? (
        <div className="sm:col-span-2">
          <Field label="Reason" hint={isOtherCompany(changes) ? 'This can be another company, so Risk & Compliance is asked to screen it again' : 'Kept in the history'}>
            <TextArea value={reason} onChange={setReason} />
          </Field>
        </div>
      ) : null}
      {found ? <DoubleQuestion found={found} onConfirm={() => send(true)} busy={busy} /> : null}
      <Problem>{error}</Problem>
    </Panel>
  );
}

function MergeForm({ supplier, onDone, onClose }) {
  const [typed, setTyped] = useState('');
  const [stays, setStays] = useState(null);
  const [reason, setReason] = useState('');
  const { result, error: searchError } = useSupplierSearch(stays ? '' : typed);
  const { busy, error, save } = useSave();
  const send = () => save(async () => {
    const saved = await mergeSupplier(supplier.id, stays.id, reason.trim());
    toast.success(`Merged into ${saved.name}`);
    onDone(saved);
  });
  const others = (result?.items || []).filter((s) => s.id !== supplier.id);
  return (
    <Panel
      title={`${supplier.name} is a double entry`}
      onClose={onClose}
      footer={
        <>
          <Button kind="secondary" disabled={busy} onClick={onClose}>Cancel</Button>
          <Button disabled={busy || !stays || !isReason(reason)} onClick={send}>{busy ? 'Merging…' : 'Merge'}</Button>
        </>
      }
    >
      <p className="!text-xs !text-dx-muted sm:col-span-2">
        {supplier.name} leaves the list and its requests move to the entry you choose. This cannot be undone.
      </p>
      <div className="flex flex-col gap-1">
        <Field label="Entry that stays" hint={stays ? summaryOf(stays) : searchError || (result && !others.length ? 'No other entry found' : 'Type part of the name')}>
          <TextInput value={stays ? stays.name : typed} onChange={(text) => { setStays(null); setTyped(text); }} autoComplete="off" />
        </Field>
        {/* A blocked entry may stay: merging into it is how a second name of a blocked company is closed. */}
        <SupplierMatches items={others.map((s) => ({ ...s, usable: true }))} onChoose={setStays} />
      </div>
      <Field label="Reason" hint="Kept in the history of both entries"><TextArea value={reason} onChange={setReason} /></Field>
      <Problem>{error}</Problem>
    </Panel>
  );
}

function Details({ supplier: s, may, onEdit, onMerge, onChanged, onClose }) {
  const { busy, error, save } = useSave();
  const rescreen = () => save(async () => {
    const saved = await screenSupplier(s.id);
    toast.success(`${saved.screening} sent to Risk & Compliance`);
    onChanged(saved);
  });
  const facts = [
    ['Status', s.statusText], ['Screening', screeningOf(s)], ['Country', s.countryName],
    ['Supplies', s.supplies], ['Registration number', s.registrationNo], ['Contact person', s.contactName], ['Email', s.email], ['Phone', s.phone],
  ];
  return (
    <Panel
      title={s.name}
      onClose={onClose}
      footer={
        <>
          {may.screen && !s.screening ? <Button kind="secondary" disabled={busy} onClick={rescreen}>Ask for a new screening</Button> : null}
          {may.edit && s.usable ? <Button kind="secondary" onClick={onMerge}>Merge a double entry</Button> : null}
          {may.edit ? <Button onClick={onEdit}>Change</Button> : null}
        </>
      }
    >
      {facts.map(([label, value]) => (
        <div key={label} className="!text-xs">
          <div className="!text-dx-muted">{label}</div>
          <div className="font-medium !text-dx-text">{value || '—'}</div>
        </div>
      ))}
      <Problem>{error}</Problem>
    </Panel>
  );
}

const NOTHING_ALLOWED = { add: false, edit: false, screen: false };

export default function SuppliersScreen() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [open, setOpen] = useState(null); // { mode: 'new' } or { mode: 'view' | 'edit' | 'merge', supplier }
  const [changes, setChanges] = useState(0); // reads the history again
  const list = useServerList(listSuppliers, { search, status });
  const may = list.extra?.may || NOTHING_ALLOWED;

  const supplier = open?.supplier;
  const show = (mode) => setOpen({ mode, supplier });
  const close = () => setOpen(null);
  const done = (saved) => { list.reload(); setChanges((n) => n + 1); setOpen({ mode: 'view', supplier: saved }); };

  return (
    <Screen
      title="Suppliers"
      subtitle="One entry for each company. Risk & Compliance screens every new one"
      actions={may.add ? <Button onClick={() => setOpen({ mode: 'new' })}>New supplier</Button> : null}
    >
      {open?.mode === 'new' ? <SupplierForm onDone={done} onClose={close} /> : null}
      {open?.mode === 'edit' ? <SupplierForm key={supplier.id} supplier={supplier} onDone={done} onClose={() => show('view')} /> : null}
      {open?.mode === 'merge' ? <MergeForm key={supplier.id} supplier={supplier} onDone={done} onClose={() => show('view')} /> : null}
      {open?.mode === 'view' ? (
        <>
          <Details supplier={supplier} may={may} onEdit={() => show('edit')} onMerge={() => show('merge')} onChanged={done} onClose={close} />
          <HistoryPanel key={`${supplier.id} ${changes}`} entityType="supplier" entityId={supplier.id} title={supplier.name} />
        </>
      ) : null}
      <Card>
        <div className="!space-y-3">
          <div className="flex flex-wrap items-end gap-3">
            <Field label="Search"><TextInput type="search" value={search} onChange={setSearch} placeholder="Name or what they supply" /></Field>
            <Select label="Status" value={status} onChange={setStatus} options={[{ value: '', label: 'All' }, ...STATUSES]} />
          </div>
          <Problem>{list.error}</Problem>
          {list.error ? null : (
            <DataTable
              columns={COLUMNS}
              rows={list.rows}
              loading={list.loading}
              paginate={false}
              onRowClick={(s) => setOpen({ mode: 'view', supplier: s })}
              emptyMessage={search || status ? 'No match' : 'No suppliers yet'}
              report={{ title: 'Suppliers', subtitle: `Page ${list.page}, ${list.total} suppliers` }}
            />
          )}
          <Pagination page={list.page} pageSize={list.pageSize} total={list.total} onPageChange={list.setPage} onPageSizeChange={list.setPageSize} />
        </div>
      </Card>
    </Screen>
  );
}
