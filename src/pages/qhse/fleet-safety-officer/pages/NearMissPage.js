import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import DemoCell from '../components/DemoCell'
import { useForms } from '../stores/FormContext'
import { useNearMissStore } from '../shared/services/nearMissService'
import { useRequestStore } from '../shared/services/requestService'
import { roleLabels, workflows } from '../shared/constants/workflows'

const columns = [
  { key: 'id', label: 'ID', render: ({ id }) => <strong>{id}</strong> },
  { key: 'date', label: 'Date' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'category', label: 'Category' },
  { key: 'potential', label: 'Potential' },
  { key: 'reportedBy', label: 'Reported By' },
  { key: 'description', label: 'Description' },
  { key: 'status', label: 'Status' },
]
const workflow = workflows['WF-NM']

// Near misses the FSO classifies for potential severity and trend (Step 3, SLA 48h).
function NearMissPage() {
  const { openForm } = useForms()
  const records = useNearMissStore((state) => state.records)
  const showRequest = useRequestStore((state) => state.showRequest)
  const rows = records.map(({ id, vessel, created, status, step, values, classification, title }) => {
    const severity = Number.parseInt(classification?.severity || values.pot, 10)
    const canClassify = status !== 'Closed' && step === 2
    const [owner, action] = workflow.steps[step]
    return {
      id, vessel, date: created, category: values.cat || '—', reportedBy: values.reportedBy, description: title,
      potential: [{ text: severity >= 4 ? 'High' : severity === 3 ? 'Medium' : 'Low', badge: severity >= 4 ? 'red' : 'gold' }],
      canClassify, classified: step >= 3,
      status: status === 'Closed' ? [{ text: 'Closed', badge: 'green' }] : id === 'NM-2026-087' && canClassify
        ? [{ text: 'To classify', badge: 'gold' }] : [
          { text: `Step ${step + 1}/${workflow.steps.length}`, badge: 'blue' },
          { text: `${action} · ${roleLabels[owner]}`, muted: true },
        ],
    }
  })
  const tableColumns = [...columns, {
    key: 'action', label: 'Action',
    render: ({ id, canClassify, classified }) => canClassify
      ? <button type="button" className="btn btn--primary btn--sm" onClick={() => openForm('f-nm-classify', id)}>Classify</button>
      : <div className="flex flex-wrap items-center gap-2">
        {classified && <DemoCell value={[{ text: 'Classified', badge: 'green' }]} />}
        <button type="button" className="btn btn--sm" aria-label={`View ${id}`} onClick={() => showRequest(id)}>View</button>
      </div>,
  }]
  return (
    <>
      <PageHeader
        title="Near Misses"
        subtitle="Classify potential and trend (Step 3, SLA 48h)"
      />
      <DataTable tableId="tbl-nm" columns={tableColumns} rows={rows} paginate={false} emptyText="No near misses to classify" />
    </>
  )
}

export default NearMissPage
