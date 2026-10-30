import KpiCard from '../KpiCard/KpiCard'
import DataTable from '../DataTable/DataTable'

const columns = [
  { key: 'ref', label: 'Ref' },
  { key: 'type', label: 'Type' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'activity', label: 'Activity' },
  { key: 'planned', label: 'Planned / held' },
  { key: 'by', label: 'Scheduled by' },
  { key: 'step', label: 'Current step' },
  { key: 'with', label: 'With' },
  { key: 'photos', label: 'Photos' },
  { key: 'action', label: 'Action' },
]

// Why: drills, toolbox talks and safety meetings share the same
// "office schedules, vessel performs" register, so they share one component.
// kpis and rows come from the UI-reference demo for that activity.
function ScheduleRegister({ kpis = [], rows = [] }) {
  return (
    <>
      <div className="kpi-row">
        {(kpis.length ? kpis : [
          { label: 'With vessel', value: '—', note: 'Acknowledge / conduct & report' },
          { label: 'Waiting on me', value: '—', note: 'Fleet Safety Officer' },
          { label: 'In office review', value: '—', note: 'Evaluate / repeat / register' },
          { label: 'Closed', value: '—', note: 'This period' },
        ]).map((kpi) => (
          <KpiCard key={kpi.label} label={kpi.label} value={kpi.value} note={kpi.note} />
        ))}
      </div>
      <DataTable columns={columns} rows={rows} emptyText="No records" />
    </>
  )
}

export default ScheduleRegister
