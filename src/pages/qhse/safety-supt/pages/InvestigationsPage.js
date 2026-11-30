import { useEffect, useState } from "react";
import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import { escalationStorageKey, useEscalationStore } from "../shared/services/escalationService";
import { canInvestigate } from "../shared/services/incidentService";
import { RecordTrail } from "./EscalationPage";

const columns = ["Ref", "Incident", "Vessel", "Method", "Root Cause", "Submitted", "Status", "Action"];
const assignedId = "INC-2026-039";
const historical = {
  id: "INC-2026-037", title: "Fire alarm false activation", vessel: "MV Crystal Bay", method: "5-Why",
  rootCause: "Detector head contaminated — galley exhaust", status: "60% · due May 15", tone: "teal",
};
const details = (row) => [row.id, row.title, row.vessel, row.method, row.rootCause, row.submitted];

function investigationRow(record) {
  const { id, data = {}, idx, status, vessel, title } = record;
  const submission = [...(record.subs || [])].reverse().find(({ form }) => form === "Investigation Report");
  const [label, tone] = status === "Closed" ? ["Closed", "green"] : status === "Rejected" ? ["Rejected", "red"]
    : status === "Returned" ? ["Returned", "gold"] : idx === 4 ? ["With Safety Manager", "gold"]
      : idx > 4 ? ["Investigation approved", "green"] : ["In progress", "teal"];
  return {
    id, vessel, title: id === assignedId ? "Davit winch motor failure" : title,
    method: data.m || (id === assignedId ? "RCA" : undefined), rootCause: data.rc, submitted: submission?.date,
    status: label, tone, record,
  };
}

export default function InvestigationsPage() {
  const { openForm } = useFormModal();
  const { native, sourceRecords, records, refresh } = useEscalationStore();
  const [viewed, setViewed] = useState(null);
  const close = () => setViewed(null);
  useEffect(() => {
    refresh();
    const sync = (event) => { if (!event.key || event.key === escalationStorageKey) refresh(); };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [refresh]);

  const live = sourceRecords.filter(({ id, wf, by, idx, data }) => wf === "WF-INC"
    && (id === assignedId || id === historical.id || (idx >= 3 && (data?.investigator_role === "SUPT" || by === "SUPT" || data?.m))));
  const rows = [
    ...live.filter(({ id }) => id !== historical.id).map(investigationRow),
    ...(live.some(({ id }) => id === historical.id) ? live.filter(({ id }) => id === historical.id).map(investigationRow) : [historical]),
  ];
  const current = rows.find(({ id }) => id === viewed);
  return (
    <div className="screen active investigations-register">
      <ScreenHeader
        title="Investigations"
        sub="Appointed by the Safety Manager (Step 4 · 14 days, Serious 30 days)"
      />
      <div className="escalation-table-wrap"><table id="tbl-inv">
        <thead><tr>{columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
        <tbody>{rows.map((row) => {
          const editable = canInvestigate(row.record);
          return <tr key={row.id}>
            {details(row).map((value, index) => <td key={columns[index]}>{index === 0 ? <strong>{value}</strong> : value || "—"}</td>)}
            <td>{editable ? <button type="button" className="tbtn pri sm" onClick={() => openForm("f-invrep-sub", row.id)}>
              {native.ssuptInvestigationDrafts?.[row.id] ? "Resume draft" : "Write report"}
            </button> : <span className={`b b-${row.tone}`}>{row.status}</span>}</td>
            <td>{!editable && <button type="button" className="tbtn sm" aria-label={`View ${row.id}`} onClick={() => setViewed(row.id)}>View</button>}</td>
          </tr>;
        })}</tbody>
      </table></div>
      {current?.record && <RecordTrail entry={{ related: current.record }} records={records} onClose={close}
        onEscalate={(id) => { close(); openForm("m-escalate", id); }} />}
      {current && !current.record && <div className="modal-overlay open" onClick={close}>
        <section className="modal show psc-reference-modal" role="dialog" aria-modal="true" aria-labelledby="investigation-details"
          onClick={(event) => event.stopPropagation()} onKeyDown={(event) => { if (event.key === "Escape") close(); }}>
          <div className="mhdr"><h3 id="investigation-details"><i className="fa-solid fa-file-lines" aria-hidden="true" /> {current.id} — Record Details</h3>
            <button type="button" className="tbtn" aria-label="Close" onClick={close}><i className="fa-solid fa-times" aria-hidden="true" /></button>
          </div>
          <div className="mbody"><div className="tw"><table className="psc-details-table"><tbody>
            {[...details(current), <span className={`b b-${current.tone}`}>{current.status}</span>].map((value, index) =>
              <tr key={columns[index]}><th scope="row">{columns[index]}</th><td>{value || "—"}</td></tr>)}
          </tbody></table></div>
            <div className="al al-i psc-history-note"><i className="fa-solid fa-circle-info" aria-hidden="true" />
              <div>This historical record has no audit trail.</div></div>
          </div>
          <div className="mfoot"><span className="route mr-auto"><i className="fa-solid fa-eye" aria-hidden="true" /> Read only</span>
            <button autoFocus type="button" className="tbtn" onClick={close}>Close</button>
          </div>
        </section>
      </div>}
    </div>
  );
}
