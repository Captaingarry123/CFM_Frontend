import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import { useForms } from '../stores/FormContext'
import { demoData } from '../shared/data/demoData'

const columns = [
  { key: 'equipment', label: 'Equipment' },
  { key: 'type', label: 'Type' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'qty', label: 'Qty' },
  { key: 'lastService', label: 'Last Service' },
  { key: 'nextService', label: 'Next Service' },
  { key: 'status', label: 'Status' },
  { key: 'action', label: 'Action' },
]

function EquipmentPage() {
  const { openForm } = useForms()
  return (
    <>
      <PageHeader
        title="LSA / FFA Equipment"
        subtitle="Equipment register and defects — you log, Technical repairs, you verify"
      >
        <button type="button" className="btn btn--primary"
          onClick={() => openForm('f-eq')}>
          <i className="fa-solid fa-plus" /> Record / Defect
        </button>
      </PageHeader>
      <DataTable columns={columns} rows={demoData.tables['s-equipment'][0]} emptyText="No equipment recorded" />
    </>
  )
}

export default EquipmentPage
