import { useState } from 'react'
import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import DemoCell from '../components/DemoCell'
import RegisterRecordDetails from '../components/RegisterRecordDetails'
import { demoData } from '../shared/mocks/demoData'
import { observationSeed } from '../shared/mocks/observationSeed'
import { useRequestStore } from '../shared/services/requestService'

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'date', label: 'Date' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'category', label: 'Category' },
  { key: 'type', label: 'Type' },
  { key: 'observer', label: 'Observer' },
  { key: 'description', label: 'Description' },
  { key: 'actionTaken', label: 'Action Taken' },
]

const workflowRow = {
  id: observationSeed.id, date: observationSeed.created, vessel: observationSeed.vessel,
  category: '—', type: [{ text: 'Unsafe', badge: 'red' }], observer: '—',
  description: observationSeed.values.desc.slice(0, 39) + '…', actionTaken: '—',
}

function ObservationsPage() {
  const [historical, setHistorical] = useState(null)
  const showRequest = useRequestStore((state) => state.showRequest)
  const tableColumns = [
    { ...columns[0], render: ({ id }) => id === workflowRow.id ? (
      <><strong>{id}</strong><DemoCell value={[
        { text: 'Step 1/2', badge: 'blue' },
        { text: 'Report safety observation · Vessel Safety Officer', muted: true },
      ]} /></>
    ) : id },
    ...columns.slice(1),
    {
      key: 'action', label: 'Action',
      render: (row) => (
        <button type="button" className="btn btn--sm" aria-label={`View ${row.id}`}
          onClick={() => row.id === workflowRow.id ? showRequest(row.id) : setHistorical(row)}>View</button>
      ),
    },
  ]
  return (
    <>
      <PageHeader title="Safety Observations" subtitle="Behaviour-based safety register" />
      <DataTable tableId="tbl-obs" columns={tableColumns} rows={[workflowRow, ...demoData.tables['s-observations'][0]]}
        paginate={false} emptyText="No observations recorded" />
      {historical && <RegisterRecordDetails row={{ ...historical, ref: historical.id }} columns={columns} historical onClose={() => setHistorical(null)} />}
    </>
  )
}

export default ObservationsPage
