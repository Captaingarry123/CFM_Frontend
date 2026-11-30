import { useState } from 'react'
import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import RegisterRecordDetails from '../components/RegisterRecordDetails'
import { ppeSeedRows, usePpeStore } from '../shared/services/ppeService'

const columns = [
  { key: 'ref', label: 'Ref', render: ({ ref }) => <strong>{ref}</strong> },
  { key: 'vessel', label: 'Vessel' },
  { key: 'crew', label: 'Crew' },
  { key: 'rank', label: 'Rank' },
  { key: 'item', label: 'Item' },
  { key: 'qty', label: 'Qty' },
  { key: 'date', label: 'Date' },
  { key: 'status', label: 'Status' },
]

function PpeRegisterPage() {
  const [viewedRow, setViewedRow] = useState(null)
  const records = usePpeStore((state) => state.records)
  const issues = records.filter((record) => record.status === 'Submitted').map(({ id, values }) => ({
    ...values, id, ref: id, status: [{ text: 'Issued', badge: 'green' }],
  }))
  const registerColumns = [...columns, {
    key: 'action',
    label: 'Action',
    render: (row) => (
      <button type="button" className="btn btn--sm" aria-label={`View ${row.id}`}
        onClick={() => setViewedRow(row)}>
        <i className="fa-solid fa-folder-open" aria-hidden="true" /> View
      </button>
    ),
  }]
  return (
    <>
      <PageHeader title="PPE Register" subtitle="PPE issued per crew member" />
      <DataTable tableId="tbl-ppe" columns={registerColumns} rows={[...issues, ...ppeSeedRows]} paginate={false} emptyText="No PPE issued" />
      {viewedRow && <RegisterRecordDetails row={viewedRow} columns={columns} historical={ppeSeedRows.includes(viewedRow)} onClose={() => setViewedRow(null)} />}
    </>
  )
}

export default PpeRegisterPage
