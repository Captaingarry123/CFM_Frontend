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
export default function PtwPage({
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
    <div className={"screen" + (page === "ptw" ? " active" : "")} id="s-ptw">
      <div className="sh">
        <div>
          <h2>{"Permit to Work — Oversight"}</h2>
          <div className="sub">
            {
              "Permits are issued on board by the Master; shore monitors high-risk permits and compliance"
            }
          </div>
        </div>
        <div className="sh-actions">
          <button
            className="tbtn pri"
            onClick={(event) =>
              actions.openForm("f-ptw-review", event.currentTarget)
            }
          >
            <i className="fa-solid fa-clipboard-list"></i>
            {" Weekly PTW Review"}
          </button>
        </div>
      </div>
      <div className="kpi-row">
        <div className="kpi">
          <div className="kl">{"Active Permits"}</div>
          <div className="kv">{"7"}</div>
          <div className="kd">{"Across 4 vessels"}</div>
        </div>
        <div className="kpi">
          <div className="kl">{"Hot Work"}</div>
          <div className="kv" style={{ color: "var(--gold)" }}>
            {"2"}
          </div>
          <div className="kd">{"Shore notified"}</div>
        </div>
        <div className="kpi">
          <div className="kl">{"Enclosed Space"}</div>
          <div className="kv" style={{ color: "var(--danger)" }}>
            {"3"}
          </div>
          <div className="kd">{"1 without gas log upload"}</div>
        </div>
        <div className="kpi">
          <div className="kl">{"PTW Compliance (30d)"}</div>
          <div className="kv" style={{ color: "var(--success)" }}>
            {"96%"}
          </div>
          <div className="kd">{"2 late closures"}</div>
        </div>
      </div>
      <div className="tw">
        <table id="tbl-ptw">
          <thead>
            <tr>
              <th>{"Permit"}</th>
              <th>{"Vessel"}</th>
              <th>{"Type"}</th>
              <th>{"Location"}</th>
              <th>{"Issued By"}</th>
              <th>{"Valid Until"}</th>
              <th>{"Gas Log"}</th>
              <th>{"Status"}</th>
              <th>{"Action"}</th>
            </tr>
          </thead>
          <TableBody
            tableId="tbl-ptw"
            cols={9}
            store={store}
            actions={actions}
          >
                <StaticRow rowKey="tbl-ptw:PTW-CB-0412" store={store}><td>{"PTW-CB-0412"}</td><td>{"MV Crystal Bay"}</td><td><span className="b b-red">{"Enclosed Space"}</span></td><td>{"No. 3 DB tank"}</td><td>{"C. Officer"}</td><td>{"Apr 28 18:00"}</td><td><span className="b b-red">{"Missing"}</span></td><td><span className="b b-brand">{"Active"}</span></td><td><button type="button" className="tbtn sm" onClick={(event) => showRecordDetails(actions, event, { id: "PTW-CB-0412", fields: { Vessel: "MV Crystal Bay", Type: "Enclosed Space", Location: "No. 3 DB tank", "Issued by": "C. Officer", "Valid until": "Apr 28 18:00", "Gas log": "Missing", Status: "Active" } })}>{"View"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-ptw:PTW-PS-0288" store={store}><td>{"PTW-PS-0288"}</td><td>{"MT Pacific Star"}</td><td><span className="b b-red">{"Enclosed Space"}</span></td><td>{"Cargo tank 2P"}</td><td>{"C. Officer"}</td><td>{"Apr 28 16:00"}</td><td><span className="b b-green">{"Uploaded"}</span></td><td><span className="b b-brand">{"Active"}</span></td><td><button type="button" className="tbtn sm" onClick={(event) => showRecordDetails(actions, event, { id: "PTW-PS-0288", fields: { Vessel: "MT Pacific Star", Type: "Enclosed Space", Location: "Cargo tank 2P", "Issued by": "C. Officer", "Valid until": "Apr 28 16:00", "Gas log": "Uploaded", Status: "Active" } })}>{"View"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-ptw:PTW-GH-0197" store={store}><td>{"PTW-GH-0197"}</td><td>{"MT Global Horizon"}</td><td><span className="b b-gold">{"Hot Work"}</span></td><td>{"Pump room"}</td><td>{"C. Engineer"}</td><td>{"Apr 28 17:00"}</td><td><span className="b b-green">{"Uploaded"}</span></td><td><span className="b b-brand">{"Active"}</span></td><td><button type="button" className="tbtn sm" onClick={(event) => showRecordDetails(actions, event, { id: "PTW-GH-0197", fields: { Vessel: "MT Global Horizon", Type: "Hot Work", Location: "Pump room", "Issued by": "C. Engineer", "Valid until": "Apr 28 17:00", "Gas log": "Uploaded", Status: "Active" } })}>{"View"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-ptw:PTW-OP-0341" store={store}><td>{"PTW-OP-0341"}</td><td>{"MV Oceanic Pride"}</td><td><span className="b b-blue">{"Working Aloft"}</span></td><td>{"Foremast"}</td><td>{"C. Officer"}</td><td>{"Apr 28 12:00"}</td><td>{"N/A"}</td><td><span className="b b-gold">{"Overdue Closure"}</span></td><td><button type="button" className="tbtn sm" onClick={(event) => showRecordDetails(actions, event, { id: "PTW-OP-0341", fields: { Vessel: "MV Oceanic Pride", Type: "Working Aloft", Location: "Foremast", "Issued by": "C. Officer", "Valid until": "Apr 28 12:00", "Gas log": "N/A", Status: "Overdue Closure" } })}>{"View"}</button></td></StaticRow>
              </TableBody>
        </table>
      </div>
    </div>
  );
}
