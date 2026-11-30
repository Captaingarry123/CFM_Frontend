import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import { useForms } from '../stores/FormContext'
import RequestViewButton from '../components/RequestViewButton'
import { ncrRequestSeed } from '../shared/mocks/ncrRequestSeed'
import { requestWorkflowStatus, useRequestStore } from '../shared/services/requestService'
import './RegisterPage.css'

const columns = [
  { key: 'ref', label: 'Ref', render: (row) => <strong>{row.ref}</strong> },
  { key: 'vessel', label: 'Vessel' },
  { key: 'ism', label: 'ISM' },
  { key: 'source', label: 'Source' },
  { key: 'evidence', label: 'Evidence' },
  { key: 'proposed', label: 'Proposed' },
  { key: 'status', label: 'Status' },
  { key: 'action', label: 'Action', render: (row) => <RequestViewButton id={row.id} showIcon={false} /> },
]

function NcrRequestsPage() {
  const { openForm } = useForms()
  const drafts = useRequestStore((state) => state.ncrDrafts)
  const submitted = useRequestStore((state) => state.ncrRequests)
  const rows = [...drafts, ...submitted, ...ncrRequestSeed].map((record) => ({
    id: record.id, ref: record.id, vessel: record.values.vessel || '—',
    ism: record.values.ism || '—', source: record.values.src || '—',
    evidence: record.values.title || record.values.desc || '—',
    proposed: record.values.sev
      ? [{ text: record.values.sev, badge: record.values.sev === 'Major NC' ? 'red' : 'gold' }] : '—',
    status: requestWorkflowStatus(record),
  }))
  return (
    <section id="s-ncr" className="fso-register-screen">
      <PageHeader
        title="NCR Requests"
        subtitle="Request an NCR — the QHSE Manager raises it in the NCR register"
      >
        <button type="button" className="btn btn--primary"
          onClick={() => openForm('f-ncr-req')}>
          <i className="fa-solid fa-plus" /> NCR Request
        </button>
      </PageHeader>
      <DataTable tableId="tbl-ncrreq" columns={columns} rows={rows} emptyText="No NCR requests" paginate={false} />
    </section>
  )
}

export default NcrRequestsPage
