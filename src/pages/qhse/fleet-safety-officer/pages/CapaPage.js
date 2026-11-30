import { useState } from 'react'
import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import DemoCell from '../components/DemoCell'
import RegisterRecordDetails from '../components/RegisterRecordDetails'
import { useForms } from '../stores/FormContext'
import { capaOwnerLabel, historicalCapas, useCapaStore } from '../shared/services/capaService'
import { useRequestStore } from '../shared/services/requestService'
import { workflows } from '../shared/constants/workflows'

const columns = [
  { key: 'capa', label: 'CAPA', render: ({ capa }) => <strong>{capa}</strong> },
  { key: 'source', label: 'Source' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'rootCause', label: 'Root Cause' },
  { key: 'action', label: 'Corrective action' },
  { key: 'owner', label: 'Owner' },
  { key: 'due', label: 'Due' },
  { key: 'status', label: 'Status' },
]

// The FSO checks the CAPA owner's evidence before the Safety Manager closes it
// (Step 4, SLA 7 days).
function CapaPage() {
  const { openForm } = useForms()
  const showRequest = useRequestStore((state) => state.showRequest)
  const records = useCapaStore((state) => state.records)
  const [historical, setHistorical] = useState(null)
  const steps = workflows['WF-CAPA'].steps
  const rows = records.filter(({ status }) => status !== 'Draft').map((record) => {
    const { id, values, step, status } = record
    return {
      id, ref: id, capa: id, source: values.src || '—', vessel: record.vessel,
      rootCause: values.rc || '—', action: values.act, owner: values.owner, live: true, canVerify: step === 3,
      due: values.due ? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(values.due)) : '—',
      status: [
        { text: status === 'Returned' ? 'Returned' : `Step ${step + 1}/${steps.length}`, badge: status === 'Returned' ? 'gold' : 'blue' },
        { text: `${steps[step][1]} · ${capaOwnerLabel(record)}`, muted: true },
      ],
    }
  })
  const tableColumns = [
    ...columns.slice(0, -1),
    { key: 'status', label: 'Status', render: (row) => row.canVerify
      ? <button type="button" className="btn btn--primary btn--sm" onClick={() => openForm('f-capa-verify', row.id)}>Verify evidence</button>
      : <DemoCell value={row.status} /> },
    { key: 'view', label: 'Action', render: (row) => row.canVerify ? null : (
      <button type="button" className="btn btn--sm" onClick={() => row.live ? showRequest(row.id) : setHistorical(row)}>View</button>
    ) },
  ]
  return (
    <>
      <PageHeader
        title="CAPA Verification"
        subtitle="Check owners' evidence before the Safety Manager closes (Step 4, SLA 7 days)"
      >
        <button type="button" className="btn btn--primary"
          onClick={() => openForm('m-capa')}>
          <i className="fa-solid fa-plus" /> CAPA
        </button>
      </PageHeader>
      <DataTable tableId="tbl-capa" columns={tableColumns} rows={[...rows, ...historicalCapas]} paginate={false} emptyText="No CAPA waiting for verification" />
      {historical && <RegisterRecordDetails row={{ ...historical, ref: historical.capa }} columns={columns} historical onClose={() => setHistorical(null)} />}
    </>
  )
}

export default CapaPage
