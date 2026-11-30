import React from "react";
import { TableBody, StaticRow } from "../components/Views";
import { showRecordDetails } from "../components/RecordDetailsModal";

function riskBadge(score) {
  const high = score >= 12;
  return <span className={"b " + (high ? "b-red" : "b-gold")}>{high ? "High" : "Medium"} ({score})</span>;
}

export default function RiskPage({ page, tabs, setTabs, store, actions }) {
  const riskRegister = [
    { id: "RA-001", hazard: "Enclosed space entry", category: "Operational", likelihood: 3, severity: 5, score: 15, controls: "Permit, atmosphere test, standby man", vessel: "All", review: "Jun 2026" },
    { id: "RA-002", hazard: "Mooring operations", category: "Operational", likelihood: 3, severity: 4, score: 12, controls: "Snap-back zones, PPE, briefing", vessel: "All", review: "Jun 2026" },
    { id: "RA-003", hazard: "Hot work on deck", category: "Fire", likelihood: 2, severity: 5, score: 10, controls: "Hot work permit, fire watch", vessel: "All", review: "Jul 2026" },
    { id: "RA-004", hazard: "Heavy weather navigation", category: "Navigation", likelihood: 3, severity: 3, score: 9, controls: "Weather routing, speed reduction", vessel: "All", review: "May 2026" },
  ];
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
      </div>
      <div className="al al-i"><i className="fa-solid fa-route" aria-hidden="true" /><div>
        <strong>{"Approval route:"}</strong>
        {
          " Vessel Safety Officer prepares → Master signs → Safety Superintendent reviews → "
        }
        <strong>{"Safety Manager approves"}</strong>
        {" (High ≥ 12). Scores ≥ 20 also require DPA sign-off."}
      </div></div>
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
                paginated={false}
                store={store}
                actions={actions}
              >
                <StaticRow rowKey="tbl-ra:RA-006" store={store}>
                  <td>{"RA-006"}</td><td>{"MV Crystal Bay"}</td><td>{"Working at height — painting"}</td><td>{"3 × 4"}</td><td><span className="b b-red">{"High 12"}</span></td><td><span className="b b-green">{"Recommended"}</span></td>
                  <td>
                    <button className="tbtn pri" onClick={(event) => actions.openForm("m-risk", event.currentTarget)}>{"Review"}</button>
                  </td>
                </StaticRow>
                <StaticRow rowKey="tbl-ra:RA-007" store={store}>
                  <td>{"RA-007"}</td><td>{"MT Pacific Star"}</td><td>{"Cargo tank entry — inspection"}</td><td>{"3 × 5"}</td><td><span className="b b-red">{"High 15"}</span></td><td><span className="b b-gold">{"Add controls"}</span></td>
                  <td>
                    <button className="tbtn pri" onClick={(event) => actions.openForm("m-risk", event.currentTarget)}>{"Review"}</button>
                  </td>
                </StaticRow>
                <StaticRow rowKey="tbl-ra:RA-008" store={store}>
                  <td>{"RA-008"}</td><td>{"MT Global Horizon"}</td><td>{"Hot work — cargo pump room"}</td><td>{"2 × 5"}</td><td><span className="b b-gold">{"Medium 10"}</span></td><td><span className="b b-green">{"Recommended"}</span></td>
                  <td>
                    <button className="tbtn pri" onClick={(event) => actions.openForm("m-risk", event.currentTarget)}>{"Review"}</button>
                  </td>
                </StaticRow>
                <StaticRow rowKey="tbl-ra:RA-009" store={store}>
                  <td>{"RA-009"}</td><td>{"MV Oceanic Pride"}</td><td>{"Crane ops — heavy lift 35t"}</td><td>{"2 × 4"}</td><td><span className="b b-gold">{"Medium 8"}</span></td><td><span className="b b-green">{"Recommended"}</span></td>
                  <td>
                    <button className="tbtn pri" onClick={(event) => actions.openForm("m-risk", event.currentTarget)}>{"Review"}</button>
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
                      <td>{riskBadge(risk.score)}</td>
                      <td>{risk.controls}</td>
                      <td>{risk.vessel}</td>
                      <td>{risk.review}</td>
                      <td>
                        <button
                          type="button"
                          className="tbtn sm"
                          onClick={(event) => showRecordDetails(actions, event, {
                            id: risk.id,
                            historicalTable: true,
                            fields: {
                              ID: risk.id,
                              Hazard: risk.hazard,
                              Category: risk.category,
                              L: risk.likelihood,
                              S: risk.severity,
                              Risk: riskBadge(risk.score),
                              Controls: risk.controls,
                              Vessel: risk.vessel,
                              Review: risk.review,
                            },
                          })}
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
    </div>
  );
}
