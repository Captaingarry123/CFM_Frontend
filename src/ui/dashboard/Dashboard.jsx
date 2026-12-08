/**
 * Dashboard — the one dashboard layout for every portal.
 *
 * WHY: Ganesh's rule (5 Dec 2026): dashboards must be clean and clear in every
 * portal. Old dashboards mixed charts, tickers, cards of every size and invented
 * numbers, so a manager could not see what needed doing. Every dashboard now
 * reads top to bottom the same way:
 *
 *   1. Title row       what this dashboard is, and when the data was loaded
 *   2. Key numbers     at most 6 tiles, real values from the API only
 *   3. Needs action    what this person must do next, most urgent first
 *   4. Sections        optional; at most 2, e.g. a DataTable of recent records
 *
 * No charts unless a number alone cannot answer the question. No decoration.
 * A value that has not loaded, or does not exist, shows "—", never a guess.
 *
 * Props (DashboardPage):
 *   title, subtitle
 *   stats     [{ id, label, value, hint?, onClick? }]
 *   actions   [{ id, title, meta?, due?, severity?: 'high'|'medium'|'low', onClick? }]
 *   actionsTitle   default 'Needs your action'
 *   loading   shows "—" in tiles and "Loading…" in the action list
 *   updatedAt Date | string, shown as "Updated 05 Dec 2026, 09:14"
 *   children  sections, wrap each one in <DashboardSection>
 *
 * Spacing uses `!` classes for the reason given in DataTable.jsx (legacy CSS reset).
 */
import React from 'react';

export const MAX_STATS = 6;

// No traffic-light colours (Ganesh, 5 Dec 2026: "no green red yellow lights,
// build like a professional"). Numbers are navy; priority is a word, and only
// High gets weight, so the eye still finds the urgent items first.
const SEVERITY = {
  high: { label: 'High', cls: 'border-dx-text text-dx-text font-semibold' },
  medium: { label: 'Medium', cls: 'border-dx-border-strong text-dx-muted' },
  low: { label: 'Low', cls: 'border-dx-border text-dx-faint' },
};
const SEVERITY_ORDER = { high: 0, medium: 1, low: 2 };

function formatUpdated(value) {
  if (!value) return '';
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function shownValue(value, loading) {
  if (loading || value === null || value === undefined || value === '') return '—';
  return typeof value === 'number' ? value.toLocaleString('en-GB') : value;
}

export function StatTile({ label, value, hint, onClick, loading }) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`flex min-w-0 flex-col rounded-[var(--dx-radius)] border border-dx-border bg-dx-surface !px-3 !py-2 text-left ${
        onClick ? 'cursor-pointer hover:border-dx-border-strong hover:bg-dx-surface-2' : ''
      }`}
    >
      <span className="truncate !text-[11px] font-semibold uppercase tracking-wide text-dx-muted">{label}</span>
      <span className="!mt-1 !text-xl font-semibold leading-tight text-dx-text">
        {shownValue(value, loading)}
      </span>
      {hint ? <span className="!mt-0.5 truncate !text-[11px] text-dx-faint">{hint}</span> : null}
    </Tag>
  );
}

export function StatRow({ stats = [], loading }) {
  if (!stats.length) return null;
  if (process.env.NODE_ENV !== 'production' && stats.length > MAX_STATS) {
    // Too many numbers is the clutter we are removing; keep the 6 that matter most.
    // eslint-disable-next-line no-console
    console.warn(`Dashboard: ${stats.length} stats given, showing the first ${MAX_STATS}.`);
  }
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
      {stats.slice(0, MAX_STATS).map((s) => (
        <StatTile key={s.id || s.label} {...s} loading={loading} />
      ))}
    </div>
  );
}

export function DashboardSection({ title, actions, children }) {
  return (
    <section className="!space-y-2">
      {title || actions ? (
        <header className="flex items-center justify-between gap-2">
          {title ? <h3 className="!text-sm font-semibold text-dx-text">{title}</h3> : <span />}
          {actions || null}
        </header>
      ) : null}
      {children}
    </section>
  );
}

export function ActionList({ title = 'Needs your action', actions = [], loading, emptyMessage = 'Nothing needs your attention.' }) {
  const sorted = [...actions].sort(
    (a, b) => (SEVERITY_ORDER[a.severity] ?? 3) - (SEVERITY_ORDER[b.severity] ?? 3)
  );
  return (
    <DashboardSection title={`${title}${!loading && actions.length ? ` (${actions.length})` : ''}`}>
      <ul className="divide-y divide-dx-border overflow-hidden rounded-[var(--dx-radius)] border border-dx-border bg-dx-surface">
        {loading ? (
          <li className="!px-3 !py-4 text-center !text-xs text-dx-muted">Loading…</li>
        ) : sorted.length === 0 ? (
          <li className="!px-3 !py-4 text-center !text-xs text-dx-muted">{emptyMessage}</li>
        ) : (
          sorted.map((a) => {
            const sev = SEVERITY[a.severity];
            const Tag = a.onClick ? 'button' : 'div';
            return (
              <li key={a.id || a.title}>
                <Tag
                  type={a.onClick ? 'button' : undefined}
                  onClick={a.onClick}
                  className={`flex w-full items-center gap-3 !px-3 !py-2 text-left ${a.onClick ? 'cursor-pointer hover:bg-dx-surface-2' : ''}`}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate !text-xs font-medium text-dx-text">{a.title}</span>
                    {a.meta ? <span className="block truncate !text-[11px] text-dx-muted">{a.meta}</span> : null}
                  </span>
                  {a.due ? <span className="shrink-0 !text-[11px] text-dx-muted">{a.due}</span> : null}
                  {sev ? (
                    <span className={`w-14 shrink-0 rounded border !px-1.5 !py-0.5 text-center !text-[10px] uppercase tracking-wide ${sev.cls}`}>
                      {sev.label}
                    </span>
                  ) : null}
                </Tag>
              </li>
            );
          })
        )}
      </ul>
    </DashboardSection>
  );
}

export default function DashboardPage({
  title,
  subtitle,
  stats = [],
  actions = [],
  actionsTitle,
  loading = false,
  updatedAt,
  children,
}) {
  const updated = formatUpdated(updatedAt);
  return (
    <section className="!space-y-4 !p-4 text-dx-text">
      <header className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="!text-base font-semibold">{title}</h2>
          {subtitle ? <p className="!text-xs text-dx-muted">{subtitle}</p> : null}
        </div>
        {updated ? <span className="!text-[11px] text-dx-faint">Updated {updated}</span> : null}
      </header>
      <StatRow stats={stats} loading={loading} />
      <ActionList title={actionsTitle} actions={actions} loading={loading} />
      {children}
    </section>
  );
}
