import { useState } from 'react'
import LiveInboxScreen from '../../../../features/inbox/LiveInboxScreen'
import PageHeader from '../components/PageHeader/PageHeader'
import Card from '../components/Card/Card'
import DataTable from '../components/DataTable/DataTable'
import SearchBox from '../components/SearchBox/SearchBox'
import { demoData } from '../shared/mocks/demoData'
import { cellText } from '../components/DataTable/cellText'
import RegisterRecordDetails from '../components/RegisterRecordDetails'
import { useForms } from '../stores/FormContext'
import { useRequestStore } from '../shared/services/requestService'
import { getSpendRecord } from '../shared/services/spendService'
import { workflows } from '../shared/constants/workflows'
import { canSimulateInboxRecord, inboxAction, inboxSections, roleName, useInboxDemoStore, useInboxRecords } from '../shared/services/inboxService'
import { SpendDetails } from './SpendPage'
import '../components/KpiCard/KpiCard.css'

const waitingCols = [
  { key: 'ref', label: 'Ref' },
  { key: 'record', label: 'Record' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'workflow', label: 'Workflow' },
  { key: 'step', label: 'My step' },
  { key: 'from', label: 'From' },
  { key: 'sla', label: 'SLA' },
  { key: 'action', label: '' },
]
const inProgressCols = [
  { key: 'ref', label: 'Ref' },
  { key: 'record', label: 'Record' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'workflow', label: 'Workflow' },
  { key: 'last', label: 'My last action' },
  { key: 'now', label: 'Now' },
  { key: 'action', label: 'Action' },
]
const qhseCols = [
  { key: 'ref', label: 'Ref' },
  { key: 'record', label: 'Record' },
  { key: 'with', label: 'Now with' },
  { key: 'status', label: 'Status' },
  { key: 'action', label: 'Action' },
]
const noPortalCols = [
  { key: 'ref', label: 'Ref' },
  { key: 'record', label: 'Record' },
  { key: 'waiting', label: 'Waiting on' },
  { key: 'action', label: 'Action' },
]
const completedCols = [
  { key: 'ref', label: 'Ref' },
  { key: 'record', label: 'Record' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'workflow', label: 'Workflow' },
  { key: 'outcome', label: 'Outcome' },
  { key: 'last', label: 'My last action' },
  { key: 'action', label: 'Action' },
]

// Records routed to the Fleet Safety Officer, plus everything the FSO has
// already acted on and where it is now.
const match = (rows, query) => {
  const q = query.trim().toLowerCase()
  if (!q) return rows
  return rows.filter(({ source, ...row }) => cellText(Object.values(row)).toLowerCase().includes(q))
}

const detailCols = [
  { key: 'ref', label: 'Ref' }, { key: 'record', label: 'Record' }, { key: 'vessel', label: 'Vessel' },
  { key: 'workflow', label: 'Workflow' }, { key: 'now', label: 'Status' }, { key: 'with', label: 'Now with' },
]
const kpiColors = ['var(--brand-light)', undefined, undefined, 'var(--success)']
const badge = (text, color) => ({ text, badge: color })
const note = (text) => ({ text, muted: true })

function inboxRow(source) {
  const { id, title, vessel, wf, history, step, status, snapshot, owner, ownerLabel } = source
  const workflow = workflows[wf]
  const [, action, sla] = workflow?.steps[step] || []
  const stepText = step === undefined || !workflow ? 'In Progress' : `Step ${step + 1}/${workflow.steps.length}`
  const destination = ownerLabel || roleName(owner)
  const state = status === 'Returned' ? badge('Returned', 'gold')
    : ['Closed', 'Rejected', 'Withdrawn'].includes(status) ? badge(status, status === 'Closed' ? 'green' : 'red')
      : badge(stepText, 'blue')
  const current = !source.simulated && snapshot?.now
    ? snapshot.now : [state, ...(owner && action ? [note(`${action.split(' — ')[0]} · ${destination}`)] : [])]
  const last = [...history].reverse().find(({ role }) => role !== 'SYS') || history.at(-1)
  const myLast = [...history].reverse().find(({ role }) => role === 'FSO')
  return {
    id, ref: id, record: title || '—', vessel: vessel || '—', workflow: workflow?.short || snapshot?.workflow || '—',
    step: [badge(action || 'Current step', 'brand'), ...(status === 'Returned' ? [badge('Returned', 'gold')] : [])],
    from: last ? [{ text: roleName(last.role) }, note(last.date)] : snapshot?.from,
    sla: sla ? [badge(sla, 'gray')] : snapshot?.sla,
    last: myLast ? [{ text: myLast.action }, note(myLast.date)] : snapshot?.last,
    now: current, with: owner ? [badge(destination, 'purple')] : '—', status: [state], outcome: [state],
    waiting: [badge(destination, 'gray'), ...(action ? [note(action)] : [])],
    source,
  }
}

