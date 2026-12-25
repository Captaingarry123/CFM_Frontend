/** Fields and windows of the PMS with real records, in the look of TechDexPms.css. */
import React, { useId, useMemo, useState } from 'react';
import { useTechDexPms } from '../context/TechDexPmsContext';
import TechDexModal, { ModalFooter, ModalHeader } from '../components/shared';
import { useLivePms } from './livePms';
import { DEPARTMENTS, equipmentOf, PRIORITIES } from './liveRules';

/** One question. `children` is a function that gets the id for its input. */
export function Ask({ label, need, full, hint, children }) {
  const id = useId();
  return (
    <div className={`fg${full ? ' full' : ''}`}>
      <label htmlFor={id}>{label}{need ? <span className="req"> *</span> : null}</label>
      {children(id)}
      {hint ? <small style={{ color: 'var(--text2)', fontSize: 11 }}>{hint}</small> : null}
    </div>
  );
}

/** Fields bound to one object of answers: `form.text('title', 'What to do', { need: true })`. */
export function useAnswers(start) {
  const [v, setV] = useState(start);
  const set = (key, value) => setV((all) => ({ ...all, [key]: value }));
  const field = (key, label, { need, full, hint, ...input } = {}, Tag = 'input') => (
    <Ask key={key} label={label} need={need} full={full} hint={hint}>
      {(id) => <Tag id={id} value={v[key]} onChange={(e) => set(key, e.target.value)} {...input} />}
    </Ask>
  );
  return {
    v, set,
    text: (key, label, o) => field(key, label, o),
    area: (key, label, o) => field(key, label, { rows: 3, full: true, ...o }, 'textarea'),
    date: (key, label, o) => field(key, label, { type: 'date', ...o }),
    number: (key, label, o) => field(key, label, { type: 'number', min: 0, step: 'any', inputMode: 'decimal', ...o }),
    choice: (key, label, options, { need, full, hint, ...input } = {}) => (
      <Ask key={key} label={label} need={need} full={full} hint={hint}>
        {(id) => (
          <select id={id} value={v[key]} onChange={(e) => set(key, e.target.value)} {...input}>
            {options.map(([value, name]) => <option key={value} value={value}>{name}</option>)}
          </select>
        )}
      </Ask>
    ),
    tick: (key, label) => (
      <label key={key} className="verify-check" style={{ gridColumn: '1 / -1', cursor: 'pointer' }}>
        <input type="checkbox" style={{ width: 16, flex: 'none' }} checked={v[key]} onChange={(e) => set(key, e.target.checked)} />
        {label}
      </label>
    ),
  };
}

export const useRanks = () => useLivePms().summary.ranks.map((r) => [r.key, r.name]);
/** The choices of a job or plan that are the same everywhere. */
export function WhoAndHow({ form, departments = DEPARTMENTS }) {
  const ranks = useRanks();
  const { policy } = useLivePms().summary;
  return (
    <>
      {form.choice('department', 'Department', departments, { need: true })}
      {form.choice('roleKey', 'Done by', [['', 'Choose a rank'], ...ranks], { need: true })}
      {form.choice('priority', 'Priority', PRIORITIES, { need: true, hint: policy?.secondPersonVerifies ? 'Priority A is verified by somebody else' : '' })}
    </>
  );
}

export function FormWindow({ icon, title, children, onSubmit, busy, error, action, ready = true, tone = '', maxWidth }) {
  const { open } = useLivePms();
  const close = () => !busy && open(null);
  return (
    <TechDexModal open onClose={close} maxWidth={maxWidth}>
      <form onSubmit={(e) => { e.preventDefault(); if (ready && !busy) onSubmit(); }}>
        <ModalHeader icon={icon} title={title} onClose={close} />
        <div className="modal-b"><div className="fgrid">{children}</div></div>
        <Problem text={error} />
        <ModalFooter>
          <button type="button" className="btn-line" onClick={close} disabled={busy}>Cancel</button>
          <button type="submit" className={`btn-ok ${tone}`} disabled={!ready || busy} style={{ opacity: !ready || busy ? 0.5 : 1 }}>{busy ? 'Saving…' : action}</button>
        </ModalFooter>
      </form>
    </TechDexModal>
  );
}

export function Problem({ text }) {
  return text ? (
    <div role="alert" className="alertbox ab-warn" style={{ margin: 12, color: 'var(--rd)' }}>
      <i className="fa-solid fa-circle-exclamation" aria-hidden /> <div>{text}</div>
    </div>
  ) : null;
}

export const Info = ({ children }) => (
  <div className="alertbox ab-info">
    <i className="fa-solid fa-circle-info" aria-hidden /> <div>{children}</div>
  </div>
);

const MATCHES = 8;
/** Finds a piece of equipment by code or name, of the ship first and then of the catalogue. */
export function EquipmentPicker({ value, onChange }) {
  const { equipment } = useLivePms();
  const { sfiIndexes } = useTechDexPms();
  const [search, setSearch] = useState('');
  const matches = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (q.length < 2) return [];
    const has = (e) => `${e.code} ${e.name}`.toLowerCase().includes(q);
    const own = equipment.filter((e) => e.status === 'active' && has(e)).slice(0, MATCHES);
    const rest = sfiIndexes.sfiIndex.filter((e) => String(e.code).includes('.') && has(e) && !own.some((o) => o.code === e.code && o.name === e.name));
    return [...own, ...rest].slice(0, MATCHES).map((e) => equipmentOf({ level: 'I', code: e.code, name: e.name }, equipment));
  }, [search, equipment, sfiIndexes]);

  if (value) {
    return (
      <Ask label="Equipment" need full>
        {(id) => (
          <div id={id} className="equip-context">
            {value.label}
            <button type="button" className="ec-clear" style={{ border: 'none', background: 'none' }} onClick={() => onChange(null)}>Change</button>
          </div>
        )}
      </Ask>
    );
  }
  return (
    <Ask label="Equipment" need full hint="Type part of its name or code">
      {(id) => (
        <>
          <input id={id} value={search} onChange={(e) => setSearch(e.target.value)} autoComplete="off" />
          {matches.map((m) => (
            <button key={m.label} type="button" className="act-btn" style={{ textAlign: 'left', whiteSpace: 'normal' }} onClick={() => onChange(m)}>
              {m.label}{m.own ? '' : ' (from the catalogue)'}
            </button>
          ))}
          {search.trim().length > 1 && !matches.length ? <small>Nothing found. Add the equipment first.</small> : null}
        </>
      )}
    </Ask>
  );
}
