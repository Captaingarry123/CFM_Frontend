import PageHeader from '../components/PageHeader/PageHeader'
import Alert from '../components/Alert/Alert'
import ScheduleRegister from '../components/ScheduleRegister/ScheduleRegister'
import DataTable from '../components/DataTable/DataTable'
import { useForms } from '../stores/FormContext'
import { demoData } from '../shared/data/demoData'

const earlierCols = [
  { key: 'ref', label: 'Ref' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'topic', label: 'Topic' },
  { key: 'type', label: 'Type' },
  { key: 'date', label: 'Date' },
  { key: 'by', label: 'Conducted By' },
  { key: 'attendees', label: 'Attendees' },
  { key: 'status', label: 'Status' },
]

function TrainingPage() {
  const { openForm } = useForms()
  return (
    <>
      <PageHeader
        title="Toolbox Talks & Training"
        subtitle="Schedule topics, follow the vessel's report and review it — attendance feeds each crew member's training history"
      >
        <button type="button" className="btn btn--primary"
          onClick={() => openForm('f-tbt-sched')}>
          <i className="fa-solid fa-calendar-plus" /> Schedule Toolbox Talk / Training
        </button>
      </PageHeader>
      <Alert>
        <strong>Office schedules → vessel performs.</strong> Schedule a topic with its key points and
        material. The Master acknowledges, conducts it and sends a report with{' '}
        <strong>photos, brief notes, observations and lessons learned</strong>. You then review it;
        the Safety Assistant updates training records.
      </Alert>
      <ScheduleRegister kpis={demoData.kpis['s-training']} rows={demoData.tables['s-training'][0]} />
      <h4 className="subhead">Earlier records</h4>
      <DataTable columns={earlierCols} rows={demoData.tables['s-training'][1]} emptyText="No earlier records" />
    </>
  )
}

export default TrainingPage
