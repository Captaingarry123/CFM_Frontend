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
export default function DrillsPage({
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
      className={"screen" + (page === "drills" ? " active" : "")}
      id="s-drills"
    >
      <div className="sh">
        <div>
          <h2>{"Drill Compliance"}</h2>
          <div className="sub">
            {"SOLAS III/19 drill completion and quality by vessel"}
          </div>
        </div>
        <div className="sh-actions">
          <button
            className="tbtn pri"
            onClick={(event) =>
              actions.openForm("m-drill", event.currentTarget)
            }
          >
            <i className="fa-solid fa-plus"></i>
            {" Request Additional Drill"}
          </button>
        </div>
      </div>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>{"Vessel"}</th>
              <th>{"Fire"}</th>
              <th>{"Abandon Ship"}</th>
              <th>{"MOB"}</th>
              <th>{"Enclosed Space"}</th>
              <th>{"SOPEP"}</th>
              <th>{"ISPS"}</th>
              <th>{"Overall"}</th>
            </tr>
          </thead>
          <tbody>
                <StaticRow rowKey="tbl-drills-0:MV Oceanic Pride" store={store}><td style={{ fontWeight: "600" }}>{"MV Oceanic Pride"}</td><td><span className="b b-green">{"Apr 01"}</span></td><td><span className="b b-green">{"Apr 01"}</span></td><td><span className="b b-gold">{"Apr 22 · Fair"}</span></td><td><span className="b b-green">{"Mar 15"}</span></td><td>{"N/A"}</td><td><span className="b b-green">{"Feb 10"}</span></td><td>{"96%"}</td></StaticRow>
                <StaticRow rowKey="tbl-drills-0:MT Pacific Star" store={store}><td style={{ fontWeight: "600" }}>{"MT Pacific Star"}</td><td><span className="b b-green">{"Apr 25"}</span></td><td><span className="b b-green">{"Apr 25"}</span></td><td><span className="b b-green">{"Apr 03"}</span></td><td><span className="b b-green">{"Mar 28"}</span></td><td><span className="b b-green">{"Apr 03"}</span></td><td><span className="b b-green">{"Mar 01"}</span></td><td>{"100%"}</td></StaticRow>
                <StaticRow rowKey="tbl-drills-0:MV Crystal Bay" store={store}><td style={{ fontWeight: "600" }}>{"MV Crystal Bay"}</td><td><span className="b b-green">{"Apr 18"}</span></td><td><span className="b b-green">{"Apr 18"}</span></td><td><span className="b b-gold">{"Due Apr 28"}</span></td><td><span className="b b-green">{"Mar 20"}</span></td><td>{"N/A"}</td><td><span className="b b-green">{"Feb 15"}</span></td><td>{"90%"}</td></StaticRow>
                <StaticRow rowKey="tbl-drills-0:MT Global Horizon" store={store}><td style={{ fontWeight: "600" }}>{"MT Global Horizon"}</td><td><span className="b b-green">{"Apr 26"}</span></td><td><span className="b b-green">{"Apr 26"}</span></td><td><span className="b b-green">{"Apr 10"}</span></td><td><span className="b b-red">{"Overdue (Feb 22)"}</span></td><td><span className="b b-green">{"Apr 10"}</span></td><td><span className="b b-green">{"Mar 12"}</span></td><td>{"83%"}</td></StaticRow>
                <StaticRow rowKey="tbl-drills-0:MV Sea Venture" store={store}><td style={{ fontWeight: "600" }}>{"MV Sea Venture"}</td><td><span className="b b-green">{"Apr 24"}</span></td><td><span className="b b-green">{"Apr 24"}</span></td><td><span className="b b-green">{"Apr 02"}</span></td><td><span className="b b-green">{"Apr 02"}</span></td><td>{"N/A"}</td><td><span className="b b-gold">{"Due May 05"}</span></td><td>{"95%"}</td></StaticRow>
              </tbody>
        </table>
      </div>
    </div>
  );
}
