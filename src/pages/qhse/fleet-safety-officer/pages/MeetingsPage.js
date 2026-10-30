import PageHeader from '../components/PageHeader/PageHeader'
import Alert from '../components/Alert/Alert'
import ScheduleRegister from '../components/ScheduleRegister/ScheduleRegister'
import DataTable from '../components/DataTable/DataTable'
import { demoData } from '../shared/data/demoData'

const earlierCols = [
  { key: 'ref', label: 'Ref' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'date', label: 'Date' },
  { key: 'chair', label: 'Chaired By' },
  { key: 'attendees', label: 'Attendees' },
  { key: 'actions', label: 'Actions Raised' },
  { key: 'status', label: 'Status' },
]

function MeetingsPage() {
  return (
    <>
      <PageHeader
        title="Safety Committee Meetings"
        subtitle="Monthly shipboard minutes sent by the Master — you review them and raise CAPA for safety actions"
      />
      <Alert>
        Meetings are held on board. The Master sends minutes with photos and actions; emailed minutes
        are entered by the Safety Assistant. You review; the Safety Assistant files and tracks the
        actions.
      </Alert>
      <ScheduleRegister kpis={demoData.kpis['s-meetings']} rows={demoData.tables['s-meetings'][0]} />
      <h4 className="subhead">Earlier meetings</h4>
      <DataTable columns={earlierCols} rows={demoData.tables['s-meetings'][1]} emptyText="No earlier meetings" />
    </>
  )
}

export default MeetingsPage
