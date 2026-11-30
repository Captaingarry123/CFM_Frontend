import { useState } from 'react'
import PageHeader from '../components/PageHeader/PageHeader'
import Alert from '../components/Alert/Alert'
import ScheduleRegister from '../components/ScheduleRegister/ScheduleRegister'
import DataTable from '../components/DataTable/DataTable'
import { useForms } from '../stores/FormContext'
import { demoData } from '../shared/mocks/demoData'
import RegisterRecordDetails from '../components/RegisterRecordDetails'
import { useRequestStore } from '../shared/services/requestService'
import { useTrainingStore } from '../shared/services/trainingService'
import { roleLabels, workflows } from '../shared/constants/workflows'

const renderRef = ({ ref }) => <strong className="whitespace-nowrap">{ref}</strong>
const earlierCols = [
  { key: 'ref', label: 'Ref', render: renderRef },
  { key: 'vessel', label: 'Vessel' },
  { key: 'topic', label: 'Topic' },
  { key: 'type', label: 'Type' },
  { key: 'date', label: 'Date' },
  { key: 'by', label: 'Conducted By' },
  { key: 'attendees', label: 'Attendees' },
  { key: 'status', label: 'Status' },
]
const workflow = workflows['WF-TBT']
const historicalRows = demoData.tables['s-training'][1].filter(({ id }) => id === 'TBT-2026-062')
const colors = ['var(--gold)', 'var(--brand-light)', undefined, 'var(--success)']

function TrainingPage() {
  const { openForm } = useForms()
  const records = useTrainingStore((state) => state.records)
  const showRequest = useRequestStore((state) => state.showRequest)
  const [historical, setHistorical] = useState(null)
  const counts = [0, 0, 0, 0]
  const rows = records.filter(({ status }) => status !== 'Draft').map((record) => {
    const { id, vessel, title, values, status, step, by, created } = record
    const closed = status === 'Closed'
    const [owner, action] = workflow.steps[step] || []
    const withVessel = owner === 'MASTER'
    const canAct = !closed && owner === 'FSO'
    counts[closed ? 3 : withVessel ? 0 : canAct ? 1 : 2] += 1
    const stepLabel = action?.split(' — ')[0] || '—'
    const isOverdue = !closed && withVessel && values.plan_date && values.plan_date < '2026-04-28'
    const state = closed ? [{ text: 'Closed', badge: 'green' }] : [
      { text: status === 'Returned' ? 'Returned' : `Step ${step + 1}/${workflow.steps.length}`, badge: status === 'Returned' ? 'gold' : 'blue' },
      { text: `${stepLabel} · ${roleLabels[owner]}`, muted: true },
    ]
    return {
      id, ref: id, vessel, activity: title, canAct, scheduled: true, closed,
      type: workflow.short, planned: values.date_done || values.plan_date || '—',
      by: roleLabels[by], with: closed ? '—' : roleLabels[owner], photos: values.photos?.length || 0,
      step: [
        { text: closed ? 'Closed' : status === 'Returned' ? 'Returned' : stepLabel,
          badge: closed ? 'green' : status === 'Returned' || withVessel ? 'gold' : canAct ? 'brand' : 'blue' },
        ...(isOverdue ? [{ text: 'Overdue', badge: 'red' }] : []),
      ],
      earlier: { id, ref: id, vessel, topic: title, type: values.type, date: values.date_done || created,
        by: roleLabels[by], attendees: values.att?.length || '—', status: state, scheduled: true, canAct },
    }
  }).sort((a, b) => Number(a.closed) - Number(b.closed))

  const renderAction = (row) => row.canAct
    ? <button type="button" className="btn btn--primary btn--sm" onClick={() => openForm('f-tbt-review', row.id)}>Act</button>
    : <button type="button" className="btn btn--sm" onClick={() => row.scheduled ? showRequest(row.id) : setHistorical(row)}>View</button>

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
      <ScheduleRegister kpis={demoData.kpis['s-training'].map((kpi, index) => ({ ...kpi, value: counts[index], color: colors[index] }))}
        renderKpi={({ label, value, note, color }) => (
          <article key={label} className="min-w-[150px] flex-1 rounded-[11px] border border-[var(--border)] bg-[var(--card)] px-4 py-3.5">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text2)]">{label}</div>
            <div className="my-1 text-[26px] font-extrabold leading-[1.15]" style={{ color }}>{value}</div>
            <div className="text-[10.5px] text-[var(--text2)]">{note}</div>
          </article>
        )}
        rows={rows} paginate={false} columnRenderers={{
          ref: renderRef, action: renderAction,
          photos: ({ photos }) => photos ? <><i className="fa-solid fa-image" aria-hidden="true" /> {photos}</> : '—',
        }} />
      <h4 className="subhead">Earlier records</h4>
      <DataTable tableId="tbl-tbt" columns={[...earlierCols, { key: 'action', label: 'Action', render: renderAction }]}
        rows={[...rows.map((row) => row.earlier), ...historicalRows]} paginate={false} emptyText="No earlier records" />
      {historical && <RegisterRecordDetails row={historical} columns={earlierCols} historical onClose={() => setHistorical(null)} />}
    </>
  )
}

export default TrainingPage
