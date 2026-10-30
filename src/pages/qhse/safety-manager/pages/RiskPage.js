import React from "react";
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
          {"Awaiting My Approval"}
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
                <StaticRow rowKey="tbl-ra:RA-006" store={store}><td>{"RA-006"}</td><td>{"MV Crystal Bay"}</td><td>{"Working at height — painting"}</td><td>{"3 × 4"}</td><td><span className="b b-red">{"High 12"}</span></td><td><span className="b b-green">{"Recommended"}</span></td><td><button className="tbtn pri" onClick={(event) => actions.openForm("m-risk", event.currentTarget)}>{"Review"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-ra:RA-007" store={store}><td>{"RA-007"}</td><td>{"MT Pacific Star"}</td><td>{"Cargo tank entry — inspection"}</td><td>{"3 × 5"}</td><td><span className="b b-red">{"High 15"}</span></td><td><span className="b b-gold">{"Add controls"}</span></td><td><button className="tbtn pri" onClick={(event) => actions.openForm("m-risk", event.currentTarget)}>{"Review"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-ra:RA-008" store={store}><td>{"RA-008"}</td><td>{"MT Global Horizon"}</td><td>{"Hot work — cargo pump room"}</td><td>{"2 × 5"}</td><td><span className="b b-gold">{"Medium 10"}</span></td><td><span className="b b-green">{"Recommended"}</span></td><td><button className="tbtn pri" onClick={(event) => actions.openForm("m-risk", event.currentTarget)}>{"Review"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-ra:RA-009" store={store}><td>{"RA-009"}</td><td>{"MV Oceanic Pride"}</td><td>{"Crane ops — heavy lift 35t"}</td><td>{"2 × 4"}</td><td><span className="b b-gold">{"Medium 8"}</span></td><td><span className="b b-green">{"Recommended"}</span></td><td><button className="tbtn pri" onClick={(event) => actions.openForm("m-risk", event.currentTarget)}>{"Review"}</button></td></StaticRow>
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
                </tr>
              </thead>
              <tbody>
                <StaticRow rowKey="tbl-risk-1:RA-001" store={store}><td>{"RA-001"}</td><td>{"Enclosed space entry"}</td><td>{"Operational"}</td><td>{"3"}</td><td>{"5"}</td><td><span className="b b-red">{"High (15)"}</span></td><td>{"Permit, atmosphere test, standby man"}</td><td>{"All"}</td><td>{"Jun 2026"}</td></StaticRow>
                <StaticRow rowKey="tbl-risk-1:RA-002" store={store}><td>{"RA-002"}</td><td>{"Mooring operations"}</td><td>{"Operational"}</td><td>{"3"}</td><td>{"4"}</td><td><span className="b b-red">{"High (12)"}</span></td><td>{"Snap-back zones, PPE, briefing"}</td><td>{"All"}</td><td>{"Jun 2026"}</td></StaticRow>
                <StaticRow rowKey="tbl-risk-1:RA-003" store={store}><td>{"RA-003"}</td><td>{"Hot work on deck"}</td><td>{"Fire"}</td><td>{"2"}</td><td>{"5"}</td><td><span className="b b-gold">{"Medium (10)"}</span></td><td>{"Hot work permit, fire watch"}</td><td>{"All"}</td><td>{"Jul 2026"}</td></StaticRow>
                <StaticRow rowKey="tbl-risk-1:RA-004" store={store}><td>{"RA-004"}</td><td>{"Heavy weather navigation"}</td><td>{"Navigation"}</td><td>{"3"}</td><td>{"3"}</td><td><span className="b b-gold">{"Medium (9)"}</span></td><td>{"Weather routing, speed reduction"}</td><td>{"All"}</td><td>{"May 2026"}</td></StaticRow>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
