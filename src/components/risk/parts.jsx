/**
 * Building blocks for the Risk & Compliance screens: header, card, figures,
 * badge, bars, searchable table, dialog.
 *
 * WHY: this is the only file in the feature that decides how things look. The
 * screens describe content only, so the styling pass planned for later changes
 * this one file and not thirty screens. Colours come from the design tokens.
 *
 * `!` classes are needed because the older portal CSS resets padding and margin
 * on every element (see src/ui/DataTable.jsx).
 */
import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { DataTable } from '../../ui';
import { cellText } from '../../ui/report/reportExport';

const TONE_TEXT = {
  brand: 'text-dx-brand',
  success: 'text-dx-success',
  warning: 'text-dx-warning',
  danger: 'text-dx-danger',
};
const toneClass = (tone) => TONE_TEXT[tone] || 'text-dx-text';

const BUTTON =
  'inline-flex items-center gap-1.5 whitespace-nowrap rounded-[var(--dx-radius-sm)] border !text-xs font-medium disabled:cursor-not-allowed disabled:opacity-40';

export function Button({ icon, primary = false, small = false, children, ...props }) {
  const look = primary
    ? 'border-dx-brand bg-dx-brand text-white hover:bg-dx-brand-dark'
    : 'border-dx-border-strong bg-dx-surface text-dx-text hover:bg-dx-surface-2';
  return (
    <button type="button" className={`${BUTTON} ${look} ${small ? 'h-7 !px-2' : 'h-8 !px-3'}`} {...props}>
      {icon ? <i className={`fa-solid ${icon}`} aria-hidden="true" /> : null}
      {children}
    </button>
  );
}

export function LinkButton({ children, ...props }) {
  return (
    <button type="button" className="text-left font-semibold text-dx-brand hover:underline" {...props}>
      {children}
    </button>
  );
}

