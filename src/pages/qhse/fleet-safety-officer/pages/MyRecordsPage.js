import { useState } from 'react'
import PageHeader from '../components/PageHeader/PageHeader'
import DataTable from '../components/DataTable/DataTable'
import RegisterRecordDetails from '../components/RegisterRecordDetails'
import { cellText } from '../components/DataTable/cellText'
import { demoData } from '../shared/mocks/demoData'
import { roleLabels, workflows } from '../shared/constants/workflows'
import { getEscalation, getEscalationSource, useRequestStore } from '../shared/services/requestService'
import { escalationOwner, normalizeEscalation } from '../shared/services/escalationWorkflow'
import { usePpeStore } from '../shared/services/ppeService'
import { useTrainingStore } from '../shared/services/trainingService'
import { capaOwnerLabel, useCapaStore } from '../shared/services/capaService'
import { useDrillStore } from '../shared/services/drillService'
import { useInspectionStore } from '../shared/services/inspectionService'
import { taskDisplayStatus, taskOpen, taskOwner, useTaskStore } from '../shared/services/taskService'
import { getSpendRecord, spendHandoff, spendStatus, useSpendStore } from '../shared/services/spendService'
import { useForms } from '../stores/FormContext'
import { SpendDetails } from './SpendPage'

const columns = [
  { key: 'ref', label: 'Ref', render: ({ ref }) => <strong className="whitespace-nowrap">{ref}</strong> },
  { key: 'record', label: 'Record' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'created', label: 'Created' },
  { key: 'status', label: 'Status' },
  { key: 'with', label: 'Now With' },
]
const statuses = ['All', 'Draft', 'Submitted', 'Returned', 'Approved']
const referenceRows = demoData.tables['s-myrec'][0].filter(({ ref }) => ref !== 'PPE-2026-141')
const referenceById = new Map(referenceRows.map((row) => [row.ref, row]))
const statusColors = { Draft: 'gray', Returned: 'gold', Approved: 'green', Closed: 'green', Rejected: 'red', Withdrawn: 'gray' }

function recordRow({ id, vessel, created }, record, status, owner, formId, note) {
  return {
    id, ref: id, record, vessel: vessel || '—', created: created || '—',
    status: [{ text: status, badge: statusColors[status] || 'blue' }, ...(note ? [{ text: note, muted: true }] : [])],
    with: owner || '—', formId,
  }
}

