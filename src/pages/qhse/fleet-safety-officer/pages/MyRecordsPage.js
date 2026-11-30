import { useState } from 'react'
import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import { demoData } from '../shared/data/demoData'
import { cellText } from '../shared/data/cellText'

const columns = [
  { key: 'ref', label: 'Ref' },
  { key: 'record', label: 'Record' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'created', label: 'Created' },
  { key: 'status', label: 'Status' },
  { key: 'with', label: 'Now With' },
  { key: 'action', label: 'Action' },
]

// Status values follow the standard record statuses in the Escalation Matrix glossary.
const statuses = ['All', 'Draft', 'Submitted', 'Returned', 'Approved']

// Everything the user created or submitted, and where it is now.
function MyRecordsPage() {
  const [status, setStatus] = useState('All')
  const rows = demoData.tables['s-myrec'][0].filter((row) =>
    status === 'All' ? true : cellText(row.status).toLowerCase().includes(status.toLowerCase()),
  )

  return (
    <>
      <PageHeader
        title="My Records"
        subtitle="Everything you created or submitted, and where it is now"
      >
        <select
          className="select"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          {statuses.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </PageHeader>

      <DataTable columns={columns} rows={rows} emptyText="You have not created any records yet" />
    </>
  )
}

export default MyRecordsPage
