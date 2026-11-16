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
export default function NearMissPage({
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
      className={"screen" + (page === "near-miss" ? " active" : "")}
      id="s-near-miss"
    >
      <div className="sh">
        <div>
          <h2>{"Near Miss Reports"}</h2>
          <div className="sub">
            {
              "Trend analysis and follow-up — reporting culture target ≥ 10 per vessel per month"
            }
          </div>
        </div>
        <div className="sh-actions">
          <button
            className="tbtn pri"
            onClick={(event) => actions.openForm("f-nm", event.currentTarget)}
          >
            <i className="fa-solid fa-plus"></i>
            {" Log Near Miss"}
          </button>
          <button
            className="tbtn"
            onClick={(event) =>
              actions.openForm("m-bulletin", event.currentTarget)
            }
          >
            <i className="fa-solid fa-bullhorn"></i>
            {" Lessons Learned Bulletin"}
          </button>
        </div>
      </div>
      <div className="kpi-row">
        <div className="kpi">
          <div className="kl">{"Reports (30 days)"}</div>
          <div className="kv">{"36"}</div>
          <div className="kd">{"Fleet of 5 vessels"}</div>
        </div>
        <div className="kpi">
          <div className="kl">{"Per Vessel / Month"}</div>
          <div className="kv" style={{ color: "var(--gold)" }}>
            {"7.2"}
          </div>
          <div className="kd">{"Target ≥ 10"}</div>
        </div>
        <div className="kpi">
          <div className="kl">{"High Potential"}</div>
          <div className="kv" style={{ color: "var(--danger)" }}>
            {"2"}
          </div>
          <div className="kd">{"Both need investigation"}</div>
        </div>
        <div className="kpi">
          <div className="kl">{"Lowest Reporter"}</div>
          <div className="kv" style={{ fontSize: "18px" }}>
            {"MV Crystal Bay"}
          </div>
          <div className="kd">{"3 reports in 30 days"}</div>
        </div>
      </div>
      <div className="tw">
        <table id="tbl-nm">
          <thead>
            <tr>
              <th>{"ID"}</th>
              <th>{"Date"}</th>
              <th>{"Vessel"}</th>
              <th>{"Category"}</th>
              <th>{"Potential"}</th>
              <th>{"Reported By"}</th>
              <th>{"Description"}</th>
              <th>{"Status"}</th>
              <th>{"Action"}</th>
            </tr>
          </thead>
          <TableBody
            tableId="tbl-nm"
            cols={9}
            store={store}
            actions={actions}
          >
                <StaticRow rowKey="tbl-nm:NM-2026-089" store={store}><td>{"NM-2026-089"}</td><td>{"Apr 27"}</td><td>{"MV Oceanic Pride"}</td><td>{"Fall from Height"}</td><td><span className="b b-red">{"High"}</span></td><td>{"AB Seaman"}</td><td>{"Unsecured scaffolding during painting"}</td><td><span className="b b-blue">{"In Progress"}</span></td><td><button className="tbtn pri" onClick={(event) => actions.openForm("f-nm-decide", event.currentTarget)}>{"Decide"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-nm:NM-2026-088" store={store}><td>{"NM-2026-088"}</td><td>{"Apr 26"}</td><td>{"MT Pacific Star"}</td><td>{"Enclosed Space"}</td><td><span className="b b-red">{"High"}</span></td><td>{"3rd Officer"}</td><td>{"Entry without atmosphere testing"}</td><td><span className="b b-blue">{"In Progress"}</span></td><td><button className="tbtn pri" onClick={(event) => actions.openForm("f-nm-decide", event.currentTarget)}>{"Decide"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-nm:NM-2026-087" store={store}><td>{"NM-2026-087"}</td><td>{"Apr 25"}</td><td>{"MV Crystal Bay"}</td><td>{"Lifting Ops"}</td><td><span className="b b-gold">{"Medium"}</span></td><td>{"Bosun"}</td><td>{"Crane wire showing wear — near snap"}</td><td><span className="b b-green">{"Addressed"}</span></td><td><button type="button" className="tbtn" onClick={(event) => showRecordDetails(actions, event, { id: "NM-2026-087", fields: { Date: "Apr 25", Vessel: "MV Crystal Bay", Category: "Lifting Ops", Potential: "Medium", "Reported by": "Bosun", Description: "Crane wire showing wear — near snap", Status: "Addressed" } })}>{"View"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-nm:NM-2026-086" store={store}><td>{"NM-2026-086"}</td><td>{"Apr 24"}</td><td>{"MV Sea Venture"}</td><td>{"Mooring"}</td><td><span className="b b-gold">{"Medium"}</span></td><td>{"C. Officer"}</td><td>{"Snap-back zone violation during mooring"}</td><td><span className="b b-green">{"Addressed"}</span></td><td><button type="button" className="tbtn" onClick={(event) => showRecordDetails(actions, event, { id: "NM-2026-086", fields: { Date: "Apr 24", Vessel: "MV Sea Venture", Category: "Mooring", Potential: "Medium", "Reported by": "C. Officer", Description: "Snap-back zone violation during mooring", Status: "Addressed" } })}>{"View"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-nm:NM-2026-084" store={store}><td>{"NM-2026-084"}</td><td>{"Apr 21"}</td><td>{"MT Global Horizon"}</td><td>{"Enclosed Space"}</td><td><span className="b b-gold">{"Medium"}</span></td><td>{"Pumpman"}</td><td>{"Gas detector calibration overdue before entry"}</td><td><span className="b b-green">{"Addressed"}</span></td><td><button type="button" className="tbtn" onClick={(event) => showRecordDetails(actions, event, { id: "NM-2026-084", fields: { Date: "Apr 21", Vessel: "MT Global Horizon", Category: "Enclosed Space", Potential: "Medium", "Reported by": "Pumpman", Description: "Gas detector calibration overdue before entry", Status: "Addressed" } })}>{"View"}</button></td></StaticRow>
              </TableBody>
        </table>
      </div>
    </div>
  );
}
