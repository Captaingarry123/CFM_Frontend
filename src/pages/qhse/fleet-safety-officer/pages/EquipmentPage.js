import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import DemoCell from '../components/DemoCell'
import { useForms } from '../stores/FormContext'
import { demoData } from '../shared/mocks/demoData'

const columns = [
  { key: 'equipment', label: 'Equipment', render: ({ equipment }) => <strong>{equipment}</strong> },
  { key: 'type', label: 'Type' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'qty', label: 'Qty' },
  { key: 'lastService', label: 'Last Service' },
  { key: 'nextService', label: 'Next Service' },
  { key: 'status', label: 'Status' },
]

function EquipmentPage() {
  const { openForm } = useForms()
  const registerColumns = [...columns, {
    key: 'action',
    label: 'Action',
    render: ({ action }) => Array.isArray(action) && action.some(({ text, action: isAction }) => isAction && text === 'Chase Technical')
      ? <button type="button" className="btn btn--sm" onClick={() => openForm('m-escalate')}>Chase Technical</button>
      : <DemoCell value={action} />,
  }]
  return (
    <>
      <PageHeader
        title="LSA / FFA Equipment"
        subtitle="Equipment register and defects — you log, Technical repairs, you verify"
      />
      <DataTable tableId="tbl-eq" columns={registerColumns} rows={demoData.tables['s-equipment'][0]}
        paginate={false} emptyText="No equipment recorded" />
    </>
  )
}

export default EquipmentPage
