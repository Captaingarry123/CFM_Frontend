/**
 * DataTable — the one compact table for every portal.
 *
 * WHY: Ganesh's rule: tables are small and look the same everywhere. Rows are
 * 34px with 12px text, a light grey header, navy text on white, and the
 * standard <Pagination> underneath. Portals previously drew tables by hand
 * with their own padding and colours.
 *
 * Note on `!` classes (e.g. `!px-3`): older portal CSS resets padding and margin on
 * every element inside the portal (`.crewing-co-portal * { padding: 0 }`) and loads
 * after Tailwind, so shared UI components mark spacing as important. The same goes for
 * colours: portals with a dark theme paint every table cell on the page dark. Remove
 * the `!` once those rules are gone.
 *
 * Props:
 *   columns   [{ key, label, render?(row), align?: 'left'|'right'|'center', width? }]
 *   rows      array of objects
 *   rowKey    (row) => unique key (default row._id || row.id || index)
 *   onRowClick  optional
 *   loading, emptyMessage
 *   report    { title, subtitle? } — shows Print / PDF / Excel above the table.
 *             Exports ALL rows (the whole filtered list), on A4, same layout everywhere.
 *   paginate  true (default) for client-side paging via usePagination;
 *             false to render all rows (e.g. server-side paging with your own <Pagination>)
 */
import React from 'react';
import Pagination from './Pagination';
import usePagination from './usePagination';
import ReportActions from './report/ReportActions';

const alignClass = { left: 'text-left', right: 'text-right', center: 'text-center' };

export default function DataTable({
  columns = [],
  rows = [],
  rowKey,
  onRowClick,
  loading = false,
  emptyMessage = 'No records found',
  paginate = true,
  report,
  initialPageSize,
  className = '',
}) {
  const pager = usePagination(rows, initialPageSize);
  const visible = paginate ? pager.pageItems : rows;
  const keyOf = (row, i) => (rowKey ? rowKey(row) : row?._id || row?.id || i);

  return (
    <div className={`overflow-hidden rounded-[var(--dx-radius)] border border-dx-border bg-dx-surface ${className}`}>
      {report ? (
        <div className="flex items-center justify-end border-b border-dx-border !px-3 !py-2">
          <ReportActions title={report.title} subtitle={report.subtitle} columns={columns} rows={rows} />
        </div>
      ) : null}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse !text-[length:var(--dx-table-font-size)] !text-dx-text">
          <thead className="bg-dx-surface-2">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  style={col.width ? { width: col.width } : undefined}
                  className={`whitespace-nowrap border-b border-dx-border !bg-dx-surface-2 !px-[var(--dx-table-cell-x)] !py-[var(--dx-table-cell-y)] font-semibold uppercase tracking-wide !text-[11px] !text-dx-muted ${alignClass[col.align] || 'text-left'}`}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={columns.length} className="!bg-transparent !px-3 !py-6 text-center !text-dx-muted">
                  Loading…
                </td>
              </tr>
            ) : visible.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="!bg-transparent !px-3 !py-6 text-center !text-dx-muted">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              visible.map((row, i) => (
                <tr
                  key={keyOf(row, i)}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={`h-[var(--dx-table-row-height)] border-b border-dx-border last:border-b-0 !bg-dx-surface hover:!bg-dx-surface-2 ${onRowClick ? 'cursor-pointer' : ''}`}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`!bg-transparent !px-[var(--dx-table-cell-x)] !py-[var(--dx-table-cell-y)] !text-dx-text ${alignClass[col.align] || 'text-left'}`}
                    >
                      {col.render ? col.render(row) : row?.[col.key] ?? '—'}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {paginate && rows.length > 0 ? (
        <Pagination
          page={pager.page}
          pageSize={pager.pageSize}
          total={pager.total}
          onPageChange={pager.setPage}
          onPageSizeChange={pager.setPageSize}
        />
      ) : null}
    </div>
  );
}
