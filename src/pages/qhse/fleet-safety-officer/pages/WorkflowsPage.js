import { Fragment, useState } from 'react'
import PageHeader from '../components/PageHeader/PageHeader'
import Alert from '../components/Alert/Alert'
import Badge from '../components/Badge/Badge'
import DataTable from '../components/DataTable/DataTable'
import { workflowOrder, workflows, roleLabels } from '../shared/constants/workflows'
import { demoData } from '../shared/mocks/demoData'
import { forms } from '../portals/l2_fleet_safety_officer/forms'
import { useForms } from '../stores/FormContext'
import { useInboxRecords } from '../shared/services/inboxService'
import { usePpeStore } from '../shared/services/ppeService'
import './WorkflowsPage.css'

// Step roles that mean "the Fleet Safety Officer acts here".
const MY_ROLES = ['FSO', 'ASSIGNER', 'ASSIGNEE', 'REQUESTER', 'SCHED']
const isMine = (role) => MY_ROLES.includes(role)
const vesselForms = new Set([
  'f-inc', 'f-nm', 'f-obs', 'f-ra', 'f-jsa', 'f-eq', 'f-ppe', 'f-drill-report', 'f-tbt-report', 'f-mtg-report', 'f-emr-data',
])
const closedStatuses = new Set(['Closed', 'Rejected', 'Withdrawn'])

const liveCols = [
  { key: 'ref', label: 'Ref', render: ({ ref }) => <strong className="whitespace-nowrap">{ref}</strong> },
  { key: 'vessel', label: 'Vessel' },
  { key: 'subject', label: 'Subject' },
  { key: 'step', label: 'Current Step' },
  { key: 'waiting', label: 'Waiting On' },
  { key: 'sla', label: 'SLA' },
  { key: 'progress', label: 'Progress' },
]

const entries = workflowOrder.map((id) => [id, workflows[id]])
const filters = [
  ['mine', 'Where I act'],
  ['all', 'All workflows'],
  ...entries.map(([id, wf]) => [id, wf.short]),
]

function rowsForWorkflow(id, workflow, records, knownIds) {
  const referenceRows = demoData.workflowLive[id] || []
  if (!workflow.live) return referenceRows

  const liveRows = (records.get(id) || []).flatMap((record) => {
    const { id: ref, step, status, title, vessel, owner, ownerLabel } = record
    if (closedStatuses.has(status) || !workflow.steps[step]) return []
    const [role, action] = workflow.steps[step]
    const assignedTo = owner || role
    const name = ownerLabel || roleLabels[assignedTo] || assignedTo
    const mine = assignedTo === 'FSO'
    return [{
      id: ref, ref, vessel: vessel || '—', subject: title,
      step: [{ text: `Step ${step + 1} · ${action.split(/[—(,;]/)[0].trim()}`, badge: mine ? 'brand' : 'blue' }],
      waiting: mine ? [{ text: name }, { text: 'You', badge: 'brand' }] : name,
      sla: '—',
      progress: [{ bar: Math.round(step / Math.max(1, workflow.steps.length - 1) * 100), tone: 'green' }],
    }]
  })
  return [...liveRows, ...referenceRows.filter(({ ref }) => !knownIds.has(ref))]
}

// Every safety process, step by step. Steps the FSO owns are highlighted.
function WorkflowsPage() {
  // filter = 'mine' | 'all' | a workflow id such as 'WF-INC'
  const [filter, setFilter] = useState('mine')
  const { openForm } = useForms()
  const inbox = useInboxRecords({ includeSimulation: false })
  const ppeIssues = usePpeStore((state) => state.records)
  const records = [
    ...inbox.filter(({ known }) => known),
    ...ppeIssues.filter(({ status }) => status === 'Submitted').map(({ id, values }) => ({
      id, wf: 'WF-PPE', step: 1, owner: 'SA', status: 'Submitted',
      vessel: values.vessel, title: values.item,
    })),
  ]
  const knownIds = new Set(records.map(({ id }) => id))
  const byWorkflow = new Map()
  for (const record of records) {
    const group = byWorkflow.get(record.wf) || []
    group.push(record)
    byWorkflow.set(record.wf, group)
  }

  const visible = entries.filter(([id, wf]) => {
    if (filter === 'all') return true
    if (filter === 'mine') return wf.steps.some((s) => isMine(s[0]))
    return id === filter
  })

  return (
    <>
      <PageHeader
        title="Safety Workflows"
        subtitle="Every safety process step by step. Your steps are highlighted."
      />

      <div className="workflow-toolbar" role="group" aria-label="Filter workflows">
        {filters.map(([id, label]) => (
          <button key={id} type="button" className="workflow-chip" aria-pressed={filter === id} onClick={() => setFilter(id)}>
            {label}
          </button>
        ))}
      </div>

      {visible.map(([id, wf]) => (
        <section key={id} className="wf-card">
          <div className="wf-card__head">
            <div>
              <h3><i className={`fa-solid ${wf.icon}`} /> {wf.name} <span>· {id}</span></h3>
              <p>Trigger: {wf.trigger}</p>
            </div>
            {forms[wf.form] && (vesselForms.has(wf.form) ? (
              <Badge color="gray"><i className="fa-solid fa-ship" aria-hidden="true" /> Started by the vessel</Badge>
            ) : (
              <button type="button" className="btn btn--primary" aria-label={`Start ${wf.short}`} onClick={() => openForm(wf.form)}>
                <i className="fa-solid fa-plus" aria-hidden="true" /> Start
              </button>
            ))}
          </div>

          <div className="wf-flow">
            {wf.steps.map((step, i) => (
              <Fragment key={i}>
                {i > 0 && <span className="wf-arrow" aria-hidden="true"><i className="fa-solid fa-chevron-right" /></span>}
                <div className={`wf-step${isMine(step[0]) ? ' wf-step--mine' : ''}`}>
                  <div className="wf-step__no">{i + 1}</div>
                  <div className="wf-step__role">
                    {roleLabels[step[0]] || step[0]}
                    {isMine(step[0]) && <em>YOU</em>}
                  </div>
                  <div className="wf-step__action">{step[1]}</div>
                  <div className="wf-step__sla">
                    <i className="fa-regular fa-clock" /> {step[2]}
                  </div>
                </div>
              </Fragment>
            ))}
          </div>

          {wf.note && <div className="workflow-note"><Alert icon="fa-code-branch" tone="warning">{wf.note}</Alert></div>}

          <h4 className="subhead">Live records in this workflow</h4>
          <DataTable columns={liveCols} rows={rowsForWorkflow(id, wf, byWorkflow, knownIds)} paginate={false} emptyText="No open records" />
        </section>
      ))}
    </>
  )
}

export default WorkflowsPage
