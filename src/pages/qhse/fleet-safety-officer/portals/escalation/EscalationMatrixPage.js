import { useState } from 'react'
import { Children } from 'react'
import PageHeader from '../../components/PageHeader/PageHeader'
import Pagination from '../../components/Pagination/Pagination'
import { usePagedRows } from '../../shared/hooks/usePagedRows'
import Alert from '../../components/Alert/Alert'
import Card from '../../components/Card/Card'
import Badge from '../../components/Badge/Badge'
import Tabs from '../../components/Tabs/Tabs'
import { workflows, roleLabels, escalatesTo } from '../../shared/config/workflows'
import {
  escalationEvents,
  severityLevels,
  approvalAuthority,
  terms,
} from '../../shared/config/escalationMatrix'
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

// SLA rows are derived from the workflow definitions: any step with a time limit
// escalates to the role above it (escalatesTo) when the SLA is breached.
function buildSlaRows() {
  const rows = []
  Object.values(workflows).forEach((wf) => {
    wf.steps.forEach((step, i) => {
      const [role, action, sla] = step
      const up = escalatesTo[role]
      if (!/\d/.test(sla) || role === 'SYS' || !up) return
      rows.push({
        key: `${wf.short}-${i}`,
        mine: role === 'FSO' || up === 'FSO',
        cells: [
          wf.short,
          `${i + 1}. ${action}`,
          roleLabels[role] || role,
          sla,
          `At 75% of SLA → ${roleLabels[role] || role}`,
          `→ ${roleLabels[up] || up}`,
          escalatesTo[up] ? `+50% more → ${roleLabels[escalatesTo[up]]}` : '—',
        ],
      })
    })
  })
  return rows
}
const slaRows = buildSlaRows()

function Table({ head, children }) {
  const list = Children.toArray(children)
  const { page, pageCount, slice, setPage, total, from, to } = usePagedRows(list)

  return (
    <div className="table-panel">
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>{slice}</tbody>
        </table>
      </div>
      <Pagination page={page} pageCount={pageCount} total={total} from={from} to={to} onPage={setPage} />
    </div>
  )
}

function EscalationMatrixPage() {
  const [tab, setTab] = useState('events')

  return (
    <>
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
          head={['Decision', 'L1 Safety Asst.', 'L2 Fleet Safety Off.', 'L3 Superintendent', 'L4 Safety / QHSE Mgr', 'L5 DPA', 'L6 MD']}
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
          <div className="card-row">
            <Card title="Record statuses">
              <Table head={['Status', 'Meaning']}>
                {terms.status.map((r) => (
                  <tr key={r[0]}><td><Badge color={r[1]}>{r[0]}</Badge></td><td>{r[2]}</td></tr>
                ))}
              </Table>
            </Card>
            <Card title="Task statuses">
              <Table head={['Status', 'Meaning']}>
                {terms.task.map((r) => (
                  <tr key={r[0]}><td><Badge color={r[1]}>{r[0]}</Badge></td><td>{r[2]}</td></tr>
                ))}
              </Table>
            </Card>
          </div>
          <div className="card-row">
            <Card title="Escalation statuses">
              <Table head={['Status', 'Meaning']}>
                {terms.esc.map((r) => (
                  <tr key={r[0]}><td><Badge color={r[1]}>{r[0]}</Badge></td><td>{r[2]}</td></tr>
                ))}
              </Table>
            </Card>
            <Card title="Actions (button names)">
              <Table head={['Action', 'Meaning']}>
                {terms.actions.map((r) => (
                  <tr key={r[0]}><td><strong>{r[0]}</strong></td><td>{r[1]}</td></tr>
                ))}
              </Table>
            </Card>
          </div>
        </>
      )}
    </>
  )
}

export default EscalationMatrixPage
