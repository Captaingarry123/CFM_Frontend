import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import { demoData } from '../shared/data/demoData'

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'date', label: 'Date' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'category', label: 'Category' },
  { key: 'type', label: 'Type' },
  { key: 'observer', label: 'Observer' },
  { key: 'description', label: 'Description' },
  { key: 'actionTaken', label: 'Action Taken' },
]

function ObservationsPage() {
  return (
    <>
      <PageHeader title="Safety Observations" subtitle="Behaviour-based safety register" />
      <DataTable columns={columns} rows={demoData.tables['s-observations'][0]} emptyText="No observations recorded" />
    </>
  )
}

export default ObservationsPage
