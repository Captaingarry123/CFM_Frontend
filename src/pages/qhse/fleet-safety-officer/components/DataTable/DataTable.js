import DemoCell from '../../shared/data/DemoCell'
import Pagination from '../Pagination/Pagination'
import { usePagedRows } from '../../shared/hooks/usePagedRows'
import './DataTable.css'

// Why: one table for all pages. columns = [{ key, label }], rows = array of
// objects. A cell may be text or a demo-data part list (badge, note, bar).
// Long lists are paged so the screen does not grow with every record.
function DataTable({ columns, rows = [], emptyText = 'No records' }) {
  const { page, pageCount, slice, setPage, total, from, to } = usePagedRows(rows)

  return (
    <div className="table-panel">
      <div className="table-wrap">
        <table className="table">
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
              slice.map((row, i) => (
                <tr key={typeof row.id === 'string' ? `${row.id}-${i}` : i}>
                  {columns.map((col) => (
                    <td key={col.key}>
                      <DemoCell value={row[col.key]} />
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <Pagination page={page} pageCount={pageCount} total={total} from={from} to={to} onPage={setPage} />
    </div>
  )
}

export default DataTable
