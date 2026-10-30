import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import { useForms } from '../stores/FormContext'
import { demoData } from '../shared/data/demoData'

const columns = [
  { key: 'capa', label: 'CAPA' },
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
      <DataTable columns={columns} rows={demoData.tables['s-capa'][0]} emptyText="No CAPA waiting for verification" />
    </>
  )
}

export default CapaPage
