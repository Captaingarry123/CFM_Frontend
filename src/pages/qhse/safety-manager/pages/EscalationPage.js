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
// Page content extracted from the supplied HTML to preserve its layout.
export default function EscalationPage({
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
      className={"screen" + (page === "escalation" ? " active" : "")}
      id="s-escalation"
    >
      <div className="sh">
        <div>
          <h2>{"Escalation Hub"}</h2>
          <div className="sub">
            {
              "Safety Manager ↔ DPA ↔ QHSE Manager ↔ PSC Coordinator ↔ Technical ↔ Crewing"
            }
          </div>
        </div>
        <div className="sh-actions">
          <button className="tbtn" onClick={(event) => navigate("escmatrix")}>
            <i className="fa-solid fa-table-cells"></i>
            {" Full Matrix"}
          </button>
          <button
            className="tbtn pri"
            onClick={(event) =>
              actions.openForm("m-escalate", event.currentTarget)
            }
          >
            <i className="fa-solid fa-plus"></i>
            {" New Escalation"}
          </button>
        </div>
      </div>
      <div className="card" style={{ marginBottom: "14px" }}>
        <div className="ch">
          <h3>{"Escalation Rules — Safety Division"}</h3>
        </div>
        <div className="tw">
          <table>
            <thead>
              <tr>
                <th>{"Trigger"}</th>
                <th>{"From"}</th>
                <th>{"To"}</th>
                <th>{"Timeframe"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{"Serious incident / fatality / LTI"}</td>
                <td>{"Master → Safety Manager"}</td>
                <td>{"DPA immediately + MD"}</td>
                <td>{"Within 1 hour"}</td>
              </tr>
              <tr>
                <td>{"Detainable PSC deficiency with safety scope"}</td>
                <td>{"PSC Coordinator"}</td>
                <td>{"Safety Manager → DPA"}</td>
                <td>{"Within 4 hours"}</td>
              </tr>
              <tr>
                <td>{"Budget > $15,000"}</td>
                <td>{"Safety Manager"}</td>
                <td>{"DPA (≤$50K) / MD (>$50K)"}</td>
                <td>{"Next business day"}</td>
              </tr>
              <tr>
                <td>{"High-risk RA (score ≥ 15)"}</td>
                <td>{"Safety Superintendent"}</td>
                <td>{"Safety Manager; DPA if rejected twice"}</td>
                <td>{"48 hours"}</td>
              </tr>
              <tr>
                <td>{"LSA/FFA defect needing repair"}</td>
                <td>{"Fleet Safety Officer"}</td>
                <td>{"Technical Dept (copy Safety Mgr)"}</td>
                <td>{"24 hours"}</td>
              </tr>
              <tr>
                <td>{"Crew competency gap found in investigation"}</td>
                <td>{"Safety Manager"}</td>
                <td>{"Crewing Superintendent / HR Director"}</td>
                <td>{"7 days"}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div className="tw">
        <table id="tbl-esc">
          <thead>
            <tr>
              <th>{"ESC ID"}</th>
              <th>{"Direction"}</th>
              <th>{"From"}</th>
              <th>{"To"}</th>
              <th>{"Subject"}</th>
              <th>{"Priority"}</th>
              <th>{"Date"}</th>
              <th>{"Status"}</th>
              <th>{"Actions"}</th>
            </tr>
          </thead>
          <TableBody
            tableId="tbl-esc"
            cols={9}
            store={store}
            actions={actions}
          >
                <StaticRow rowKey="tbl-esc:ESC-2026-017" store={store}><td><strong>{"ESC-2026-017"}</strong></td><td><span className="b b-teal">{"← Incoming"}</span></td><td>{"DPA"}</td><td>{"Safety Manager"}</td><td>{"Fleet-wide enclosed space campaign — plan by May 10"}</td><td><span className="b b-gold">{"High"}</span></td><td>{"27 Apr"}</td><td><span className="b b-purple">{"Escalated"}</span></td><td><button className="tbtn pri sm">{"Acknowledge"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-esc:ESC-2026-019" store={store}><td><strong>{"ESC-2026-019"}</strong></td><td><span className="b b-teal">{"← Incoming"}</span></td><td>{"PSC Coordinator"}</td><td>{"Safety Manager"}</td><td>{"MV Crystal Bay Singapore arrival — galley extinguisher detainable"}</td><td><span className="b b-red">{"Critical"}</span></td><td>{"26 Apr"}</td><td><span className="b b-teal">{"Acknowledged"}</span></td><td><button className="tbtn pri sm">{"Resolve"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-esc:ESC-2026-021" store={store}><td><strong>{"ESC-2026-021"}</strong></td><td><span className="b b-teal">{"← Incoming"}</span></td><td>{"Safety Superintendent"}</td><td>{"Safety Manager"}</td><td>{"Workload — support for Crystal Bay inspection"}</td><td><span className="b b-blue">{"Normal"}</span></td><td>{"25 Apr"}</td><td><span className="b b-purple">{"Escalated"}</span></td><td><button className="tbtn pri sm">{"Acknowledge"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-esc:ESC-2026-018" store={store}><td><strong>{"ESC-2026-018"}</strong></td><td><span className="b b-brand">{"→ Outgoing"}</span></td><td>{"Safety Manager"}</td><td>{"DPA"}</td><td>{"PSC detention risk — MV Crystal Bay fire extinguishers"}</td><td><span className="b b-red">{"Critical"}</span></td><td>{"26 Apr"}</td><td><span className="b b-purple">{"Escalated"}</span></td><td><button className="tbtn sm">{"View"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-esc:ESC-2026-016" store={store}><td><strong>{"ESC-2026-016"}</strong></td><td><span className="b b-brand">{"→ Outgoing"}</span></td><td>{"Safety Manager"}</td><td>{"Crewing Superintendent"}</td><td>{"Relief AB for MV Oceanic Pride (INC-041 injury)"}</td><td><span className="b b-gold">{"High"}</span></td><td>{"26 Apr"}</td><td><span className="b b-green">{"Closed"}</span></td><td><button className="tbtn sm">{"View"}</button></td></StaticRow>
          </TableBody>
        </table>
      </div>
    </div>
  );
}
