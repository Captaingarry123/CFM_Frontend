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
export default function EquipmentPage({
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
      className={"screen" + (page === "equipment" ? " active" : "")}
      id="s-equipment"
    >
      <div className="sh">
        <div>
          <h2>{"LSA / FFA Equipment"}</h2>
          <div className="sub">
            {
              "Life-saving and fire-fighting appliance service status — repairs routed to Technical Dept"
            }
          </div>
        </div>
        <div className="sh-actions">
          <button
            className="tbtn pri"
            onClick={(event) => actions.openForm("f-eq", event.currentTarget)}
          >
            <i className="fa-solid fa-plus"></i>
            {" Record / Defect"}
          </button>
        </div>
      </div>
      <div className="kpi-row">
        <div className="kpi">
          <div className="kl">{"Items Tracked"}</div>
          <div className="kv">{"1,284"}</div>
          <div className="kd">{"5 vessels"}</div>
        </div>
        <div className="kpi">
          <div className="kl">{"Service Overdue"}</div>
          <div className="kv" style={{ color: "var(--danger)" }}>
            {"2"}
          </div>
          <div className="kd">{"Both MV Crystal Bay"}</div>
        </div>
        <div className="kpi">
          <div className="kl">{"Due in 30 Days"}</div>
          <div className="kv" style={{ color: "var(--gold)" }}>
            {"14"}
          </div>
          <div className="kd">{"Plan at next port"}</div>
        </div>
      </div>
      <div className="tw">
        <table id="tbl-eq">
          <thead>
            <tr>
              <th>{"Equipment"}</th>
              <th>{"Type"}</th>
              <th>{"Vessel"}</th>
              <th>{"Qty"}</th>
              <th>{"Last Service"}</th>
              <th>{"Next Service"}</th>
              <th>{"Status"}</th>
              <th>{"Action"}</th>
            </tr>
          </thead>
          <TableBody
            tableId="tbl-eq"
            cols={8}
            store={store}
            actions={actions}
          >
                <StaticRow rowKey="tbl-eq:Fire Extinguisher (Galley)" store={store}><td style={{ fontWeight: "600" }}>{"Fire Extinguisher (Galley)"}</td><td>{"FFA"}</td><td>{"MV Crystal Bay"}</td><td>{"2"}</td><td>{"Apr 2025"}</td><td>{"Apr 2026"}</td><td><span className="b b-red">{"Overdue"}</span></td><td><button className="tbtn danger" onClick={(event) => actions.openForm("m-escalate", event.currentTarget)}>{"Escalate"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-eq:Liferaft 25p (Stbd)" store={store}><td style={{ fontWeight: "600" }}>{"Liferaft 25p (Stbd)"}</td><td>{"LSA"}</td><td>{"MV Crystal Bay"}</td><td>{"1"}</td><td>{"Nov 2025"}</td><td>{"—"}</td><td><span className="b b-red">{"Condemned"}</span></td><td><span className="b b-gold">{"Replacement with DPA"}</span></td></StaticRow>
                <StaticRow rowKey="tbl-eq:Lifeboat davit winch" store={store}><td style={{ fontWeight: "600" }}>{"Lifeboat davit winch"}</td><td>{"LSA"}</td><td>{"MT Global Horizon"}</td><td>{"1"}</td><td>{"Jan 2026"}</td><td>{"Jan 2027"}</td><td><span className="b b-gold">{"Defect (INC-039)"}</span></td><td><button className="tbtn sm" onClick={(event) => actions.openForm("m-escalate", event.currentTarget)}>{"To Technical"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-eq:SCBA sets" store={store}><td style={{ fontWeight: "600" }}>{"SCBA sets"}</td><td>{"FFA"}</td><td>{"MT Pacific Star"}</td><td>{"6"}</td><td>{"Mar 2026"}</td><td>{"Mar 2027"}</td><td><span className="b b-green">{"Serviceable"}</span></td><td>{"—"}</td></StaticRow>
                <StaticRow rowKey="tbl-eq:EPIRB" store={store}><td style={{ fontWeight: "600" }}>{"EPIRB"}</td><td>{"Comms"}</td><td>{"All"}</td><td>{"5"}</td><td>{"Feb 2026"}</td><td>{"Feb 2027"}</td><td><span className="b b-green">{"Serviceable"}</span></td><td>{"—"}</td></StaticRow>
              </TableBody>
        </table>
      </div>
    </div>
  );
}
