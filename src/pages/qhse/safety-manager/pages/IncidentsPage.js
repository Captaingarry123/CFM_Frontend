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
import { showRecordDetails } from "../components/RecordDetailsModal";
// Page content extracted from the supplied HTML to preserve its layout.
export default function IncidentsPage({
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
      className={"screen" + (page === "incidents" ? " active" : "")}
      id="s-incidents"
    >
      <div className="sh">
        <div>
          <h2>{"Incidents & Investigations"}</h2>
          <div className="sub">
            {
              "Vessel-reported incidents — Safety Manager appoints investigators and approves findings (ISM §9)"
            }
          </div>
        </div>
        <div className="sh-actions">
          <button
            className="tbtn blue"
            onClick={(event) => actions.openForm("f-inc", event.currentTarget)}
          >
            <i className="fa-solid fa-plus"></i>
            {" Log Incident"}
          </button>
          <button
            className="tbtn pri"
            onClick={(event) =>
              actions.openForm("m-investigate", event.currentTarget)
            }
          >
            <i className="fa-solid fa-magnifying-glass"></i>
            {" Open Investigation"}
          </button>
          <button className="tbtn">
            <i className="fa-solid fa-file-export"></i>
            {" Export"}
          </button>
        </div>
      </div>
      <InfoDisclosure>
          <strong>{"Vessel-originated data:"}</strong>
          {
            " Masters report incidents. You classify severity, appoint the investigator, and approve the final report. Serious incidents are automatically copied to the DPA."
          }
      </InfoDisclosure>
      <div className="tabs">
        <button
          className={
            "tb" +
            ((tabs["inc-panels"] || "tp-inc-open") === "tp-inc-open"
              ? " active"
              : "")
          }
          onClick={(event) =>
            setTabs((t) => ({ ...t, ["inc-panels"]: "tp-inc-open" }))
          }
        >
          {"Open (5)"}
        </button>
        <button
          className={
            "tb" +
            ((tabs["inc-panels"] || "tp-inc-open") === "tp-inc-inv"
              ? " active"
              : "")
          }
          onClick={(event) =>
            setTabs((t) => ({ ...t, ["inc-panels"]: "tp-inc-inv" }))
          }
        >
          {"Under Investigation (3)"}
        </button>
        <button
          className={
            "tb" +
            ((tabs["inc-panels"] || "tp-inc-open") === "tp-inc-rev"
              ? " active"
              : "")
          }
          onClick={(event) =>
            setTabs((t) => ({ ...t, ["inc-panels"]: "tp-inc-rev" }))
          }
        >
          {"Reports for Approval (1)"}
        </button>
        <button
          className={
            "tb" +
            ((tabs["inc-panels"] || "tp-inc-open") === "tp-inc-closed"
              ? " active"
              : "")
          }
          onClick={(event) =>
            setTabs((t) => ({ ...t, ["inc-panels"]: "tp-inc-closed" }))
          }
        >
          {"Closed (42)"}
        </button>
      </div>
      <div className="tab-panels" id="inc-panels">
        <div
          className={
            "tp" +
            ((tabs["inc-panels"] || "tp-inc-open") === "tp-inc-open"
              ? " active"
              : "")
          }
          id="tp-inc-open"
        >
          <div className="tw">
            <table id="tbl-inc">
              <thead>
                <tr>
                  <th>{"ID"}</th>
                  <th>{"Date"}</th>
                  <th>{"Vessel"}</th>
                  <th>{"Type"}</th>
                  <th>{"Severity"}</th>
                  <th>{"Reported By"}</th>
                  <th>{"Description"}</th>
                  <th>{"Investigator"}</th>
                  <th>{"Actions"}</th>
                </tr>
              </thead>
              <TableBody
                tableId="tbl-inc"
                cols={9}
                store={store}
                actions={actions}
              >
                <StaticRow rowKey="tbl-inc:INC-2026-042" store={store}><td>{"INC-2026-042"}</td><td>{"Apr 27"}</td><td>{"MV Crystal Bay"}</td><td><span className="b b-red">{"Navigation"}</span></td><td><span className="b b-red">{"Serious"}</span></td><td>{"Master"}</td><td>{"Near collision during maneuvering in port"}</td><td>{"DPA (led)"}</td><td><button className="tbtn sm" onClick={() => navigate("workflows")}>{"Track"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-inc:INC-2026-041" store={store}><td>{"INC-2026-041"}</td><td>{"Apr 26"}</td><td>{"MV Oceanic Pride"}</td><td><span className="b b-gold">{"Injury"}</span></td><td><span className="b b-gold">{"Medium"}</span></td><td>{"C. Officer"}</td><td>{"Hand injury during mooring"}</td><td><span className="b b-red">{"Not assigned"}</span></td><td><button className="tbtn pri" onClick={(event) => actions.openForm("m-investigate", event.currentTarget)}>{"Appoint"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-inc:INC-2026-040" store={store}><td>{"INC-2026-040"}</td><td>{"Apr 25"}</td><td>{"MT Pacific Star"}</td><td><span className="b b-teal">{"Environmental"}</span></td><td><span className="b b-blue">{"Low"}</span></td><td>{"C. Engineer"}</td><td>{"Minor oil spill during bunkering — contained"}</td><td>{"Env. Compliance Off."}</td><td><button type="button" className="tbtn" onClick={(event) => showRecordDetails(actions, event, { id: "INC-2026-040", fields: { Date: "Apr 25", Vessel: "MT Pacific Star", Type: "Environmental", Severity: "Low", "Reported by": "C. Engineer", Description: "Minor oil spill during bunkering — contained", Investigator: "Env. Compliance Off." } })}>{"View"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-inc:INC-2026-039" store={store}><td>{"INC-2026-039"}</td><td>{"Apr 23"}</td><td>{"MT Global Horizon"}</td><td><span className="b b-purple">{"Equipment"}</span></td><td><span className="b b-blue">{"Low"}</span></td><td>{"2nd Engineer"}</td><td>{"Lifeboat davit winch motor failure"}</td><td>{"Fleet Safety Off."}</td><td><button className="tbtn" onClick={(event) => actions.openForm("m-escalate", event.currentTarget)}>{"To Technical"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-inc:INC-2026-038" store={store}><td>{"INC-2026-038"}</td><td>{"Apr 20"}</td><td>{"MV Sea Venture"}</td><td><span className="b b-gold">{"Injury"}</span></td><td><span className="b b-blue">{"Low"}</span></td><td>{"Bosun"}</td><td>{"Slip on wet deck — minor bruising"}</td><td>{"Vessel (Master)"}</td><td><button className="tbtn sm" onClick={(event) => actions.openForm("f-invrep", event.currentTarget)}>{"Review Vessel Report"}</button></td></StaticRow>
              </TableBody>
            </table>
          </div>
        </div>
        <div
          className={
            "tp" +
            ((tabs["inc-panels"] || "tp-inc-open") === "tp-inc-inv"
              ? " active"
              : "")
          }
          id="tp-inc-inv"
        >
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>{"ID"}</th>
                  <th>{"Vessel"}</th>
                  <th>{"Subject"}</th>
                  <th>{"Investigator"}</th>
                  <th>{"Method"}</th>
                  <th>{"Started"}</th>
                  <th>{"Due"}</th>
                  <th>{"Progress"}</th>
                </tr>
              </thead>
              <tbody>
                <StaticRow rowKey="tbl-incidents-1:INC-2026-037" store={store}><td>{"INC-2026-037"}</td><td>{"MV Crystal Bay"}</td><td>{"Fire alarm false activation"}</td><td>{"David Chen (Safety Supt.)"}</td><td>{"5-Why"}</td><td>{"Apr 15"}</td><td>{"May 15"}</td><td><div className="pb" style={{ width: "120px" }}><div className="pf brand" style={{ width: "60%" }}></div></div></td></StaticRow>
                <StaticRow rowKey="tbl-incidents-1:INC-2026-035" store={store}><td>{"INC-2026-035"}</td><td>{"MV Oceanic Pride"}</td><td>{"Cargo securing failure"}</td><td>{"DPA"}</td><td>{"RCA"}</td><td>{"Apr 08"}</td><td>{"May 08"}</td><td><div className="pb" style={{ width: "120px" }}><div className="pf brand" style={{ width: "80%" }}></div></div></td></StaticRow>
                <StaticRow rowKey="tbl-incidents-1:INC-2026-033" store={store}><td>{"INC-2026-033"}</td><td>{"MT Pacific Star"}</td><td>{"Engine room flooding (minor)"}</td><td>{"Capt. James Wilson (you)"}</td><td>{"Bow-Tie"}</td><td>{"Apr 02"}</td><td>{"May 02"}</td><td><div className="pb" style={{ width: "120px" }}><div className="pf g" style={{ width: "95%" }}></div></div></td></StaticRow>
              </tbody>
            </table>
          </div>
        </div>
        <div
          className={
            "tp" +
            ((tabs["inc-panels"] || "tp-inc-open") === "tp-inc-rev"
              ? " active"
              : "")
          }
          id="tp-inc-rev"
        >
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>{"ID"}</th>
                  <th>{"Vessel"}</th>
                  <th>{"Root Cause"}</th>
                  <th>{"Proposed CAPA"}</th>
                  <th>{"Investigator"}</th>
                  <th>{"Actions"}</th>
                </tr>
              </thead>
              <tbody>
                <StaticRow rowKey="tbl-incidents-2:INC-2026-036" store={store}><td>{"INC-2026-036"}</td><td>{"MV Sea Venture"}</td><td>{"Snap-back zone not marked on poop deck"}</td><td>{"Paint snap-back zones fleet-wide; mooring toolbox talk"}</td><td>{"Ahmad Hassan (FSO)"}</td><td><button className="tbtn pri sm" onClick={(event) => actions.openForm("f-invrep", event.currentTarget)}>{"Review Report"}</button></td></StaticRow>
              </tbody>
            </table>
          </div>
        </div>
        <div
          className={
            "tp" +
            ((tabs["inc-panels"] || "tp-inc-open") === "tp-inc-closed"
              ? " active"
              : "")
          }
          id="tp-inc-closed"
        >
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>{"ID"}</th>
                  <th>{"Vessel"}</th>
                  <th>{"Type"}</th>
                  <th>{"Severity"}</th>
                  <th>{"Root Cause"}</th>
                  <th>{"CAPA"}</th>
                  <th>{"Closed"}</th>
                </tr>
              </thead>
              <tbody>
                <StaticRow rowKey="tbl-incidents-3:INC-2026-030" store={store}><td>{"INC-2026-030"}</td><td>{"MV Sea Venture"}</td><td>{"Injury"}</td><td>{"Low"}</td><td>{"Inadequate PPE usage"}</td><td>{"CAPA-2026-018"}</td><td>{"Apr 12"}</td></StaticRow>
                <StaticRow rowKey="tbl-incidents-3:INC-2026-028" store={store}><td>{"INC-2026-028"}</td><td>{"MT Global Horizon"}</td><td>{"Navigation"}</td><td>{"Medium"}</td><td>{"Bridge team fatigue"}</td><td>{"CAPA-2026-016"}</td><td>{"Apr 05"}</td></StaticRow>
                <StaticRow rowKey="tbl-incidents-3:INC-2026-025" store={store}><td>{"INC-2026-025"}</td><td>{"MV Crystal Bay"}</td><td>{"Equipment"}</td><td>{"Low"}</td><td>{"Maintenance overdue"}</td><td>{"CAPA-2026-014"}</td><td>{"Mar 28"}</td></StaticRow>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
