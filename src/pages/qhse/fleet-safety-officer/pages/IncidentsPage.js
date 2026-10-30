import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import { useForms } from '../stores/FormContext'
import { demoData } from '../shared/data/demoData'

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'date', label: 'Date' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'type', label: 'Type' },
  { key: 'severity', label: 'Severity' },
  { key: 'reportedBy', label: 'Reported By' },
  { key: 'description', label: 'Description' },
  { key: 'status', label: 'Status' },
  { key: 'action', label: 'Action' },
]

// Vessel incident reports waiting for the FSO to verify and classify (Step 2, SLA 4h).
function IncidentsPage() {
  const { openForm } = useForms()
  return (
    <>
      <PageHeader
        title="Incidents"
        subtitle="Vessel reports waiting for your verification & classification (Step 2, SLA 4h)"
      >
        <button type="button" className="btn btn--primary"
          onClick={() => openForm('f-inc')}>
          <i className="fa-solid fa-plus" /> Incident Report
        </button>
      </PageHeader>
      <DataTable columns={columns} rows={demoData.tables['s-incidents'][0]} emptyText="No incidents waiting for classification" />
    </>
  )
}

export default IncidentsPage
