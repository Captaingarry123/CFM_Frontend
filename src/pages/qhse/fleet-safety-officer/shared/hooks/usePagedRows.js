import { useEffect, useState } from 'react'
import { useRecordView } from '../../stores/RecordViewContext'

function rowIdentity(row, index) {
  if (row && typeof row === 'object' && row.$$typeof) return String(row.key ?? index)
  if (row && typeof row === 'object') return String(row.id ?? row.ref ?? row.key ?? index)
  return String(index)
}

// Slice a record list into pages. Resets to page 1 when the list or page size changes.
export function usePagedRows(rows = []) {
  const { pageSize } = useRecordView()
  const [page, setPage] = useState(1)
  const identity = rows.map(rowIdentity).join('|')

  useEffect(() => {
    setPage(1)
  }, [pageSize, identity])

  const total = rows.length
  const pageCount = Math.max(1, Math.ceil(total / pageSize) || 1)
  const current = Math.min(page, pageCount)
  const start = total === 0 ? 0 : (current - 1) * pageSize
  const slice = rows.slice(start, start + pageSize)

  return {
    page: current,
    pageCount,
    slice,
    setPage,
    total,
    from: total === 0 ? 0 : start + 1,
    to: Math.min(start + pageSize, total),
  }
}
