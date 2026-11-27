import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader/PageHeader'
import Alert from '../components/Alert/Alert'
import TileGrid from '../components/TileGrid/TileGrid'
import { createGroups } from '../shared/config/createTiles'
import { portalPath } from '../shared/config/nav/fleetSafetyOfficer'
import './CreateRecordPage.css'

function CreateRecordPage() {
  return (
    <>
      <PageHeader
        title="Create Record"
        subtitle="Office records you start — schedules, audits, CAPA, bulletins, requests. Vessel reports come from the Vessel Portal into your Live Inbox for review."
      />
      <Alert icon="fa-ship">
        Incidents, near misses, observations, risk assessments / JSAs, defects, PPE issues,
        drill / toolbox-talk / meeting reports and fuel data are <strong>submitted from the vessel</strong> by
        the responsible rank (Master, officers, engineers, crew) in their own portals and reach you in your{' '}
        <Link to={portalPath('inbox')}>Live Inbox</Link> for review. The office does not enter vessel reports.
      </Alert>
      {createGroups.map((group) => (
        <section key={group.group} className="create-group">
          <h4>{group.group}</h4>
          <TileGrid items={group.items} />
        </section>
      ))}
    </>
  )
}

export default CreateRecordPage
