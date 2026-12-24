/**
 * Pagination — the one pagination bar for every table.
 *
 * WHY: Ganesh's rule: all paginations follow one structure. Layout is always
 * "Showing X–Y of Z  |  Rows [10 v]  |  ‹ 1 … 4 5 6 … 20 ›", compact, navy on white.
 *
 * Props: page (1-based), pageSize, total, onPageChange(page),
 *        onPageSizeChange(size) (optional — hides the rows selector if omitted),
 *        totalPages (optional — for server-side paging when the API returns its own count).
 */
import React from 'react';
import { PAGE_SIZE_OPTIONS } from './usePagination';

/** Page numbers with ellipses, always showing first, last and neighbours of the current page. */
export function pageList(page, totalPages) {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
  const pages = [1];
  const from = Math.max(2, page - 1);
  const to = Math.min(totalPages - 1, page + 1);
  if (from > 2) pages.push('…');
  for (let p = from; p <= to; p += 1) pages.push(p);
  if (to < totalPages - 1) pages.push('…');
  pages.push(totalPages);
  return pages;
}

const btn =
  'min-w-[28px] h-7 !px-2 rounded-[var(--dx-radius-sm)] border !text-xs font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed';

export default function Pagination({
  page = 1,
  pageSize = 10,
  total = 0,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = PAGE_SIZE_OPTIONS,
  totalPages: totalPagesProp,
  className = '',
}) {
  const totalPages = Math.max(1, totalPagesProp || Math.ceil(total / pageSize));
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);
  const go = (p) => {
    if (onPageChange && p >= 1 && p <= totalPages && p !== page) onPageChange(p);
  };

  return (
    <nav
      aria-label="Pagination"
      className={`flex flex-wrap items-center justify-between gap-3 border-t border-dx-border bg-dx-surface !px-3 !py-2 !text-xs !text-dx-text ${className}`}
    >
      <div className="flex items-center gap-4">
        <span className="!text-dx-muted">
          Showing <strong className="!text-dx-text">{start}</strong>–<strong className="!text-dx-text">{end}</strong> of{' '}
          <strong className="!text-dx-text">{total}</strong>
        </span>
        {onPageSizeChange ? (
          <label className="flex items-center gap-2 !text-dx-muted">
            Rows
            <select
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              aria-label="Rows per page"
              style={{ minHeight: 28, fontSize: 12 }}
            >
              {pageSizeOptions.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        ) : null}
      </div>

      <div className="flex items-center gap-1">
        <button type="button" className={`${btn} border-dx-border-strong bg-dx-surface hover:bg-dx-surface-2`} onClick={() => go(page - 1)} disabled={page <= 1} aria-label="Previous page">
          ‹
        </button>
        {pageList(page, totalPages).map((p, i) =>
          p === '…' ? (
            <span key={`gap-${i}`} className="!px-1 !text-dx-faint">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => go(p)}
              aria-current={p === page ? 'page' : undefined}
              className={`${btn} ${p === page ? 'border-dx-brand bg-dx-brand text-white' : 'border-dx-border-strong bg-dx-surface hover:bg-dx-surface-2'}`}
            >
              {p}
            </button>
          )
        )}
        <button type="button" className={`${btn} border-dx-border-strong bg-dx-surface hover:bg-dx-surface-2`} onClick={() => go(page + 1)} disabled={page >= totalPages} aria-label="Next page">
          ›
        </button>
      </div>
    </nav>
  );
}
