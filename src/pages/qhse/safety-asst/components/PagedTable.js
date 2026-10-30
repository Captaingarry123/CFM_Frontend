import React from 'react';
import { usePagination, PaginationBar } from './PaginationBar';

/**
 * Drop-in replacement for `<div className="overflow-visible rounded-lg border border-border bg-card"><table>…</table></div>`:
 * paginates `items` with `renderRow`, no table scrollbars.
 */
export function PagedTable({
  items,
  pageSize = 8,
  headers,
  renderRow,
  emptyLabel = 'No records',
  emptyColSpan,
  label = 'entries',
  tableId,
  className = 'overflow-visible rounded-lg border border-border bg-card',
}) {
  const list = Array.isArray(items) ? items : [];
  const { slice, ...pag } = usePagination(list, pageSize);
  const cols = emptyColSpan || (headers ? headers.length : 1);

  return (
    <div className={className}>
      <table id={tableId} className="w-full border-collapse">
        {headers ? (
          <thead>
            <tr>
              {headers.map((h, i) =>
                React.isValidElement(h) ? (
                  React.cloneElement(h, { key: h.key || i })
                ) : (
                  <th key={String(h) + i} className="border-b border-border bg-card2 px-3 py-2.5 text-left text-[10.5px] font-bold uppercase tracking-[0.4px] text-text2 whitespace-nowrap">{h}</th>
                )
              )}
            </tr>
          </thead>
        ) : null}
        <tbody className="[&_tr]:border-b [&_tr]:border-[rgba(30,58,88,0.45)] [&_td]:px-3 [&_td]:py-2.5 [&_td]:align-middle">
          {list.length === 0 ? (
            <tr>
              <td colSpan={cols} className="px-3 py-4 text-center text-text2" style={{ textAlign: 'center', padding: 16 }}>
                {emptyLabel}
              </td>
            </tr>
          ) : (
            slice.map(renderRow)
          )}
        </tbody>
      </table>
      <PaginationBar {...pag} label={label} />
    </div>
  );
}
