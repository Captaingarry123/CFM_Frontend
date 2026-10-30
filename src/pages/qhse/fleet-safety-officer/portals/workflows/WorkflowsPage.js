import { useState } from 'react'
import PageHeader from '../../components/PageHeader/PageHeader'
import Alert from '../../components/Alert/Alert'
import DataTable from '../../components/DataTable/DataTable'
import { workflows, roleLabels } from '../../shared/config/workflows'
import { demoData } from '../../shared/data/demoData'
import './WorkflowsPage.css'

// Step roles that mean "the Fleet Safety Officer acts here".
const MY_ROLES = ['FSO', 'ASSIGNER', 'ASSIGNEE', 'REQUESTER', 'SCHED']
const isMine = (role) => MY_ROLES.includes(role)

const liveCols = [
  { key: 'ref', label: 'Ref' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'subject', label: 'Subject' },
  { key: 'step', label: 'Current Step' },
  { key: 'waiting', label: 'Waiting On' },
  { key: 'sla', label: 'SLA' },
  { key: 'progress', label: 'Progress' },
]

const entries = Object.entries(workflows)

// Every safety process, step by step. Steps the FSO owns are highlighted.
function WorkflowsPage() {
  // filter = 'mine' | 'all' | a workflow id such as 'WF-INC'
  const [filter, setFilter] = useState('mine')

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

      <div className="workflow-toolbar">
        <select
          aria-label="Select workflow filter"
          className="workflow-select"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="mine">Where I act</option>
          <option value="all">All workflows</option>
          {entries.map(([id, wf]) => (
            <option key={id} value={id}>
              {wf.short}
            </option>
          ))}
        </select>
      </div>

      {visible.map(([id, wf]) => (
        <section key={id} className="wf-card">
          <div className="wf-card__head">
            <h3>
              <i className={`fa-solid ${wf.icon}`} /> {wf.name} <span>· {id}</span>
            </h3>
            <p>Trigger: {wf.trigger}</p>
          </div>

          <div className="wf-flow">
            {wf.steps.map((step, i) => (
              <div key={i} className={`wf-step${isMine(step[0]) ? ' wf-step--mine' : ''}`}>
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
            ))}
          </div>

          {wf.note && <Alert icon="fa-code-branch">{wf.note}</Alert>}

          <h4 className="subhead">Live records in this workflow</h4>
          <DataTable columns={liveCols} rows={demoData.workflowLive[id] || []} emptyText="No open records" />
        </section>
      ))}
    </>
  )
}

export default WorkflowsPage
