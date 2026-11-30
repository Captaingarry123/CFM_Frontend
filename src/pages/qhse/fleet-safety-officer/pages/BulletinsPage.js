import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import { useForms } from '../stores/FormContext'
import RequestViewButton from '../components/RequestViewButton'
import { bulletinSeed } from '../shared/mocks/bulletinSeed'
import { bulletinWorkflowStatus, useRequestStore } from '../shared/services/requestService'
import './RegisterPage.css'

const columns = [
  { key: 'ref', label: 'Ref', render: (row) => <strong>{row.ref}</strong> },
  { key: 'type', label: 'Type' },
  { key: 'title', label: 'Title' },
  { key: 'issued', label: 'Issued' },
  { key: 'vessels', label: 'Vessels' },
  { key: 'acknowledged', label: 'Acknowledged' },
  { key: 'status', label: 'Status' },
  { key: 'action', label: 'Action', render: (row) => <RequestViewButton id={row.id} showIcon={false} /> },
]

function BulletinsPage() {
  const { openForm } = useForms()
  const drafts = useRequestStore((state) => state.drafts)
  const submitted = useRequestStore((state) => state.submitted)
  const rows = [...drafts, ...submitted, ...bulletinSeed].map((record) => ({
    id: record.id,
    ref: record.id,
    type: [{ text: record.values.type || '—', badge: record.values.type === 'Safety Alert' ? 'red' : 'blue' }],
    title: record.values.title || 'Untitled bulletin',
    issued: record.issued || '—',
    vessels: record.values.ves || 'All',
    acknowledged: record.acknowledged || '—',
    status: bulletinWorkflowStatus(record),
  }))
  return (
    <section id="s-bulletins" className="fso-register-screen">
      <PageHeader title="Bulletin Drafts" subtitle="You draft; the Safety Manager approves and issues">
        <button type="button" className="btn btn--primary"
          onClick={() => openForm('f-bul-draft')}>
          <i className="fa-solid fa-plus" /> Draft Bulletin
        </button>
      </PageHeader>
      <DataTable tableId="tbl-bul" columns={columns} rows={rows} emptyText="No bulletin drafts" paginate={false} />
    </section>
  )
}

export default BulletinsPage
