import { Link } from 'react-router-dom'
import Alert from '../components/Alert/Alert'
import PageHeader from '../components/PageHeader/PageHeader'
import TileGrid from '../components/TileGrid/TileGrid'
import { createGroups } from '../shared/constants/createTiles'
import { portalPath } from '../shared/constants/navigation'
import './CreateRecordPage.css'

function CreateRecordPage() {
  return (
    <>
      <PageHeader
        title="Create Record"
        subtitle="Office records you start — schedules, audits, CAPA, bulletins, requests. Vessel reports come from the Vessel Portal into your Live Inbox for review."
      />
      <Alert icon="fa-ship">
        Incidents, near misses, observations, risk assessments / JSAs, defects, PPE issues, drill / toolbox-talk /
        meeting reports and fuel data are <strong>submitted from the vessel</strong> by the responsible rank.
        They reach your <Link className="create-inbox-link" to={portalPath('inbox')}>Live Inbox</Link> for review.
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
