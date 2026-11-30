import { useEffect, useState } from "react";
import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import { escalationStorageKey, roleLabel, useEscalationStore } from "../shared/services/escalationService";
import { canReportInspection, inspectionPlan } from "../shared/services/inspectionService";
import { workflows } from "../shared/workflows";
import { RecordTrail } from "./EscalationPage";

const columns = ["ID", "Vessel", "Type", "Inspector", "Date", "Port", "Findings", "Major", "Status", "Action"];
const historical = ["INSP-088", "MV Oceanic Pride", "DPA visit (joint)", "DPA + Safety Mgr", "Apr 20", "Shanghai", 6, 1, "With Master"];
const steps = workflows.find(({ id }) => id === "WF-INSP").steps;
const stageLabel = (label, tone) => <span className={`b b-${tone}`}>{label}</span>;
function inspectionRow(record) {
  const { id, data, vessel, idx, status } = record;
  const findings = data.findings?.filter(([finding]) => finding);
  const stage = status === "Closed" ? stageLabel(status, "green") : status === "Rejected" ? stageLabel(status, "red")
    : status === "Returned" ? stageLabel(status, "gold") : idx === 3 ? stageLabel("With Master", "gold")
      : stageLabel(idx === 1 ? "Planned" : steps[idx]?.action || status, "blue");
  return [id, vessel, data.type, (data.inspector_role || "SUPT") === "SUPT" ? "David Chen (you)" : data.insp || roleLabel(data.inspector_role),
    data.date || (id === "INSP-091" ? "May 01" : record.created), data.port || (id === "INSP-091" ? inspectionPlan.port : null),
    findings?.length, findings?.filter(([, , severity]) => ["Major", "Critical"].includes(severity)).length, stage];
}

export default function InspectionsPage() {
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
  const inspections = sourceRecords.filter(({ wf }) => wf === "WF-INSP");
  const current = inspections.find(({ id }) => id === viewed);
  const planned = inspections.find(({ id }) => id === "INSP-091");
  const historicalLive = inspections.find(({ id }) => id === historical[0]);
  const rows = [
    ...inspections.filter(({ id }) => id.startsWith("INSP-2026-")).map((record) => ({ values: inspectionRow(record), record })),
    ...(planned ? [{ values: inspectionRow(planned), record: planned }] : []),
    historicalLive ? { values: inspectionRow(historicalLive), record: historicalLive }
      : { values: [...historical.slice(0, 8), stageLabel(historical[8], "gold")] },
  ];
  return (
    <div className="screen active">
      <ScreenHeader
        title="Vessel Inspections"
        sub="Planned by the Safety Manager — you inspect and report within 7 days"
      />
      <div className="escalation-table-wrap"><table id="tbl-insp">
        <thead><tr>{columns.map((name) => <th scope="col" key={name}>{name}</th>)}</tr></thead>
        <tbody>{rows.map(({ values, record }) => {
          const [id, ...details] = values;
          return <tr key={id}><td><strong>{id}</strong></td>
            {details.map((value, index) => <td key={columns[index + 1]}>{value ?? "—"}</td>)}
            <td>{canReportInspection(record) ? <button className="tbtn pri sm" type="button" onClick={() => openForm("f-insp", id)}>
              {native.ssuptInspectionDrafts?.[id] ? "Resume draft" : "Write report"}
            </button> : <button type="button" className="tbtn sm" aria-label={`View ${id}`} onClick={() => setViewed(id)}>View</button>}</td>
          </tr>;
        })}</tbody>
      </table></div>
      {current && <RecordTrail entry={{ related: current }} records={records} onClose={close}
        onEscalate={(id) => { close(); openForm("m-escalate", id); }} />}
      {viewed === historical[0] && !current && <div className="modal-overlay open" onClick={close}>
        <section className="modal show psc-reference-modal psc-details-modal" role="dialog" aria-modal="true" aria-labelledby="inspection-details"
          onClick={(event) => event.stopPropagation()} onKeyDown={(event) => { if (event.key === "Escape") close(); }}>
          <div className="mhdr"><h3 id="inspection-details"><i className="fa-solid fa-file-lines" aria-hidden="true" /> {viewed} — Record Details</h3>
            <button type="button" className="tbtn" aria-label="Close" onClick={close}><i className="fa-solid fa-times" aria-hidden="true" /></button></div>
          <div className="mbody"><div className="tw"><table className="psc-details-table"><tbody>
            {historical.map((value, index) => <tr key={columns[index]}><th scope="row">{columns[index]}</th>
              <td>{index === 8 ? stageLabel(value, "gold") : value}</td></tr>)}
          </tbody></table></div><div className="al al-i psc-history-note"><i className="fa-solid fa-circle-info" aria-hidden="true" />
            <div>This historical record has no audit trail.</div></div></div>
          <div className="mfoot"><span className="route mr-auto"><i className="fa-solid fa-eye" aria-hidden="true" /> Read only</span>
            <button autoFocus type="button" className="tbtn" onClick={close}>Close</button></div>
        </section>
      </div>}
    </div>
  );
}
