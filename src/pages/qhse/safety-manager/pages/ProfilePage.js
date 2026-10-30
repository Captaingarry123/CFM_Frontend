import QhseRankProfilePage from '../../shared/components/QhseRankProfilePage'
import { pathFor } from '../shared/nav'

export default function ProfilePage() {
  return (
    <div className="screen active">
      <QhseRankProfilePage
        portalName="Safety Manager"
        loginRole="safety-manager"
        accessLevel="L4 · Safety Division"
        chips={['QHSE · Safety', 'L4']}
        stats={[
          { value: '—', label: 'Pending approvals', icon: 'fa-solid fa-stamp' },
          { value: '—', label: 'Open incidents', icon: 'fa-solid fa-triangle-exclamation' },
          { value: '—', label: 'RAs to review', icon: 'fa-solid fa-scale-balanced' },
          { value: '—', label: 'Escalations', icon: 'fa-solid fa-arrow-up-right-from-square' },
        ]}
        settingsPath={pathFor('settings')}
      />
    </div>
  )
}