function InboxPage() {
  const [inProgressQuery, setInProgressQuery] = useState('')
  const [doneQuery, setDoneQuery] = useState('')
  const [viewed, setViewed] = useState(null)
  const [message, setMessage] = useState('')
  const { openForm } = useForms()
  const showRequest = useRequestStore((state) => state.showRequest)
  const simulate = useInboxDemoStore((state) => state.simulate)
  const reset = useInboxDemoStore((state) => state.reset)
  const { waiting, personal, team, external, completed, closedCount } = inboxSections(useInboxRecords())
  const counts = [waiting.length, team.length, external.length, closedCount]
  const view = (row) => {
    const spend = getSpendRecord(row.ref)
    if (row.source.known && !row.source.simulated && !spend) showRequest(row.ref)
    else setViewed({ row, spend })
  }
  const runDemo = (record) => {
    try {
      const result = simulate(record)
      setMessage(`${record.id} — demo response recorded${result.owner ? ` · now with ${roleName(result.owner)}` : ''}`)
    } catch (error) {
      setMessage(error.message)
    }
  }
  const columnsFor = (columns, section) => columns.map((column) => {
    if (column.key === 'ref') return { ...column, render: (row) => (
      <button type="button" className="whitespace-nowrap font-bold text-[var(--brand-light)] underline decoration-dotted underline-offset-[3px]"
        onClick={() => view(row)}>{row.ref}</button>
    ) }
    if (column.key === 'action') return { ...column, render: (row) => {
      const form = inboxAction(row.source)
      return <div className="flex flex-wrap gap-2">
        {section === 'waiting' && form ? (
          <button type="button" className="btn btn--primary btn--sm" onClick={() => openForm(form, row.ref)}>Act</button>
        ) : (
          <>
            {section === 'external' && canSimulateInboxRecord(row.source) && (
              <button type="button" className="btn btn--sm" onClick={() => runDemo(row.source)}>
                <i className="fa-solid fa-forward" aria-hidden="true" /> Simulate
              </button>
            )}
            <button type="button" className="btn btn--sm" onClick={() => view(row)}>
              <i className="fa-solid fa-folder-open" aria-hidden="true" /> View
            </button>
          </>
        )}
      </div>
    } }
    return column
  })

  return (
    <>
      <LiveInboxScreen />
      <PageHeader
        title="Sample records"
        subtitle="For trying out the workflow. They are kept in this browser only and are not saved to the server."
      />

      <div className="kpi-row">
        {demoData.kpis['s-inbox'].map((kpi, index) => (
          <article key={kpi.label} className="min-w-[150px] flex-1 rounded-[11px] border border-[var(--border)] bg-[var(--card)] px-4 py-3.5">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text2)]">{kpi.label}</div>
            <div className="my-1 text-[26px] font-extrabold leading-[1.15]" style={{ color: kpiColors[index] }}>{counts[index]}</div>
            <div className="text-[10.5px] text-[var(--text2)]">{index === 2 ? 'Finance, MD, Technical, external' : kpi.note}</div>
          </article>
        ))}
      </div>

      <Card
        title="Waiting on me"
        icon="fa-inbox"
        action={<span className="muted">Updates live when another portal acts</span>}
      >
        <DataTable columns={columnsFor(waitingCols, 'waiting')} rows={waiting.map(inboxRow)} paginate={false} emptyText="Nothing waiting on you" />
      </Card>

      <Card
        title={`Submitted / acted on by me — in progress (${personal.length})`}
        icon="fa-paper-plane"
        action={<SearchBox onChange={setInProgressQuery} />}
      >
        <DataTable columns={columnsFor(inProgressCols)} rows={match(personal.map(inboxRow), inProgressQuery)} paginate={false} emptyText="Nothing submitted by you is in progress" />
      </Card>

      <div className="card-row">
        <Card title="With other QHSE portals">
          <DataTable columns={columnsFor(qhseCols)} rows={team.map(inboxRow)} paginate={false} emptyText="None" />
        </Card>
        <Card title="With roles that have no portal" action={<span className="badge badge--gray">Demo: simulate their response</span>}>
          <DataTable columns={columnsFor(noPortalCols, 'external')} rows={external.map(inboxRow)} paginate={false} emptyText="None" />
        </Card>
      </div>

      <Card title={`Completed — I took part (${completed.length})`} icon="fa-box-archive" action={(
        <div className="flex flex-wrap items-center gap-2">
          <SearchBox onChange={setDoneQuery} />
          <button type="button" className="btn btn--sm" onClick={() => {
            try { reset(); setMessage('Inbox demo responses reset') } catch { setMessage('The inbox demo could not be reset.') }
          }}><i className="fa-solid fa-rotate" aria-hidden="true" /> Reset demo data</button>
        </div>
      )}>
        <DataTable columns={columnsFor(completedCols)} rows={match(completed.map(inboxRow), doneQuery)} paginate={false} emptyText="None yet" />
      </Card>
      <div role="status">{message}</div>
      {viewed && (
        <RegisterRecordDetails row={viewed.row} columns={detailCols}
          historical={!viewed.spend && !viewed.row.source.simulated} onClose={() => setViewed(null)}>
          {viewed.spend && <SpendDetails record={viewed.spend} />}
          {viewed.row.source.simulated && (
            <ol className="request-audit__history">
              {viewed.row.source.events.map(({ role, action, date }, index) => (
                <li key={index}><div><strong>{action}</strong><div>{roleName(role)} · {date}</div></div></li>
              ))}
            </ol>
          )}
        </RegisterRecordDetails>
      )}
    </>
  )
}

export default InboxPage
