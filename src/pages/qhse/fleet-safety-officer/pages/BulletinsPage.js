import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import { useForms } from '../stores/FormContext'
import { demoData } from '../shared/data/demoData'

const columns = [
  { key: 'ref', label: 'Ref' },
  { key: 'type', label: 'Type' },
  { key: 'title', label: 'Title' },
  { key: 'issued', label: 'Issued' },
  { key: 'vessels', label: 'Vessels' },
  { key: 'acknowledged', label: 'Acknowledged' },
  { key: 'status', label: 'Status' },
]

function BulletinsPage() {
  const { openForm } = useForms()
  return (
    <>
      <PageHeader title="Bulletin Drafts" subtitle="You draft; the Safety Manager approves and issues">
        <button type="button" className="btn btn--primary"
          onClick={() => openForm('f-bul-draft')}>
          <i className="fa-solid fa-plus" /> Draft Bulletin
        </button>
      </PageHeader>
      <DataTable columns={columns} rows={demoData.tables['s-bulletins'][0]} emptyText="No bulletin drafts" />
    </>
  )
}

export default BulletinsPage
