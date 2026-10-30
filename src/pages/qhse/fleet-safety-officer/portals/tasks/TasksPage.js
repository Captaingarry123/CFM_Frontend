import PageHeader from '../../components/PageHeader/PageHeader'
import KpiCard from '../../components/KpiCard/KpiCard'
import Card from '../../components/Card/Card'
import DataTable from '../../components/DataTable/DataTable'
import { useForms } from '../../stores/FormContext'
import { demoData } from '../../shared/data/demoData'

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
  return (
    <>
      <PageHeader
        title="Tasks"
        subtitle="Tasks assigned to you, and tasks you assigned to the Safety Assistant — Assign → Acknowledge → Close Out → Verify & Close"
      />

      <div className="kpi-row">
        {demoData.kpis['s-tasks'].map((kpi) => (
          <KpiCard key={kpi.label} label={kpi.label} value={kpi.value} note={kpi.note} />
        ))}
      </div>

      <Card title="Tasks assigned to me" icon="fa-inbox">
        <DataTable columns={toMeCols} rows={demoData.tables['s-tasks'][0]} emptyText="No tasks assigned to you" />
      </Card>

      <Card
        title="Tasks I assigned"
        icon="fa-user-plus"
        action={
          <button type="button" className="btn btn--primary"
          onClick={() => openForm('m-assign')}>
            <i className="fa-solid fa-plus" /> Assign Task
          </button>
        }
      >
        <DataTable columns={byMeCols} rows={demoData.tables['s-tasks'][1]} emptyText="You have not assigned any tasks" />
      </Card>
    </>
  )
}

export default TasksPage
