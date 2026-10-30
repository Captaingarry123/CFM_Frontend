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
export default function KpiPage({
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
    <div className={"screen" + (page === "kpi" ? " active" : "")} id="s-kpi">
      <div className="sh">
        <div>
          <h2>{"Safety KPIs"}</h2>
          <div className="sub">
            {
              "Leading and lagging indicators — Safety Division targets for 2026"
            }
          </div>
        </div>
      </div>
      <div className="row">
        <div className="c2 card">
          <div className="ch">
            <h3>{"Leading Indicators"}</h3>
          </div>
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>{"KPI"}</th>
                  <th>{"Target"}</th>
                  <th>{"Actual"}</th>
                  <th>{"Status"}</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>{"Near misses / vessel / month"}</td><td>{"≥ 10"}</td><td style={{ color: "var(--gold)" }}>{"7.2"}</td><td><span className="b b-gold">{"Below"}</span></td></tr>
                <tr><td>{"Safety observations / month"}</td><td>{"≥ 50"}</td><td style={{ color: "var(--success)" }}>{"78"}</td><td><span className="b b-green">{"Above"}</span></td></tr>
                <tr><td>{"Drill completion"}</td><td>{"100%"}</td><td>{"92%"}</td><td><span className="b b-gold">{"Below"}</span></td></tr>
                <tr><td>{"RA turnaround (days)"}</td><td>{"≤ 3"}</td><td style={{ color: "var(--success)" }}>{"2.4"}</td><td><span className="b b-green">{"On Track"}</span></td></tr>
                <tr><td>{"CAPA closed on time"}</td><td>{"≥ 90%"}</td><td>{"86%"}</td><td><span className="b b-gold">{"Below"}</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="c2 card">
          <div className="ch">
            <h3>{"Lagging Indicators"}</h3>
          </div>
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>{"KPI"}</th>
                  <th>{"Target"}</th>
                  <th>{"YTD"}</th>
                  <th>{"Status"}</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>{"LTIF"}</td><td>{"< 0.50"}</td><td style={{ color: "var(--success)" }}>{"0.32"}</td><td><span className="b b-green">{"Good"}</span></td></tr>
                <tr><td>{"TRCF"}</td><td>{"< 1.00"}</td><td style={{ color: "var(--success)" }}>{"0.78"}</td><td><span className="b b-green">{"Good"}</span></td></tr>
                <tr><td>{"Serious incidents"}</td><td>{"0"}</td><td style={{ color: "var(--danger)" }}>{"1"}</td><td><span className="b b-red">{"Missed"}</span></td></tr>
                <tr><td>{"PSC safety-related deficiencies"}</td><td>{"< 1 / insp."}</td><td>{"0.6"}</td><td><span className="b b-green">{"Good"}</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
