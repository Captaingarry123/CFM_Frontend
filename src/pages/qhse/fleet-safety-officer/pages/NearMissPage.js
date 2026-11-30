import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import { useForms } from '../stores/FormContext'
import { demoData } from '../shared/data/demoData'

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'date', label: 'Date' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'category', label: 'Category' },
  { key: 'potential', label: 'Potential' },
  { key: 'reportedBy', label: 'Reported By' },
  { key: 'description', label: 'Description' },
  { key: 'status', label: 'Status' },
  { key: 'action', label: 'Action' },
]

// Near misses the FSO classifies for potential severity and trend (Step 3, SLA 48h).
function NearMissPage() {
  const { openForm } = useForms()
  return (
    <>
      <PageHeader
        title="Near Misses"
        subtitle="Classify potential and trend (Step 3, SLA 48h)"
      >
        <button type="button" className="btn btn--primary"
          onClick={() => openForm('f-nm')}>
          <i className="fa-solid fa-plus" /> Near Miss
        </button>
      </PageHeader>
      <DataTable columns={columns} rows={demoData.tables['s-near-miss'][0]} emptyText="No near misses to classify" />
    </>
  )
}

export default NearMissPage
