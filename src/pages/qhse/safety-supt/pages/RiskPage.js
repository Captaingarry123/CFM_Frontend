import { useEffect, useState } from "react";
import ScreenHeader from "../../shared/components/ScreenHeader";
import { useFormModal } from "../stores/FormModalContext";
import { escalationStorageKey, useEscalationStore } from "../shared/services/escalationService";
import { canReviewRisk } from "../shared/services/riskService";
import { workflows } from "../shared/workflows";
import { RecordTrail } from "./EscalationPage";

const columns = ["RA ID", "Vessel", "Task", "L × S", "Score", "Stage", "Action"];
const steps = workflows.find(({ id }) => id === "WF-RA").steps;

function stageFor(record) {
  if (record.status === "Returned") return ["Returned", "gold"];
  if (record.status === "Closed") return ["Closed", "green"];
  if (record.status === "Rejected") return ["Rejected", "red"];
  if (record.idx === 3 && record.id === "RA-008") return ["FSO check passed", "green"];
  if (record.idx === 4) return ["With Safety Manager", "blue"];
  if (record.idx === 6) return ["Ready for publication", "blue"];
  return [`Step ${record.idx + 1}/${steps.length}`, "blue"];
}

export default function RiskPage() {
  const { openForm } = useFormModal();
  const source = useEscalationStore((state) => state.sourceRecords);
  const escalations = useEscalationStore((state) => state.records);
  const refresh = useEscalationStore((state) => state.refresh);
  const [viewed, setViewed] = useState(null);
  useEffect(() => {
    refresh();
    const sync = (event) => { if (!event.key || event.key === escalationStorageKey) refresh(); };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [refresh]);
  const risks = source.filter(({ wf }) => wf === "WF-RA");
  const rows = [
    ...risks.filter(({ id }) => id.startsWith("RA-2026-")),
    ...["RA-008", "RA-006"].map((id) => risks.find((risk) => risk.id === id)).filter(Boolean),
  ];
  const trail = risks.find(({ id }) => id === viewed);
  return (
    <div className="screen active">
      <ScreenHeader
        title="RA Technical Review"
        sub="Step 4 · 48h — below 12 you approve; 12 or above you recommend to the Safety Manager"
      />
      <div className="escalation-table-wrap"><table id="tbl-ra">
        <thead><tr>{columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
        <tbody>{rows.map((record) => {
          const { id, vessel, title, data } = record;
          const [stage, tone] = stageFor(record);
          const score = data.scoreLabel || data.score || "—";
          const scoreTone = /high|extreme/i.test(score) ? "red" : /medium/i.test(score) ? "gold" : "green";
          return <tr key={id}>
            <td><strong>{id}</strong></td><td>{vessel}</td><td>{data.task || title}</td><td>{data.matrix || "—"}</td>
            <td><span className={`b b-${scoreTone}`}>{score}</span></td><td><span className={`b b-${tone}`}>{stage}</span></td>
            <td>{canReviewRisk(record) ? <button type="button" className="tbtn pri sm" aria-label={`Review ${id}`}
              onClick={() => openForm("f-ra-review", id)}>{id === "RA-008" ? "Review" : "Act"}</button>
              : <>{id === "RA-006" && record.idx === 4 && <span className="b b-green mr-1">Recommended</span>}
                <button type="button" className="tbtn sm" aria-label={`View ${id}`} onClick={() => setViewed(id)}>View</button></>}</td>
          </tr>;
        })}{!rows.length && <tr><td colSpan={columns.length} className="muted text-center">No risk assessments</td></tr>}</tbody>
      </table></div>
      {trail && <RecordTrail entry={{ related: trail }} records={escalations} onClose={() => setViewed(null)}
        onEscalate={(id) => { setViewed(null); openForm("m-escalate", id); }} />}
    </div>
  );
}
