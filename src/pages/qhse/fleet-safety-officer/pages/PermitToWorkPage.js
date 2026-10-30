import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import { demoData } from '../shared/data/demoData'

const columns = [
  { key: 'permit', label: 'Permit' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'type', label: 'Type' },
  { key: 'location', label: 'Location' },
  { key: 'issuedBy', label: 'Issued By' },
  { key: 'validUntil', label: 'Valid Until' },
  { key: 'gasLog', label: 'Gas Log' },
  { key: 'status', label: 'Status' },
  { key: 'action', label: 'Action' },
]

// High-risk permits notified from vessels; audited within 72h of closure.
function PermitToWorkPage() {
  return (
    <>
      <PageHeader
        title="Permit to Work Audits"
        subtitle="High-risk permits notified from vessels — audit within 72h of closure"
      />
      <DataTable columns={columns} rows={demoData.tables['s-ptw'][0]} emptyText="No permits to audit" />
    </>
  )
}

export default PermitToWorkPage
