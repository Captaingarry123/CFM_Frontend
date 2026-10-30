import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import { demoData } from '../shared/data/demoData'

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'type', label: 'Type' },
  { key: 'inspector', label: 'Inspector' },
  { key: 'date', label: 'Date' },
  { key: 'port', label: 'Port' },
  { key: 'findings', label: 'Findings' },
  { key: 'major', label: 'Major' },
  { key: 'status', label: 'Status' },
  { key: 'action', label: 'Action' },
]

// Only inspections the Safety Manager appoints the FSO to appear here.
function InspectionsPage() {
  return (
    <>
      <PageHeader
        title="Safety Inspections"
        subtitle="Inspections the Safety Manager appoints you to — report within 7 days of the visit"
      />
      <DataTable columns={columns} rows={demoData.tables['s-inspections'][0]} emptyText="No inspections assigned to you" />
    </>
  )
}

export default InspectionsPage
