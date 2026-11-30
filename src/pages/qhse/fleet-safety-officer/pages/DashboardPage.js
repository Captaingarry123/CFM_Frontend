import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader/PageHeader'
import Card from '../components/Card/Card'
import DataTable from '../components/DataTable/DataTable'
import TileGrid from '../components/TileGrid/TileGrid'
import { quickCreate } from '../shared/constants/createTiles'
import { portalPath } from '../shared/constants/navigation'
import { demoData } from '../shared/mocks/demoData'
import { inboxSections, useInboxRecords } from '../shared/services/inboxService'
import './DashboardPage.css'

const queueDestinations = {
  'PTW-CB-0412': 'ptw',
  'RA-010': 'risk',
  'INC-2026-039': 'incidents',
  'NM-2026-090': 'near-miss',
  'CAPA-2026-019': 'capa',
  'DRL-2026-116': 'drills',
}
const kpiColors = ['var(--brand-light)', undefined, 'var(--danger)', 'var(--gold)', undefined, 'var(--gold)']

const queueCols = [
  { key: 'record', label: 'Record', render: ({ record }) => <strong className="whitespace-nowrap">{record}</strong> },
  { key: 'action', label: 'Action' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'sla', label: 'SLA' },
  { key: 'open', label: '', render: ({ id }) => (
    <Link to={portalPath(queueDestinations[id])} className="btn btn--primary btn--sm" aria-label={`Open ${id}`}>Open</Link>
  ) },
]

function DashboardPage() {
  const inboxCount = inboxSections(useInboxRecords()).waiting.length
  return (
    <>
      <PageHeader
        title="Fleet Safety Officer Dashboard"
        subtitle="Your records, verifications and deadlines — Safety Division, QHSE Department — April 2026"
      />

      <aside className="dashboard-ai" aria-labelledby="fso-dashboard-ai">
        <h3 id="fso-dashboard-ai"><i className="fa-solid fa-robot" aria-hidden="true" /> DexCentral AI</h3>
        <p>
          2 items are past SLA and will auto-escalate to the Safety Superintendent within 2 hours:{' '}
          <strong>PTW-CB-0412</strong> (gas log missing, enclosed space in progress) and <strong>RA-010</strong> completeness check.
          MT Global Horizon&apos;s enclosed space drill is 65 days overdue — log a drill directive request or escalate.
        </p>
      </aside>

      <div className="dashboard-kpis">
        {demoData.kpis['s-dash'].map((kpi, index) => (
          <div className="dashboard-kpi" key={kpi.label}>
            <div className="dashboard-kpi__label">{kpi.label}</div>
            <div className="dashboard-kpi__value" style={{ color: kpiColors[index] }}>
              {kpi.label === 'My Action Queue' ? inboxCount : kpi.value}
            </div>
            <div className="dashboard-kpi__note">{kpi.note}</div>
          </div>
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
          <DataTable tableId="tbl-queue" columns={queueCols} rows={demoData.tables['s-dash'][0]}
            paginate={false} emptyText="Your action queue is empty" />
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