export function Badge({ tone, children }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-full border border-current !px-2 !text-[11px] font-semibold ${tone ? toneClass(tone) : 'text-dx-muted'}`}>
      {children}
    </span>
  );
}

export function Emphasis({ tone, children }) {
  return <strong className={toneClass(tone)}>{children}</strong>;
}

/** Page wrapper. `children` after the header are the cards of the screen. */
export function Screen({ title, subtitle, actions, children }) {
  return (
    <section className="!space-y-4 !p-4 text-dx-text">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="!text-base font-semibold">{title}</h2>
          {subtitle ? <p className="!text-xs text-dx-muted">{subtitle}</p> : null}
        </div>
        {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
      </header>
      {children}
    </section>
  );
}

export function Card({ title, icon, actions, children }) {
  return (
    <section className="rounded-[var(--dx-radius)] border border-dx-border bg-dx-surface !p-4">
      {title ? (
        <div className="!mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="!text-sm font-semibold">
            {icon ? <i className={`fa-solid ${icon} !mr-2`} aria-hidden="true" /> : null}
            {title}
          </h3>
          {actions}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export const TwoColumns = ({ children }) => <div className="grid gap-4 xl:grid-cols-2">{children}</div>;
export const Note = ({ children }) => <p className="!text-xs text-dx-muted">{children}</p>;
export const Paragraph = ({ children }) => <p className="!text-[13px]">{children}</p>;
export const ButtonRow = ({ children }) => <div className="flex flex-wrap items-center gap-2">{children}</div>;
export const Stack = ({ children }) => <div className="!space-y-4">{children}</div>;

export function Notice({ tone = 'brand', children }) {
  return (
    <div className="rounded-[var(--dx-radius-sm)] border border-dx-border bg-dx-surface-2 !px-3 !py-2 !text-xs">
      <i className={`fa-solid fa-circle-info !mr-2 ${toneClass(tone)}`} aria-hidden="true" />
      {children}
    </div>
  );
}

export function BulletList({ items }) {
  return (
    <ul className="list-disc !space-y-1 !pl-5 !text-[13px]">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** Headline figures. A figure with `onOpen` is a shortcut to the screen behind it. */
export function Figures({ items, columns = 6 }) {
  const wide = columns === 4 ? 'lg:grid-cols-4' : 'md:grid-cols-3 xl:grid-cols-6';
  return (
    <div className={`grid grid-cols-2 gap-3 ${wide}`}>
      {items.map(({ label, value, detail, tone, onOpen }) => {
        const Tile = onOpen ? 'button' : 'div';
        return (
          <Tile
            key={label}
            {...(onOpen ? { type: 'button', onClick: onOpen } : {})}
            className={`rounded-[var(--dx-radius)] border border-dx-border bg-dx-surface !p-3 text-left ${onOpen ? 'hover:bg-dx-surface-2' : ''}`}
          >
            <div className="!text-[11px] font-medium text-dx-muted">{label}</div>
            <div className={`!text-xl font-semibold ${toneClass(tone)}`}>{value}</div>
            {detail ? <div className="!text-[11px] text-dx-muted">{detail}</div> : null}
          </Tile>
        );
      })}
    </div>
  );
}

/** Label and value pairs. Empty values are left out so a record shows only what is known. */
export function FieldList({ fields }) {
  const known = fields.filter(([, value]) => value !== null && value !== undefined && value !== '');
  return (
    <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
      {known.map(([label, value]) => (
        <div key={label}>
          <dt className="!text-[11px] text-dx-muted">{label}</dt>
          <dd className="!text-[13px] font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Bars({ items, format = String }) {
  const largest = Math.max(1, ...items.map((item) => item.value));
  if (items.length === 0) return <Note>Nothing to show</Note>;
  return (
    <ul className="!space-y-2">
      {items.map((item) => (
        <li key={item.label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)_auto] items-center gap-3 !text-xs">
          <span>{item.label}</span>
          <Meter share={item.value / largest} />
          <strong>{format(item.value)}</strong>
        </li>
      ))}
    </ul>
  );
}

export function Meter({ share, tone }) {
  const width = `${Math.min(100, Math.max(0, share * 100))}%`;
  return (
    <span className="block h-2 min-w-[60px] overflow-hidden rounded-full bg-dx-surface-2" aria-hidden="true">
      <span className={`block h-full ${tone === 'danger' ? 'bg-dx-danger' : 'bg-dx-brand'}`} style={{ width }} />
    </span>
  );
}

/** Dated entries, oldest first: who did what and when. */
export function Timeline({ entries }) {
  return (
    <ol className="!space-y-3 border-l border-dx-border !pl-4 !text-[13px]">
      {entries.map((entry, index) => (
        // eslint-disable-next-line react/no-array-index-key -- history is append-only and has no ids
        <li key={index}>
          <strong>{entry.who}</strong> <span className="text-dx-muted">· {entry.when}</span>
          <div>{entry.text}</div>
          {entry.files?.length ? <FileNames names={entry.files} /> : null}
        </li>
      ))}
    </ol>
  );
}

export function FileNames({ names }) {
  return (
    <span className="flex flex-wrap gap-1">
      {names.map((name) => (
        <Badge key={name}>
          <i className="fa-solid fa-paperclip" aria-hidden="true" /> {name}
        </Badge>
      ))}
    </span>
  );
}

/**
 * The standard table plus a search box.
 *
 * Search looks at the text a person sees (the same text that is exported), so
 * "Overdue" or "$1,480" can be searched. Print, PDF and Excel contain the rows
 * that match, and the search is written on the report.
 */
export function RecordTable({ title, columns, rows, searchable = false, emptyMessage = 'None', ...table }) {
  const [query, setQuery] = useState('');
  const searchId = useId();
  const visible = useMemo(() => {
    const wanted = query.trim().toLowerCase();
    if (!wanted) return rows;
    const searched = columns.filter((column) => column.export !== false);
    return rows.filter((row) => searched.some((column) => cellText(column, row).toLowerCase().includes(wanted)));
  }, [columns, rows, query]);

  return (
    <div className="!space-y-2">
      {searchable ? (
        <div>
          <label htmlFor={searchId} className="sr-only">{`Search ${title}`}</label>
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search…"
            className="h-8 w-full max-w-[260px] rounded-[var(--dx-radius-sm)] border border-dx-border-strong bg-dx-surface !px-3 !text-xs"
          />
        </div>
      ) : null}
      <DataTable
        columns={columns}
        rows={visible}
        emptyMessage={query ? 'No match' : emptyMessage}
        report={{ title, subtitle: query ? `Search: ${query}` : undefined }}
        {...table}
      />
    </div>
  );
}

const FOCUSABLE = 'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]';

/** Modal window. Escape closes it, focus stays inside and returns to where it was. */
export function Dialog({ title, icon, onClose, footer, children }) {
  const panel = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const openedFrom = document.activeElement;
    panel.current?.focus();
    return () => openedFrom?.focus?.();
  }, []);

  const onKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      onClose();
    }
    if (event.key !== 'Tab') return;
    const stops = [...panel.current.querySelectorAll(FOCUSABLE)];
    const first = stops[0];
    const last = stops[stops.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-start justify-center overflow-y-auto bg-black/40 !p-4">
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- Escape and Tab must work anywhere in the window */}
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={onKeyDown}
        className="flex max-h-[calc(100vh-2rem)] w-full max-w-[900px] flex-col rounded-[var(--dx-radius)] bg-dx-surface text-dx-text outline-none"
      >
        <header className="flex items-center justify-between gap-3 border-b border-dx-border !px-4 !py-3">
          <h2 id={titleId} className="!text-sm font-semibold">
            {icon ? <i className={`fa-solid ${icon} !mr-2`} aria-hidden="true" /> : null}
            {title}
          </h2>
          <button type="button" onClick={onClose} aria-label="Close window" className="!px-2 text-dx-muted">
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto !p-4">{children}</div>
        {footer ? (
          <footer className="flex flex-wrap items-center justify-end gap-2 border-t border-dx-border !px-4 !py-3">{footer}</footer>
        ) : null}
      </div>
    </div>
  );
}
