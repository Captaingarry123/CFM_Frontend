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
export default function InspectionsPage({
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
      className={"screen" + (page === "inspections" ? " active" : "")}
      id="s-inspections"
    >
      <div className="sh">
        <div>
          <h2>{"Vessel Safety Inspections"}</h2>
          <div className="sub">
            {
              "Shore safety inspections — planned by Safety Manager, carried out by Superintendent / Fleet Safety Officer"
            }
          </div>
        </div>
        <div className="sh-actions">
          <button
            className="tbtn pri"
            onClick={(event) =>
              actions.openForm("m-inspection", event.currentTarget)
            }
          >
            <i className="fa-solid fa-plus"></i>
            {" Schedule Inspection"}
          </button>
        </div>
      </div>
      <div className="tw">
        <table id="tbl-insp">
          <thead>
            <tr>
              <th>{"ID"}</th>
              <th>{"Vessel"}</th>
              <th>{"Type"}</th>
              <th>{"Inspector"}</th>
              <th>{"Date"}</th>
              <th>{"Port"}</th>
              <th>{"Findings"}</th>
              <th>{"Critical"}</th>
              <th>{"Status"}</th>
              <th>{"Actions"}</th>
            </tr>
          </thead>
          <TableBody
            tableId="tbl-insp"
            cols={10}
            store={store}
            actions={actions}
          >
                <StaticRow rowKey="tbl-insp:INSP-091" store={store}><td>{"INSP-091"}</td><td>{"MV Crystal Bay"}</td><td>{"Pre-PSC Safety Readiness"}</td><td>{"David Chen"}</td><td>{"May 01"}</td><td>{"Singapore"}</td><td>{"—"}</td><td>{"—"}</td><td><span className="b b-blue">{"Planned"}</span></td><td><button className="tbtn" onClick={(event) => actions.openForm("m-assign", event.currentTarget)}>{"Reassign"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-insp:INSP-090" store={store}><td>{"INSP-090"}</td><td>{"MT Global Horizon"}</td><td>{"Enclosed Space Focus"}</td><td>{"Ahmad Hassan"}</td><td>{"May 28"}</td><td>{"Jebel Ali"}</td><td>{"—"}</td><td>{"—"}</td><td><span className="b b-blue">{"Planned"}</span></td><td><button className="tbtn">{"Edit"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-insp:INSP-088" store={store}><td>{"INSP-088"}</td><td>{"MV Oceanic Pride"}</td><td>{"DPA Visit (joint)"}</td><td>{"DPA + Safety Mgr"}</td><td>{"Apr 20"}</td><td>{"Shanghai"}</td><td>{"6"}</td><td>{"1"}</td><td><span className="b b-green">{"Closed"}</span></td><td><button className="tbtn">{"Report"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-insp:INSP-086" store={store}><td>{"INSP-086"}</td><td>{"MT Global Horizon"}</td><td>{"Quarterly Safety"}</td><td>{"Ahmad Hassan"}</td><td>{"Mar 30"}</td><td>{"Fujairah"}</td><td>{"2"}</td><td>{"0"}</td><td><span className="b b-gold">{"Submitted"}</span></td><td><button className="tbtn pri sm" onClick={(event) => actions.openForm("f-insp-signoff", event.currentTarget)}>{"Review"}</button></td></StaticRow>
              </TableBody>
        </table>
      </div>
    </div>
  );
}
