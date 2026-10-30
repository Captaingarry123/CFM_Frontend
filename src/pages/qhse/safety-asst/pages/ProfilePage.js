import QhseRankProfilePage from '../../shared/components/QhseRankProfilePage'

export default function SafetyAssistantProfilePage() {
  return (
    <QhseRankProfilePage
      portalName="Safety Assistant"
      loginRole="safety-asst"
      accessLevel="L1 · Safety Division"
      chips={['QHSE · Safety', 'L1']}
      stats={[
        { value: '—', label: 'Waiting on me', icon: 'fa-solid fa-inbox' },
        { value: '—', label: 'Bulletins to chase', icon: 'fa-solid fa-envelope-circle-check' },
        { value: '—', label: 'Certs to track', icon: 'fa-solid fa-certificate' },
        { value: '—', label: 'Tasks', icon: 'fa-solid fa-list-check' },
      ]}
      settingsPath="/client/safety-assistant/settings"
    />
  )
}
