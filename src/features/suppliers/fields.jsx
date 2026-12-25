/**
 * Form pieces for suppliers, used by the Suppliers screen and by Spending Requests.
 *
 * WHY a search field with buttons and not a dropdown: some older portals redraw
 * every select on the page, and both lists are long.
 */
import React, { useEffect, useRef, useState } from 'react';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { addSupplier, listSuppliers } from '../../services/v2/suppliersApi';
import { Button, Field, TextInput } from '../client-admin/parts';
import { COUNTRIES, doubleIn, findCountries, newSupplier, summaryOf, supplierProblems } from './supplierRules';

const LINK = '!py-1 text-left !text-xs !text-dx-brand hover:underline disabled:cursor-not-allowed disabled:!text-dx-muted disabled:no-underline';

/** `value` is the two-letter code. */
export function CountryPicker({ value, onChange }) {
  const [typed, setTyped] = useState('');
  const chosen = COUNTRIES.find((c) => c.code === value);
  return (
    <div className="flex flex-col gap-1">
      <Field label="Country" hint={chosen ? undefined : 'Type the name and choose it'}>
        <TextInput value={chosen ? chosen.name : typed} onChange={(text) => { onChange(''); setTyped(text); }} autoComplete="off" />
      </Field>
      {(chosen ? [] : findCountries(typed)).map((c) => (
        <button key={c.code} type="button" className={LINK} onClick={() => onChange(c.code)}>{c.name}</button>
      ))}
    </div>
  );
}

/** Asked before a second entry for one company is made. `onUse` is left out where picking an entry has no use. */
export function DoubleQuestion({ found, onUse, onConfirm, busy }) {
  return (
    <section role="alert" aria-label="Already on the list" className="!space-y-2 rounded-[var(--dx-radius-sm)] border border-dx-warning !p-3 !text-xs sm:col-span-2">
      <p className="font-semibold !text-dx-text">{found.exact ? 'This supplier is already on the list' : 'Is it one of these?'}</p>
      <ul className="!m-0 list-none !space-y-1 !p-0">
        {found.matches.map((s) => (
          <li key={s.id} className="flex flex-wrap items-center gap-3 !text-dx-text">
            {summaryOf(s)}
            {onUse && s.usable ? <Button kind="secondary" onClick={() => onUse(s)}>Use this one</Button> : null}
          </li>
        ))}
      </ul>
      {found.exact ? null : <Button kind="secondary" disabled={busy} onClick={onConfirm}>No, it is another company</Button>}
    </section>
  );
}

/** Name and country are enough to go on; Purchasing fills in the rest later. */
function QuickAdd({ name, onAdded, onCancel }) {
  const [v, setV] = useState({ name, country: '' });
  const [found, setFound] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (key) => (value) => { setFound(null); setV((cur) => ({ ...cur, [key]: value })); };
  const add = async (confirmedNew) => {
    setBusy(true);
    setError('');
    try {
      onAdded(await addSupplier({ ...newSupplier(v), ...(confirmedNew ? { confirmedNew } : {}) }));
    } catch (e) {
      const double = doubleIn(e);
      setFound(double);
      if (!double) setError(v2ErrorMessage(e, 'Could not add the supplier'));
      setBusy(false);
    }
  };
  return (
    <section aria-label="New supplier" className="grid gap-3 rounded-[var(--dx-radius-sm)] border border-dx-border-strong !p-3 sm:col-span-2 sm:grid-cols-2">
      <Field label="Company name" hint="The full name, as on its invoice"><TextInput value={v.name} onChange={set('name')} maxLength={200} /></Field>
      <CountryPicker value={v.country} onChange={set('country')} />
      {found ? <DoubleQuestion found={found} onUse={onAdded} onConfirm={() => add(true)} busy={busy} /> : null}
      {error ? <p role="alert" className="!text-xs !text-dx-danger sm:col-span-2">{error}</p> : null}
      <div className="flex flex-wrap items-center gap-2 sm:col-span-2">
        <Button disabled={busy || supplierProblems(v).length > 0} onClick={() => add(false)}>{busy ? 'Adding…' : 'Add supplier'}</Button>
        <Button kind="secondary" disabled={busy} onClick={onCancel}>Back to the list</Button>
        <span className="!text-dx-muted !text-xs">Risk &amp; Compliance is asked to screen it</span>
      </div>
    </section>
  );
}

const TYPING_PAUSE = 300;
const SHOWN = 8;

/** Entries that match the typed text: { typed, items, total, may }, or null while they load. Nothing is asked below 2 letters. */
export function useSupplierSearch(typed) {
  const [state, setState] = useState({ result: null, error: '' });
  const q = typed.trim();
  useEffect(() => {
    if (q.length < 2) return undefined;
    let cancelled = false;
    const timer = setTimeout(() => {
      listSuppliers({ search: q, pageSize: SHOWN })
        .then((r) => !cancelled && setState({ result: { typed: q, ...r }, error: '' }))
        .catch((e) => !cancelled && setState({ result: null, error: v2ErrorMessage(e, 'Could not search the supplier list') }));
    }, TYPING_PAUSE);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [q]);
  return { result: q.length >= 2 && state.result?.typed === q ? state.result : null, error: q.length >= 2 ? state.error : '' };
}

export function SupplierMatches({ items, onChoose, exceptId }) {
  return items.filter((s) => s.id !== exceptId).map((s) => (
    <button key={s.id} type="button" className={LINK} disabled={!s.usable} onClick={() => onChoose(s)}>{summaryOf(s)}</button>
  ));
}

/**
 * `value` is an entry of the list, null for "Not chosen yet", or undefined while nothing
 * was answered. WHY it must be one of the first two: the same supplier is the clearest
 * sign of a split purchase, so an empty field may not be sent by accident.
 */
export function SupplierPicker({ value, onChange }) {
  const [typed, setTyped] = useState('');
  const [adding, setAdding] = useState(false);
  const { result, error } = useSupplierSearch(value ? '' : typed);
  // The form around this may be redrawn while an entry is being added.
  const change = useRef(onChange);
  change.current = onChange;

  if (adding) {
    return <QuickAdd name={typed.trim()} onAdded={(s) => { setAdding(false); change.current(s); }} onCancel={() => setAdding(false)} />;
  }
  const hint = value ? [value.countryName, value.statusText].filter(Boolean).join(' · ') : error || (result && !result.items.length ? 'Not on the list' : 'Type part of the name');
  return (
    <div className="flex flex-col gap-1">
      <Field label="Supplier" hint={hint}>
        <TextInput value={value ? value.name : typed} onChange={(text) => { onChange(undefined); setTyped(text); }} maxLength={200} autoComplete="off" />
      </Field>
      {result ? <SupplierMatches items={result.items} onChoose={onChange} /> : null}
      {result?.may.add ? <button type="button" className={LINK} onClick={() => setAdding(true)}>Add “{typed.trim()}” as a new supplier</button> : null}
      <button
        type="button"
        aria-pressed={value === null}
        onClick={() => { setTyped(''); onChange(value === null ? undefined : null); }}
        className={`self-start rounded-[var(--dx-radius-sm)] border !px-3 !py-1 !text-xs ${value === null ? 'border-dx-brand font-semibold !text-dx-text' : 'border-dx-border-strong !text-dx-muted'}`}
      >
        Not chosen yet
      </button>
    </div>
  );
}
