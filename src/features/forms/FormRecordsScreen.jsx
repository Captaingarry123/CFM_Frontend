/**
 * The records of one kind (permits, drills, garbage...) as a screen of a portal:
 * a button for each form, filters, the list, and the record with its history.
 *
 * WHY it is not the whole forms hub: an officer who opens "Drills" wants the drills.
 * It reads the same records as the hub and the Live Inbox, so all three agree.
 *
 * forms: keys of FORM_DIALOGS, one button each. starterKeys: only when the list shows
 * other forms than those the buttons start. posted: names of forms whose accepted list
 * shows in full above the records, such as the muster list. stock: the stores whose last
 * count shows above the records. equipment, cabins, documents:
 * the same for those lists. certificates: shows the certificates on board. crew: shows who is on board (all, deck or engine).
 */
import React, { useEffect, useMemo, useState } from 'react';
import { DataTable, Pagination, Select } from '../../ui';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { listFormRecords, listFormTemplates } from '../../services/v2/formsApi';
import { Button, Field, ScreenHeader, TextInput } from '../client-admin/parts';
import useServerList from '../client-admin/useServerList';
import CrewList from '../crew/CrewList';
import NewLoginGate from '../shared/NewLoginGate';
import CertificateList from './CertificateList';
import LastChecked from './LastChecked';
import PostedList from './PostedList';
import RecordView from './RecordView';
import { FORM_DIALOGS, onFormSent, openForm } from './formDialogs';
import { dayAfter, dayStart, SENT_STATUSES, statusShort, summaryOf } from './formRules';

const day = (iso) => (iso ? new Date(iso).toLocaleDateString() : '—');

/** The lists of LastChecked a screen may show. */
const LISTS = ['stock', 'equipment', 'cabins', 'documents'];

function Records({ title, forms, keys, posted, certificates, crew, ...lists }) {
  const [templates, setTemplates] = useState(null); // null until loaded
  const [loadError, setLoadError] = useState('');
  const [starterKey, setStarterKey] = useState('');
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [openId, setOpenId] = useState(null);
  const list = useServerList(listFormRecords, {
    starterKeys: starterKey || keys.join(','), sent: 'true', status, search, from: dayStart(from), to: dayAfter(to),
  });
  const { reload } = list;

  useEffect(() => onFormSent(reload), [reload]);
  useEffect(() => {
    let cancelled = false;
    Promise.all([listFormTemplates(), listFormTemplates({ startable: 'true' })])
      .then(([all, mine]) => !cancelled && setTemplates({ all: all.items || [], mine: mine.items || [] }))
      .catch((e) => !cancelled && setLoadError(v2ErrorMessage(e, 'Could not load the forms')));
    return () => {
      cancelled = true;
    };
  }, []);

  if (openId) return <RecordView recordId={openId} onClose={() => { setOpenId(null); reload(); }} onChanged={reload} />;

  const shown = LISTS.filter((view) => lists[view]);
  const has = (items, name) => items.some((t) => FORM_DIALOGS[name].starterKeys.includes(t.starterKey));
  const buttons = templates ? forms.filter((name) => has(templates.mine, name)) : [];
  const missing = templates ? forms.filter((name) => !has(templates.all, name)) : [];
  const kinds = (templates?.all || []).filter((t) => keys.includes(t.starterKey));
  const columns = [
    { key: 'reference', label: 'Reference', width: '180px' },
    ...(keys.length > 1 ? [{ key: 'title', label: 'Form', render: (r) => r.template.title, exportValue: (r) => r.template.title }] : []),
    { key: 'about', label: 'About', render: (r) => summaryOf(r.values), exportValue: (r) => summaryOf(r.values) },
    { key: 'vessel', label: 'Vessel', render: (r) => r.vessel?.name || '—', exportValue: (r) => r.vessel?.name || '' },
    { key: 'createdBy', label: 'Sent by', render: (r) => r.createdBy.name, exportValue: (r) => r.createdBy.name },
    { key: 'submittedAt', label: 'Sent', width: '100px', render: (r) => day(r.submittedAt), exportValue: (r) => day(r.submittedAt) },
    { key: 'status', label: 'Status', render: statusShort, exportValue: statusShort },
  ];

  return (
    <section className="!space-y-3 !p-4 text-dx-text">
      <ScreenHeader title={title} subtitle="Records sent from this ship that your position may read.">
        {buttons.map((name, i) => (
          <Button key={name} kind={i ? 'secondary' : undefined} onClick={() => openForm(name)}>{FORM_DIALOGS[name].title}</Button>
        ))}
      </ScreenHeader>
      {missing.length ? (
        <p className="!text-xs !text-dx-muted">
          Not in your company&apos;s forms library yet: {missing.map((name) => FORM_DIALOGS[name].title).join(', ')}. The DPA or QHSE Manager can add it.
        </p>
      ) : null}
      {loadError ? <p role="alert" className="!text-xs">{loadError}</p> : null}
      {posted ? <PostedList starterKeys={posted} onOpen={setOpenId} /> : null}
      {crew ? <CrewList group={crew} /> : null}
      {shown.map((view) => <LastChecked key={view} view={view} names={lists[view]} onOpen={setOpenId} />)}
      {certificates ? <CertificateList onOpen={setOpenId} /> : null}
      {shown.length || certificates || crew ? <h3 className="!text-sm font-semibold !text-dx-text">Everything that was sent</h3> : null}
      <div className="flex flex-wrap items-end gap-2">
        {kinds.length > 1 ? (
          <Select label="Form" value={starterKey} onChange={setStarterKey} options={[{ value: '', label: 'All' }, ...kinds.map((t) => ({ value: t.starterKey, label: t.title }))]} />
        ) : null}
        <Select label="Status" value={status} onChange={setStatus} options={SENT_STATUSES} />
        <Field label="From"><TextInput type="date" value={from} onChange={setFrom} /></Field>
        <Field label="To"><TextInput type="date" value={to} onChange={setTo} /></Field>
        <Field label="Search"><TextInput value={search} onChange={setSearch} placeholder="Reference or form name" /></Field>
      </div>
      {list.error ? <p role="alert" className="!text-xs">{list.error}</p> : null}
      <DataTable
        columns={columns}
        rows={list.rows}
        loading={list.loading}
        paginate={false}
        onRowClick={(r) => setOpenId(r.id)}
        emptyMessage={list.error ? 'Not loaded' : 'No records yet, or none match these filters'}
        report={{ title, subtitle: `${list.total} records` }}
      />
      <Pagination page={list.page} pageSize={list.pageSize} total={list.total} onPageChange={list.setPage} onPageSizeChange={list.setPageSize} />
    </section>
  );
}

export default function FormRecordsScreen({ title, forms = [], starterKeys, posted, ...lists }) {
  const postedKeys = useMemo(() => posted?.flatMap((name) => FORM_DIALOGS[name].starterKeys), [posted]);
  const keys = useMemo(() => starterKeys || forms.flatMap((name) => FORM_DIALOGS[name].starterKeys), [forms, starterKeys]);
  return (
    <NewLoginGate title={title} intro="Sign in with your new DexCentral login to see and send records.">
      {() => <Records title={title} forms={forms} keys={keys} posted={postedKeys} {...lists} />}
    </NewLoginGate>
  );
}
