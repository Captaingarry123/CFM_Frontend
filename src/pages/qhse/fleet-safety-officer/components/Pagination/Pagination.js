import { useRecordView } from '../../stores/RecordViewContext'

function pageWindow(page, pageCount) {
  const width = 5
  let start = Math.max(1, page - 2)
  let end = Math.min(pageCount, start + width - 1)
  start = Math.max(1, end - width + 1)
  const pages = []
  for (let i = start; i <= end; i += 1) pages.push(i)
  return pages
}

const buttonClass =
  'inline-flex h-7 min-w-7 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--card)] px-2 text-[11px] font-semibold text-[var(--text2)] hover:border-[var(--brand)] hover:text-[var(--brand)] disabled:cursor-not-allowed disabled:opacity-40'

// Page controls under a record table. Page-size sits here — not as a floating overlay.
export default function Pagination({ page, pageCount, total, from, to, onPage }) {
  const { pageSize, pageSizes, setPageSize } = useRecordView()
  if (!total) return null
  const pages = pageWindow(page, pageCount)

  return (
    <nav
      className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--card)] px-3 py-2"
      aria-label="Record pages"
    >
      <span className="text-[11px] text-[var(--text2)]">
        Showing {from}–{to} of {total}
      </span>
      <div className="flex items-center gap-2">
        <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text2)]">
          <span className="sr-only">Records per page</span>
          <select
            className="h-7 rounded-md border border-[var(--border)] bg-[var(--card)] px-2 text-[11px] font-semibold text-[var(--heading)]"
            value={pageSize}
            onChange={(event) => setPageSize(Number(event.target.value))}
            aria-label="Records per page"
          >
            {pageSizes.map((size) => (
              <option key={size} value={size}>
                {size} per page
              </option>
            ))}
          </select>
        </label>
        {pageCount > 1 ? (
          <>
            <button type="button" className={buttonClass} disabled={page === 1} onClick={() => onPage(page - 1)}>
              Previous
            </button>
            {pages.map((n) => (
              <button
                key={n}
                type="button"
                className={
                  n === page
                    ? 'inline-flex h-7 min-w-7 items-center justify-center rounded-md border border-[var(--brand)] bg-[var(--brand)] px-2 text-[11px] font-bold text-white'
                    : buttonClass
                }
                aria-current={n === page ? 'page' : undefined}
                onClick={() => onPage(n)}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              className={buttonClass}
              disabled={page === pageCount}
              onClick={() => onPage(page + 1)}
            >
              Next
            </button>
          </>
        ) : null}
      </div>
    </nav>
  )
}
