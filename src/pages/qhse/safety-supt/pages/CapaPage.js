import { useEffect, useState } from "react";
import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import { historicalCapa } from "../shared/mocks/capaSeed";
import { escalationStorageKey, useEscalationStore } from "../shared/services/escalationService";
import { useCapaStore } from "../shared/services/capaService";
import { workflows } from "../shared/workflows";
import { RecordTrail } from "./EscalationPage";

const columns = ["CAPA", "Source", "Vessel", "Root Cause", "Corrective action", "Owner", "Due", "Status", "Action"];
const steps = workflows.find(({ id }) => id === "WF-CAPA").steps;
const original = { source: "INC-036", rootCause: "Snap-back zones unmarked", action: "Paint zones, toolbox talk", due: "Apr 30" };
const short = (text, max) => text?.length > max ? `${text.slice(0, max - 1)}…` : text;

function liveRow(record) {
  const { id, data = {}, vessel, idx, status } = record;
  const fallback = id === "CAPA-2026-019" ? original : {};
  const step = steps[idx];
  const closed = ["Closed", "Rejected"].includes(status);
  return {
    id, vessel, source: data.src || fallback.source, rootCause: short(data.rc, 30) || fallback.rootCause,
    action: fallback.action || short(data.act || record.title, 36), owner: data.owner, due: data.due || fallback.due,
    status: closed || status === "Returned" ? status : `Step ${idx + 1}/${steps.length}`,
    tone: status === "Closed" ? "green" : status === "Rejected" ? "red" : status === "Returned" ? "gold" : "blue",
    step: !closed && step ? `${step.action} · ${step.role}` : null, record,
  };
}

export default function CapaPage() {
  const { openForm } = useFormModal();
  const native = useCapaStore((state) => state.native);
  const refresh = useCapaStore((state) => state.refresh);
  const escalations = useEscalationStore((state) => state.records);
  const [viewed, setViewed] = useState(null);
  useEffect(() => {
    refresh();
    const onStorage = (event) => { if (event.key === escalationStorageKey || event.key === null) refresh(); };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [refresh]);
  const live = native.recs.filter(({ wf }) => wf === "WF-CAPA").map(liveRow);
  const rows = [
    ...live.filter(({ id }) => !["CAPA-2026-019", historicalCapa.id].includes(id)),
    live.find(({ id }) => id === historicalCapa.id) || { ...historicalCapa, tone: "red" },
    ...live.filter(({ id }) => id === "CAPA-2026-019"),
  ];
  const rowFields = (row) => [row.id, row.source, row.vessel, row.rootCause, row.action, row.owner, row.due];
  return (
    <div className="screen active">
      <ScreenHeader title="CAPA Status" sub="Fleet corrective actions">
        <button type="button" className="tbtn pri" onClick={() => openForm("m-capa")}>
          <i className="fa-solid fa-plus" aria-hidden="true" /> CAPA
        </button>
      </ScreenHeader>
      <div className="escalation-table-wrap"><table id="tbl-capa">
        <thead><tr>{columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
        <tbody>{rows.map((row) => (
          <tr key={row.id}>
            {rowFields(row).map((value, index) => <td key={columns[index]}>{index === 0 && row.id === "CAPA-2026-017" ? <strong>{value}</strong> : value || "—"}</td>)}
            <td><span className={`b b-${row.tone}`}>{row.status}</span>{row.step && <div className="muted text-[10px]">{row.step}</div>}</td>
            <td><button type="button" className="tbtn sm" aria-label={`View ${row.id}`} onClick={() => setViewed(row)}>View</button></td>
          </tr>
        ))}</tbody>
      </table></div>
      {viewed?.record && <RecordTrail entry={{ related: viewed.record }} records={escalations}
        onClose={() => setViewed(null)} onEscalate={(id) => {
          useEscalationStore.getState().refresh();
          setViewed(null);
          openForm("m-escalate", id);
        }} />}
      {viewed && !viewed.record && (
        <div className="modal-overlay open" onClick={() => setViewed(null)}>
          <section className="modal show" role="dialog" aria-modal="true" aria-labelledby="historical-capa" onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => { if (event.key === "Escape") setViewed(null); }}>
            <div className="mhdr"><h3 id="historical-capa"><i className="fa-solid fa-file-lines" aria-hidden="true" /> {viewed.id} — Record Details</h3>
              <button type="button" className="tbtn" aria-label="Close" onClick={() => setViewed(null)}><i className="fa-solid fa-times" aria-hidden="true" /></button>
            </div>
            <div className="mbody">
              <div className="escalation-table-wrap"><table><tbody>{[...rowFields(viewed), viewed.status].map((value, index) => (
                <tr key={columns[index]}><th scope="row">{columns[index]}</th><td>{value || "—"}</td></tr>
              ))}</tbody></table></div>
              <div className="al al-i mt-3"><i className="fa-solid fa-circle-info" aria-hidden="true" /> This historical record has no audit trail.</div>
            </div>
            <div className="mfoot"><span className="route mr-auto"><i className="fa-solid fa-eye" aria-hidden="true" /> Read only</span>
              <button autoFocus type="button" className="tbtn" onClick={() => setViewed(null)}>Close</button></div>
          </section>
        </div>
      )}
    </div>
  );
}
