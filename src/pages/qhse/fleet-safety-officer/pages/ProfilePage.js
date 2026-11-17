import QhseRankProfilePage from '../../shared/components/QhseRankProfilePage'
import { portalPath } from '../shared/config/nav/fleetSafetyOfficer'

export default function ProfilePage() {
  return (
    <QhseRankProfilePage
      portalName="Fleet Safety Officer"
      loginRole="fleet-safety-officer"
      accessLevel="L2 · Safety Division"
      chips={['QHSE - Safety', 'L2']}
      stats={[
        { value: '—', label: 'Waiting on me', icon: 'fa-solid fa-inbox' },
        { value: '—', label: 'My records', icon: 'fa-solid fa-folder-open' },
        { value: '—', label: 'Incidents open', icon: 'fa-solid fa-triangle-exclamation' },
        { value: '—', label: 'CAPA to verify', icon: 'fa-solid fa-rotate' },
      ]}
      settingsPath={portalPath('settings')}
    />
  )
}
