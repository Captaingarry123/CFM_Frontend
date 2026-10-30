import PageHeader from '../components/PageHeader/PageHeader'
import Alert from '../components/Alert/Alert'
import ScheduleRegister from '../components/ScheduleRegister/ScheduleRegister'
import { useForms } from '../stores/FormContext'
import { demoData } from '../shared/data/demoData'

// Office schedules the drill, the vessel performs and reports, the FSO evaluates.
function DrillsPage() {
  const { openForm } = useForms()
  return (
    <>
      <PageHeader
        title="Drills"
        subtitle="Schedule drills, follow the vessel's acknowledgement and report, and evaluate (5 days)"
      >
        <button type="button" className="btn btn--primary"
          onClick={() => openForm('f-drill-sched')}>
          <i className="fa-solid fa-calendar-plus" /> Schedule Drill
        </button>
      </PageHeader>
      <Alert>
        <strong>Office schedules → vessel performs.</strong> You (or the Superintendent / Safety
        Manager) schedule the drill; issuing notifies the Master and the office above you. The Master
        acknowledges, conducts it and sends a report with{' '}
        <strong>photos, brief notes, observations and lessons learned</strong>. You then evaluate it;
        Fair / Poor goes to the Safety Manager for a repeat.
      </Alert>
      <ScheduleRegister kpis={demoData.kpis['s-drills']} rows={demoData.tables['s-drills'][0]} />
    </>
  )
}

export default DrillsPage
