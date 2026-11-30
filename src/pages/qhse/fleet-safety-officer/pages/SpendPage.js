import { useState } from 'react'
import PageHeader from '../components/PageHeader/PageHeader'
import Alert from '../components/Alert/Alert'
import Card from '../components/Card/Card'
import DataTable from '../components/DataTable/DataTable'
import { useForms } from '../stores/FormContext'
import { demoData } from '../shared/mocks/demoData'
import { roleLabels } from '../shared/constants/workflows'
import { budgetLines, getSpendRecord, money, spendHandoff, spendOwner, spendRecords, spendStatus, useSpendStore } from '../shared/services/spendService'
import './SpendPage.css'

const lineCols = [
  { key: 'line', label: 'Line' },
  { key: 'description', label: 'Description' },
  { key: 'holder', label: 'Holder' },
  { key: 'plan', label: 'Annual plan' },
  { key: 'allocated', label: 'Allocated' },
  { key: 'committed', label: 'Committed' },
  { key: 'spent', label: 'Spent' },
  { key: 'available', label: 'Available' },
  { key: 'used', label: 'Used' },
  { key: 'action', label: 'Action' },
]
const requestCols = [
  { key: 'ref', label: 'Ref' },
  { key: 'item', label: 'Item' },
  { key: 'line', label: 'Line' },
  { key: 'vessel', label: 'Vessel' },
  { key: 'amount', label: 'Amount' },
  { key: 'by', label: 'Requested by' },
  { key: 'status', label: 'Status' },
  { key: 'with', label: 'With' },
  { key: 'action', label: 'Action' },
]

const movementLabels = { ALLOCATE: 'Allocated', TOPUP: 'Top-up', COMMIT: 'Committed', PAY: 'Paid' }

function getDocuments(record) {
  const data = record.data
  const demo = [
    ...(data.quotes || []).filter(([supplier]) => supplier).map(([supplier, quote, lead]) =>
      [`Quotation — ${supplier}`, `${money(quote)} · ${lead || 'No lead time entered'}`]),
    ...(data.po ? [[`Purchase order ${data.po}`, data.supplier]] : []),
    ...(record.wf === 'WF-CLM' && data.supplier && !data.rcpt_files?.length ? [[`Receipts — ${data.supplier}`, data.just]] : []),
    ...(data.inv_no ? [[`Invoice ${data.inv_no}`, money(data.inv_amt)]] : []),
    ...(data.recv_ok && !data.report_file?.length ? [['Completion report', data.recv_ok]] : []),
    ...(data.pv_no ? [[`Payment voucher ${data.pv_no}`, `${data.payee || '—'} · ${money(data.pay_amt)}`]] : []),
    ...(data.pay_ref ? [[`Payment advice ${data.pay_ref}`, data.paid_on]] : []),
  ]
  const captured = data.documents || []
  const attached = [
    ...captured.map(({ name, size, url }) => [
      name, `${Math.max(1, Math.round(size / 1024))} KB${url ? '' : ' · Name only in demo'}`, url,
    ]),
    ...['quote_files', 'rcpt_files', 'inv_file', 'report_file']
      .filter((key) => !captured.some((document) => document.field === key))
      .flatMap((key) => (data[key] || []).map((name) => [name, 'Attachment name recorded'])),
  ]
  return [...demo, ...attached]
}

function Documents({ record }) {
  const docs = record ? getDocuments(record) : []
  return docs.length ? docs.map(([name, details, url], index) => (
    <details key={`${name}-${index}`}>
      <summary><i className="fa-solid fa-paperclip" aria-hidden="true" /> {name}</summary>
      <div className="cell-note">{details || 'Demo record'}</div>
      {url && /^data:[^,]*;base64,/i.test(url) && (
        <a className="btn btn--sm" href={url} download={name}>Download</a>
      )}
    </details>
  )) : <span className="muted">—</span>
}

