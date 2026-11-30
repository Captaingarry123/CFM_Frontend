import React from "react";
import { ROLE, RL, WF, isOpen, roleAt, stepAt } from "../stores/data";
import { showRecordDetails } from "../components/RecordDetailsModal";
import RichText from "../components/RichText";

const CAPA_HEADERS = ["CAPA", "Source", "Vessel", "Root Cause", "Corrective action", "Owner", "Due", "Status", "Action"];
const NCR_HEADERS = ["NCR", "Vessel", "ISM", "Source", "Description", "Severity", "Due", "Status", "Action"];
const CAPAS = [
  ["CAPA-2026-021", "INC-042", "MV Crystal Bay", "Bridge team fatigue", "Rest hour review, additional watch officer", "Safety Mgr (you)", "May 20", "In Progress", "teal"],
  ["CAPA-2026-020", "NCR-046", "MV Crystal Bay", "Inspection schedule gap", "Monthly safety equipment checklist", "C. Officer", "Apr 28", "Overdue", "red"],
  ["CAPA-2026-019", "INC-036", "MV Sea Venture", "Snap-back zones unmarked", "Paint zones, mooring toolbox talk", "Master", "Apr 30", "In Progress", "blue"],
  ["CAPA-2026-018", "INC-030", "MV Sea Venture", "Training gap", "PPE awareness training", "Vessel Safety Officer", "Apr 15", "Closed", "green"],
];
const NCRS = [
  ["NCR-2026-047", "MV Oceanic Pride", "§6", "QHSE Audit", "Safety training records incomplete — 3 crew", "Minor", "May 22", "In Progress", "blue"],
  ["NCR-2026-046", "MV Crystal Bay", "§8", "PSC", "Galley fire extinguisher expired", "Major", "Apr 28", "Overdue", "red"],
  ["NCR-2026-039", "MT Global Horizon", "§7", "Incident investigation", "Bridge watch-keeping — fatigue (rest hours breached)", "Major", "Apr 28", "Verified", "green"],
];

function Badge({ color, children }) {
  return <span className={"b b-" + color}>{children}</span>;
}

function Status({ record, children }) {
  if (!record) return children;
  if (!isOpen(record)) return <Badge color={record.status === "Closed" ? "green" : "red"}>{record.status}</Badge>;
  const role = roleAt(record);
  return (
    <>
      {record.status === "Returned" && <Badge color="gold">Returned</Badge>}{" "}
      <Badge color="blue">Step {record.idx + 1}/{WF[record.wf].steps.length}</Badge>
      <div className="muted ncr-capa-step">{stepAt(record)[1].split(" — ")[0]} · {RL[role] || role}</div>
    </>
  );
}

