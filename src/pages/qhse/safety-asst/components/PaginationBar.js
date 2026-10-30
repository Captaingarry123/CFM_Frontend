import React, { useEffect, useState } from 'react';

/** Paginate an array; resets to page 1 when length / pageSize change. */
export function usePagination(items, pageSize = 8) {
  const list = Array.isArray(items) ? items : [];
  const [page, setPage] = useState(1);
  const total = list.length;
  const pages = Math.max(1, Math.ceil(total / pageSize) || 1);

  useEffect(() => {
    setPage(1);
  }, [total, pageSize]);

  const safePage = Math.min(Math.max(1, page), pages);
  const startIdx = (safePage - 1) * pageSize;
  const slice = list.slice(startIdx, startIdx + pageSize);
  const start = total === 0 ? 0 : startIdx + 1;
  const end = Math.min(startIdx + pageSize, total);

  return { slice, page: safePage, setPage, pages, start, end, total, pageSize };
}

/**
 * DPA-style footer: “Showing X to Y of Z” + page buttons.
 */
export function PaginationBar({ page, setPage, pages, start, end, total, label = 'entries' }) {
  if (total === 0) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-card2 px-3 py-2.5">
        <span className="text-[11.5px] text-text2">Showing 0 of 0 {label}</span>
      </div>
    );
  }

  const nums = [];
  const maxBtns = 5;
  let from = Math.max(1, page - 2);
  let to = Math.min(pages, from + maxBtns - 1);
  from = Math.max(1, to - maxBtns + 1);
  for (let i = from; i <= to; i++) nums.push(i);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-card2 px-3 py-2.5">
      <span className="text-[11.5px] text-text2">
        Showing {start} to {end} of {total} {label}
      </span>
      <div className="flex items-center gap-1" role="navigation" aria-label="Table pagination">
        <button
          type="button"
          className="inline-flex h-[30px] min-w-[30px] cursor-pointer items-center justify-center rounded-md border border-border bg-card px-2 text-xs font-semibold text-text2 hover:border-brand hover:text-brand-light disabled:cursor-default disabled:opacity-40"
          disabled={page <= 1}
          onClick={() => setPage(page - 1)}
          aria-label="Previous page"
        >
          <i className="fa-solid fa-chevron-left"></i>
        </button>
        {nums.map((n) => (
          <button
            type="button"
            key={n}
            className={n === page ? 'inline-flex h-[30px] min-w-[30px] cursor-pointer items-center justify-center rounded-md border border-brand bg-brand px-2 text-xs font-semibold text-white' : 'inline-flex h-[30px] min-w-[30px] cursor-pointer items-center justify-center rounded-md border border-border bg-card px-2 text-xs font-semibold text-text2 hover:border-brand hover:text-brand-light disabled:cursor-default disabled:opacity-40'}
            onClick={() => setPage(n)}
            aria-current={n === page ? 'page' : undefined}
          >
            {n}
          </button>
        ))}
        <button
          type="button"
          className="inline-flex h-[30px] min-w-[30px] cursor-pointer items-center justify-center rounded-md border border-border bg-card px-2 text-xs font-semibold text-text2 hover:border-brand hover:text-brand-light disabled:cursor-default disabled:opacity-40"
          disabled={page >= pages}
          onClick={() => setPage(page + 1)}
          aria-label="Next page"
        >
          <i className="fa-solid fa-chevron-right"></i>
        </button>
      </div>
    </div>
  );
}

/**
 * Table shell without H/V scroll — pageSize rows + pager.
 * `rows` is an array of <tr> elements (or null for empty).
 */
export function PaginatedTable({
  headers,
  rows,
  pageSize = 8,
  emptyColSpan,
  emptyLabel = 'No records',
  label = 'entries',
  tableId,
}) {
  const list = Array.isArray(rows) ? rows : [];
  const { slice, ...pag } = usePagination(list, pageSize);
  const cols = emptyColSpan || (Array.isArray(headers) ? headers.length : 1);

  return (
    <div className="overflow-visible rounded-lg border border-border bg-card">
      <table id={tableId} className="w-full border-collapse">
        {headers && (
          <thead>
            <tr>
              {headers.map((h) =>
                typeof h === 'string' || typeof h === 'number' ? <th key={String(h)} className="border-b border-border bg-card2 px-3 py-2.5 text-left text-[10.5px] font-bold uppercase tracking-[0.4px] text-text2 whitespace-nowrap">{h}</th> : h
              )}
            </tr>
          </thead>
        )}
        <tbody>
          {list.length === 0 ? (
            <tr>
              <td colSpan={cols} className="text-text2" style={{ textAlign: 'center', padding: 18 }}>
                {emptyLabel}
              </td>
            </tr>
          ) : (
            slice
          )}
        </tbody>
      </table>
      <PaginationBar {...pag} label={label} />
    </div>
  );
}
