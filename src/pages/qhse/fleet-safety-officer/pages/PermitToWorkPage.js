import { useState } from 'react'
import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import Alert from '../components/Alert/Alert'
import DemoCell from '../components/DemoCell'
import RegisterRecordDetails from '../components/RegisterRecordDetails'
import FormField from '../components/FormModal/FormField'
import { useForms } from '../stores/FormContext'
import { forms } from '../portals/l2_fleet_safety_officer/forms'
import { auditablePermits, permitRows, usePermitAuditStore } from '../shared/services/permitAuditService'

const columns = [
  { key: 'permit', label: 'Permit', render: ({ permit }) => <strong>{permit}</strong> },
  { key: 'vessel', label: 'Vessel' },
  { key: 'type', label: 'Type' },
  { key: 'location', label: 'Location' },
  { key: 'issuedBy', label: 'Issued By' },
  { key: 'validUntil', label: 'Valid Until' },
  { key: 'gasLog', label: 'Gas Log' },
  { key: 'status', label: 'Status' },
]
const checklist = forms['f-ptw-audit'].sections.flatMap(({ f }) => f).find(({ t }) => t === 'checklist').o
const auditColumns = [
  { key: 'auditId', label: 'Audit reference' },
  { key: 'auditResult', label: 'Result' },
  { key: 'auditFollowUp', label: 'Follow-up' },
  { key: 'auditFindings', label: 'Findings' },
  { key: 'auditReview', label: 'Review' },
  {
    key: 'auditControls', label: 'Permit controls',
    render: ({ auditControls }) => (
      <FormField field={{ l: '', t: 'table-ro', cols: ['Control', 'Result', 'Remarks'] }}
        value={auditControls?.map(({ result, remarks }, index) => [checklist[index], result, remarks])} />
    ),
  },
]

// High-risk permits notified from vessels; audited within 72h of closure.
function PermitToWorkPage() {
  const { openForm } = useForms()
  const records = usePermitAuditStore((state) => state.records)
  const [viewed, setViewed] = useState(null)
  const tableColumns = [...columns, {
    key: 'action', label: 'Action',
    render: (row) => {
      const audit = records.find(({ permitId }) => permitId === row.id)
      if (audit?.status !== 'Submitted' && auditablePermits.includes(row)) {
        return <button type="button" className={`btn btn--sm${row.id === 'PTW-GH-0197' ? '' : ' btn--primary'}`}
          onClick={() => openForm('f-ptw-audit', row.id)}>{audit ? 'Continue audit' : 'Audit'}</button>
      }
      return (
        <div className="flex flex-wrap items-center gap-2">
          <DemoCell value={audit?.requiresReview
            ? [{ text: 'Flagged for review', badge: 'gold' }]
            : [{ text: 'Submitted', badge: 'blue' }]} />
          <button type="button" className="btn btn--sm" aria-label={`View ${row.permit}`}
            onClick={() => setViewed({ row, audit })}>View</button>
        </div>
      )
    },
  }]
  const audit = viewed?.audit
  const detailsRow = viewed && {
    ...viewed.row, ref: viewed.row.permit,
    ...(audit && {
      auditId: audit.id, auditResult: audit.values.result, auditFollowUp: audit.values.follow_up,
      auditFindings: audit.values.findings || '—', auditControls: audit.values.permit_controls,
      auditReview: audit.requiresReview ? 'Flagged for Safety Manager review' : 'Filed',
    }),
  }
  return (
    <>
      <PageHeader
        title="Permit to Work Audits"
        subtitle="High-risk permits notified from vessels — audit within 72h of closure"
      />
      <Alert icon="fa-triangle-exclamation" tone="danger">
        <strong>PTW-CB-0412:</strong> enclosed space entry is active with no gas log uploaded. Contact the Master now.
        If unresolved in 1 hour, this escalates to the Safety Superintendent.
      </Alert>
      <DataTable tableId="tbl-ptw" columns={tableColumns} rows={permitRows} paginate={false} emptyText="No permits to audit" />
      {detailsRow && <RegisterRecordDetails row={detailsRow} columns={audit ? [...columns, ...auditColumns] : columns}
        historical={!audit} onClose={() => setViewed(null)} />}
    </>
  )
}

export default PermitToWorkPage