export default function NcrCapaPage({ page, tabs, setTabs, store, actions }) {
  const activeTab = tabs["nc-panels"] || "tp-nc-capa";
  const records = new Map(store.recs.map((record) => [record.id, record]));
  const extraCapa = records.get("CAPA-2026-017");
  const addedNcrs = store.recs.filter((record) => record.wf === "WF-NCR" && !NCRS.some(([id]) => id === record.id));
  const ncrRows = [
    ...addedNcrs.map(({ id, vessel, title, data }) => [
      id, vessel, data.ism || "—", data.src || "—", title, data.ncr_sev || "—", data.due || "—",
    ]),
    ...NCRS,
  ];
  const rowAction = (record, id, headers, values) => {
    const canAct = record && isOpen(record) && roleAt(record) === ROLE;
    return (
      <button type="button" className={"tbtn sm" + (canAct ? " pri" : "")}
        onClick={(event) => {
          if (canAct) actions.openRec(id, event.currentTarget);
          else if (record) actions.showTrail(id);
          else showRecordDetails(actions, event, {
            id,
            historicalTable: headers === NCR_HEADERS,
            fields: Object.fromEntries(headers.slice(0, -1).map((header, index) => [
              header,
              headers === NCR_HEADERS && header === "Severity" ? <Badge color="red">{values[index]}</Badge>
                : headers === NCR_HEADERS && header === "Status" ? <Badge color={values[8]}>{values[index]}</Badge>
                  : values[index],
            ])),
          });
        }}>
        {canAct ? "Act" : "View"}
      </button>
    );
  };

  return (
    <div className={"screen" + (page === "ncr-capa" ? " active" : "")} id="s-ncr-capa">
      <div className="sh">
        <div>
          <h2>Safety NCRs &amp; CAPA</h2>
          <div className="sub">Safety-related non-conformities — NCR register owned by QHSE Manager; you own safety CAPAs</div>
        </div>
        <div className="sh-actions">
          <button type="button" className="tbtn" onClick={() => actions.openForm("f-doc-cr")}>
            <i className="fa-solid fa-file-pen" aria-hidden="true" /> SMS Change Request
          </button>
          <button type="button" className="tbtn pri" onClick={() => actions.openForm("m-capa")}>
            <i className="fa-solid fa-plus" aria-hidden="true" /> New CAPA
          </button>
        </div>
      </div>
      <div className="tabs">
        {[["tp-nc-capa", "CAPA (4)"], ["tp-nc-ncr", "Safety NCRs (3)"]].map(([id, label]) => (
          <button type="button" key={id} className={"tb" + (activeTab === id ? " active" : "")}
            onClick={() => setTabs((previous) => ({ ...previous, "nc-panels": id }))}>{label}</button>
        ))}
      </div>
      <div className="tab-panels" id="nc-panels">
        <div className={"tp" + (activeTab === "tp-nc-capa" ? " active" : "")} id="tp-nc-capa">
          <div className="tw">
            <table id="tbl-capa">
              <thead><tr>{CAPA_HEADERS.map((header) => <th key={header}>{header}</th>)}</tr></thead>
              <tbody>
                {(store.ui.rows["tbl-capa"] || []).map(({ id, cells }) => {
                  const record = records.get(id);
                  return (
                    <tr key={id} className="newrow" data-row-key={"tbl-capa:added:" + id}>
                      {cells.slice(0, 7).map((cell, index) => <td key={index}><RichText html={cell} actions={actions} /></td>)}
                      <td><Status record={record}><RichText html={cells[7]} actions={actions} /></Status></td>
                      <td>{record && rowAction(record, id)}</td>
                    </tr>
                  );
                })}
                {extraCapa && (
                  <tr data-row-key="tbl-capa:CAPA-2026-017">
                    <td><strong>{extraCapa.id}</strong></td>
                    <td>{extraCapa.data.src || extraCapa.data.source || "—"}</td>
                    <td>{extraCapa.vessel}</td>
                    <td>{extraCapa.title}</td>
                    <td>{extraCapa.data.act || "—"}</td>
                    <td>{extraCapa.data.owner || "—"}</td>
                    <td>{extraCapa.data.due || "—"}</td>
                    <td><Status record={extraCapa} /></td>
                    <td>{rowAction(extraCapa, extraCapa.id)}</td>
                  </tr>
                )}
                {CAPAS.map((row) => {
                  const [id, , , , , , , status, color] = row;
                  const record = records.get(id);
                  const rowKey = "tbl-capa:" + id;
                  const decision = store.ui.decisions[rowKey];
                  const canClose = id === "CAPA-2026-019" && !decision && (!record || isOpen(record));
                  return (
                    <tr key={id} data-row-key={rowKey}>
                      {row.slice(0, 7).map((value, index) => <td key={index}>{value}</td>)}
                      <td>
                        {canClose ? (
                          <button type="button" className="tbtn pri sm"
                            onClick={(event) => actions.openForm("f-capa-close", event.currentTarget)}>Close</button>
                        ) : decision ? (
                          <Badge color={decision[1]}>{decision[0]}</Badge>
                        ) : (
                          <Status record={record}><Badge color={color}>{status}</Badge></Status>
                        )}
                      </td>
                      <td>{!canClose && rowAction(record, id, CAPA_HEADERS, row)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        <div className={"tp" + (activeTab === "tp-nc-ncr" ? " active" : "")} id="tp-nc-ncr">
          <div className="tw">
            <table>
              <thead><tr>{NCR_HEADERS.map((header) => <th key={header}>{header}</th>)}</tr></thead>
              <tbody>
                {ncrRows.map((row) => {
                  const [id, vessel, ism, source, description, severity, due, status, color] = row;
                  const record = records.get(id);
                  return (
                    <tr key={id}>
                      <td>{id}</td><td>{vessel}</td><td>{ism}</td><td>{source}</td><td>{description}</td>
                      <td><Badge color={severity.startsWith("Major") ? "red" : "gold"}>{severity}</Badge></td>
                      <td>{due}</td>
                      <td><Status record={record}><Badge color={color}>{status}</Badge></Status></td>
                      <td>{rowAction(record, id, NCR_HEADERS, row)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
