/**
 * Lists that are true since somebody looked: what is in the stores, which equipment works,
 * who has which cabin, and when the documents of the crew expire.
 * The lines of the last accepted count or check of each form, with filters.
 *
 * WHY the date and the name are always shown: the figures are true for that day. Nothing
 * here changes when somebody takes a part or a radio breaks, so an old list must look old.
 */
import React, { useEffect, useState } from 'react';
import { DataTable, Select } from '../../ui';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { Button, Field, TextInput } from '../client-admin/parts';
import { FORM_DIALOGS, onFormSent } from './formDialogs';
import { loadInForce, localToday } from './postedLists';
import { expiryText, holds, needsAttention, SOON_DAYS, stockMatches, stockText, withinSoon } from './shipLists';

const ALL = { value: '', label: 'All' };
const text = (key, label, value, more) => ({ key, label, render: value, exportValue: value, ...more });

/** What differs between these lists. table: the question that holds the lines, when it is not items. */
const VIEWS = {
  stock: {
    title: 'On board at the last count', done: 'counted', none: 'no accepted count yet', group: 'Store',
    show: (dated) => [ALL, { value: 'minimum', label: 'Below minimum' }, ...(dated ? [{ value: 'date', label: `Date passed or within ${SOON_DAYS} days` }] : [])],
    dated: (l) => l.bestBefore,
    matches: stockMatches,
    found: (l) => [l.item, l.partNumber, l.place],
    first: () => text('item', 'Item', (l) => l.item),
    columns: (today, dated) => [
      text('partNumber', 'Part or code no.', (l) => l.partNumber || '—'),
      text('place', 'Place', (l) => l.place || '—'),
      text('onBoard', 'On board', (l) => `${l.onBoard} ${l.unit}`, { align: 'right' }),
      text('minimum', 'Minimum', (l) => l.minimum ?? '—', { align: 'right' }),
      ...(dated ? [text('bestBefore', 'Use before', (l) => l.bestBefore || '—')] : []),
      text('state', 'State', (l) => stockText(l, today)),
    ],
  },
  equipment: {
    title: 'Equipment at the last check', done: 'checked', none: 'no accepted check yet', group: 'Group',
    show: (dated) => [ALL, { value: 'defect', label: 'Not in order' }, ...(dated ? [{ value: 'date', label: `Date passed or within ${SOON_DAYS} days` }] : [])],
    dated: (l) => l.validUntil,
    matches: (l, show, today) => (show === 'defect' ? needsAttention(l) : show !== 'date' || withinSoon(l.validUntil, today)),
    found: (l) => [l.equipment, l.certificate, l.place, l.finding],
    first: () => text('equipment', 'Equipment', (l) => l.equipment),
    columns: (today, dated, lines) => [
      ...(lines.some((l) => l.certificate) ? [text('certificate', 'Serial or certificate no.', (l) => l.certificate || '—')] : []),
      text('place', 'Place', (l) => l.place || '—'),
      text('state', 'State', (l) => l.state),
      ...(dated ? [text('validUntil', 'Battery, service, calibration or expiry', (l) => (l.validUntil ? expiryText(l.validUntil, today) : '—'))] : []),
      text('finding', 'Finding and action', (l) => l.finding || '—'),
    ],
  },
  cabins: {
    title: 'Cabins', done: 'listed', none: 'no accepted list yet', group: 'List', table: 'cabins',
    show: () => [ALL, { value: 'free', label: 'Free' }, { value: 'state', label: 'Needs repair or out of use' }],
    dated: () => false,
    matches: (l, show) => (show === 'free' ? !l.name && l.state !== 'Out of use' : show !== 'state' || Boolean(l.state && needsAttention(l))),
    found: (l) => [l.cabin, l.deck, l.name, l.rank],
    first: () => text('cabin', 'Cabin', (l) => l.cabin),
    columns: () => [
      text('deck', 'Deck', (l) => l.deck || '—'),
      text('name', 'Name', (l) => l.name || 'Free'),
      text('rank', 'Rank', (l) => l.rank || '—'),
      text('state', 'State', (l) => l.state || '—'),
      text('remarks', 'Remarks', (l) => l.remarks || '—'),
    ],
  },
  documents: {
    title: 'Certificates and documents of the crew', done: 'checked', none: 'no accepted check yet', group: 'List', table: 'documents',
    show: () => [ALL, { value: 'date', label: `Expired or within ${SOON_DAYS} days` }],
    dated: (l) => l.expiresOn,
    matches: (l, show, today) => show !== 'date' || withinSoon(l.expiresOn, today),
    sort: (a, b) => (a.expiresOn || '9999').localeCompare(b.expiresOn || '9999'),
    found: (l) => [l.name, l.rank, l.document],
    first: () => text('name', 'Name', (l) => l.name),
    columns: (today) => [
      text('rank', 'Rank', (l) => l.rank || '—'),
      text('document', 'Document', (l) => l.document),
      text('expiresOn', 'Expires', (l) => expiryText(l.expiresOn, today)),
      text('remarks', 'Remarks and action', (l) => l.remarks || '—'),
    ],
  },
};

