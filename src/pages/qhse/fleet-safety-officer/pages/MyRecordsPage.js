import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import { demoData } from '../shared/data/demoData'

const columns = [
  { key: 'ref', label: 'Ref' },
  { key: 'record', label: 'Record' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'created', label: 'Created' },
  { key: 'status', label: 'Status' },
  { key: 'with', label: 'Now With' },
  { key: 'action', label: 'Action' },
]

// Everything the user created or submitted, and where it is now.
// Status, vessel and holder are segregated by the table dropdowns.
function MyRecordsPage() {
  return (
    <>
      <PageHeader
        title="My Records"
        subtitle="Everything you created or submitted, and where it is now"
      />
      <DataTable columns={columns} rows={demoData.tables['s-myrec'][0]} emptyText="You have not created any records yet" />
    </>
  )
}

export default MyRecordsPage
