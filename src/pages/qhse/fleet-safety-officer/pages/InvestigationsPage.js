import { useState } from 'react'
import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import RegisterRecordDetails from '../components/RegisterRecordDetails'
import { demoData } from '../shared/mocks/demoData'

const columns = [
  { key: 'ref', label: 'Ref', render: ({ ref }) => <strong>{ref}</strong> },
  { key: 'incident', label: 'Incident' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'method', label: 'Method' },
  { key: 'rootCause', label: 'Root Cause' },
  { key: 'submitted', label: 'Submitted' },
  { key: 'status', label: 'Status' },
]

function InvestigationsPage() {
  const [viewedReport, setViewedReport] = useState(null)
  const registerColumns = [...columns, {
    key: 'action',
    label: 'Action',
    render: (row) => /^INV-\d{4}-\d+$/.test(row.ref) ? (
      <button type="button" className="btn btn--sm" aria-label={`View ${row.ref}`}
        onClick={() => setViewedReport(row)}>View</button>
    ) : null,
  }]

  return (
    <>
      <PageHeader
        title="Investigation Reports"
        subtitle="Investigations the Safety Manager appoints you to lead — open them from your Live Inbox"
      />
      <DataTable tableId="tbl-inv" columns={registerColumns} rows={demoData.tables['s-investigations'][0]}
        paginate={false} emptyText="No investigations assigned to you" />
      {viewedReport && <RegisterRecordDetails row={viewedReport} columns={columns} historical onClose={() => setViewedReport(null)} />}
    </>
  )
}

export default InvestigationsPage