/** view: a key of VIEWS. names: of forms, such as stockDeck. onOpen: shows the whole record, with its history and Print. */
export default function LastChecked({ view, names, onOpen }) {
  const { title, done, none, group, table = 'items', ...of } = VIEWS[view];
  const [lists, setLists] = useState(null);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(0);
  const [only, setOnly] = useState('');
  const [show, setShow] = useState('');
  const [search, setSearch] = useState('');
  const asked = names.join(',');

  useEffect(() => onFormSent(() => setSent((n) => n + 1)), []);
  useEffect(() => {
    let left = false;
    // One question for each form: many counts of one store must not push out the only count of another.
    Promise.all(asked.split(',').map(async (name) => (await loadInForce(FORM_DIALOGS[name].starterKeys.join(','))).map((record) => ({ name, record }))))
      .then((found) => !left && (setLists(found.flat()), setError('')))
      .catch((e) => !left && (setLists(null), setError(v2ErrorMessage(e, 'Could not load the last list'))));
    return () => {
      left = true;
    };
  }, [asked, sent]);

  if (error) return <p role="alert" className="!text-xs">{error}</p>;
  if (!lists) return <p className="!text-xs !text-dx-muted">Loading…</p>;
  const today = localToday();
  const label = (name) => FORM_DIALOGS[name].listed;
  const ships = new Set(lists.map((c) => c.record.vessel?.id)).size;
  const lines = lists.flatMap(({ name, record }) => (record.values[table] || []).map((line, i) => ({ ...line, id: `${record.id}-${i}`, recordId: record.id, list: name, vessel: record.vessel?.name })));
  const rows = lines.filter((l) => (!only || l.list === only) && of.matches(l, show, today) && holds(of.found(l), search));
  if (of.sort) rows.sort(of.sort);
  const dated = lines.some(of.dated);
  const columns = [
    of.first(),
    ...(names.length > 1 ? [text('list', group, (l) => label(l.list))] : []),
    ...(ships > 1 ? [text('vessel', 'Vessel', (l) => l.vessel || '—')] : []),
    ...of.columns(today, dated, lines),
  ];
  return (
    <section aria-label={title} className="!space-y-2">
      <h3 className="!text-sm font-semibold !text-dx-text">{title}</h3>
      <ul className="!m-0 list-none !space-y-1 !p-0 !text-xs !text-dx-text">
        {names.flatMap((name) => {
          const found = lists.filter((c) => c.name === name);
          if (!found.length) return [<li key={name}>{label(name)}: {none}</li>];
          return found.map(({ record }) => (
            <li key={record.id} className="flex flex-wrap items-center gap-2">
              <span>{label(name)}{ships > 1 ? `, ${record.vessel?.name}` : ''}: {done} on {record.values.validFrom} by {record.createdBy?.name}</span>
              <Button kind="secondary" onClick={() => onOpen(record.id)}>Open {record.reference}</Button>
            </li>
          ));
        })}
      </ul>
      {lines.length ? (
        <>
          <div className="flex flex-wrap items-end gap-2">
            {names.length > 1 ? <Select label={group} value={only} onChange={setOnly} options={[ALL, ...names.map((name) => ({ value: name, label: label(name) }))]} /> : null}
            <Select label="Show" value={show} onChange={setShow} options={of.show(dated)} />
            <Field label="Search items"><TextInput value={search} onChange={setSearch} placeholder="Name, number or place" /></Field>
          </div>
          <DataTable columns={columns} rows={rows} onRowClick={(l) => onOpen(l.recordId)} emptyMessage="None match these filters" report={{ title, subtitle: `${rows.length} lines` }} />
        </>
      ) : null}
    </section>
  );
}
