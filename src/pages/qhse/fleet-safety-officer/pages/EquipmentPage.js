import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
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
  return (
    <>
      <PageHeader
        title="LSA / FFA Equipment"
        subtitle="Equipment register and defects — you log, Technical repairs, you verify"
      />
      <DataTable columns={columns} rows={demoData.tables['s-equipment'][0]} emptyText="No equipment recorded" />
    </>
  )
}

export default EquipmentPage
