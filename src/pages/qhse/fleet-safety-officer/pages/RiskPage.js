import { useState } from 'react'
import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import DemoCell from '../components/DemoCell'
import RegisterRecordDetails from '../components/RegisterRecordDetails'
import { useForms } from '../stores/FormContext'
import { demoData } from '../shared/mocks/demoData'
import { useRequestStore } from '../shared/services/requestService'
import { useRiskStore } from '../shared/services/riskService'
import { roleLabels, workflows } from '../shared/constants/workflows'

const columns = [
  { key: 'id', label: 'RA ID', render: ({ id, progress }) => <><strong>{id}</strong>{progress && <div><DemoCell value={progress} /></div>}</> },
  { key: 'vessel', label: 'Vessel' },
  { key: 'task', label: 'Task' },
  { key: 'ls', label: 'L × S' },
  { key: 'score', label: 'Score' },
  { key: 'stage', label: 'Stage' },
]
const earlier = demoData.tables['s-risk'][0].find(({ id }) => id === 'RA-007')
const passed = [{ text: 'Passed', badge: 'green' }]
const workflow = workflows['WF-RA']

// Risk assessments and JSAs: the FSO does the completeness check before
// technical review (Step 3, SLA 24h).
function RiskPage() {
  const { openForm } = useForms()
  const showRequest = useRequestStore((state) => state.showRequest)
  const records = useRiskStore((state) => state.records)
  const [historical, setHistorical] = useState(null)
  const rows = records.map((record) => {
    const { id, vessel, step, status, values } = record
    const [role, action] = workflow.steps[step]
    const canCheck = step === 2
    return {
      id, vessel, task: values.task, ls: values.likelihoodSeverity,
      score: [{ text: values.initialScore, badge: 'red' }],
      progress: [
        { text: status === 'Returned' ? 'Returned' : `Step ${step + 1}/${workflow.steps.length}`, badge: status === 'Returned' ? 'gold' : 'blue' },
        { text: `${action} · ${roleLabels[role]}`, muted: true },
      ],
      stage: [canCheck ? { text: 'Check overdue 2h', badge: 'red' } : status === 'Returned'
        ? { text: 'Returned to vessel', badge: 'gold' } : { text: `With ${roleLabels[role]}`, badge: 'blue' }],
      live: true, canCheck, passed: step >= 3,
    }
  })
  const tableColumns = [...columns, {
    key: 'action', label: 'Action',
    render: (row) => row.canCheck
      ? <button type="button" className="btn btn--primary btn--sm" onClick={() => openForm('f-ra-check', row.id)}>Check</button>
      : (
        <div className="flex flex-wrap items-center gap-2">
          {(row.passed || !row.live) && <DemoCell value={passed} />}
          <button type="button" className="btn btn--sm" aria-label={`View ${row.id}`}
            onClick={() => row.live ? showRequest(row.id) : setHistorical(row)}>View</button>
        </div>
      ),
  }]
  return (
    <>
      <PageHeader
        title="Risk Assessments & JSA"
        subtitle="Completeness check before technical review (Step 3, SLA 24h)"
      />
      <DataTable tableId="tbl-ra" columns={tableColumns} rows={[...rows, earlier]} paginate={false} emptyText="No risk assessments to check" />
      {historical && <RegisterRecordDetails row={{ ...historical, ref: historical.id }} columns={columns} historical onClose={() => setHistorical(null)} />}
    </>
  )
}

export default RiskPage
