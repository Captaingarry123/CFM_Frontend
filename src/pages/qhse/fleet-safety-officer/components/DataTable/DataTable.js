import { Fragment } from 'react'
import DemoCell from '../DemoCell'
import Pagination from '../Pagination/Pagination'
import { usePagedRows } from '../../shared/hooks/usePagedRows'
import './DataTable.css'

// Why: one table for all pages. columns = [{ key, label }], rows = array of
// objects. A cell may be text or a demo-data part list (badge, note, bar).
// Long lists are paged so the screen does not grow with every record.
function DataTable({ columns, rows = [], emptyText = 'No records', paginate = true, tableId, renderDetails }) {
  const { page, pageCount, slice, setPage, total, from, to } = usePagedRows(rows)

  return (
    <div className="table-panel">
      <div className="table-wrap">
        <table id={tableId} className="table">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key}>{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {total === 0 ? (
              <tr>
                <td className="table__empty" colSpan={columns.length}>
                  {emptyText}
                </td>
              </tr>
            ) : (
              (paginate ? slice : rows).map((row, i) => {
                const details = renderDetails?.(row)
                return <Fragment key={typeof row.id === 'string' ? `${row.id}-${i}` : i}>
                <tr>
                  {columns.map((col) => (
                    <td key={col.key}>
                      {col.render ? col.render(row) : <DemoCell value={row[col.key]} />}
                    </td>
                  ))}
                </tr>
                {details && <tr className="table__detail-row"><td colSpan={columns.length}>{details}</td></tr>}
                </Fragment>
              })
            )}
          </tbody>
        </table>
      </div>
      {paginate && <Pagination page={page} pageCount={pageCount} total={total} from={from} to={to} onPage={setPage} />}
    </div>
  )
}

export default DataTable
