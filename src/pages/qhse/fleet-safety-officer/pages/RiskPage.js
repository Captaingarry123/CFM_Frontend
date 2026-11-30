import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import { useForms } from '../stores/FormContext'
import { demoData } from '../shared/data/demoData'

const columns = [
  { key: 'id', label: 'RA ID' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'task', label: 'Task' },
  { key: 'ls', label: 'L × S' },
  { key: 'score', label: 'Score' },
  { key: 'stage', label: 'Stage' },
  { key: 'action', label: 'Action' },
]

// Risk assessments and JSAs: the FSO does the completeness check before
// technical review (Step 3, SLA 24h).
function RiskPage() {
  const { openForm } = useForms()
  return (
    <>
      <PageHeader
        title="Risk Assessments & JSA"
        subtitle="Completeness check before technical review (Step 3, SLA 24h)"
      >
        <button type="button" className="btn"
          onClick={() => openForm('f-jsa')}>
          <i className="fa-solid fa-plus" /> JSA
        </button>
        <button type="button" className="btn btn--primary"
          onClick={() => openForm('f-ra')}>
          <i className="fa-solid fa-plus" /> Risk Assessment
        </button>
      </PageHeader>
      <DataTable columns={columns} rows={demoData.tables['s-risk'][0]} emptyText="No risk assessments to check" />
    </>
  )
}

export default RiskPage
