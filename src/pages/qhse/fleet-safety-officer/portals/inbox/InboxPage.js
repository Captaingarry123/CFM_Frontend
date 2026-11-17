import PageHeader from '../../components/PageHeader/PageHeader'
import KpiCard from '../../components/KpiCard/KpiCard'
import Card from '../../components/Card/Card'
import DataTable from '../../components/DataTable/DataTable'
import { demoData } from '../../shared/data/demoData'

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
function InboxPage() {
  const [waiting, inProgress, otherPortals, noPortal, done] = demoData.tables['s-inbox']

  return (
    <>
      <PageHeader
        title="Live Inbox"
        subtitle="Records routed to you from every Safety Division portal. Click a reference for its audit trail."
      />

      <div className="kpi-row">
        {demoData.kpis['s-inbox'].map((kpi) => (
          <KpiCard key={kpi.label} label={kpi.label} value={kpi.value} note={kpi.note} />
        ))}
      </div>

      <Card
        title="Waiting on me"
        icon="fa-inbox"
        action={<span className="muted">Updates live when another portal acts</span>}
      >
        <DataTable columns={waitingCols} rows={waiting} emptyText="Nothing waiting on you" />
      </Card>

      <Card title="Submitted / acted on by me — in progress" icon="fa-paper-plane">
        <DataTable columns={inProgressCols} rows={inProgress} emptyText="Nothing submitted by you is in progress" />
      </Card>

      <div className="card-row">
        <Card title="With other QHSE portals">
          <DataTable columns={qhseCols} rows={otherPortals} emptyText="None" />
        </Card>
        <Card title="With roles that have no portal">
          <DataTable columns={noPortalCols} rows={noPortal} emptyText="None" />
        </Card>
      </div>

      <Card title="Completed — I took part" icon="fa-box-archive">
        <DataTable columns={completedCols} rows={done} emptyText="None yet" />
      </Card>
    </>
  )
}

export default InboxPage
