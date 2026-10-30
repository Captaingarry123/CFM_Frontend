import PageHeader from '../components/PageHeader/PageHeader'
import Alert from '../components/Alert/Alert'
import KpiCard from '../components/KpiCard/KpiCard'
import Card from '../components/Card/Card'
import DataTable from '../components/DataTable/DataTable'
import { useForms } from '../stores/FormContext'
import { demoData } from '../shared/data/demoData'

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

function SpendPage() {
  const { openForm } = useForms()
  return (
    <>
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

      <Alert>
        <strong>One approver per request, by amount:</strong> up to $5,000 on a Safety line → Safety
        Superintendent · up to $15,000 → the line holder (Safety Manager) · up to $50,000 → DPA ·
        above → MD Director. Nobody approves their own request. Approval <strong>commits</strong> the
        amount on the line; Finance raises the PO. After delivery the requester uploads the bill and
        prepares the <strong>payment voucher</strong>; the person who approved the spend authorises it
        (DPA co-signs above $15,000) and only then Finance pays (<strong>spent</strong>). Money
        already used in an emergency: <strong>Already paid — Claim</strong>.
      </Alert>

      <div className="kpi-row">
        {demoData.kpis['s-spend'].map((kpi) => (
          <KpiCard key={kpi.label} label={kpi.label} value={kpi.value} note={kpi.note} />
        ))}
      </div>

      <Card
        title="Budget lines — FY2026"
        icon="fa-layer-group"
        action={<span className="muted">Available = allocated − committed − spent</span>}
      >
        <DataTable columns={lineCols} rows={demoData.tables['s-spend'][0]} emptyText="No budget lines" />
      </Card>

      <Card title="My spend requests & claims" icon="fa-sack-dollar">
        <DataTable columns={requestCols} rows={demoData.tables['s-spend'][1]} emptyText="No spend requests" />
      </Card>
    </>
  )
}

export default SpendPage
