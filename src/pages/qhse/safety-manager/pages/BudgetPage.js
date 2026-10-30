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
export default function BudgetPage({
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
      className={"screen" + (page === "budget" ? " active" : "")}
      id="s-budget"
    >
      <div className="sh">
        <div>
          <h2>{"Safety Budget"}</h2>
          <div className="sub">
            {"Safety Division cost centre — your authority ≤ $15,000 per item"}
          </div>
        </div>
      </div>
      <div className="kpi-row">
        <div className="kpi">
          <div className="kl">{"Division Budget FY2026"}</div>
          <div className="kv">{"$410,000"}</div>
          <div className="kd">{"Allocated by DPA: $235,000"}</div>
        </div>
        <div className="kpi">
          <div className="kl">{"Spent YTD"}</div>
          <div className="kv" style={{ color: "var(--brand-light)" }}>
            {"$159,620"}
          </div>
          <div className="pb">
            <div className="pf brand" style={{ width: "68%" }}></div>
          </div>
        </div>
        <div className="kpi">
          <div className="kl">{"Committed"}</div>
          <div className="kv" style={{ color: "var(--gold)" }}>
            {"$47,000"}
          </div>
          <div className="kd">{"Approved, not yet paid"}</div>
        </div>
      </div>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>{"Category"}</th>
              <th>{"Budget"}</th>
              <th>{"Spent"}</th>
              <th>{"Utilisation"}</th>
              <th>{"Status"}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ fontWeight: "600" }}>{"Safety Equipment & LSA"}</td>
              <td>{"$105,000"}</td>
              <td>{"$61,000"}</td>
              <td>
                <div className="pb" style={{ width: "120px" }}>
                  <div className="pf brand" style={{ width: "93%" }}></div>
                </div>
              </td>
              <td><span className="b b-gold">{"Near limit — $7,000 available"}</span></td>
            </tr>
            <tr>
              <td style={{ fontWeight: "600" }}>
                {"Safety Training & Drills"}
              </td>
              <td>{"$50,000"}</td>
              <td>{"$38,000"}</td>
              <td>
                <div className="pb" style={{ width: "120px" }}>
                  <div className="pf brand" style={{ width: "88%" }}></div>
                </div>
              </td>
              <td><span className="b b-green">{"On track — $6,000 available"}</span></td>
            </tr>
            <tr>
              <td style={{ fontWeight: "600" }}>{"PPE & Consumables"}</td>
              <td>{"$35,000"}</td>
              <td>{"$24,620"}</td>
              <td>
                <div className="pb" style={{ width: "120px" }}>
                  <div className="pf brand" style={{ width: "82%" }}></div>
                </div>
              </td>
              <td><span className="b b-green">{"On track — $6,380 available"}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
