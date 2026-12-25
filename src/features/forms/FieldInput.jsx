/**
 * One form field, editable or read-only, for every field type the backend
 * supports (see the backend's src/modules/forms/fields.ts). Read-only mode is
 * what reviewers, the history print and closed records show.
 *
 * Values keep the shape the server checks: numbers as numbers, yes/no as
 * true/false, checklists as { item: 'yes' | 'no' | 'na' }, tables as row objects,
 * files as [{ fileId, name }]. onBusy(true / false): a file is on its way, so hold Send.
 */
import React from 'react';
import { Select } from '../../ui';
import { TextArea, TextInput } from '../client-admin/parts';
import FileField from '../files/FileField';
import FileLinks from '../files/FileLinks';
import { asksUtc, fromInputTime, toInputTime, utcText } from './formRules';

const CHECK = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
  { value: 'na', label: 'N/A' },
];

/** Text shown for a value in read-only mode and in printouts. */
export function valueText(field, value) {
  if (value === undefined || value === null || value === '' || (Array.isArray(value) && !value.length)) return '—';
  switch (field.type) {
    case 'yesno':
      return value ? 'Yes' : 'No';
    case 'multiselect':
      return value.join(', ');
    case 'datetime':
      return asksUtc(field) ? utcText(value) : new Date(value).toLocaleString();
    case 'number':
      return field.unit ? `${value} ${field.unit}` : String(value);
    default:
      return String(value);
  }
}

function TableInput({ field, value, onChange, readOnly }) {
  const rows = Array.isArray(value) ? value : [];
  const setCell = (i, key, v) => onChange(rows.map((r, j) => (j === i ? { ...r, [key]: v } : r)));
  const cellValue = (col, raw) => (col.type === 'number' ? (raw === '' ? '' : Number(raw)) : raw);
  return (
    <div className="overflow-x-auto rounded-[var(--dx-radius-sm)] border border-dx-border">
      <table className="w-full border-collapse !text-xs">
        <thead className="bg-dx-surface-2 text-dx-muted">
          <tr>
            {field.columns.map((c) => (
              <th key={c.key} className="!px-2 !py-1 text-left font-medium">{c.label}</th>
            ))}
            {readOnly ? null : <th className="w-8" aria-label="Remove" />}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            // eslint-disable-next-line react/no-array-index-key
            <tr key={i} className="border-t border-dx-border">
              {field.columns.map((c) => (
                <td key={c.key} className={`!px-2 !py-1 ${!readOnly && c.type === 'text' ? 'min-w-[110px]' : ''}`}>
                  {readOnly ? (
                    String(row[c.key] ?? '—')
                  ) : c.type === 'select' ? (
                    <Select ariaLabel={c.label} value={row[c.key] ?? ''} onChange={(v) => setCell(i, c.key, v)} options={[{ value: '', label: 'Choose' }, ...c.options]} />
                  ) : (
                    <TextInput
                      type={c.type === 'number' ? 'number' : c.type === 'date' ? 'date' : c.type === 'time' ? 'time' : 'text'}
                      value={row[c.key] ?? ''}
                      onChange={(v) => setCell(i, c.key, cellValue(c, v))}
                      aria-label={c.label}
                    />
                  )}
                </td>
              ))}
              {readOnly ? null : (
                <td className="!px-1 text-center">
                  <button type="button" className="text-dx-muted hover:text-dx-text" aria-label="Remove row" onClick={() => onChange(rows.filter((_, j) => j !== i))}>
                    <i className="fa-solid fa-xmark" aria-hidden="true" />
                  </button>
                </td>
              )}
            </tr>
          ))}
          {!rows.length ? (
            <tr>
              <td colSpan={field.columns.length + 1} className="!px-2 !py-2 text-dx-faint">No rows</td>
            </tr>
          ) : null}
        </tbody>
      </table>
      {readOnly ? null : (
        <button type="button" className="!m-1 !px-2 !py-1 !text-xs text-dx-brand hover:underline print:hidden" onClick={() => onChange([...rows, {}])}>
          Add row
        </button>
      )}
    </div>
  );
}

