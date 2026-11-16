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
export default function ObservationsPage({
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
      className={"screen" + (page === "observations" ? " active" : "")}
      id="s-observations"
    >
      <div className="sh">
        <div>
          <h2>{"Safety Observations"}</h2>
          <div className="sub">
            {
              "Behavior-based safety — safe vs unsafe acts logged by vessel crew"
            }
          </div>
        </div>
        <div className="sh-actions">
          <button
            className="tbtn pri"
            onClick={(event) => actions.openForm("f-obs", event.currentTarget)}
          >
            <i className="fa-solid fa-plus"></i>
            {" New Observation"}
          </button>
        </div>
      </div>
      <div className="kpi-row">
        <div className="kpi">
          <div className="kl">{"Observations (YTD)"}</div>
          <div className="kv">{"312"}</div>
          <div className="kd">{"+18% vs target"}</div>
        </div>
        <div className="kpi">
          <div className="kl">{"Safe Behaviours"}</div>
          <div className="kv" style={{ color: "var(--success)" }}>
            {"78%"}
          </div>
          <div className="kd">{"72% last quarter"}</div>
        </div>
        <div className="kpi">
          <div className="kl">{"Top Unsafe Category"}</div>
          <div className="kv" style={{ fontSize: "18px" }}>
            {"PPE"}
          </div>
          <div className="kd">{"31% of unsafe acts"}</div>
        </div>
      </div>
      <div className="tw">
        <table id="tbl-obs">
          <thead>
            <tr>
              <th>{"ID"}</th>
              <th>{"Date"}</th>
              <th>{"Vessel"}</th>
              <th>{"Category"}</th>
              <th>{"Type"}</th>
              <th>{"Observer"}</th>
              <th>{"Description"}</th>
              <th>{"Action Taken"}</th>
              <th>{"Action"}</th>
            </tr>
          </thead>
          <TableBody
            tableId="tbl-obs"
            cols={9}
            store={store}
            actions={actions}
          >
                <StaticRow rowKey="tbl-obs:OBS-312" store={store}><td>{"OBS-312"}</td><td>{"Apr 27"}</td><td>{"MV Oceanic Pride"}</td><td>{"PPE"}</td><td><span className="b b-red">{"Unsafe"}</span></td><td>{"Vessel Safety Officer"}</td><td>{"No hard hat in cargo area"}</td><td>{"Corrected on spot, toolbox talk"}</td><td><button type="button" className="tbtn sm" onClick={(event) => showRecordDetails(actions, event, { id: "OBS-312", fields: { Date: "Apr 27", Vessel: "MV Oceanic Pride", Category: "PPE", Type: "Unsafe", Observer: "Vessel Safety Officer", Description: "No hard hat in cargo area", "Action taken": "Corrected on spot, toolbox talk" } })}>{"View"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-obs:OBS-311" store={store}><td>{"OBS-311"}</td><td>{"Apr 26"}</td><td>{"MT Pacific Star"}</td><td>{"Housekeeping"}</td><td><span className="b b-green">{"Safe"}</span></td><td>{"C. Officer"}</td><td>{"Excellent engine room cleanliness"}</td><td>{"Positive feedback"}</td><td><button type="button" className="tbtn sm" onClick={(event) => showRecordDetails(actions, event, { id: "OBS-311", fields: { Date: "Apr 26", Vessel: "MT Pacific Star", Category: "Housekeeping", Type: "Safe", Observer: "C. Officer", Description: "Excellent engine room cleanliness", "Action taken": "Positive feedback" } })}>{"View"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-obs:OBS-310" store={store}><td>{"OBS-310"}</td><td>{"Apr 25"}</td><td>{"MV Crystal Bay"}</td><td>{"Lifting"}</td><td><span className="b b-red">{"Unsafe"}</span></td><td>{"Bosun"}</td><td>{"Sling not inspected before use"}</td><td>{"Corrected, crew briefed"}</td><td><button type="button" className="tbtn sm" onClick={(event) => showRecordDetails(actions, event, { id: "OBS-310", fields: { Date: "Apr 25", Vessel: "MV Crystal Bay", Category: "Lifting", Type: "Unsafe", Observer: "Bosun", Description: "Sling not inspected before use", "Action taken": "Corrected, crew briefed" } })}>{"View"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-obs:OBS-309" store={store}><td>{"OBS-309"}</td><td>{"Apr 24"}</td><td>{"MV Sea Venture"}</td><td>{"Navigation"}</td><td><span className="b b-green">{"Safe"}</span></td><td>{"Master"}</td><td>{"Bridge team communication excellent on arrival"}</td><td>{"Commendation logged"}</td><td><button type="button" className="tbtn sm" onClick={(event) => showRecordDetails(actions, event, { id: "OBS-309", fields: { Date: "Apr 24", Vessel: "MV Sea Venture", Category: "Navigation", Type: "Safe", Observer: "Master", Description: "Bridge team communication excellent on arrival", "Action taken": "Commendation logged" } })}>{"View"}</button></td></StaticRow>
              </TableBody>
        </table>
      </div>
    </div>
  );
}
