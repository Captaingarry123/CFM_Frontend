/**
 * Small building blocks shared by the client admin screens: form fields,
 * buttons, a side panel for create/edit forms, and the reference-data hook.
 *
 * WHY here and not in src/ui: they are specific to admin forms for now. If a
 * second portal needs the same side panel, move it to src/ui and export it.
 *
 * Colours come from tokens only (text-dx-*, bg-dx-*, border-dx-*). `!` classes
 * work around the old portal CSS reset (see the note in src/ui/DataTable.jsx).
 */
import React, { useEffect, useState } from 'react';
import { getReferenceData } from '../../services/v2/clientAdminApi';

const inputClass =
  'h-8 w-full rounded-[var(--dx-radius-sm)] border border-dx-border-strong bg-dx-surface !px-2 !text-xs !text-dx-text focus:border-dx-brand focus:outline-none';

/** Labelled input. `hint` explains a rule under the field (e.g. "Required when changing access"). */
export function Field({ label, hint, children }) {
  return (
    <label className="flex flex-col gap-1 !text-xs">
      <span className="font-medium !text-dx-muted">{label}</span>
      {children}
      {hint ? <span className="!text-dx-faint">{hint}</span> : null}
    </label>
  );
}

export function TextInput({ value, onChange, type = 'text', ...rest }) {
  return (
    <input
      type={type}
      className={inputClass}
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value)}
      {...rest}
    />
  );
}

export function TextArea({ value, onChange, rows = 2, ...rest }) {
  return (
    <textarea
      rows={rows}
      className={`${inputClass} h-auto !py-1`}
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value)}
      {...rest}
    />
  );
}

export function Button({ kind = 'primary', children, ...rest }) {
  const styles = {
    primary: 'bg-dx-brand text-white border-dx-brand hover:bg-dx-brand-dark',
    secondary: 'bg-dx-surface !text-dx-text border-dx-border-strong hover:bg-dx-surface-2',
    danger: 'bg-dx-surface !text-dx-danger border-dx-danger hover:bg-dx-surface-2',
  };
  return (
    <button
      type="button"
      className={`h-8 rounded-[var(--dx-radius-sm)] border !px-3 !text-xs font-medium disabled:opacity-50 disabled:cursor-not-allowed ${styles[kind]}`}
      {...rest}
    >
      {children}
    </button>
  );
}

/** A form panel shown beside or above a list. Closes with the X or Cancel. */
export function Panel({ title, onClose, children, footer }) {
  return (
    <section className="rounded-[var(--dx-radius)] border border-dx-border bg-dx-surface !p-4 shadow-[var(--dx-shadow-card)]">
      <header className="!mb-3 flex items-center justify-between">
        <h3 className="!text-sm font-semibold !text-dx-text">{title}</h3>
        {onClose ? (
          <button type="button" onClick={onClose} aria-label="Close" className="!text-dx-muted hover:!text-dx-text">
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        ) : null}
      </header>
      <div className="grid gap-3 sm:grid-cols-2">{children}</div>
      {footer ? <footer className="!mt-4 flex flex-wrap justify-end gap-2">{footer}</footer> : null}
    </section>
  );
}

export function ScreenHeader({ title, subtitle, children }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="!text-base font-semibold !text-dx-text">{title}</h2>
        {subtitle ? <p className="!text-xs !text-dx-muted">{subtitle}</p> : null}
      </div>
      <div className="flex flex-wrap items-end gap-2">{children}</div>
    </header>
  );
}

export function StatusBadge({ status }) {
  const tone = {
    active: 'text-dx-success border-dx-success',
    suspended: 'text-dx-danger border-dx-danger',
    laid_up: 'text-dx-warning border-dx-warning',
    sold: 'text-dx-muted border-dx-border-strong',
  }[status] || 'text-dx-muted border-dx-border-strong';
  return (
    <span className={`inline-block rounded-full border !px-2 !text-[11px] capitalize ${tone}`}>
      {String(status || '—').replace('_', ' ')}
    </span>
  );
}

// Reference data (departments, areas, roles) never changes while the app runs,
// so it is loaded once and shared by every screen.
let refCache = null;
let refPromise = null;

export function useReferenceData() {
  const [ref, setRef] = useState(refCache);
  const [error, setError] = useState(null);
  useEffect(() => {
    if (refCache) return undefined;
    let cancelled = false;
    refPromise = refPromise || getReferenceData();
    refPromise
      .then((r) => {
        refCache = r;
        if (!cancelled) setRef(r);
      })
      .catch((e) => {
        refPromise = null; // allow a retry on the next screen
        if (!cancelled) setError(e);
      });
    return () => {
      cancelled = true;
    };
  }, []);
  return { refData: ref, error };
}

/** Test helper: forget the cached reference data. */
export function resetReferenceDataCache() {
  refCache = null;
  refPromise = null;
}
