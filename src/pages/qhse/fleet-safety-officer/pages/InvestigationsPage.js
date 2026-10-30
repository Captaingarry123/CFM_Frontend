import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import { demoData } from '../shared/data/demoData'

const columns = [
  { key: 'ref', label: 'Ref' },
  { key: 'incident', label: 'Incident' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'method', label: 'Method' },
  { key: 'rootCause', label: 'Root Cause' },
  { key: 'submitted', label: 'Submitted' },
  { key: 'status', label: 'Status' },
]

function InvestigationsPage() {
  return (
    <>
      <PageHeader
        title="Investigation Reports"
        subtitle="Investigations the Safety Manager appoints you to lead — open them from your Live Inbox"
      />
      <DataTable columns={columns} rows={demoData.tables['s-investigations'][0]} emptyText="No investigations assigned to you" />
    </>
  )
}

export default InvestigationsPage
