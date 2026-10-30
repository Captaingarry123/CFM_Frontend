import QhseRankProfilePage from '../../shared/components/QhseRankProfilePage'

export default function DpaProfilePage({ stats, onSettings }) {
  return (
    <QhseRankProfilePage
      portalName="DPA"
      loginRole="dpa"
      accessLevel="L5 · Safety Division"
      chips={['QHSE · Safety', 'L5']}
      stats={stats || [
        { value: '—', label: 'Open NCRs', icon: 'fa-solid fa-circle-exclamation' },
        { value: '—', label: 'Pending approvals', icon: 'fa-solid fa-stamp' },
        { value: '—', label: 'Vessels under oversight', icon: 'fa-solid fa-ship' },
        { value: '—', label: 'Active escalations', icon: 'fa-solid fa-triangle-exclamation' },
      ]}
      onSettings={onSettings}
    />
  )
}
