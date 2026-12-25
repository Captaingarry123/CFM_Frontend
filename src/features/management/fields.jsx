/**
 * Form pieces of the management screens.
 *
 * WHY buttons and a search field where a dropdown would do: some older portals
 * redraw every select on the page, and a fleet of 700 vessels is quicker to type
 * into than to scroll through.
 */
import React, { useEffect, useState } from 'react';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { findSuppliers, getMyVessels } from '../../services/v2/managementApi';
import { Button, Field, Panel, TextInput } from '../client-admin/parts';

export const YES_NO = [{ value: true, label: 'Yes' }, { value: false, label: 'No' }];

export function Choice({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="flex flex-col gap-1 !text-xs">
      <span className="font-medium !text-dx-muted">{label}</span>
      <span className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={String(o.value)}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
            className={`rounded-[var(--dx-radius-sm)] border !px-3 !py-1 !text-xs ${value === o.value ? 'border-dx-brand font-semibold !text-dx-text' : 'border-dx-border-strong !text-dx-muted'}`}
          >
            {o.label}
          </button>
        ))}
      </span>
    </div>
  );
}

const SHOWN = 8;
export function VesselPicker({ label, value, onChange }) {
  const [vessels, setVessels] = useState(null);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    let cancelled = false;
    getMyVessels()
      .then((r) => !cancelled && setVessels(r.items || []))
      .catch((e) => !cancelled && setError(v2ErrorMessage(e, 'Could not load your vessels')));
    return () => {
      cancelled = true;
    };
  }, []);
  const chosen = (vessels || []).find((v) => v.id === value);
  const q = search.trim().toLowerCase();
  const found = chosen ? [] : (vessels || []).filter((v) => `${v.name} ${v.code}`.toLowerCase().includes(q));
  const hint = error || (vessels && !vessels.length ? 'No vessels are assigned to you' : 'Type part of the name or code');
  return (
    <div className="flex flex-col gap-1">
      <Field label={label} hint={chosen ? undefined : hint}>
        <TextInput value={chosen ? chosen.name : search} onChange={(v) => { onChange(''); setSearch(v); }} />
      </Field>
      {(q || found.length <= SHOWN ? found.slice(0, SHOWN) : []).map((v) => (
        <button key={v.id} type="button" className="!py-1 text-left !text-xs !text-dx-brand hover:underline" onClick={() => onChange(v.id)}>
          {v.name} ({v.code})
        </button>
      ))}
    </div>
  );
}

const TYPING_PAUSE = 300;
/**
 * A typed supplier name, with the names the company already used, or "Not chosen yet"
 * (null). WHY it must be one of the two: the same supplier is the clearest sign of a
 * split purchase, so an empty field may not be sent by accident.
 */
export function SupplierPicker({ value, onChange }) {
  const [known, setKnown] = useState([]);
  const typed = (value || '').trim();
  useEffect(() => {
    if (typed.length < 2) { setKnown([]); return undefined; }
    let cancelled = false;
    const timer = setTimeout(() => {
      // The names are only a help: without them the supplier can still be typed.
      findSuppliers(typed).then((r) => !cancelled && setKnown(r.items || [])).catch(() => !cancelled && setKnown([]));
    }, TYPING_PAUSE);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [typed]);
  return (
    <div className="flex flex-col gap-1">
      <Field label="Supplier"><TextInput value={value || ''} onChange={onChange} maxLength={200} /></Field>
      {known.filter((name) => name !== typed).map((name) => (
        <button key={name} type="button" className="!py-1 text-left !text-xs !text-dx-brand hover:underline" onClick={() => onChange(name)}>{name}</button>
      ))}
      <button
        type="button"
        aria-pressed={value === null}
        onClick={() => onChange(value === null ? '' : null)}
        className={`self-start rounded-[var(--dx-radius-sm)] border !px-3 !py-1 !text-xs ${value === null ? 'border-dx-brand font-semibold !text-dx-text' : 'border-dx-border-strong !text-dx-muted'}`}
      >
        Not chosen yet
      </button>
    </div>
  );
}

/** A form with its Send button. Says what is still missing instead of only greying the button out. */
export function SendPanel({ title, problems, onSend, onClose, children }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const send = async () => {
    setBusy(true);
    setError('');
    try {
      await onSend();
    } catch (e) {
      setError(v2ErrorMessage(e, 'Could not send'));
    } finally {
      setBusy(false);
    }
  };
  return (
    <Panel
      title={title}
      onClose={onClose}
      footer={
        <>
          {problems.length ? <span className="self-center !text-xs !text-dx-muted">Still needed: {problems.join(', ')}</span> : null}
          <Button kind="secondary" disabled={busy} onClick={onClose}>Cancel</Button>
          <Button disabled={busy || problems.length > 0} onClick={send}>{busy ? 'Sending…' : 'Send'}</Button>
        </>
      }
    >
      {children}
      {error ? <p role="alert" className="!text-xs !text-dx-danger sm:col-span-2">{error}</p> : null}
    </Panel>
  );
}

export function Tabs({ label, tabs, value, onChange }) {
  return (
    <nav aria-label={label} className="flex flex-wrap gap-1 border-b border-dx-border !text-xs">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          aria-pressed={value === t.id}
          onClick={() => onChange(t.id)}
          className={`-mb-px border-b-2 !px-3 !py-2 ${value === t.id ? 'border-dx-brand font-semibold !text-dx-text' : 'border-transparent !text-dx-muted hover:!text-dx-text'}`}
        >
          {t.label}
        </button>
      ))}
    </nav>
  );
}

/** Text of a cell on screen and in the A4 and Excel export. */
export const cell = (read) => ({ render: (r) => read(r) || '—', exportValue: (r) => read(r) || '' });

/** A real button, so a row can be opened from the keyboard. The click reaches the row. */
export const openCell = (read) => ({
  render: (r) => <button type="button" className="!p-0 text-left !text-dx-brand hover:underline">{read(r)}</button>,
  exportValue: read,
});
