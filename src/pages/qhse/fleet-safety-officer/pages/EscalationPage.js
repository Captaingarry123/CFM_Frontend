import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader/PageHeader'
import Alert from '../components/Alert/Alert'
import KpiCard from '../components/KpiCard/KpiCard'
import Card from '../components/Card/Card'
import DataTable from '../components/DataTable/DataTable'
import { useForms } from '../stores/FormContext'
import { portalPath } from '../shared/config/nav/fleetSafetyOfficer'
import { demoData } from '../shared/data/demoData'

const toMeCols = [
  { key: 'ref', label: 'Ref' },
  { key: 'from', label: 'From' },
  { key: 'subject', label: 'Subject' },
  { key: 'related', label: 'Related' },
  { key: 'priority', label: 'Priority' },
  { key: 'status', label: 'Status' },
  { key: 'with', label: 'With' },
  { key: 'action', label: 'Action' },
]
const byMeCols = [
  { key: 'ref', label: 'Ref' },
  { key: 'to', label: 'Escalated to' },
  { key: 'subject', label: 'Subject' },
  { key: 'related', label: 'Related' },
  { key: 'priority', label: 'Priority' },
  { key: 'status', label: 'Status' },
  { key: 'with', label: 'With' },
  { key: 'action', label: 'Action' },
]

function EscalationPage() {
  const { openForm } = useForms()
  return (
    <>
      <PageHeader
        title="Escalations"
        subtitle="Escalated to you: Acknowledge, then Resolve — or Return / Escalate further with a reason. Raised by you: confirm the resolution or reopen it."
      >
        <Link to={portalPath('escmatrix')} className="btn">
          <i className="fa-solid fa-table-cells" /> Matrix
        </Link>
        <button type="button" className="btn btn--orange"
          onClick={() => openForm('m-escalate')}>
          <i className="fa-solid fa-arrow-up" /> Escalate
        </button>
      </PageHeader>

      <Alert icon="fa-scale-balanced">
        Every escalation is a record: <strong>Raise → Acknowledge → Resolve → Raiser confirms</strong>.
        Return, Escalate further, Reopen and Withdraw always need a reason, kept in the audit trail and
        on the related record. When a step's SLA is breached DexCentral raises an <strong>AUTO</strong>{' '}
        escalation to the next level, who must act on it.
      </Alert>

      <div className="kpi-row">
        {demoData.kpis['s-escalation'].map((kpi) => (
          <KpiCard key={kpi.label} label={kpi.label} value={kpi.value} note={kpi.note} />
        ))}
      </div>

      <Card title="Escalated to me — action required" icon="fa-inbox">
        <DataTable columns={toMeCols} rows={demoData.tables['s-escalation'][0]} emptyText="Nothing escalated to you" />
      </Card>
      <Card title="Raised by me" icon="fa-arrow-up">
        <DataTable columns={byMeCols} rows={demoData.tables['s-escalation'][1]} emptyText="You have not raised any escalations" />
      </Card>
    </>
  )
}

export default EscalationPage
