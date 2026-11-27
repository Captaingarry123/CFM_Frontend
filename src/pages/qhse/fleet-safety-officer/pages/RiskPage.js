import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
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

function RiskPage() {
  return (
    <>
      <PageHeader
        title="Risk Assessments & JSA"
        subtitle="Completeness check before technical review (Step 3, SLA 24h)"
      />
      <DataTable columns={columns} rows={demoData.tables['s-risk'][0]} emptyText="No risk assessments to check" />
    </>
  )
}

export default RiskPage