function MyRecordsPage() {
  const [status, setStatus] = useState('All')
  const [viewed, setViewed] = useState(null)
  const { openForm } = useForms()
  const ppeRecords = usePpeStore((state) => state.records)
  const trainingRecords = useTrainingStore((state) => state.records)
  const capaRecords = useCapaStore((state) => state.records)
  const drillRecords = useDrillStore((state) => state.records)
  const inspections = useInspectionStore((state) => state.records)
  const tasks = useTaskStore((state) => state.records)
  const spendSaved = useSpendStore((state) => state.saved)
  const spendDrafts = useSpendStore((state) => state.drafts)
  const showRequest = useRequestStore((state) => state.showRequest)
  const drafts = useRequestStore((state) => state.drafts)
  const submitted = useRequestStore((state) => state.submitted)
  const ncrDrafts = useRequestStore((state) => state.ncrDrafts)
  const ncrRequests = useRequestStore((state) => state.ncrRequests)
  const documentChanges = useRequestStore((state) => state.documentChanges)
  const escalations = useRequestStore((state) => state.escalations)

  const requestRows = [...drafts, ...submitted, ...ncrDrafts, ...ncrRequests].map((record) => {
    const ncr = record.id.startsWith('NCRR-')
    const draft = record.status === 'Draft'
    return recordRow({ ...record, vessel: record.values.vessel || record.values.ves || 'All' },
      ncr ? 'NCR Request' : 'Bulletin Draft', record.status,
      draft ? 'Not sent' : ncr ? 'QHSE Manager — decide (3d)' : 'Safety Manager — approve (2d)',
      draft ? (ncr ? 'f-ncr-req' : 'f-bul-draft') : undefined)
  })
  const ppeRows = ppeRecords.map((record) => recordRow(
    { ...record, vessel: record.values.vessel }, 'PPE Issue Record', record.status,
    record.status === 'Draft' ? 'Not sent' : 'PPE register updated', 'f-ppe',
  ))
  const documentRows = documentChanges.map((record) => recordRow(record, 'SMS Change Request', record.status,
    record.status === 'Draft' ? 'Not sent' : 'QHSE Manager — review (10d)', record.status === 'Draft' ? 'f-doc-cr' : undefined,
  ))
  const schedules = [
    ...drillRecords.map((record) => ({ record, workflowId: 'WF-DRILL', formId: 'f-drill-sched' })),
    ...trainingRecords.map((record) => ({ record, workflowId: 'WF-TBT', formId: 'f-tbt-sched' })),
  ].filter(({ record }) => record.by === 'FSO').map(({ record, workflowId, formId }) => {
    const draft = record.status === 'Draft'
    const [owner, step] = workflows[workflowId].steps[record.step]
    const reference = referenceById.get(record.id)
    const current = draft ? 'Not issued' : record.status === 'Closed' ? '—' : roleLabels[owner] || owner
    const result = recordRow(record, record.title || 'Toolbox Talk schedule',
      record.status === 'In Progress' ? 'Submitted' : record.status, current, draft ? formId : undefined, draft ? undefined : step)
    return reference ? { ...result, created: reference.created } : result
  })
  const capaRows = capaRecords.filter((record) => record.createdLocally).map((record) => {
    const draft = record.status === 'Draft'
    return recordRow(record, record.title || 'CAPA', record.status === 'In Progress' ? 'Submitted' : record.status,
      draft ? 'Not sent' : capaOwnerLabel(record), draft ? 'm-capa' : undefined)
  })
  const inspectionRows = inspections.filter(({ draftValues, step }) => draftValues || step === 3).map((record) => (
    recordRow(record, 'Safety Inspection Report', record.draftValues ? 'Draft' : 'Submitted',
      record.draftValues ? 'Not sent' : 'Master — respond to findings', record.draftValues ? 'f-insp' : undefined)
  ))
  const spendRows = [...spendDrafts, ...spendSaved].filter(({ by }) => by === 'FSO').map((record) => {
    const claim = record.wf === 'WF-CLM'
    const draft = record.status === 'Draft'
    return recordRow({ ...record, created: record.hist[0]?.[2] }, record.title || (claim ? 'Already paid — Claim' : 'Spend Request'),
      record.status === 'In Progress' ? 'Submitted' : record.status,
      draft ? 'Not sent' : spendHandoff(record), draft ? (claim ? 'f-claim' : 'f-bud-req') : undefined,
      record.status === 'In Progress' ? spendStatus(record) : undefined)
  })
  const escalationRows = escalations.map(normalizeEscalation).filter(({ auto, raiser }) => !auto && raiser === 'FSO').map((record) => (
    recordRow({ ...record, vessel: record.values.vessel, created: record.date }, record.values.subj || 'Escalation',
      ['Closed', 'Withdrawn', 'Returned'].includes(record.status) ? record.status : 'Submitted',
      roleLabels[escalationOwner(record)], undefined, record.status)
  ))
  const taskRows = tasks.filter(({ by }) => by === 'FSO').map((record) => (
    recordRow(record, record.title, record.status === 'In Progress' ? 'Submitted' : record.status,
      taskOpen(record) ? roleLabels[taskOwner(record)] : '—', undefined, taskDisplayStatus(record)[0])
  ))
  const local = [...schedules, ...capaRows, ...ppeRows, ...requestRows, ...documentRows, ...inspectionRows, ...spendRows, ...escalationRows, ...taskRows]
  const localById = new Map(local.map((row) => [row.ref, row]))
  const rows = [
    ...local.filter((row) => !referenceById.has(row.ref)),
    ...referenceRows.map((row) => localById.get(row.ref) || row),
  ].filter((row) => status === 'All' || cellText(row.status).includes(status))

  const tableColumns = [...columns, {
    key: 'action', label: 'Action',
    render: (row) => {
      const isSampleDraft = row.ref === 'Draft'
      const continuing = isSampleDraft || cellText(row.status) === 'Draft'
      const label = continuing ? 'Continue' : 'View'
      const open = () => {
        if (isSampleDraft) openForm('f-tbt-sched')
        else if (row.formId) openForm(row.formId, row.id)
        else if (getEscalationSource(row.ref) || getEscalation(row.ref)) showRequest(row.ref)
        else setViewed({ row, spend: getSpendRecord(row.ref) })
      }
      return <button type="button" className="btn btn--sm" aria-label={`${label} ${isSampleDraft ? row.record : row.ref}`}
        onClick={open}>{label}</button>
    },
  }]
  return (
    <>
      <PageHeader title="My Records" subtitle="Everything you created or submitted, and where it is now">
        <select className="select" aria-label="Filter records by status" value={status} onChange={(e) => setStatus(e.target.value)}>
          {statuses.map((label) => <option key={label}>{label}</option>)}
        </select>
      </PageHeader>
      <DataTable tableId="tbl-myrec" columns={tableColumns} rows={rows} paginate={false} emptyText="You have not created any records yet" />
      {viewed && (
        <RegisterRecordDetails row={viewed.row} columns={columns} historical={!viewed.spend} onClose={() => setViewed(null)}>
          {viewed.spend && <SpendDetails record={viewed.spend} />}
        </RegisterRecordDetails>
      )}
    </>
  )
}

export default MyRecordsPage
