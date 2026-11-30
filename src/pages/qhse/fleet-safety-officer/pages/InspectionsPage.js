import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import { demoData } from '../shared/mocks/demoData'
import { useForms } from '../stores/FormContext'
import { canReportInspection, inspectionOwner, useInspectionStore } from '../shared/services/inspectionService'
import { useRequestStore } from '../shared/services/requestService'
import { roleLabels, workflows } from '../shared/constants/workflows'

const columns = [
  { key: 'id', label: 'ID', render: ({ id }) => <strong>{id}</strong> },
  { key: 'vessel', label: 'Vessel' },
  { key: 'type', label: 'Type' },
  { key: 'inspector', label: 'Inspector' },
  { key: 'date', label: 'Date' },
  { key: 'port', label: 'Port' },
  { key: 'findings', label: 'Findings' },
  { key: 'major', label: 'Major' },
  { key: 'status', label: 'Status' },
]

// Only inspections the Safety Manager appoints the FSO to appear here.
function InspectionsPage() {
  const { openForm } = useForms()
  const showRequest = useRequestStore((state) => state.showRequest)
  const records = useInspectionStore((state) => state.records)
  const tableColumns = [...columns, {
    key: 'action', label: 'Action',
    render: ({ id, canReport, hasDraft }) => canReport
      ? <button type="button" className="btn btn--primary btn--sm" onClick={() => openForm('f-insp', id)}>{hasDraft ? 'Continue report' : 'Start report'}</button>
      : <button type="button" className="btn btn--sm" onClick={() => showRequest(id)}>View</button>,
  }]
  const steps = workflows['WF-INSP'].steps
  const rows = records.map((record) => {
    const { values, id, step } = record
    const sample = demoData.tables['s-inspections'][0].find((row) => row.id === id)
    return {
      ...sample,
      vessel: record.vessel, type: values.type, port: values.port,
      date: step === 3 ? values.date : sample.date,
      findings: values.findings?.length ?? sample.findings,
      major: values.findings?.filter(([, , severity]) => ['Major', 'Critical'].includes(severity)).length ?? sample.major,
      status: [
        { text: `Step ${step + 1}/${steps.length}`, badge: 'blue' },
        { text: `${steps[step][1]} · ${roleLabels[inspectionOwner(record)]}`, muted: true },
      ],
      canReport: canReportInspection(record),
      hasDraft: Boolean(record.draftValues),
    }
  })
  return (
    <>
      <PageHeader
        title="Safety Inspections"
        subtitle="Inspections the Safety Manager appoints you to — report within 7 days of the visit"
      />
      <DataTable tableId="tbl-insp" columns={tableColumns} rows={rows} paginate={false} emptyText="No inspections assigned to you" />
    </>
  )
}

export default InspectionsPage
