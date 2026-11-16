import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { TITLES, ROLE, roleAt, isOpen } from "../stores/data";
import {
  Workflows,
  EscalationMatrix,
  Inbox,
  Tasks,
  TableBody,
  StaticRow,
  InfoDisclosure,
} from "../components/Views";
import { showRecordDetails } from "../components/RecordDetailsModal";
// Page content extracted from the supplied HTML to preserve its layout.
export default function RiskPage({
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
  const [viewRisk, setViewRisk] = useState(null);
  const closeButtonRef = useRef(null);
  const viewButtonRef = useRef(null);
  useEffect(() => {
    if (!viewRisk) {
      viewButtonRef.current?.focus();
      return undefined;
    }
    closeButtonRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setViewRisk(null);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [viewRisk]);
  const riskRegister = [
    { id: "RA-001", hazard: "Enclosed space entry", category: "Operational", likelihood: 3, severity: 5, score: 15, controls: "Permit, atmosphere test, standby man", vessel: "All", review: "Jun 2026" },
    { id: "RA-002", hazard: "Mooring operations", category: "Operational", likelihood: 3, severity: 4, score: 12, controls: "Snap-back zones, PPE, briefing", vessel: "All", review: "Jun 2026" },
    { id: "RA-003", hazard: "Hot work on deck", category: "Fire", likelihood: 2, severity: 5, score: 10, controls: "Hot work permit, fire watch", vessel: "All", review: "Jul 2026" },
    { id: "RA-004", hazard: "Heavy weather navigation", category: "Navigation", likelihood: 3, severity: 3, score: 9, controls: "Weather routing, speed reduction", vessel: "All", review: "May 2026" },
  ];
  const portalRoot =
    typeof document !== "undefined"
      ? document.querySelector(".sm-portal")
      : null;

  return (
    <div className={"screen" + (page === "risk" ? " active" : "")} id="s-risk">
      <div className="sh">
        <div>
          <h2>{"Risk Assessments"}</h2>
          <div className="sub">
            {
              "Vessel RAs reviewed by Safety Superintendent → approved by Safety Manager (score ≥ 12)"
            }
          </div>
        </div>
        <div className="sh-actions">
          <button
            className="tbtn pri"
            onClick={(event) => actions.openForm("f-ra", event.currentTarget)}
          >
            <i className="fa-solid fa-plus"></i>
            {" New Risk Assessment"}
          </button>
        </div>
      </div>
      <InfoDisclosure>
        <strong>{"Approval route:"}</strong>
        {
          " Vessel Safety Officer prepares → Master signs → Safety Superintendent reviews → "
        }
        <strong>{"Safety Manager approves"}</strong>
        {" (High ≥ 12). Scores ≥ 20 also require DPA sign-off."}
      </InfoDisclosure>
      <div className="tabs">
        <button
          className={
            "tb" +
            ((tabs["risk-panels"] || "tp-risk-queue") === "tp-risk-queue"
              ? " active"
              : "")
          }
          onClick={(event) =>
            setTabs((t) => ({ ...t, ["risk-panels"]: "tp-risk-queue" }))
          }
        >
          {"Awaiting My Approval (4)"}
        </button>
        <button
          className={
            "tb" +
            ((tabs["risk-panels"] || "tp-risk-queue") === "tp-risk-reg"
              ? " active"
              : "")
          }
          onClick={(event) =>
            setTabs((t) => ({ ...t, ["risk-panels"]: "tp-risk-reg" }))
          }
        >
          {"Fleet Risk Register"}
        </button>
      </div>
      <div className="tab-panels" id="risk-panels">
        <div
          className={
            "tp" +
            ((tabs["risk-panels"] || "tp-risk-queue") === "tp-risk-queue"
              ? " active"
              : "")
          }
          id="tp-risk-queue"
        >
          <div className="tw">
            <table id="tbl-ra">
              <thead>
                <tr>
                  <th>{"RA ID"}</th>
                  <th>{"Vessel"}</th>
                  <th>{"Task / Hazard"}</th>
                  <th>{"L × S"}</th>
                  <th>{"Score"}</th>
                  <th>{"Supt. Review"}</th>
                  <th>{"Actions"}</th>
                </tr>
              </thead>
              <TableBody
                tableId="tbl-ra"
                cols={7}
                store={store}
                actions={actions}
              >
                <StaticRow rowKey="tbl-ra:RA-006" store={store}>
                  <td>{"RA-006"}</td><td>{"MV Crystal Bay"}</td><td>{"Working at height — painting"}</td><td>{"3 × 4"}</td><td><span className="b b-red">{"High 12"}</span></td><td><span className="b b-green">{"Recommended"}</span></td>
                  <td>
                    <button className="tbtn pri" onClick={(event) => actions.openForm("m-risk", event.currentTarget)}>{"Review"}</button>{" "}
                    <button type="button" className="tbtn sm" onClick={(event) => showRecordDetails(actions, event, { id: "RA-006", fields: { Vessel: "MV Crystal Bay", Hazard: "Working at height — painting", Likelihood: "3", Severity: "4", Risk: "High 12", "Supt. Review": "Recommended" } })}>{"View"}</button>
                  </td>
                </StaticRow>
                <StaticRow rowKey="tbl-ra:RA-007" store={store}>
                  <td>{"RA-007"}</td><td>{"MT Pacific Star"}</td><td>{"Cargo tank entry — inspection"}</td><td>{"3 × 5"}</td><td><span className="b b-red">{"High 15"}</span></td><td><span className="b b-gold">{"Add controls"}</span></td>
                  <td>
                    <button className="tbtn pri" onClick={(event) => actions.openForm("m-risk", event.currentTarget)}>{"Review"}</button>{" "}
                    <button type="button" className="tbtn sm" onClick={(event) => showRecordDetails(actions, event, { id: "RA-007", fields: { Vessel: "MT Pacific Star", Hazard: "Cargo tank entry — inspection", Likelihood: "3", Severity: "5", Risk: "High 15", "Supt. Review": "Add controls" } })}>{"View"}</button>
                  </td>
                </StaticRow>
                <StaticRow rowKey="tbl-ra:RA-008" store={store}>
                  <td>{"RA-008"}</td><td>{"MT Global Horizon"}</td><td>{"Hot work — cargo pump room"}</td><td>{"2 × 5"}</td><td><span className="b b-gold">{"Medium 10"}</span></td><td><span className="b b-green">{"Recommended"}</span></td>
                  <td>
                    <button className="tbtn pri" onClick={(event) => actions.openForm("m-risk", event.currentTarget)}>{"Review"}</button>{" "}
                    <button type="button" className="tbtn sm" onClick={(event) => showRecordDetails(actions, event, { id: "RA-008", fields: { Vessel: "MT Global Horizon", Hazard: "Hot work — cargo pump room", Likelihood: "2", Severity: "5", Risk: "Medium 10", "Supt. Review": "Recommended" } })}>{"View"}</button>
                  </td>
                </StaticRow>
                <StaticRow rowKey="tbl-ra:RA-009" store={store}>
                  <td>{"RA-009"}</td><td>{"MV Oceanic Pride"}</td><td>{"Crane ops — heavy lift 35t"}</td><td>{"2 × 4"}</td><td><span className="b b-gold">{"Medium 8"}</span></td><td><span className="b b-green">{"Recommended"}</span></td>
                  <td>
                    <button className="tbtn pri" onClick={(event) => actions.openForm("m-risk", event.currentTarget)}>{"Review"}</button>{" "}
                    <button type="button" className="tbtn sm" onClick={(event) => showRecordDetails(actions, event, { id: "RA-009", fields: { Vessel: "MV Oceanic Pride", Hazard: "Crane ops — heavy lift 35t", Likelihood: "2", Severity: "4", Risk: "Medium 8", "Supt. Review": "Recommended" } })}>{"View"}</button>
                  </td>
                </StaticRow>
              </TableBody>
            </table>
          </div>
        </div>
        <div
          className={
            "tp" +
            ((tabs["risk-panels"] || "tp-risk-queue") === "tp-risk-reg"
              ? " active"
              : "")
          }
          id="tp-risk-reg"
        >
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>{"ID"}</th>
                  <th>{"Hazard"}</th>
                  <th>{"Category"}</th>
                  <th>{"L"}</th>
                  <th>{"S"}</th>
                  <th>{"Risk"}</th>
                  <th>{"Controls"}</th>
                  <th>{"Vessel"}</th>
                  <th>{"Review"}</th>
                  <th>{"Action"}</th>
                </tr>
              </thead>
              <tbody>
                {riskRegister.map((risk) => (
                  <React.Fragment key={risk.id}>
                    <StaticRow rowKey={"tbl-risk-1:" + risk.id} store={store}>
                      <td>{risk.id}</td>
                      <td>{risk.hazard}</td>
                      <td>{risk.category}</td>
                      <td>{risk.likelihood}</td>
                      <td>{risk.severity}</td>
                      <td><span className={"b " + (risk.score >= 12 ? "b-red" : "b-gold")}>{risk.score >= 12 ? "High" : "Medium"} ({risk.score})</span></td>
                      <td>{risk.controls}</td>
                      <td>{risk.vessel}</td>
                      <td>{risk.review}</td>
                      <td>
                        <button
                          type="button"
                          className="tbtn sm"
                          onClick={(event) => {
                            viewButtonRef.current = event.currentTarget;
                            setViewRisk(risk);
                          }}
                        >
                          View
                        </button>
                      </td>
                    </StaticRow>
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {viewRisk && portalRoot &&
        createPortal(
          <div
            className="modal-overlay open"
            onClick={(event) => {
              if (event.target === event.currentTarget) setViewRisk(null);
            }}
          >
            <div
              className="modal show risk-record-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="risk-record-title"
            >
              <div className="mhdr">
                <h3 id="risk-record-title">{viewRisk.id} — Record Details</h3>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="tbtn"
                  aria-label="Close record details"
                  onClick={() => setViewRisk(null)}
                >
                  <i className="fa-solid fa-times" />
                </button>
              </div>
              <div className="mbody risk-record-body">
                {[
                  ["ID", viewRisk.id],
                  ["HAZARD", viewRisk.hazard],
                  ["CATEGORY", viewRisk.category],
                  ["L", viewRisk.likelihood],
                  ["S", viewRisk.severity],
                  ["RISK", <span className={"b " + (viewRisk.score >= 12 ? "b-red" : "b-gold")}>{viewRisk.score >= 12 ? "High" : "Medium"} ({viewRisk.score})</span>],
                  ["CONTROLS", viewRisk.controls],
                  ["VESSEL", viewRisk.vessel],
                  ["REVIEW", viewRisk.review],
                ].map(([label, value]) => (
                  <div className="risk-record-field" key={label}>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
                <div className="al al-i risk-record-notice">
                  <i className="fa-solid fa-circle-info" />
                  <div>Historical record — it is not in a live workflow, so there is no audit trail to show. In production this opens the full record.</div>
                </div>
              </div>
              <div className="mfoot">
                <span className="risk-record-readonly">Read only</span>
                <button type="button" className="tbtn" onClick={() => setViewRisk(null)}>Close</button>
              </div>
            </div>
          </div>,
          portalRoot,
        )}
    </div>
  );
}
