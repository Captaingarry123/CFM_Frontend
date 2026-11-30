import { useState } from 'react'
import PageHeader from '../components/PageHeader/PageHeader'
import Alert from '../components/Alert/Alert'
import Card from '../components/Card/Card'
import Badge from '../components/Badge/Badge'
import Tabs from '../components/Tabs/Tabs'
import { workflowOrder, workflows, roleLabels, escalatesTo } from '../shared/constants/workflows'
import {
  escalationEvents,
  severityLevels,
  approvalAuthority,
  terms,
} from '../shared/constants/escalationMatrix'
import './EscalationMatrixPage.css'

const ME = 'Fleet Safety Officer'
const MY_LEVEL = 2 // L2 column is highlighted in the authority table

const tabs = [
  { id: 'events', label: 'Event Escalation Matrix' },
  { id: 'sla', label: 'SLA Auto-Escalation' },
  { id: 'severity', label: 'Severity Classification' },
  { id: 'authority', label: 'Approval Authority' },
  { id: 'terms', label: 'Status & Terminology' },
]

// Wrap every mention of the user's own role so it stands out.
function mark(text) {
  const parts = String(text).split(ME)
  return parts.map((part, i) => (
    <span key={i}>
      {part}
      {i < parts.length - 1 && <mark className="hl">{ME}</mark>}
    </span>
  ))
}

const eventColor = (sev) => (/[45]/.test(sev) ? 'red' : /3/.test(sev) ? 'gold' : 'blue')

// The HTML matrix excludes supervisor mappings used by other screens.
const matrixSupervisor = (role) => ['VC', 'NCROWNER'].includes(role) ? undefined : escalatesTo[role]

function buildSlaRows() {
  const rows = []
  workflowOrder.forEach((id) => {
    const wf = workflows[id]
    wf.steps.forEach((step, i) => {
      const [role, action, sla] = step
      const up = matrixSupervisor(role)
      if (!/\d/.test(sla) || role === 'SYS' || !up) return
      const secondLevel = matrixSupervisor(up)
      rows.push({
        key: `${id}-${i}`,
        mine: role === 'FSO' || up === 'FSO',
        cells: [
          wf.short,
          `${i + 1}. ${action}`,
          roleLabels[role] || role,
          sla,
          `At 75% of SLA → ${roleLabels[role] || role}`,
          <Badge color="gold">→ {roleLabels[up] || up}</Badge>,
          secondLevel ? `+50% more → ${roleLabels[secondLevel] || secondLevel}` : '—',
        ],
      })
    })
  })
  return rows
}
const slaRows = buildSlaRows()

function Table({ head, children }) {
  return (
    <div className="table-wrap">
      <table className="table">
        {head && (
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}

function EscalationMatrixPage() {
  const [tab, setTab] = useState('events')

  return (
    <div className="escalation-matrix">
      <PageHeader
        title="Escalation Matrix"
        subtitle="Who to notify, by when, and what happens if nobody acts"
      />
      <Tabs tabs={tabs} active={tab} onChange={setTab} />

      {tab === 'events' && (
        <>
          <Alert icon="fa-circle-info">
            Who must be told, by when, and who it goes to next if nobody acts. Rows mentioning{' '}
            <mark className="hl">{ME}</mark> involve you.
          </Alert>
          <Table
            head={['Event', 'Severity', 'Immediate Notification', 'Escalation Level 1', 'Escalation Level 2', 'Final / External']}
          >
            {escalationEvents.map((r) => (
              <tr key={r[0]}>
                <td><strong>{r[0]}</strong></td>
                <td><Badge color={eventColor(r[1])}>{r[1]}</Badge></td>
                {r.slice(2).map((c, i) => (
                  <td key={i}>{mark(c)}</td>
                ))}
              </tr>
            ))}
          </Table>
        </>
      )}

      {tab === 'sla' && (
        <>
          <Alert icon="fa-robot">
            DexCentral sends a reminder at 75% of each step's SLA and auto-escalates to the next level
            up when the SLA is breached. Highlighted rows are steps you own or receive.
          </Alert>
          <Table head={['Workflow', 'Step', 'Owner', 'SLA', 'Reminder', 'On Breach', 'Still Not Actioned']}>
            {slaRows.map((r) => (
              <tr key={r.key} className={r.mine ? 'row--mine' : ''}>
                {r.cells.map((c, i) => (
                  <td key={i}>{c}</td>
                ))}
              </tr>
            ))}
          </Table>
        </>
      )}

      {tab === 'severity' && (
        <Table head={['Severity', 'People', 'Environment', 'Asset / Cost', 'Reputation / Regulatory', 'Report Within']}>
          {severityLevels.map((r) => (
            <tr key={r[0]}>
              <td><Badge color={r[6]}>{r[0]}</Badge></td>
              {r.slice(1, 6).map((c, i) => (
                <td key={i}>{c}</td>
              ))}
            </tr>
          ))}
        </Table>
      )}

      {tab === 'authority' && (
        <Table
          head={['Decision', 'L1 Safety Asst.', 'L2 Fleet Safety Off.', 'L3 Supt. / Coordinators', 'L4 Safety / QHSE Mgr', 'L5 DPA', 'L6 MD']}
        >
          {approvalAuthority.map((r) => (
            <tr key={r[0]}>
              <td><strong>{r[0]}</strong></td>
              {r.slice(1).map((c, i) => (
                <td key={i} className={MY_LEVEL === i + 1 ? 'col--mine' : ''}>
                  {c === '—' ? <span className="dim">—</span> : c}
                </td>
              ))}
            </tr>
          ))}
        </Table>
      )}

      {tab === 'terms' && (
        <>
          <Alert icon="fa-book">
            These words mean the same thing on every DexCentral portal. <strong>Close Out</strong> is done
            by the person who did the work; <strong>Close</strong> is done by the owner or assigner after
            verification. Nothing is Closed without verification.
          </Alert>
          <div className="card-row escalation-matrix__glossary">
            <Card title="Record statuses">
              <Table>
                {terms.status.map((r) => (
                  <tr key={r[0]}><td><Badge color={r[1]}>{r[0]}</Badge></td><td>{r[2]}</td></tr>
                ))}
              </Table>
            </Card>
            <Card title="Task statuses">
              <Table>
                {terms.task.map((r) => (
                  <tr key={r[0]}><td><Badge color={r[1]}>{r[0]}</Badge></td><td>{r[2]}</td></tr>
                ))}
              </Table>
            </Card>
          </div>
          <div className="escalation-matrix__glossary">
            <Card title="Escalation statuses">
              <Table>
                {terms.esc.map((r) => (
                  <tr key={r[0]}><td><Badge color={r[1]}>{r[0]}</Badge></td><td>{r[2]}</td></tr>
                ))}
              </Table>
            </Card>
            <Card title="Actions (button names)">
              <Table>
                {terms.actions.map((r) => (
                  <tr key={r[0]}><td><strong>{r[0]}</strong></td><td>{r[1]}</td></tr>
                ))}
              </Table>
            </Card>
          </div>
        </>
      )}
    </div>
  )
}

export default EscalationMatrixPage
