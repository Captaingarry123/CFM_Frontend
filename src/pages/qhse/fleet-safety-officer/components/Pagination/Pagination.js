import PortalSelect from '../PortalSelect/PortalSelect'
import { useRecordView } from '../../stores/RecordViewContext'

function pageList(page, pageCount) {
  if (pageCount <= 5) return Array.from({ length: pageCount }, (_, index) => index + 1)
  const start = Math.max(1, Math.min(page - 2, pageCount - 4))
  return Array.from({ length: 5 }, (_, index) => start + index)
}

function Pagination({ page, pageCount, total, from, to, onPage }) {
  const { pageSize, pageSizes, setPageSize } = useRecordView()
  if (total === 0) return null
  const sizeLabel = `${pageSize} per page`
  const pages = pageList(page, pageCount)

  return (
    <div className="table-pagination">
      <span className="tp-info">
        Showing {from} to {to} of {total} entries
      </span>
      <div className="tp-pages">
        <PortalSelect
          label="Rows per page"
          value={sizeLabel}
          options={pageSizes.map((size) => `${size} per page`)}
          onChange={(value) => setPageSize(Number(value.split(' ')[0]))}
        />
        <button type="button" className="tbtn" aria-label="Previous page" disabled={page <= 1} onClick={() => onPage(page - 1)}>
          <i className="fa-solid fa-chevron-left" />
        </button>
        {pages.map((number) => (
          <button
            key={number}
            type="button"
            className={`tbtn${number === page ? ' pri' : ''}`}
            aria-current={number === page ? 'page' : undefined}
            onClick={() => onPage(number)}
          >
            {number}
          </button>
        ))}
        <button type="button" className="tbtn" aria-label="Next page" disabled={page >= pageCount} onClick={() => onPage(page + 1)}>
          <i className="fa-solid fa-chevron-right" />
        </button>
      </div>
    </div>
  )
}

export default Pagination
