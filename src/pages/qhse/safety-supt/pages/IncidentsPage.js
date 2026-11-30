import { useEffect, useState } from "react";
import ScreenHeader from "../../shared/components/ScreenHeader";
import { escalationStorageKey, roleLabel, useEscalationStore } from "../shared/services/escalationService";
import { canInvestigate } from "../shared/services/incidentService";
import { workflows } from "../shared/workflows";
import { useFormModal } from "../stores/FormModalContext";
import { RecordTrail } from "./EscalationPage";

const columns = ["ID", "Date", "Vessel", "Type", "Severity", "Reported By", "Description", "Status", "Action"];
const steps = workflows.find(({ id }) => id === "WF-INC").steps;
const typeTones = {
  Injury: "gold", LTI: "red", Navigation: "red", Collision: "red", Grounding: "red",
  Fire: "red", Environmental: "teal", Pollution: "teal", Equipment: "purple",
};
const history = [
  { id: "INC-2026-042", date: "Apr 27", vessel: "MV Crystal Bay", type: "Navigation", severity: "Serious",
    reporter: "Master", description: "Near collision in port", status: "DPA investigating", tone: "blue" },
  { id: "INC-2026-041", date: "Apr 26", vessel: "MV Oceanic Pride", type: "Injury", severity: "Medium",
    reporter: "C. Officer", description: "Hand injury during mooring", status: "Awaiting appointment", tone: "gold" },
];
const rowFields = ({ id, date, vessel, type, severity, reporter, description, status }) =>
  [id, date, vessel, type, severity, reporter, description, status];

function Badge({ tone, children }) {
  return <span className={`b b-${tone}`}>{children}</span>;
}

function liveRow(record, original) {
  const { id, data = {}, vessel, idx, status } = record;
  const severity = parseInt(data.sev, 10);
  const finished = ["Closed", "Rejected"].includes(status);
  const step = steps[idx];
  return {
    ...(original || {
      id, vessel, date: "Apr 28", type: data.type, severity: severity >= 4 ? "Serious" : severity === 3 ? "Medium" : "Low",
      reporter: data.rep, description: data.desc?.length > 48 ? `${data.desc.slice(0, 47)}…` : data.desc,
    }),
    status: finished || !step ? status : `Step ${idx + 1}/${steps.length}`,
    tone: status === "Closed" ? "green" : status === "Rejected" ? "red" : "blue",
    returned: status === "Returned",
    step: !finished && step && `${step.action.split(" — ")[0]} · ${idx === 3 ? roleLabel(data.investigator_role || "SUPT") : step.role}`,
    record,
  };
}

export default function IncidentsPage() {
  const { openForm } = useFormModal();
  const source = useEscalationStore((state) => state.sourceRecords);
  const escalations = useEscalationStore((state) => state.records);
  const refresh = useEscalationStore((state) => state.refresh);
  const [viewedId, setViewedId] = useState(null);
  const closeView = () => setViewedId(null);
  useEffect(() => {
    refresh();
    const sync = (event) => { if (!event.key || event.key === escalationStorageKey) refresh(); };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [refresh]);

  const live = source.filter(({ wf }) => wf === "WF-INC");
  const rows = [
    ...live.filter(({ id }) => !history.some((row) => row.id === id)).map((record) => liveRow(record)),
    ...history.map((row) => {
      const record = live.find(({ id }) => id === row.id);
      return record ? liveRow(record, row) : row;
    }),
  ];
  const viewed = rows.find(({ id }) => id === viewedId);
  return (
    <div className="screen active">
      <ScreenHeader title="Incidents" sub="Fleet incidents — view (classification is done by the Fleet Safety Officer, appointment by the Safety Manager)" />
      <div className="escalation-table-wrap">
        <table id="tbl-inc">
          <thead><tr>{columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
          <tbody>{rows.map((row) => (
            <tr key={row.id}>
              <td><strong>{row.id}</strong></td><td>{row.date}</td><td>{row.vessel}</td>
              <td><Badge tone={typeTones[row.type] || "blue"}>{row.type || "—"}</Badge></td>
              <td><Badge tone={{ Serious: "red", Medium: "gold" }[row.severity] || "blue"}>{row.severity}</Badge></td>
              <td>{row.reporter || "—"}</td><td>{row.description || "—"}</td>
              <td>
                {row.returned && <><Badge tone="gold">Returned</Badge>{" "}</>}
                <Badge tone={row.tone}>{row.status}</Badge>
                {row.step && <div className="muted mt-0.5 text-[10px]">{row.step}</div>}
              </td>
              <td>{canInvestigate(row.record) ? (
                <button type="button" className="tbtn pri sm" aria-label={`Act on ${row.id}`}
                  onClick={() => openForm("f-invrep-sub", row.id)}>Act</button>
              ) : (
                <button type="button" className="tbtn sm" aria-label={`View ${row.id}`} onClick={() => setViewedId(row.id)}>View</button>
              )}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      {viewed?.record && <RecordTrail entry={{ related: viewed.record }} records={escalations} onClose={closeView}
        onEscalate={(id) => { refresh(); closeView(); openForm("m-escalate", id); }} />}
      {viewed && !viewed.record && (
        <div className="modal-overlay open" onClick={closeView}>
          <section className="modal show" role="dialog" aria-modal="true" aria-labelledby="historical-incident"
            onClick={(event) => event.stopPropagation()} onKeyDown={(event) => { if (event.key === "Escape") closeView(); }}>
            <div className="mhdr">
              <h3 id="historical-incident"><i className="fa-solid fa-file-lines" aria-hidden="true" /> {viewed.id} — Record Details</h3>
              <button type="button" className="tbtn" aria-label="Close" onClick={closeView}><i className="fa-solid fa-times" aria-hidden="true" /></button>
            </div>
            <div className="mbody">
              <div className="escalation-table-wrap"><table><tbody>{rowFields(viewed).map((value, index) => (
                <tr key={columns[index]}><th scope="row">{columns[index]}</th><td>{value}</td></tr>
              ))}</tbody></table></div>
              <div className="al al-i mt-3"><i className="fa-solid fa-circle-info" aria-hidden="true" /> This historical record has no audit trail.</div>
            </div>
            <div className="mfoot">
              <span className="route mr-auto"><i className="fa-solid fa-eye" aria-hidden="true" /> Read only</span>
              <button autoFocus type="button" className="tbtn" onClick={closeView}>Close</button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
