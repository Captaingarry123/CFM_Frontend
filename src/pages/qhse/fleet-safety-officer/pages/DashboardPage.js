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
        subtitle="Your records, verifications and deadlines — Safety Division, QHSE Department"
      />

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
