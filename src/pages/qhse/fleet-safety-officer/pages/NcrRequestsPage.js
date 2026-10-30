import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import { useForms } from '../stores/FormContext'
import { demoData } from '../shared/data/demoData'

const columns = [
  { key: 'ref', label: 'Ref' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'ism', label: 'ISM' },
  { key: 'source', label: 'Source' },
  { key: 'evidence', label: 'Evidence' },
  { key: 'proposed', label: 'Proposed' },
  { key: 'status', label: 'Status' },
]

function NcrRequestsPage() {
  const { openForm } = useForms()
  return (
    <>
      <PageHeader
        title="NCR Requests"
        subtitle="Request an NCR — the QHSE Manager raises it in the NCR register"
      >
        <button type="button" className="btn btn--primary"
          onClick={() => openForm('f-ncr-req')}>
          <i className="fa-solid fa-plus" /> NCR Request
        </button>
      </PageHeader>
      <DataTable columns={columns} rows={demoData.tables['s-ncr'][0]} emptyText="No NCR requests" />
    </>
  )
}

export default NcrRequestsPage
