import { useMemo, useState } from 'react'
import DemoCell from '../../shared/data/DemoCell'
import { cellText } from '../../shared/data/cellText'
import { useRecordViewStore } from '../../stores/RecordViewContext'
import PortalSelect from '../PortalSelect/PortalSelect'
import Pagination from '../Pagination/Pagination'
import { usePagedRows } from '../../shared/hooks/usePagedRows'
import './DataTable.css'

const FILTERABLE = new Set([
  'vessel', 'status', 'type', 'severity', 'workflow', 'sla', 'with', 'now',
  'outcome', 'source', 'from', 'reportedBy', 'step', 'photos',
])

const MENU_LABEL = {
  vessel: 'Vessels',
  status: 'Statuses',
  type: 'Types',
  severity: 'Severities',
  workflow: 'Workflows',
  sla: 'SLA',
  with: 'Holders',
  now: 'Stages',
  outcome: 'Outcomes',
  source: 'Sources',
  from: 'Senders',
  reportedBy: 'Reporters',
  step: 'Steps',
  photos: 'Photos',
}

function menuValue(value) {
  if (value == null) return ''
  if (typeof value === 'string' || typeof value === 'number') return String(value).replace(/\s+/g, ' ').trim()
  if (Array.isArray(value)) {
    const primary = value.find((part) => part && part.text && !part.muted && part.bar == null)
    return String(primary?.text || cellText(value)).replace(/\s+/g, ' ').trim()
  }
  if (typeof value === 'object') {
    if (value.bar != null) return `${value.bar}%`
    return String(value.text || '').replace(/\s+/g, ' ').trim()
  }
  return ''
}

function matchesQuery(row, query) {
  const q = query.trim().toLowerCase()
  if (!q) return true
  return cellText(Object.values(row)).toLowerCase().includes(q)
}

function menusFor(columns, rows) {
  return columns
    .filter((column) => FILTERABLE.has(column.key))
    .map((column) => {
      const values = [...new Set(rows.map((row) => menuValue(row[column.key])))]
        .filter((value) => value && value.length <= 42)
        .sort((a, b) => a.localeCompare(b))
      if (values.length < 2 || values.length > 12) return null
      const noun = MENU_LABEL[column.key] || column.label
      return { key: column.key, all: `All ${noun}`, options: [`All ${noun}`, ...values] }
    })
    .filter(Boolean)
    .slice(0, 3)
}

function DataTable({ columns, rows = [], emptyText = 'No records' }) {
  const globalQuery = useRecordViewStore((state) => state.query)
  const [localQuery, setLocalQuery] = useState('')
  const [picks, setPicks] = useState({})
  const menus = useMemo(() => menusFor(columns, rows), [columns, rows])
  const filtered = useMemo(() => rows.filter((row) => {
    if (!matchesQuery(row, globalQuery)) return false
    if (!matchesQuery(row, localQuery)) return false
    return menus.every((menu) => {
      const picked = picks[menu.key]
      if (!picked || picked === menu.all) return true
      return menuValue(row[menu.key]) === picked
    })
  }), [rows, globalQuery, localQuery, picks, menus])
  const { page, pageCount, slice, setPage, total, from, to } = usePagedRows(filtered)
  const narrowed = Boolean(localQuery.trim() || globalQuery.trim() || menus.some((menu) => picks[menu.key] && picks[menu.key] !== menu.all))

  return (
    <div className="table-panel">
      <div className="fbar">
        <label className="sb2">
          <i className="fa-solid fa-search" />
          <input
            type="search"
            value={localQuery}
            placeholder="Search this table..."
            aria-label="Search this table"
            onChange={(event) => setLocalQuery(event.target.value)}
          />
        </label>
        {menus.map((menu) => (
          <PortalSelect
            key={menu.key}
            label={menu.all}
            value={picks[menu.key] || menu.all}
            options={menu.options}
            onChange={(value) => setPicks((current) => ({ ...current, [menu.key]: value }))}
          />
        ))}
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              {columns.map((column) => <th key={column.key}>{column.label}</th>)}
            </tr>
          </thead>
          <tbody>
            {slice.length === 0 ? (
              <tr>
                <td className="table__empty" colSpan={columns.length}>
                  {narrowed ? 'No records match this filter' : emptyText}
                </td>
              </tr>
            ) : slice.map((row, index) => (
              <tr key={typeof row.id === 'string' ? `${row.id}-${index}` : index}>
                {columns.map((column) => (
                  <td key={column.key}>
                    <DemoCell value={row[column.key]} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination page={page} pageCount={pageCount} total={total} from={from} to={to} onPage={setPage} />
    </div>
  )
}

export default DataTable
