import QhseRankProfilePage from '../../shared/components/QhseRankProfilePage'
import { pagePath } from '../shared/navigation'

export default function ProfilePage() {
  return (
    <div className="screen active">
      <QhseRankProfilePage
        portalName="Safety Superintendent"
        loginRole="safety-supt"
        accessLevel="L3 · Safety Division"
        chips={['QHSE · Safety', 'L3']}
        stats={[
          { value: '—', label: 'Open investigations', icon: 'fa-solid fa-file-circle-check' },
          { value: '—', label: 'Inspections (30d)', icon: 'fa-solid fa-magnifying-glass' },
          { value: '—', label: 'RAs to review', icon: 'fa-solid fa-scale-balanced' },
          { value: '—', label: 'Spend to approve', icon: 'fa-solid fa-sack-dollar' },
        ]}
        settingsPath={pagePath('settings')}
      />
    </div>
  )
}
