/**
 * Select — the one dropdown for forms and filters.
 *
 * WHY: Ganesh's rule: dropdowns look and behave the same in every portal.
 * This is a native <select> (keyboard, mobile and screen-reader support come
 * free) styled by src/ui/base.css. Use it instead of custom dropdown
 * components for single choices. For searchable lists, use PortalStyledSelect
 * until a searchable variant is added here.
 *
 * Props: label?, value, onChange(value), options [{ value, label }] or strings,
 *        placeholder?, disabled?, id?, ariaLabel? (where the label is elsewhere, as in a table)
 */
import React, { useId } from 'react';

export default function Select({ label, value, onChange, options = [], placeholder, disabled, id, ariaLabel, className = '' }) {
  const autoId = useId();
  const selectId = id || autoId;
  const normalized = options.map((o) => (typeof o === 'object' ? o : { value: o, label: String(o) }));
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label ? (
        <label htmlFor={selectId} className="!text-xs font-medium text-dx-muted">
          {label}
        </label>
      ) : null}
      <select id={selectId} aria-label={ariaLabel} value={value ?? ''} onChange={(e) => onChange?.(e.target.value)} disabled={disabled}>
        {placeholder ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {normalized.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
