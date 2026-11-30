import PageHeader from '../components/PageHeader/PageHeader'
import Card from '../components/Card/Card'
import DataTable from '../components/DataTable/DataTable'
import { useForms } from '../stores/FormContext'
import { demoData } from '../shared/mocks/demoData'
import { roleLabels } from '../shared/constants/workflows'
import { taskActions, taskDisplayStatus, taskForms, taskOpen, taskOwner, useTaskStore } from '../shared/services/taskService'
import { useRequestStore } from '../shared/services/requestService'
import '../components/KpiCard/KpiCard.css'

const toMeCols = [
  { key: 'task', label: 'Task' },
  { key: 'title', label: 'Title' },
  { key: 'related', label: 'Related' },
  { key: 'by', label: 'Assigned By' },
  { key: 'due', label: 'Due' },
  { key: 'priority', label: 'Priority' },
  { key: 'status', label: 'Status' },
  { key: 'action', label: 'Action' },
]
const byMeCols = [
  { key: 'task', label: 'Task' },
  { key: 'title', label: 'Title' },
  { key: 'to', label: 'Assigned To' },
  { key: 'due', label: 'Due' },
  { key: 'priority', label: 'Priority' },
  { key: 'status', label: 'Status' },
  { key: 'action', label: 'Action' },
]

// Task cycle: Assign → Acknowledge → Close Out → Verify & Close.
// The Fleet Safety Officer receives tasks from L3/L4 and assigns to the L1 Safety Assistant.
function TasksPage() {
  const { openForm } = useForms()
  const records = useTaskStore((state) => state.records)
  const showRequest = useRequestStore((state) => state.showRequest)
  const openFirst = (a, b) => Number(taskOpen(b)) - Number(taskOpen(a))
  const incoming = records.filter(({ assignee }) => assignee === 'FSO').sort(openFirst)
  const outgoing = records.filter(({ by }) => by === 'FSO').sort(openFirst)
  const counts = [
    incoming.filter((task) => taskOpen(task) && task.step === 1).length,
    incoming.filter((task) => taskOpen(task) && task.step === 2).length,
    outgoing.filter((task) => taskOpen(task) && task.step === 3).length,
    outgoing.filter(taskOpen).length,
  ]
  const colors = [undefined, 'var(--gold)', 'var(--brand-light)', undefined]
  const dueFormatter = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', timeZone: 'UTC' })
  const rowsFor = (tasks) => tasks.map((task) => {
    const { id, title, by, assignee, values, step } = task
    const [label, badge] = taskDisplayStatus(task)
    const due = new Date(values.due)
    return {
      id, title, step, related: values.rel || '—', by: roleLabels[by], to: roleLabels[assignee],
      due: Number.isNaN(due.getTime()) ? values.due || '—' : dueFormatter.format(due),
      priority: [{ text: values.pri || 'Normal', badge: values.pri === 'Critical' ? 'red' : values.pri === 'High' ? 'gold' : 'blue' }],
      status: [{ text: label, badge }], canAct: taskOpen(task) && taskOwner(task) === 'FSO',
    }
  })
  const columnsFor = (columns) => columns.map((column) => {
    if (column.key === 'task') return { ...column, render: ({ id }) => (
      <button type="button" className="whitespace-nowrap font-bold text-[var(--brand-light)] underline decoration-dotted underline-offset-[3px]"
        onClick={() => showRequest(id)}>{id}</button>
    ) }
    if (column.key === 'action') return { ...column, render: ({ id, step, canAct }) => canAct
      ? <button type="button" className="btn btn--primary btn--sm" onClick={() => openForm(taskForms[step], id)}>{taskActions[step]}</button>
      : <span className="muted">—</span> }
    return column
  })
  return (
    <>
      <PageHeader
        title="Tasks"
        subtitle="Tasks assigned to you, and tasks you assigned to the Safety Assistant — Assign → Acknowledge → Close Out → Verify & Close"
      />

      <div className="kpi-row">
        {demoData.kpis['s-tasks'].map(({ label, note }, index) => (
          <article key={label} className="min-w-[150px] flex-1 rounded-[11px] border border-[var(--border)] bg-[var(--card)] px-4 py-3.5">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text2)]">{label}</div>
            <div className="my-1 text-[26px] font-extrabold leading-[1.15]" style={{ color: colors[index] }}>{counts[index]}</div>
            <div className="text-[10.5px] text-[var(--text2)]">{note}</div>
          </article>
        ))}
      </div>

      <Card title="Tasks assigned to me" icon="fa-inbox">
        <DataTable columns={columnsFor(toMeCols)} rows={rowsFor(incoming)} paginate={false} emptyText="No tasks assigned to you" />
      </Card>

      <Card
        title="Tasks I assigned"
        icon="fa-user-plus"
        action={
          <button type="button" className="btn btn--primary btn--sm"
          onClick={() => openForm('m-assign')}>
            <i className="fa-solid fa-plus" /> Assign Task
          </button>
        }
      >
        <DataTable columns={columnsFor(byMeCols)} rows={rowsFor(outgoing)} paginate={false} emptyText="You have not assigned any tasks" />
      </Card>
    </>
  )
}

export default TasksPage
