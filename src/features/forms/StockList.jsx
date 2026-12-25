/**
 * What is on board, from the last accepted count of each store.
 *
 * WHY the date of the count is always shown: the figures are true for that day. Nothing
 * here is counted down when somebody takes a part, so an old count must look old.
 */
import React, { useEffect, useState } from 'react';
import { DataTable, Select } from '../../ui';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { Button, Field, TextInput } from '../client-admin/parts';
import { FORM_DIALOGS, onFormSent } from './formDialogs';
import { loadInForce, localToday } from './postedLists';
import { holds, SOON_DAYS, stockMatches, stockText } from './shipLists';

const SHOW = [
  { value: '', label: 'All' },
  { value: 'minimum', label: 'Below minimum' },
  { value: 'date', label: `Date passed or within ${SOON_DAYS} days` },
];

/** stores: names of forms, such as stockDeck. onOpen: shows the whole count, with its history and Print. */
export default function StockList({ stores, onOpen }) {
  const [counts, setCounts] = useState(null);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(0);
  const [store, setStore] = useState('');
  const [show, setShow] = useState('');
  const [search, setSearch] = useState('');
  const names = stores.join(',');

  useEffect(() => onFormSent(() => setSent((n) => n + 1)), []);
  useEffect(() => {
    let left = false;
    // One question for each store: many counts of one must not push out the only count of another.
    Promise.all(names.split(',').map(async (name) => (await loadInForce(FORM_DIALOGS[name].starterKeys.join(','))).map((record) => ({ name, record }))))
      .then((found) => !left && (setCounts(found.flat()), setError('')))
      .catch((e) => !left && (setCounts(null), setError(v2ErrorMessage(e, 'Could not load the last count'))));
    return () => {
      left = true;
    };
  }, [names, sent]);

  if (error) return <p role="alert" className="!text-xs">{error}</p>;
  if (!counts) return <p className="!text-xs !text-dx-muted">Loading…</p>;
  const today = localToday();
  const label = (name) => FORM_DIALOGS[name].store;
  const ships = new Set(counts.map((c) => c.record.vessel?.id)).size;
  const lines = counts.flatMap(({ name, record }) => (record.values.items || []).map((line, i) => ({ ...line, id: `${record.id}-${i}`, recordId: record.id, name, vessel: record.vessel?.name })));
  const rows = lines.filter((l) => (!store || l.name === store) && stockMatches(l, show, today) && holds([l.item, l.partNumber, l.place], search));
  const dated = lines.some((l) => l.bestBefore);
  const text = (key, title, value, more) => ({ key, label: title, render: value, exportValue: value, ...more });
  const columns = [
    text('item', 'Item', (l) => l.item),
    ...(stores.length > 1 ? [text('store', 'Store', (l) => label(l.name))] : []),
    ...(ships > 1 ? [text('vessel', 'Vessel', (l) => l.vessel || '—')] : []),
    text('partNumber', 'Part or code no.', (l) => l.partNumber || '—'),
    text('place', 'Place', (l) => l.place || '—'),
    text('onBoard', 'On board', (l) => `${l.onBoard} ${l.unit}`, { align: 'right' }),
    text('minimum', 'Minimum', (l) => l.minimum ?? '—', { align: 'right' }),
    ...(dated ? [text('bestBefore', 'Use before', (l) => l.bestBefore || '—')] : []),
    text('state', 'State', (l) => stockText(l, today)),
  ];
  return (
    <section aria-label="On board at the last count" className="!space-y-2">
      <h3 className="!text-sm font-semibold !text-dx-text">On board at the last count</h3>
      <ul className="!m-0 list-none !space-y-1 !p-0 !text-xs !text-dx-text">
        {stores.flatMap((name) => {
          const found = counts.filter((c) => c.name === name);
          if (!found.length) return [<li key={name}>{label(name)}: no accepted count yet</li>];
          return found.map(({ record }) => (
            <li key={record.id} className="flex flex-wrap items-center gap-2">
              <span>{label(name)}{ships > 1 ? `, ${record.vessel?.name}` : ''}: counted on {record.values.validFrom} by {record.createdBy?.name}</span>
              <Button kind="secondary" onClick={() => onOpen(record.id)}>Open {record.reference}</Button>
            </li>
          ));
        })}
      </ul>
      {lines.length ? (
        <>
          <div className="flex flex-wrap items-end gap-2">
            {stores.length > 1 ? <Select label="Store" value={store} onChange={setStore} options={[{ value: '', label: 'All' }, ...stores.map((name) => ({ value: name, label: label(name) }))]} /> : null}
            <Select label="Show" value={show} onChange={setShow} options={dated ? SHOW : SHOW.slice(0, 2)} />
            <Field label="Search items"><TextInput value={search} onChange={setSearch} placeholder="Item, part number or place" /></Field>
          </div>
          <DataTable columns={columns} rows={rows} onRowClick={(l) => onOpen(l.recordId)} emptyMessage="None match these filters" report={{ title: 'Stores on board', subtitle: `${rows.length} lines from the last counts` }} />
        </>
      ) : null}
    </section>
  );
}
