import { useState } from 'react'
import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import DemoCell from '../components/DemoCell'
import RegisterRecordDetails from '../components/RegisterRecordDetails'
import { useForms } from '../stores/FormContext'
import { demoData } from '../shared/mocks/demoData'
import { canClassifyIncident, historicalIncidents, incidentRole, useIncidentStore } from '../shared/services/incidentService'
import { useRequestStore } from '../shared/services/requestService'
import { roleLabels, workflows } from '../shared/constants/workflows'

const columns = [
  { key: 'id', label: 'ID', render: ({ id }) => <strong>{id}</strong> },
  { key: 'date', label: 'Date' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'type', label: 'Type' },
  { key: 'severity', label: 'Severity' },
  { key: 'reportedBy', label: 'Reported By' },
  { key: 'description', label: 'Description' },
  { key: 'status', label: 'Status' },
]
const workflow = workflows['WF-INC']
const typeTones = { Injury: 'gold', Equipment: 'purple', Navigation: 'red' }

// Vessel incident reports waiting for the FSO to verify and classify (Step 2, SLA 4h).
function IncidentsPage() {
  const { openForm } = useForms()
  const showRequest = useRequestStore((state) => state.showRequest)
  const records = useIncidentStore((state) => state.records)
  const [historical, setHistorical] = useState(null)
  const rows = records.map((record) => {
    const { id, vessel, created, step, status, values, title, classification } = record
    const sample = demoData.tables['s-incidents'][0].find((row) => row.id === id)
    const severity = Number.parseInt(classification?.actual_severity || values.sev, 10)
    const type = classification?.confirmed_type || values.type
    return {
      id, vessel, date: created, description: title, reportedBy: sample?.reportedBy || '—', live: true,
      type: [{ text: type, badge: typeTones[type] || 'blue' }],
      severity: [{ text: severity >= 4 ? 'Serious' : severity === 3 ? 'Medium' : 'Low', badge: severity >= 4 ? 'red' : severity === 3 ? 'gold' : 'blue' }],
      status: [
        { text: status === 'Returned' ? 'Returned' : `Step ${step + 1}/${workflow.steps.length}`, badge: status === 'Returned' ? 'gold' : 'blue' },
        { text: `${workflow.steps[step][1].split(' — ')[0]} · ${roleLabels[incidentRole(record)]}`, muted: true },
      ],
      canClassify: canClassifyIncident(record), classified: classification?.action === 'send',
      dpaFlag: classification?.dpaFlag,
    }
  })
  const tableColumns = [...columns, {
    key: 'action', label: 'Action',
    render: (row) => row.canClassify
      ? <button type="button" className="btn btn--primary btn--sm" onClick={() => openForm('f-inc-classify', row.id)}>Classify</button>
      : <div className="flex flex-wrap items-center gap-2">
        {(row.classified || !row.live) && <DemoCell value={[{ text: 'Classified', badge: 'green' }]} />}
        {row.dpaFlag && <DemoCell value={[{ text: 'DPA attention', badge: 'red' }]} />}
        <button type="button" className="btn btn--sm" aria-label={`View ${row.id}`}
          onClick={() => row.live ? showRequest(row.id) : setHistorical(row)}>View</button>
      </div>,
  }]
  return (
    <>
      <PageHeader
        title="Incidents"
        subtitle="Vessel reports waiting for your verification & classification (Step 2, SLA 4h)"
      />
      <DataTable tableId="tbl-inc" columns={tableColumns} rows={[...rows, ...historicalIncidents]}
        paginate={false} emptyText="No incidents waiting for classification" />
      {historical && <RegisterRecordDetails row={{ ...historical, ref: historical.id }} columns={columns} historical onClose={() => setHistorical(null)} />}
    </>
  )
}

export default IncidentsPage
