/**
 * Draft form for a contract or job offer letter (Crewing Officer only).
 *
 * Crew and vessel are picked from the new backend's records (ids, not typed
 * names), so every document points at a real crew member and vessel. Crew are
 * searched on the server: a 700-vessel fleet has too many to list at once.
 */
import React, { useEffect, useState } from 'react';
import { searchCrew, listMyVessels } from '../../services/contractsApi';
import { DOCUMENT_KINDS } from './workflow';

const RANKS = ['Master', 'Chief Officer', '2nd Officer', '3rd Officer', 'Chief Engineer', '2nd Engineer', '3rd Engineer', 'ETO', 'Bosun', 'AB', 'OS', 'Oiler', 'Wiper', 'Fitter', 'Cook', 'Steward'];
const CURRENCIES = ['USD', 'EUR', 'GBP', 'SGD', 'INR', 'PHP'];

const EMPTY = { kind: 'contract', crewId: '', rank: '', vesselId: '', joiningPort: '', startDate: '', durationMonths: '', wage: '', currency: 'USD', agreement: '', notes: '' };

const REQUIRED = { crewId: 'Crew member', rank: 'Rank', vesselId: 'Vessel', startDate: 'Start date', durationMonths: 'Duration', wage: 'Basic wage' };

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

/** Values as the API wants them: numbers as numbers, empty optional fields as null. */
export function toPayload(v, editing) {
  const opt = (x) => (String(x ?? '').trim() ? String(x).trim() : null);
  const body = {
    rank: v.rank,
    vesselId: v.vesselId,
    joiningPort: opt(v.joiningPort),
    startDate: opt(v.startDate),
    durationMonths: v.durationMonths === '' ? null : Number(v.durationMonths),
    wage: v.wage === '' ? null : Number(v.wage),
    currency: opt(v.currency),
    agreement: opt(v.agreement),
    notes: opt(v.notes),
  };
  return editing ? body : { ...body, kind: v.kind, crewId: v.crewId };
}

export default function ContractForm({ initial, saving, onSave, onCancel }) {
  const [v, setV] = useState({ ...EMPTY, ...(initial || {}) });
  const [error, setError] = useState('');
  const [crewQuery, setCrewQuery] = useState('');
  const [crew, setCrew] = useState(initial?.crewId ? [{ id: initial.crewId, fullName: initial.crewName, rank: initial.rank }] : []);
  const [vessels, setVessels] = useState([]);
  const set = (k) => (e) => setV((p) => ({ ...p, [k]: e.target.value }));
  const editing = Boolean(initial?.id);

  useEffect(() => {
    listMyVessels()
      .then((res) => setVessels(res?.items || []))
      .catch(() => setVessels([]));
  }, []);

  useEffect(() => {
    if (editing) return undefined; // crew can't change on an existing draft
    const t = setTimeout(() => {
      searchCrew(crewQuery.trim())
        .then((res) => setCrew(res?.items || []))
        .catch(() => setCrew([]));
    }, 250);
    return () => clearTimeout(t);
  }, [crewQuery, editing]);

  const submit = (e) => {
    e.preventDefault();
    const err = validateContract(v);
    setError(err);
    if (!err) onSave(toPayload(v, editing));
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
          {!editing ? (
            <input
              type="search"
              className={`${inputCls} !mb-1`}
              placeholder="Type a name to search"
              value={crewQuery}
              onChange={(e) => setCrewQuery(e.target.value)}
              aria-label="Search crew"
            />
          ) : null}
          <select className={inputCls} value={v.crewId} onChange={set('crewId')} disabled={editing}>
            <option value="">{crew.length ? 'Select crew member' : 'No crew found'}</option>
            {crew.map((c) => (
              <option key={c.id} value={c.id}>
                {c.fullName}{c.rank ? ` (${c.rank})` : ''}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Rank" required>
          <select className={inputCls} value={v.rank} onChange={set('rank')}>
            <option value="">Select rank</option>
            {RANKS.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </Field>
        <Field label="Vessel" required>
          <select className={inputCls} value={v.vesselId} onChange={set('vesselId')}>
            <option value="">{vessels.length ? 'Select vessel' : 'No vessels assigned to you'}</option>
            {vessels.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name}{x.imo ? ` (IMO ${x.imo})` : ''}
              </option>
            ))}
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
