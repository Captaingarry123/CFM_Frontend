import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import Alert from "../../shared/components/Alert";
import KpiRow from "../components/common/KpiRow";
import { TableSwitcher } from "../components/common/PageContent";

const FISCAL_YEAR = 2026;

export default function SpendPage() {
  const { openForm } = useFormModal();
  return (
    <div className="screen active">
      <ScreenHeader
        title="Spend Approvals"
        sub="You approve Safety Division spend up to $5,000 — budget line, available balance and requester on every request"
      >
        <button
          type="button"
          className="tbtn gold"
          onClick={() => openForm("f-claim")}
        >
          <i className="fa-solid fa-receipt" aria-hidden="true" /> Already paid
          — Claim
        </button>
        <button
          type="button"
          className="tbtn pri"
          onClick={() => openForm("f-bud-req")}
        >
          <i className="fa-solid fa-plus" aria-hidden="true" /> Spend Request
        </button>
      </ScreenHeader>
      <Alert icon="fa-route" collapsible>
        <strong>One approver per request, by amount:</strong> up to $5,000 on a
        Safety line → Safety Superintendent · up to $15,000 → the line holder
        (Safety Manager) · up to $50,000 → DPA · above → MD Director. Nobody
        approves their own request. Approval <strong>commits</strong> the amount
        on the line; Finance raises the PO. After delivery the requester uploads
        the bill and prepares the <strong>payment voucher</strong>; the person
        who approved the spend authorises it (DPA co-signs above $15,000) and
        only then Finance pays (<strong>spent</strong>). Money already used in
        an emergency: <strong>Already paid — Claim</strong>.
      </Alert>
      <KpiRow
        items={[
          { label: `Annual plan FY${FISCAL_YEAR}` },
          { label: "Allocated by DPA", tone: "brand-light" },
          { label: "Committed (approved, unpaid)", tone: "gold" },
          { label: "Spent (paid)" },
          { label: "Available", tone: "success" },
        ]}
      />
      <TableSwitcher label="Spend tables" items={[
        { id:"tbl-bud-lines", title:`Budget lines — FY${FISCAL_YEAR}`, columns:["Line","Description","Holder","Annual plan","Allocated","Committed","Spent","Available","Used","Action"] },
        { id:"tbl-bud", title:"Spend requests & already-paid claims", columns:["Ref","Item","Line","Vessel","Amount","Requested by","Status","With","Action"] },
      ]} />
    </div>
  );
}



