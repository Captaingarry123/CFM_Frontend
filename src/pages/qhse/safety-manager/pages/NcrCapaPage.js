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
export default function NcrCapaPage({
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
      className={"screen" + (page === "ncr-capa" ? " active" : "")}
      id="s-ncr-capa"
    >
      <div className="sh">
        <div>
          <h2>{"Safety NCRs & CAPA"}</h2>
          <div className="sub">
            {
              "Safety-related non-conformities — NCR register owned by QHSE Manager; you own safety CAPAs"
            }
          </div>
        </div>
        <div className="sh-actions">
          <button
            className="tbtn pri"
            onClick={(event) => actions.openForm("m-capa", event.currentTarget)}
          >
            <i className="fa-solid fa-plus"></i>
            {" New CAPA"}
          </button>
        </div>
      </div>
      <div className="tabs">
        <button
          className={
            "tb" +
            ((tabs["nc-panels"] || "tp-nc-capa") === "tp-nc-capa"
              ? " active"
              : "")
          }
          onClick={(event) =>
            setTabs((t) => ({ ...t, ["nc-panels"]: "tp-nc-capa" }))
          }
        >
          {"CAPA"}
        </button>
        <button
          className={
            "tb" +
            ((tabs["nc-panels"] || "tp-nc-capa") === "tp-nc-ncr"
              ? " active"
              : "")
          }
          onClick={(event) =>
            setTabs((t) => ({ ...t, ["nc-panels"]: "tp-nc-ncr" }))
          }
        >
          {"Safety NCRs"}
        </button>
      </div>
      <div className="tab-panels" id="nc-panels">
        <div
          className={
            "tp" +
            ((tabs["nc-panels"] || "tp-nc-capa") === "tp-nc-capa"
              ? " active"
              : "")
          }
          id="tp-nc-capa"
        >
          <div className="tw">
            <table id="tbl-capa">
              <thead>
                <tr>
                  <th>{"CAPA"}</th>
                  <th>{"Source"}</th>
                  <th>{"Vessel"}</th>
                  <th>{"Root Cause"}</th>
                  <th>{"Action"}</th>
                  <th>{"Owner"}</th>
                  <th>{"Due"}</th>
                  <th>{"Status"}</th>
                </tr>
              </thead>
              <TableBody
                tableId="tbl-capa"
                cols={8}
                store={store}
                actions={actions}
              >
                <StaticRow rowKey="tbl-capa:CAPA-2026-021" store={store}><td>{"CAPA-2026-021"}</td><td>{"INC-042"}</td><td>{"MV Crystal Bay"}</td><td>{"Bridge team fatigue"}</td><td>{"Rest hour review, additional watch officer"}</td><td>{"Safety Mgr (you)"}</td><td>{"May 20"}</td><td><span className="b b-teal">{"In Progress"}</span></td></StaticRow>
                <StaticRow rowKey="tbl-capa:CAPA-2026-020" store={store}><td>{"CAPA-2026-020"}</td><td>{"NCR-046"}</td><td>{"MV Crystal Bay"}</td><td>{"Inspection schedule gap"}</td><td>{"Monthly safety equipment checklist"}</td><td>{"C. Officer"}</td><td>{"Apr 28"}</td><td><span className="b b-red">{"Overdue"}</span></td></StaticRow>
                <StaticRow rowKey="tbl-capa:CAPA-2026-019" store={store}><td>{"CAPA-2026-019"}</td><td>{"INC-036"}</td><td>{"MV Sea Venture"}</td><td>{"Snap-back zones unmarked"}</td><td>{"Paint zones, mooring toolbox talk"}</td><td>{"Master"}</td><td>{"Apr 30"}</td><td><button className="tbtn pri sm" onClick={(event) => actions.openForm("f-capa-close", event.currentTarget)}>{"Close"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-capa:CAPA-2026-018" store={store}><td>{"CAPA-2026-018"}</td><td>{"INC-030"}</td><td>{"MV Sea Venture"}</td><td>{"Training gap"}</td><td>{"PPE awareness training"}</td><td>{"Vessel Safety Officer"}</td><td>{"Apr 15"}</td><td><span className="b b-green">{"Closed"}</span></td></StaticRow>
              </TableBody>
            </table>
          </div>
        </div>
        <div
          className={
            "tp" +
            ((tabs["nc-panels"] || "tp-nc-capa") === "tp-nc-ncr"
              ? " active"
              : "")
          }
          id="tp-nc-ncr"
        >
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>{"NCR"}</th>
                  <th>{"Vessel"}</th>
                  <th>{"ISM"}</th>
                  <th>{"Source"}</th>
                  <th>{"Description"}</th>
                  <th>{"Severity"}</th>
                  <th>{"Due"}</th>
                  <th>{"Status"}</th>
                </tr>
              </thead>
              <tbody>
                <StaticRow rowKey="tbl-ncr-capa-1:NCR-2026-047" store={store}><td>{"NCR-2026-047"}</td><td>{"MV Oceanic Pride"}</td><td>{"§6"}</td><td>{"QHSE Audit"}</td><td>{"Safety training records incomplete — 3 crew"}</td><td><span className="b b-gold">{"Minor"}</span></td><td>{"May 22"}</td><td><span className="b b-blue">{"In Progress"}</span></td></StaticRow>
                <StaticRow rowKey="tbl-ncr-capa-1:NCR-2026-046" store={store}><td>{"NCR-2026-046"}</td><td>{"MV Crystal Bay"}</td><td>{"§8"}</td><td>{"PSC"}</td><td>{"Galley fire extinguisher expired"}</td><td><span className="b b-red">{"Major"}</span></td><td>{"Apr 28"}</td><td><span className="b b-red">{"Overdue"}</span></td></StaticRow>
                <StaticRow rowKey="tbl-ncr-capa-1:NCR-2026-039" store={store}><td>{"NCR-2026-039"}</td><td>{"MT Global Horizon"}</td><td>{"§7"}</td><td>{"Incident investigation"}</td><td>{"Bridge watch-keeping — fatigue (rest hours breached)"}</td><td><span className="b b-red">{"Major"}</span></td><td>{"Apr 28"}</td><td><span className="b b-green">{"Verified"}</span></td></StaticRow>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
