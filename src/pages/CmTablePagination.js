import React, {
  createContext,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

export const CM_TABLE_PAGE_SIZE = 10;

/** String key; changes reset every wrapped table to page 1 and re-scan tbody rows. */
export const CmPagerContext = createContext('');

function buildPageList(current, total) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages = new Set([1, total, current, current - 1, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out = [];
  let prev = 0;
  sorted.forEach((p) => {
    if (prev && p - prev > 1) out.push('…');
    out.push(p);
    prev = p;
  });
  return out;
}

export function CmTableWrap({ children, pageSize = CM_TABLE_PAGE_SIZE }) {
  const resetKey = useContext(CmPagerContext);
  const wrapRef = useRef(null);
  const [page, setPage] = useState(1);
  const [rowCount, setRowCount] = useState(0);

  useLayoutEffect(() => {
    setPage(1);
  }, [resetKey]);

  useLayoutEffect(() => {
    const unit = wrapRef.current;
    if (!unit) return undefined;
    const table = unit.querySelector(':scope > table');
    if (!table) {
      setRowCount(0);
      return undefined;
    }
    const tbody = table.querySelector('tbody');
    if (!tbody) {
      setRowCount(0);
      return undefined;
    }
    const rows = Array.from(tbody.querySelectorAll(':scope > tr')).filter((tr) =>
      Array.from(tr.children).some((cell) => cell.tagName === 'TD')
    );
    const n = rows.length;
    setRowCount(n);
    const pages = Math.max(1, Math.ceil(n / pageSize) || 1);
    const clamped = Math.min(Math.max(1, page), pages);
    if (clamped !== page) {
      setPage(clamped);
      return undefined;
    }
    const start = (clamped - 1) * pageSize;
    const end = start + pageSize;
    rows.forEach((tr, i) => {
      tr.style.display = i >= start && i < end ? '' : 'none';
    });
    return () => {
      rows.forEach((tr) => {
        tr.style.display = '';
      });
    };
  }, [resetKey, page, pageSize]);

  const totalPages = Math.max(1, Math.ceil(rowCount / pageSize) || 1);
  const startIdx = rowCount === 0 ? 0 : (page - 1) * pageSize + 1;
  const endIdx = rowCount === 0 ? 0 : Math.min(page * pageSize, rowCount);
  const pageButtons = useMemo(() => buildPageList(page, totalPages), [page, totalPages]);

  return (
    <div className="cm-table-pager-unit" ref={wrapRef}>
      {children}
      {rowCount > 0 && (
        <div className="cm-table-pagination">
          <span className="cm-tp-meta">
            {totalPages > 1
              ? `Showing ${startIdx}–${endIdx} of ${rowCount}`
              : `${rowCount} row${rowCount === 1 ? '' : 's'}`}
          </span>
          {totalPages > 1 && (
            <div className="cm-tp-btns">
              <button
                type="button"
                className="tbtn"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Prev
              </button>
              {pageButtons.map((p, i) =>
                p === '…' ? (
                  <span key={`cm-tp-gap-${i}`} className="cm-tp-ellipsis">
                    …
                  </span>
                ) : (
                  <button
                    type="button"
                    key={p}
                    className={`tbtn${p === page ? ' pri' : ''}`}
                    onClick={() => setPage(p)}
                  >
                    {p}
                  </button>
                )
              )}
              <button
                type="button"
                className="tbtn"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
