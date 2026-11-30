import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader/PageHeader'
import Alert from '../components/Alert/Alert'
import Card from '../components/Card/Card'
import DataTable from '../components/DataTable/DataTable'
import { useForms } from '../stores/FormContext'
import { portalPath } from '../shared/constants/navigation'
import { roleLabels } from '../shared/constants/workflows'
import { getEscalation, getEscalationSource, useRequestStore } from '../shared/services/requestService'
import { escalationForms, escalationIsOpen, escalationOwner, escalationRecords } from '../shared/services/escalationWorkflow'
import './EscalationPage.css'

const actions = ['Resubmit / Withdraw', 'Acknowledge', 'Resolve', 'Confirm']
const statusTones = {
  Escalated: 'purple', Acknowledged: 'teal', Returned: 'gold', Reopened: 'gold',
  'Resolved · Pending Confirmation': 'purple', Closed: 'green', Withdrawn: 'gray',
}
const openFirst = (a, b) => Number(escalationIsOpen(b)) - Number(escalationIsOpen(a))

function EscalationPage() {
  const { openForm } = useForms()
  const saved = useRequestStore((state) => state.escalations)
  const showRequest = useRequestStore((state) => state.showRequest)
  const runSlaCheck = useRequestStore((state) => state.runEscalationSlaCheck)
  const [slaMessage, setSlaMessage] = useState('')
  const records = escalationRecords(saved)
  const incoming = records.filter((record) => record.recipient === 'FSO' || record.chain.includes('FSO')).sort(openFirst)
  const raised = records.filter((record) => record.raiser === 'FSO' && !incoming.includes(record)).sort(openFirst)
  const actionable = records.filter((record) => escalationOwner(record) === 'FSO')
  const countStep = (step) => actionable.filter((record) => record.step === step).length
  const kpis = [
    ['To acknowledge', countStep(1), 'Escalated to me', 'var(--brand-light)'],
    ['To resolve', countStep(2), 'Acknowledged / Reopened', 'var(--gold)'],
    ['Raised by me — open', raised.filter(escalationIsOpen).length, `${countStep(0) + countStep(3)} need my answer`],
    ['Auto-escalations (SLA)', incoming.filter((record) => record.auto && escalationIsOpen(record)).length, 'Open, to me', 'var(--danger)'],
  ]

  const rowsFor = (list, isIncoming) => list.map((record) => {
    const { id, values, auto, raiser, chain, status, relatedId } = record
    const owner = escalationOwner(record)
    return {
      ...record,
      owner,
      subject: values.subj,
      from: auto ? [{ text: 'AUTO', badge: 'red' }, { text: roleLabels[raiser], muted: true }] : roleLabels[raiser],
      to: values.to,
      priority: [{ text: values.pri || 'Normal', badge: values.pri === 'Critical' ? 'red' : values.pri === 'High' ? 'gold' : 'blue' }],
      status: [
        { text: status, badge: statusTones[status] },
        ...(isIncoming && chain.length ? [{ text: `via ${chain.map((role) => roleLabels[role] || role).join(' → ')}`, muted: true }] : []),
      ],
      with: roleLabels[owner] || '—',
      canViewRelated: relatedId && relatedId !== id && (getEscalationSource(relatedId) || getEscalation(relatedId)),
    }
  })

  const columnsFor = (isIncoming) => [
    { key: 'id', label: 'Ref', render: ({ id }) => <strong className="escalation-ref">{id}</strong> },
    isIncoming ? { key: 'from', label: 'From' } : { key: 'to', label: 'Escalated to' },
    { key: 'subject', label: 'Subject' },
    { key: 'related', label: 'Related', render: ({ relatedId, canViewRelated }) => canViewRelated
      ? <button type="button" className="escalation-link" onClick={() => showRequest(relatedId)}>{relatedId}</button>
      : relatedId || '—' },
    { key: 'priority', label: 'Priority' },
    { key: 'status', label: 'Status' },
    { key: 'with', label: 'With' },
    { key: 'action', label: 'Action', render: ({ id, owner, step }) => owner === 'FSO'
      ? <button type="button" className="btn btn--primary btn--sm" onClick={() => openForm(escalationForms[step], id)}>{actions[step]}</button>
      : <button type="button" className="btn btn--sm" onClick={() => showRequest(id)}>View</button> },
  ]

  function checkSla() {
    try {
      const count = runSlaCheck()
      setSlaMessage(count ? `${count} SLA breach(es) auto-escalated` : 'No new SLA breaches')
    } catch {
      setSlaMessage('The SLA check result could not be saved. Please try again.')
    }
  }

  return (
    <div className="escalation-page">
      <PageHeader title="Escalations"
        subtitle="Escalated to you: Acknowledge, then Resolve — or Return / Escalate further with a reason. Raised by you: confirm the resolution or reopen it.">
        <Link to={portalPath('escmatrix')} className="btn"><i className="fa-solid fa-table-cells" /> Matrix</Link>
        <button type="button" className="btn" onClick={checkSla}><i className="fa-solid fa-stopwatch" /> Run SLA check (demo)</button>
        <button type="button" className="btn btn--orange" onClick={() => openForm('m-escalate')}><i className="fa-solid fa-arrow-up" /> Escalate</button>
      </PageHeader>
      <Alert icon="fa-scale-balanced">
        Every escalation is a record: <strong>Raise → Acknowledge → Resolve → Raiser confirms</strong>.
        Return, Escalate further, Reopen and Withdraw always need a reason, kept in the audit trail and
        on the related record. When a step&apos;s SLA is breached DexCentral raises an <strong>AUTO</strong>{' '}
        escalation to the next level, who must act on it.
      </Alert>
      <div role="status">{slaMessage}</div>
      <div className="kpi-row">
        {kpis.map(([label, value, note, color]) => (
          <div className="escalation-kpi" key={label}>
            <div className="escalation-kpi__label">{label}</div>
            <div className="escalation-kpi__value" style={{ color }}>{value}</div>
            <div className="escalation-kpi__note">{note}</div>
          </div>
        ))}
      </div>
      <Card title="Escalated to me — action required" icon="fa-inbox">
        <DataTable columns={columnsFor(true)} rows={rowsFor(incoming, true)} paginate={false} emptyText="Nothing escalated to you" />
      </Card>
      <Card title="Raised by me" icon="fa-arrow-up">
        <DataTable columns={columnsFor(false)} rows={rowsFor(raised, false)} paginate={false} emptyText="You have not raised any escalations" />
      </Card>
    </div>
  )
}

export default EscalationPage
