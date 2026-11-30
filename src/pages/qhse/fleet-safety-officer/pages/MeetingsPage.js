import { useState } from 'react'
import PageHeader from '../components/PageHeader/PageHeader'
import Alert from '../components/Alert/Alert'
import ScheduleRegister from '../components/ScheduleRegister/ScheduleRegister'
import DataTable from '../components/DataTable/DataTable'
import { demoData } from '../shared/mocks/demoData'
import RegisterRecordDetails from '../components/RegisterRecordDetails'
import { useForms } from '../stores/FormContext'
import { useMeetingStore } from '../shared/services/meetingService'
import { useRequestStore } from '../shared/services/requestService'
import { roleLabels, workflows } from '../shared/constants/workflows'

const renderRef = ({ ref }) => <strong className="whitespace-nowrap">{ref}</strong>
const earlierCols = [
  { key: 'ref', label: 'Ref', render: renderRef },
  { key: 'vessel', label: 'Vessel' },
  { key: 'date', label: 'Date' },
  { key: 'chair', label: 'Chaired By' },
  { key: 'attendees', label: 'Attendees' },
  { key: 'actions', label: 'Actions Raised' },
  { key: 'status', label: 'Status' },
]
const workflow = workflows['WF-MTG']
const [scheduledRows, earlierRows] = demoData.tables['s-meetings']
const kpiColors = ['var(--gold)', 'var(--brand-light)', undefined, 'var(--success)']

function MeetingsPage() {
  const { openForm } = useForms()
  const showRequest = useRequestStore((state) => state.showRequest)
  const records = useMeetingStore((state) => state.records)
  const [historicalRow, setHistoricalRow] = useState(null)
  const counts = [0, 0, 0, 0]
  const meetings = records.map((record) => {
    const closed = record.status === 'Closed'
    counts[closed ? 3 : record.step] += 1
    const [role, action] = workflow.steps[record.step] || []
    return {
      id: record.id, ref: record.id, canAct: !closed && role === 'FSO',
      with: closed ? '—' : roleLabels[role],
      step: [closed ? { text: 'Closed', badge: 'green' } : record.status === 'Returned'
        ? { text: 'Returned', badge: 'gold' }
        : { text: action.split(' — ')[0], badge: role === 'FSO' ? 'brand' : role === 'MASTER' ? 'gold' : 'blue' }],
      status: closed ? [{ text: 'Closed', badge: 'green' }] : [
        { text: record.status === 'Returned' ? 'Returned' : `Step ${record.step + 1}/${workflow.steps.length}`, badge: record.status === 'Returned' ? 'gold' : 'blue' },
        { text: `${action.split(' — ')[0]} · ${roleLabels[role]}`, muted: true },
      ],
      photos: record.values.photos?.length || 0,
    }
  })
  const liveById = new Map(meetings.map((record) => [record.id, record]))
  const renderAction = (row) => {
    const live = liveById.get(row.id)
    if (live?.canAct) return <button type="button" className="btn btn--primary btn--sm" onClick={() => openForm('f-mtg-review', row.id)}>Act</button>
    return <button type="button" className="btn btn--sm" onClick={() => live ? showRequest(row.id) : setHistoricalRow(row)}>View</button>
  }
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
      <ScheduleRegister
        kpis={demoData.kpis['s-meetings'].map((kpi, index) => ({ ...kpi, value: counts[index], color: kpiColors[index] }))}
        renderKpi={({ label, value, note, color }) => (
          <article key={label} className="min-w-[150px] flex-1 rounded-[11px] border border-[var(--border)] bg-[var(--card)] px-4 py-3.5">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text2)]">{label}</div>
            <div className="my-1 text-[26px] font-extrabold leading-[1.15]" style={{ color }}>{value}</div>
            <div className="text-[10.5px] text-[var(--text2)]">{note}</div>
          </article>
        )}
        rows={scheduledRows.map((row) => ({ ...row, ...liveById.get(row.id) }))}
        columnRenderers={{
          ref: renderRef,
          by: ({ by }) => <span className="text-[var(--text2)]">{by}</span>,
          photos: ({ photos }) => photos ? <><i className="fa-solid fa-image" aria-hidden="true" /> {photos}</> : '—',
          action: renderAction,
        }}
        paginate={false}
      />
      <h4 className="subhead">Earlier meetings</h4>
      <DataTable tableId="tbl-mtg" columns={[...earlierCols, { key: 'action', label: 'Action', render: renderAction }]}
        rows={earlierRows.map((row) => ({ ...row, ...liveById.get(row.id) }))}
        paginate={false} emptyText="No earlier meetings" />
      {historicalRow && <RegisterRecordDetails row={historicalRow} columns={earlierCols} historical onClose={() => setHistoricalRow(null)} />}
    </>
  )
}

export default MeetingsPage
