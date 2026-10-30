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
export default function EmergencyPage({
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
      className={"screen" + (page === "emergency" ? " active" : "")}
      id="s-emergency"
    >
      <div className="sh">
        <div>
          <h2>{"Emergency Response"}</h2>
          <div className="sub">
            {
              "Shore Emergency Response Team — Safety Manager is ERT Coordinator; DPA activates"
            }
          </div>
        </div>
      </div>
      <div className="al al-s">
        <i className="fa-solid fa-circle-check"></i>
        {" No active emergencies. Last ERT exercise: Mar 18, 2026 (collision scenario, MT Pacific Star) — rating Good."}
      </div>
      <div className="row">
        <div className="c2 card">
          <div className="ch">
            <h3>{"Shore ERT Roster"}</h3>
          </div>
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>{"ERT Role"}</th>
                  <th>{"Name"}</th>
                  <th>{"Phone"}</th>
                  <th>{"Status"}</th>
                </tr>
              </thead>
              <tbody>
                <tr><td style={{ fontWeight: "600", color: "#EF6C00" }}>{"ERT Leader (DPA)"}</td><td>{"Suresh Menon"}</td><td>{"+65 9123 4567"}</td><td><span className="b b-green">{"24/7"}</span></td></tr>
                <tr><td style={{ fontWeight: "600", color: "var(--brand-light)" }}>{"ERT Coordinator"}</td><td>{"Capt. James Wilson"}</td><td>{"+65 9345 6789"}</td><td><span className="b b-green">{"On Call"}</span></td></tr>
                <tr><td>{"Technical Adviser"}</td><td>{"Mark Johnson"}</td><td>{"+65 9567 8901"}</td><td><span className="b b-green">{"On Call"}</span></td></tr>
                <tr><td>{"Crew / Family Liaison"}</td><td>{"Crewing Superintendent"}</td><td>{"+65 9678 9012"}</td><td><span className="b b-gold">{"Office Hours"}</span></td></tr>
                <tr><td>{"Environmental / Pollution"}</td><td>{"Elena Petrova"}</td><td>{"+65 9789 0123"}</td><td><span className="b b-green">{"On Call"}</span></td></tr>
                <tr><td>{"Log Keeper"}</td><td>{"Maria Santos"}</td><td>{"+65 9890 1234"}</td><td><span className="b b-gold">{"Office Hours"}</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="c2 card">
          <div className="ch">
            <h3>{"ERT Exercise Plan 2026"}</h3>
            <button
              className="tbtn pri"
              onClick={(event) =>
                actions.openForm("f-ert", event.currentTarget)
              }
            >
              {"Plan Exercise"}
            </button>
          </div>
          <div className="tw">
            <table id="tbl-ert">
              <thead>
                <tr>
                  <th>{"Quarter"}</th>
                  <th>{"Scenario"}</th>
                  <th>{"Vessel"}</th>
                  <th>{"Status"}</th>
                </tr>
              </thead>
              <TableBody
                tableId="tbl-ert"
                cols={4}
                store={store}
                actions={actions}
              >
                <StaticRow rowKey="tbl-ert:Q1" store={store}><td>{"Q1"}</td><td>{"Collision in TSS"}</td><td>{"MT Pacific Star"}</td><td><span className="b b-green">{"Closed"}</span></td></StaticRow>
                <StaticRow rowKey="tbl-ert:Q2" store={store}><td>{"Q2"}</td><td>{"Engine room fire + MEDEVAC"}</td><td>{"MV Crystal Bay"}</td><td><span className="b b-blue">{"Jun 16"}</span></td></StaticRow>
                <StaticRow rowKey="tbl-ert:Q3" store={store}><td>{"Q3"}</td><td>{"Oil spill (SOPEP) + media"}</td><td>{"MT Global Horizon"}</td><td><span className="b b-gray">{"Planned"}</span></td></StaticRow>
                <StaticRow rowKey="tbl-ert:Q4" store={store}><td>{"Q4"}</td><td>{"Piracy — Gulf of Guinea"}</td><td>{"MV Sea Venture"}</td><td><span className="b b-gray">{"Planned"}</span></td></StaticRow>
              </TableBody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
