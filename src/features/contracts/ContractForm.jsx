/**
 * Draft form for a contract or job offer letter (Crewing Officer only).
 *
 * Crew and vessel come from the live lists (no typed-in names), so every
 * document points at a real crew record and vessel.
 */
import React, { useState } from 'react';
import { CrewOptionList, VesselOptionList } from '../../hooks/useLiveOptions';
import { DOCUMENT_KINDS } from './workflow';

const RANKS = ['Master', 'Chief Officer', '2nd Officer', '3rd Officer', 'Chief Engineer', '2nd Engineer', '3rd Engineer', 'ETO', 'Bosun', 'AB', 'OS', 'Oiler', 'Wiper', 'Fitter', 'Cook', 'Steward'];
const CURRENCIES = ['USD', 'EUR', 'GBP', 'SGD', 'INR', 'PHP'];

const EMPTY = { kind: 'contract', crewId: '', rank: '', vesselName: '', joiningPort: '', startDate: '', durationMonths: '', wage: '', currency: 'USD', agreement: '', notes: '' };

const REQUIRED = { crewId: 'Crew member', rank: 'Rank', vesselName: 'Vessel', startDate: 'Start date', durationMonths: 'Duration', wage: 'Basic wage' };

export function validateContract(v) {
  const missing = Object.entries(REQUIRED).filter(([k]) => !String(v[k] ?? '').trim()).map(([, label]) => label);
  if (missing.length) return `Fill in: ${missing.join(', ')}.`;
  const months = Number(v.durationMonths);
  // MLC 2006 Standard A2.5.1(2)(b): service periods on board must be less than 12 months.
  if (!Number.isFinite(months) || months < 1 || months > 11) return 'Duration must be 1 to 11 months (MLC Standard A2.5.1: less than 12 months on board).';
  if (!(Number(v.wage) > 0)) return 'Basic wage must be a positive number.';
  return '';
}

const inputCls = 'w-full rounded border border-dx-border bg-dx-surface !px-2 !py-1.5 !text-xs text-dx-text focus:border-dx-brand focus:outline-none';

function Field({ label, required, children }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="!text-[11px] font-medium text-dx-muted">
        {label}
        {required ? ' *' : ''}
      </span>
      {children}
    </label>
  );
}

export default function ContractForm({ initial, saving, onSave, onCancel }) {
  const [v, setV] = useState({ ...EMPTY, ...(initial || {}) });
  const [error, setError] = useState('');
  const set = (k) => (e) => setV((p) => ({ ...p, [k]: e.target.value }));
  const editing = Boolean(initial?.id);

  const submit = (e) => {
    e.preventDefault();
    const err = validateContract(v);
    setError(err);
    if (!err) onSave(v);
  };

  return (
    <form onSubmit={submit} className="!space-y-3 rounded-[var(--dx-radius)] border border-dx-border bg-dx-surface !p-4">
      <h3 className="!text-sm font-semibold text-dx-text">{editing ? 'Edit draft' : 'New draft'}</h3>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Field label="Document" required>
          <select className={inputCls} value={v.kind} onChange={set('kind')} disabled={editing}>
            {Object.entries(DOCUMENT_KINDS).map(([k, label]) => (
              <option key={k} value={k}>{label}</option>
            ))}
          </select>
        </Field>
        <Field label="Crew member" required>
          <select className={inputCls} value={v.crewId} onChange={set('crewId')}>
            <option value="">Select crew member</option>
            <CrewOptionList />
          </select>
        </Field>
        <Field label="Rank" required>
          <select className={inputCls} value={v.rank} onChange={set('rank')}>
            <option value="">Select rank</option>
            {RANKS.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </Field>
        <Field label="Vessel" required>
          <select className={inputCls} value={v.vesselName} onChange={set('vesselName')}>
            <option value="">Select vessel</option>
            <VesselOptionList />
          </select>
        </Field>
        <Field label="Port of joining">
          <input className={inputCls} value={v.joiningPort} onChange={set('joiningPort')} />
        </Field>
        <Field label="Start date" required>
          <input type="date" className={inputCls} value={v.startDate} onChange={set('startDate')} />
        </Field>
        <Field label="Duration (months)" required>
          <input type="number" min="1" max="11" className={inputCls} value={v.durationMonths} onChange={set('durationMonths')} />
        </Field>
        <Field label="Basic wage per month" required>
          <input type="number" min="0" step="0.01" className={inputCls} value={v.wage} onChange={set('wage')} />
        </Field>
        <Field label="Currency">
          <select className={inputCls} value={v.currency} onChange={set('currency')}>
            {CURRENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="Collective agreement (CBA)">
          <input className={inputCls} value={v.agreement} onChange={set('agreement')} placeholder="e.g. ITF IBF" />
        </Field>
      </div>
      <Field label="Notes">
        <textarea rows={2} className={inputCls} value={v.notes} onChange={set('notes')} />
      </Field>
      {error ? <p role="alert" className="!text-xs text-dx-danger">{error}</p> : null}
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="rounded border border-dx-border bg-dx-surface !px-3 !py-1.5 !text-xs text-dx-text hover:bg-dx-surface-2">
          Cancel
        </button>
        <button type="submit" disabled={saving} className="rounded bg-dx-brand !px-3 !py-1.5 !text-xs font-medium text-white hover:bg-dx-brand-dark disabled:opacity-60">
          {saving ? 'Saving…' : 'Save draft'}
        </button>
      </div>
    </form>
  );
}
