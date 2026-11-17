import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import { demoData } from '../shared/data/demoData'

const columns = [
  { key: 'ref', label: 'Ref' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'crew', label: 'Crew' },
  { key: 'rank', label: 'Rank' },
  { key: 'item', label: 'Item' },
  { key: 'qty', label: 'Qty' },
  { key: 'date', label: 'Date' },
  { key: 'status', label: 'Status' },
]

function PpeRegisterPage() {
  return (
    <>
      <PageHeader title="PPE Register" subtitle="PPE issued per crew member" />
      <DataTable columns={columns} rows={demoData.tables['s-ppe'][0]} emptyText="No PPE issued" />
    </>
  )
}

export default PpeRegisterPage
