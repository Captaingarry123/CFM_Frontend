import React from "react";
import { TITLES, ROLE, roleAt, isOpen } from "../stores/data";
import {
  Workflows,
  EscalationMatrix,
  Inbox,
  Tasks,
  TableBody,
  StaticRow,
} from "../components/Views";
import { showRecordDetails } from "../components/RecordDetailsModal";
// Page content extracted from the supplied HTML to preserve its layout.
export default function NcrCapaPage({
  page,
  navigate,
  tabs,
  setTabs,
  toggles,
  setToggles,
  store,
  actions,
  contentRef,
  sidebarOpen,
  setSidebarOpen,
}) {
  return (
    <div
      className={"screen" + (page === "ncr-capa" ? " active" : "")}
      id="s-ncr-capa"
    >
      <div className="sh">
        <div>
          <h2>{"Safety NCRs & CAPA"}</h2>
          <div className="sub">
            {
              "Safety-related non-conformities — NCR register owned by QHSE Manager; you own safety CAPAs"
            }
          </div>
        </div>
        <div className="sh-actions">
          <button
            className="tbtn"
            onClick={(event) => actions.openForm("f-doc-cr", event.currentTarget)}
          >
            <i className="fa-solid fa-file-pen"></i>
            {" SMS Change Request"}
          </button>
          <button
            className="tbtn pri"
            onClick={(event) => actions.openForm("m-capa", event.currentTarget)}
          >
            <i className="fa-solid fa-plus"></i>
            {" New CAPA"}
          </button>
        </div>
      </div>
      <div className="tabs">
        <button
          className={
            "tb" +
            ((tabs["nc-panels"] || "tp-nc-capa") === "tp-nc-capa"
              ? " active"
              : "")
          }
          onClick={(event) =>
            setTabs((t) => ({ ...t, ["nc-panels"]: "tp-nc-capa" }))
          }
        >
          {"CAPA (4)"}
        </button>
        <button
          className={
            "tb" +
            ((tabs["nc-panels"] || "tp-nc-capa") === "tp-nc-ncr"
              ? " active"
              : "")
          }
          onClick={(event) =>
            setTabs((t) => ({ ...t, ["nc-panels"]: "tp-nc-ncr" }))
          }
        >
          {"Safety NCRs (3)"}
        </button>
      </div>
      <div className="tab-panels" id="nc-panels">
        <div
          className={
            "tp" +
            ((tabs["nc-panels"] || "tp-nc-capa") === "tp-nc-capa"
              ? " active"
              : "")
          }
          id="tp-nc-capa"
        >
          <div className="tw">
            <table id="tbl-capa">
              <thead>
                <tr>
                  <th>{"CAPA"}</th>
                  <th>{"Source"}</th>
                  <th>{"Vessel"}</th>
                  <th>{"Root Cause"}</th>
                  <th>{"Corrective action"}</th>
                  <th>{"Owner"}</th>
                  <th>{"Due"}</th>
                  <th>{"Status"}</th>
                  <th>{"Action"}</th>
                </tr>
              </thead>
              <TableBody
                tableId="tbl-capa"
                cols={9}
                store={store}
                actions={actions}
              >
                {(() => {
                  const record = store.recs.find(
                    (item) => item.id === "CAPA-2026-017",
                  );
                  const actionable =
                    record && isOpen(record) && roleAt(record) === ROLE;
                  return (
                    <StaticRow rowKey="tbl-capa:CAPA-2026-017" store={store}>
                      <td>{"CAPA-2026-017"}</td>
                      <td>{record?.data.source || "—"}</td>
                      <td>{record?.vessel || "MT Pacific Star"}</td>
                      <td>{"Gas detector calibration routine"}</td>
                      <td>
                        {record?.data.act ||
                          "Monthly gas detector calibration check"}
                      </td>
                      <td>{record?.data.owner || "Chief Officer"}</td>
                      <td>{"—"}</td>
                      <td>
                        <span className="b b-blue">
                          {record
                            ? `Step ${record.idx + 1}/${6}`
                            : "Record unavailable"}
                        </span>
                        {actionable && (
                          <div className="muted" style={{ fontSize: 10 }}>
                            Close CAPA · Safety Manager
                          </div>
                        )}
                      </td>
                      <td>
                        <button
                          type="button"
                          className={"tbtn sm" + (actionable ? " pri" : "")}
                          disabled={!record}
                          onClick={(event) => {
                            if (actionable) actions.openRec(record.id, event.currentTarget);
                            else if (record) actions.showTrail(record.id);
                          }}
                        >
                          {actionable ? "Act" : record ? "View" : "Unavailable"}
                        </button>
                      </td>
                    </StaticRow>
                  );
                })()}
                <StaticRow rowKey="tbl-capa:CAPA-2026-021" store={store}><td>{"CAPA-2026-021"}</td><td>{"INC-042"}</td><td>{"MV Crystal Bay"}</td><td>{"Bridge team fatigue"}</td><td>{"Rest hour review, additional watch officer"}</td><td>{"Safety Mgr (you)"}</td><td>{"May 20"}</td><td><span className="b b-teal">{"In Progress"}</span></td><td><button type="button" className="tbtn sm" onClick={(event) => actions.showDetails({ title: "CAPA-2026-021 — Record Details", fields: [{ label: "CAPA", value: "CAPA-2026-021" }, { label: "SOURCE", value: "INC-042" }, { label: "VESSEL", value: "MV Crystal Bay" }, { label: "ROOT CAUSE", value: "Bridge team fatigue" }, { label: "CORRECTIVE ACTION", value: "Rest hour review, additional watch officer" }, { label: "OWNER", value: "Safety Mgr (you)" }, { label: "DUE", value: "May 20" }, { label: "STATUS", value: "In Progress" }] }, event.currentTarget)}>{"View"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-capa:CAPA-2026-020" store={store}><td>{"CAPA-2026-020"}</td><td>{"NCR-046"}</td><td>{"MV Crystal Bay"}</td><td>{"Inspection schedule gap"}</td><td>{"Monthly safety equipment checklist"}</td><td>{"C. Officer"}</td><td>{"Apr 28"}</td><td><span className="b b-red">{"Overdue"}</span></td><td><button type="button" className="tbtn sm" onClick={(event) => actions.showDetails({ title: "CAPA-2026-020 — Record Details", fields: [{ label: "CAPA", value: "CAPA-2026-020" }, { label: "SOURCE", value: "NCR-046" }, { label: "VESSEL", value: "MV Crystal Bay" }, { label: "ROOT CAUSE", value: "Inspection schedule gap" }, { label: "CORRECTIVE ACTION", value: "Monthly safety equipment checklist" }, { label: "OWNER", value: "C. Officer" }, { label: "DUE", value: "Apr 28" }, { label: "STATUS", value: "Overdue" }] }, event.currentTarget)}>{"View"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-capa:CAPA-2026-019" store={store}><td>{"CAPA-2026-019"}</td><td>{"INC-036"}</td><td>{"MV Sea Venture"}</td><td>{"Snap-back zones unmarked"}</td><td>{"Paint zones, mooring toolbox talk"}</td><td>{"Master"}</td><td>{"Apr 30"}</td><td><span className="b b-blue">{"In Progress"}</span></td><td><button type="button" className="tbtn sm" onClick={(event) => actions.showDetails({ title: "CAPA-2026-019 — Record Details", fields: [{ label: "CAPA", value: "CAPA-2026-019" }, { label: "SOURCE", value: "INC-036" }, { label: "VESSEL", value: "MV Sea Venture" }, { label: "ROOT CAUSE", value: "Snap-back zones unmarked" }, { label: "CORRECTIVE ACTION", value: "Paint zones, mooring toolbox talk" }, { label: "OWNER", value: "Master" }, { label: "DUE", value: "Apr 30" }, { label: "STATUS", value: "In Progress" }] }, event.currentTarget)}>{"View"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-capa:CAPA-2026-018" store={store}><td>{"CAPA-2026-018"}</td><td>{"INC-030"}</td><td>{"MV Sea Venture"}</td><td>{"Training gap"}</td><td>{"PPE awareness training"}</td><td>{"Vessel Safety Officer"}</td><td>{"Apr 15"}</td><td><span className="b b-green">{"Closed"}</span></td><td><button type="button" className="tbtn sm" onClick={(event) => actions.showDetails({ title: "CAPA-2026-018 — Record Details", fields: [{ label: "CAPA", value: "CAPA-2026-018" }, { label: "SOURCE", value: "INC-030" }, { label: "VESSEL", value: "MV Sea Venture" }, { label: "ROOT CAUSE", value: "Training gap" }, { label: "CORRECTIVE ACTION", value: "PPE awareness training" }, { label: "OWNER", value: "Vessel Safety Officer" }, { label: "DUE", value: "Apr 15" }, { label: "STATUS", value: "Closed" }] }, event.currentTarget)}>{"View"}</button></td></StaticRow>
              </TableBody>
            </table>
          </div>
        </div>
        <div
          className={
            "tp" +
            ((tabs["nc-panels"] || "tp-nc-capa") === "tp-nc-ncr"
              ? " active"
              : "")
          }
          id="tp-nc-ncr"
        >
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>{"NCR"}</th>
                  <th>{"Vessel"}</th>
                  <th>{"ISM"}</th>
                  <th>{"Source"}</th>
                  <th>{"Description"}</th>
                  <th>{"Severity"}</th>
                  <th>{"Due"}</th>
                  <th>{"Status"}</th>
                  <th>{"Action"}</th>
                </tr>
              </thead>
              <tbody>
                <StaticRow rowKey="tbl-ncr-capa-1:NCR-2026-047" store={store}>
                  <td>{"NCR-2026-047"}</td><td>{"MV Oceanic Pride"}</td><td>{"§6"}</td><td>{"QHSE Audit"}</td><td>{"Safety training records incomplete — 3 crew"}</td><td><span className="b b-gold">{"Minor"}</span></td><td>{"May 22"}</td><td><span className="b b-blue">{"In Progress"}</span></td>
                  <td><button type="button" className="tbtn sm" onClick={(event) => showRecordDetails(actions, event, { id: "NCR-2026-047", fields: { Vessel: "MV Oceanic Pride", ISM: "§6", Source: "QHSE Audit", Description: "Safety training records incomplete — 3 crew", Severity: "Minor", Due: "May 22", Status: "In Progress" } })}>{"View"}</button></td>
                </StaticRow>
                <StaticRow rowKey="tbl-ncr-capa-1:NCR-2026-046" store={store}>
                  <td>{"NCR-2026-046"}</td><td>{"MV Crystal Bay"}</td><td>{"§8"}</td><td>{"PSC"}</td><td>{"Galley fire extinguisher expired"}</td><td><span className="b b-red">{"Major"}</span></td><td>{"Apr 28"}</td><td><span className="b b-red">{"Overdue"}</span></td>
                  <td><button type="button" className="tbtn sm" onClick={(event) => showRecordDetails(actions, event, { id: "NCR-2026-046", fields: { Vessel: "MV Crystal Bay", ISM: "§8", Source: "PSC", Description: "Galley fire extinguisher expired", Severity: "Major", Due: "Apr 28", Status: "Overdue" } })}>{"View"}</button></td>
                </StaticRow>
                <StaticRow rowKey="tbl-ncr-capa-1:NCR-2026-039" store={store}>
                  <td>{"NCR-2026-039"}</td><td>{"MT Global Horizon"}</td><td>{"§7"}</td><td>{"Incident investigation"}</td><td>{"Bridge watch-keeping — fatigue (rest hours breached)"}</td><td><span className="b b-red">{"Major"}</span></td><td>{"Apr 28"}</td><td><span className="b b-green">{"Verified"}</span></td>
                  <td><button type="button" className="tbtn sm" onClick={(event) => showRecordDetails(actions, event, { id: "NCR-2026-039", fields: { Vessel: "MT Global Horizon", ISM: "§7", Source: "Incident investigation", Description: "Bridge watch-keeping — fatigue (rest hours breached)", Severity: "Major", Due: "Apr 28", Status: "Verified" } })}>{"View"}</button></td>
                </StaticRow>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
