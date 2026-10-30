import { useState } from "react";
import { Link } from "react-router-dom";
import { useFormModal } from "../stores/FormModalContext";
import { useDemoData } from "../stores/DemoDataContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import Alert from "../../shared/components/Alert";
import KpiRow from "../components/common/KpiRow";
import { TableSwitcher } from "../components/common/PageContent";
import { pagePath } from "../shared/navigation";

const COLUMNS_TO_ME = ["Ref","From","Subject","Related","Priority","Status","With","Action"];
const COLUMNS_BY_ME = ["Ref","Escalated to","Subject","Related","Priority","Status","With","Action"];

export default function EscalationPage() {
  const { openForm } = useFormModal();
  const { rowsFor, updateRow } = useDemoData();
  const [slaMessage, setSlaMessage] = useState("");
  const runSlaCheck = () => {
    let overdue = 0;
    ["tbl-inbox-me", "tbl-tasks-assigned"].forEach((id) => rowsFor(id).forEach((row, index) => {
      const due = row.Due || row.SLA;
      if (due && Number.isFinite(Date.parse(due)) && Date.parse(due) < Date.now() && !/complete|closed/i.test(row.Status || "")) {
        overdue += 1;
        updateRow(id, index, { Status: "Overdue — flagged by SLA check" });
      }
    }));
    setSlaMessage(overdue ? `${overdue} overdue demo item(s) flagged for follow-up.` : "SLA check complete — no overdue demo items found.");
  };
  return (
    <div className="screen active">
      <ScreenHeader title="Escalations" sub="Escalations routed to you and items raised by you.">
        <Link className="tbtn" to={pagePath("escmatrix")}>Matrix</Link>
        <button type="button" className="tbtn" onClick={runSlaCheck}>Run SLA check</button>
        <button type="button" className="tbtn orange" onClick={() => openForm("m-escalate")}>Escalate</button>
      </ScreenHeader>
      <Alert icon="fa-scale-balanced" collapsible>Raise → Acknowledge → Resolve → Raiser confirms. Use the record actions to review, follow up, and mark demo steps complete.</Alert>
      <KpiRow items={[{label:"To acknowledge",tone:"brand-light"},{label:"To resolve",tone:"gold"},{label:"Raised by me — open"},{label:"Auto-escalations (SLA)",tone:"danger"}]} />
      {slaMessage && <div className="al al-i" role="status">{slaMessage}</div>}
      <TableSwitcher label="Escalation tables" items={[
        { id:"tbl-esc", title:"Escalated to me — action required", columns:COLUMNS_TO_ME },
        { id:"tbl-esc-raised", title:"Raised by me", columns:COLUMNS_BY_ME },
      ]} />
    </div>
  );
}

