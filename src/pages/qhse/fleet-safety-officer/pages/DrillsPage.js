import PageHeader from '../components/PageHeader/PageHeader'
import Alert from '../components/Alert/Alert'
import ScheduleRegister from '../components/ScheduleRegister/ScheduleRegister'
import { useForms } from '../stores/FormContext'
import { demoData } from '../shared/mocks/demoData'
import { useDrillStore } from '../shared/services/drillService'
import { useRequestStore } from '../shared/services/requestService'
import { roleLabels, workflows } from '../shared/constants/workflows'

const workflow = workflows['WF-DRILL']
const colors = ['var(--gold)', 'var(--brand-light)', undefined, 'var(--success)']

// Office schedules the drill, the vessel performs and reports, the FSO evaluates.
function DrillsPage() {
  const { openForm } = useForms()
  const records = useDrillStore((state) => state.records)
  const showRequest = useRequestStore((state) => state.showRequest)
  const counts = [0, 0, 0, 0]
  const rows = records.filter(({ status }) => status !== 'Draft').map((record) => {
    const { id, vessel, values, by, step, status } = record
    const closed = status === 'Closed'
    const [owner, action] = workflow.steps[step] || []
    const withVessel = owner === 'MASTER'
    const canAct = !closed && owner === 'FSO'
    const returned = status === 'Returned'
    counts[closed ? 3 : withVessel ? 0 : canAct ? 1 : 2] += 1
    const today = record.created === '28 Apr' ? '2026-04-28'
      : new Intl.DateTimeFormat('sv-SE', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
    const overdue = !closed && withVessel && values.plan_date && values.plan_date < today
    return {
      id, ref: id, vessel, type: workflow.short, activity: `${values.drill} drill`,
      planned: values.date_done || values.plan_date || '—', by: roleLabels[by], with: closed ? '—' : roleLabels[owner],
      photos: values.photos?.length || 0, canAct, closed,
      step: [
        { text: closed ? 'Closed' : returned ? 'Returned' : action?.split(' — ')[0].split(' (')[0],
          badge: closed ? 'green' : returned || withVessel ? 'gold' : canAct ? 'brand' : 'blue' },
        ...(overdue ? [{ text: 'Overdue', badge: 'red' }] : []),
      ],
    }
  }).sort((a, b) => Number(a.closed) - Number(b.closed))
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
      <ScheduleRegister kpis={demoData.kpis['s-drills'].map((kpi, index) => ({ ...kpi, value: counts[index], color: colors[index] }))}
        renderKpi={({ label, value, note, color }) => (
          <article key={label} className="min-w-[150px] flex-1 rounded-[11px] border border-[var(--border)] bg-[var(--card)] px-4 py-3.5">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text2)]">{label}</div>
            <div className="my-1 text-[26px] font-extrabold leading-[1.15]" style={{ color }}>{value}</div>
            <div className="text-[10.5px] text-[var(--text2)]">{note}</div>
          </article>
        )}
        rows={rows} paginate={false} columnRenderers={{
          ref: ({ ref }) => <strong className="whitespace-nowrap">{ref}</strong>,
          photos: ({ photos }) => photos ? <><i className="fa-solid fa-image" aria-hidden="true" /> {photos}</> : '—',
          action: ({ id, canAct }) => canAct
            ? <button type="button" className="btn btn--primary btn--sm" onClick={() => openForm('f-drill-eval', id)}>Act</button>
            : <button type="button" className="btn btn--sm" onClick={() => showRequest(id)}>View</button>,
        }} />
    </>
  )
}

export default DrillsPage