function ChecklistInput({ field, value, onChange, readOnly }) {
  const answers = value && typeof value === 'object' ? value : {};
  return (
    <table className="w-full border-collapse !text-xs">
      <tbody>
        {field.options.map((item) => (
          <tr key={item} className="border-t border-dx-border">
            <td className="!py-1 !pr-2">{item}</td>
            <td className="w-24 !py-1">
              {readOnly ? (
                CHECK.find((c) => c.value === answers[item])?.label || '—'
              ) : (
                <Select ariaLabel={item} value={answers[item] ?? ''} onChange={(v) => onChange({ ...answers, [item]: v })} options={[{ value: '', label: '—' }, ...CHECK]} />
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function FieldInput({ field, value, onChange, readOnly, onBusy }) {
  const label = (
    <span className="font-medium text-dx-muted">
      {field.label}{field.unit && !readOnly ? ` (${field.unit})` : ''}
      {field.required && !readOnly ? <span className="text-dx-text"> *</span> : null}
    </span>
  );
  const wide = ['textarea', 'table', 'checklist', 'multiselect', 'file'].includes(field.type);
  let control;
  if (field.type === 'table') control = <TableInput field={field} value={value} onChange={onChange} readOnly={readOnly} />;
  else if (field.type === 'checklist') control = <ChecklistInput field={field} value={value} onChange={onChange} readOnly={readOnly} />;
  else if (field.type === 'file' && value?.length && readOnly) control = <FileLinks files={value} />;
  else if (field.type === 'file' && !readOnly) {
    control = (
      <FileField
        aria-label={field.label}
        value={(value || []).map((x) => ({ id: x.fileId, name: x.name }))}
        onChange={(files) => onChange(files.map((x) => ({ fileId: x.id, name: x.name })))}
        onBusy={onBusy}
      />
    );
  } else if (readOnly) control = <span className="whitespace-pre-wrap text-dx-text">{valueText(field, value)}</span>;
  else if (field.type === 'textarea') control = <TextArea rows={3} value={value} onChange={onChange} aria-label={field.label} />;
  else if (field.type === 'select') {
    control = <Select value={value ?? ''} onChange={onChange} options={[{ value: '', label: 'Choose' }, ...field.options]} />;
  } else if (field.type === 'yesno') {
    control = (
      <Select
        value={value === true ? 'yes' : value === false ? 'no' : ''}
        onChange={(v) => onChange(v === '' ? undefined : v === 'yes')}
        options={[{ value: '', label: 'Choose' }, { value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }]}
      />
    );
  } else if (field.type === 'multiselect') {
    const chosen = Array.isArray(value) ? value : [];
    control = (
      <div className="flex flex-wrap gap-x-4 gap-y-1">
        {field.options.map((o) => (
          <label key={o} className="flex items-center gap-1 text-dx-text">
            <input type="checkbox" checked={chosen.includes(o)} onChange={(e) => onChange(e.target.checked ? [...chosen, o] : chosen.filter((x) => x !== o))} />
            {o}
          </label>
        ))}
      </div>
    );
  } else {
    const type = { number: 'number', date: 'date', time: 'time', datetime: 'datetime-local' }[field.type] || 'text';
    const shown = field.type === 'datetime' ? toInputTime(field, value) : value;
    control = (
      <TextInput
        type={type}
        value={shown}
        aria-label={field.label}
        onChange={(v) => {
          if (field.type === 'number') onChange(v === '' ? undefined : Number(v));
          else if (field.type === 'datetime') onChange(fromInputTime(field, v));
          else onChange(v);
        }}
      />
    );
  }
  return (
    <div className={`flex flex-col gap-1 !text-xs ${wide ? 'sm:col-span-2' : ''}`}>
      {label}
      {control}
      {field.help && !readOnly ? <span className="text-dx-faint">{field.help}</span> : null}
    </div>
  );
}
