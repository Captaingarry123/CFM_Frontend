import React, { useEffect, useState } from 'react';

export const KPI_TABLE_PAGE_SIZE = 8;

/**
 * Paginated table for KPI screens. Pagination appears only when rows exceed pageSize.
 */
export default function KpiPaginatedTable({
  rows = [],
  columns = [],
  pageSize = KPI_TABLE_PAGE_SIZE,
  emptyMessage = 'No data available.',
  rowKey,
  tableClassName = 'tbl',
  colSpan,
}) {
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [rows, pageSize]);

  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize) || 1);
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;
  const visibleRows = rows.slice(start, start + pageSize);
  const showPager = rows.length > pageSize;
  const span = colSpan || columns.length || 1;
  const startIdx = rows.length === 0 ? 0 : start + 1;
  const endIdx = rows.length === 0 ? 0 : Math.min(start + pageSize, rows.length);

  const resolveKey = (row, idx) => {
    if (typeof rowKey === 'function') return rowKey(row, idx);
    if (rowKey && row?.[rowKey] != null) return String(row[rowKey]);
    return idx;
  };

  return (
    <>
      <table className={tableClassName}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key || col.label}>{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visibleRows.length ? (
            visibleRows.map((row, idx) => (
              <tr key={resolveKey(row, start + idx)}>
                {columns.map((col) => (
                  <td key={col.key || col.label} style={col.cellStyle}>
                    {typeof col.render === 'function' ? col.render(row, start + idx) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={span} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {showPager ? (
        <div className="co-table-pager">
          <div className="co-table-pager-info">
            Showing <strong>{startIdx}-{endIdx}</strong> of <strong>{rows.length}</strong>
          </div>
          <div className="co-table-pager-controls">
            <button
              type="button"
              className="co-table-pager-btn"
              disabled={safePage <= 1}
              aria-label="First page"
              onClick={() => setPage(1)}
            >
              <i className="fa-solid fa-angles-left" />
            </button>
            <button
              type="button"
              className="co-table-pager-btn"
              disabled={safePage <= 1}
              aria-label="Previous page"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <i className="fa-solid fa-chevron-left" />
            </button>
            <span className="co-table-pager-page">
              Page <strong>{safePage}</strong> / {totalPages}
            </span>
            <button
              type="button"
              className="co-table-pager-btn"
              disabled={safePage >= totalPages}
              aria-label="Next page"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              <i className="fa-solid fa-chevron-right" />
            </button>
            <button
              type="button"
              className="co-table-pager-btn"
              disabled={safePage >= totalPages}
              aria-label="Last page"
              onClick={() => setPage(totalPages)}
            >
              <i className="fa-solid fa-angles-right" />
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