function BudgetHistory({ line }) {
  return (
    <div className="spend-detail">
      <h4><i className="fa-solid fa-book" aria-hidden="true" /> {line.line} — every movement of money ({line.movements.length})</h4>
      <table className="table spend-detail__table">
        <thead><tr>{['Date', 'Movement', 'Record', 'Note', 'By', 'Amount', 'Available after', 'Documents'].map((header) => <th key={header}>{header}</th>)}</tr></thead>
        <tbody>{line.movements.map((entry) => (
          <tr key={entry.n}>
            <td>{entry.date}</td><td>{movementLabels[entry.type] || entry.type}</td><td>{entry.ref}</td>
            <td>{entry.note}</td><td>{roleLabels[entry.by] || entry.by}</td><td>{money(entry.amt)}</td>
            <td><strong>{money(entry.available)}</strong></td><td><Documents record={getSpendRecord(entry.ref)} /></td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  )
}

export function SpendDetails({ record }) {
  const data = record.data
  const approved = record.hist.find(([, event]) => /approve/i.test(event) && !/reject|return/i.test(event))
  const balance = budgetLines.find((line) => line.line === record.lineId)
  const fields = [
    [record.wf === 'WF-CLM' ? 'Claimed (already paid)' : 'Requested', money(record.amt)],
    ['Approved by', approved ? `${roleLabels[approved[0]] || approved[0]} · ${approved[2]}` : 'Pending'],
    ['Committed', data.committed && !data.paid ? money(data.committed) : '—'],
    ['Invoice', data.inv_no ? `${data.inv_no} · ${money(data.inv_amt)}` : '—'],
    ['Paid', data.paid ? `${money(data.paid)} · ${data.pay_ref || '—'}` : '—'],
    ['Available on line', balance ? money(balance.available) : '—'],
  ]
  if (data.pv_no) fields.push(
    ['Payment voucher', data.pv_no], ['Pay to', data.payee], ['Method', data.pay_method],
    ['Account', data.acct_last4 || data.acct_no ? `•••• ${data.acct_last4 || String(data.acct_no).slice(-4)}` : '—'],
    ['Amount to pay', money(data.pay_amt)],
  )
  return (
    <div className="spend-detail">
      <dl className="spend-detail__facts">{fields.map(([label, value]) => (
        <div key={label}><dt>{label}</dt><dd>{value || '—'}</dd></div>
      ))}</dl>
      <div className="spend-detail__columns">
        <div><h4><i className="fa-solid fa-paperclip" aria-hidden="true" /> Documents ({getDocuments(record).length})</h4><Documents record={record} /></div>
        <div><h4><i className="fa-solid fa-clock-rotate-left" aria-hidden="true" /> History</h4>
          <ol>{record.hist.map(([role, action, date], index) => (
            <li key={index}><strong>{roleLabels[role] || role}</strong> — {action} <span className="muted">{date}</span></li>
          ))}</ol>
        </div>
      </div>
    </div>
  )
}

function SpendPage() {
  const { openForm } = useForms()
  const saved = useSpendStore((state) => state.saved)
  const drafts = useSpendStore((state) => state.drafts)
  const [expanded, setExpanded] = useState({})
  const toggle = (id) => setExpanded((state) => ({ ...state, [id]: !state[id] }))
  const expand = (id, label, count) => (
    <button type="button" className={`btn btn--sm${expanded[id] ? ' btn--gold' : ''}`} aria-expanded={Boolean(expanded[id])}
      aria-label={label ? `History for ${id}` : `Details and documents for ${id}`} onClick={() => toggle(id)}>
      <i className={`fa-solid fa-chevron-${expanded[id] ? 'up' : 'down'}`} aria-hidden="true" />
      {label || <><i className="fa-solid fa-paperclip" aria-hidden="true" />{count || null}</>}
    </button>
  )
  const lines = budgetLines.map((line) => ({
    ...line, id: line.line, allocated: money(line.allocated), committed: money(line.committed),
    spent: money(line.spent), available: [{ text: money(line.available), color: line.available < 5000 ? 'red' : 'green' }],
  }))
  const rows = spendRecords(saved, drafts).filter((record) => record.by === 'FSO').map((record) => ({
    id: record.id, ref: record.id, record,
    item: [...(record.wf === 'WF-CLM' ? [{ text: 'Claim', badge: 'gold' }] : []), { text: record.title || 'Untitled request' }],
    line: record.lineId || '—', vessel: record.vessel || '—', amount: money(record.amt), by: roleLabels.FSO,
    status: [
      { text: spendStatus(record), badge: record.status === 'Closed' ? 'green' : record.status === 'Draft' ? 'gray' : 'blue' },
      ...[record.data.po, record.data.pv_no].filter(Boolean).map((text) => ({ text, muted: true })),
    ],
    with: spendHandoff(record),
  }))
  return (
    <section className="spend-screen">
      <PageHeader
        title="Spend Requests"
        subtitle="Charge each request to a Safety Division budget line — DexCentral routes it to one approver by amount"
      >
        <button type="button" className="btn btn--gold"
          onClick={() => openForm('f-claim')}>
          <i className="fa-solid fa-receipt" /> Already paid — Claim
        </button>
        <button type="button" className="btn btn--primary"
          onClick={() => openForm('f-bud-req')}>
          <i className="fa-solid fa-plus" /> Spend Request
        </button>
      </PageHeader>

      <Alert icon="fa-route">
        <strong>One approver per request, by amount:</strong> up to $5,000 on a Safety line → Safety
        Superintendent · up to $15,000 → the line holder (Safety Manager) · up to $50,000 → DPA ·
        above → MD Director. Nobody approves their own request. Approval <strong>commits</strong> the
        amount on the line; Finance raises the PO. After delivery the requester uploads the bill and
        prepares the <strong>payment voucher</strong>; the person who approved the spend authorises it
        (DPA co-signs above $15,000) and only then Finance pays (<strong>spent</strong>). Money
        already used in an emergency: <strong>Already paid — Claim</strong>.
      </Alert>

      <div className="kpi-row">
        {demoData.kpis['s-spend'].map(({ label, value, note }, index) => (
          <div key={label} className="spend-kpi">
            <div>{label}</div>
            <strong style={{ color: [undefined, 'var(--brand-light)', 'var(--gold)', undefined, 'var(--success)'][index] }}>{value}</strong>
            <small>{note}</small>
          </div>
        ))}
      </div>

      <Card
        title="Budget lines — FY2026"
        icon="fa-layer-group"
        action={<span className="muted">Available = allocated − committed − spent</span>}
      >
        <DataTable paginate={false} columns={lineCols.map((col) => col.key === 'action'
          ? { ...col, render: (line) => expand(line.id, 'History') } : col)}
        rows={lines} emptyText="No budget lines"
        renderDetails={(line) => expanded[line.id] && <BudgetHistory line={line} />} />
      </Card>

      <Card title="My spend requests & claims" icon="fa-sack-dollar">
        <DataTable paginate={false} columns={requestCols.map((col) => col.key === 'action' ? {
          ...col, render: ({ record }) => <div className="spend-actions">
            {record.status === 'Draft' && <button type="button" className="btn btn--sm btn--primary"
              onClick={() => openForm(record.wf === 'WF-CLM' ? 'f-claim' : 'f-bud-req', record.id)}>Edit draft</button>}
            {record.wf === 'WF-BUD' && record.idx === 6 && spendOwner(record) === 'FSO' && (
              <button type="button" className="btn btn--sm btn--primary" aria-label={`Act on ${record.id}`}
                onClick={() => openForm('f-bud-receipt', record.id)}>Act</button>
            )}
            {expand(record.id, '', getDocuments(record).length)}
          </div>,
        } : col)} rows={rows} emptyText="No spend requests" renderDetails={({ record }) => expanded[record.id] && <SpendDetails record={record} />} />
      </Card>
    </section>
  )
}

export default SpendPage
