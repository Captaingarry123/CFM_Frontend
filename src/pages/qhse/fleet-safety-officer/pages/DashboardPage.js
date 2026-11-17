import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader/PageHeader'
import KpiCard from '../components/KpiCard/KpiCard'
import Card from '../components/Card/Card'
import DataTable from '../components/DataTable/DataTable'
import TileGrid from '../components/TileGrid/TileGrid'
import { quickCreate } from '../shared/config/createTiles'
import { portalPath } from '../shared/config/nav/fleetSafetyOfficer'
import { demoData } from '../shared/data/demoData'
import './DashboardPage.css'

const queueCols = [
  { key: 'record', label: 'Record' },
  { key: 'action', label: 'Action' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'sla', label: 'SLA' },
  { key: 'open', label: '' },
]

function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Fleet Safety Officer Dashboard"
        subtitle="Your records, verifications and deadlines — Safety Division, QHSE Department — April 2026"
      />

      <div className="ai-panel">
        <div className="ai-label">
          <i className="fa-solid fa-robot" /> DexCentral AI
        </div>
        2 items are past SLA and will auto-escalate to the Safety Superintendent within 2 hours:{' '}
        <strong>PTW-CB-0412</strong> (gas log missing, enclosed space in progress) and{' '}
        <strong>RA-010</strong> completeness check. MT Global Horizon&apos;s enclosed space drill is
        65 days overdue — log a drill directive request or escalate.
      </div>

      <div className="kpi-row">
        {demoData.kpis['s-dash'].map((kpi) => (
          <KpiCard key={kpi.label} label={kpi.label} value={kpi.value} note={kpi.note} />
        ))}
      </div>

      <div className="dashboard-row">
        <Card
          title="My Action Queue"
          icon="fa-list-check"
          action={
            <Link to={portalPath('workflows')} className="btn">
              Workflows
            </Link>
          }
        >
          <DataTable columns={queueCols} rows={demoData.tables['s-dash'][0]} emptyText="Your action queue is empty" />
        </Card>

        <Card
          title="Quick Create"
          icon="fa-bolt"
          action={
            <Link to={portalPath('create')} className="btn">
              All forms
            </Link>
          }
        >
          <TileGrid items={quickCreate} compact />
        </Card>
      </div>
    </>
  )
}

export default DashboardPage
