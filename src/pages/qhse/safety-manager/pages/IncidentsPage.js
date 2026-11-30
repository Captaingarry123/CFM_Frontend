import React from "react";
import { ROLE, RL, WF, roleAt, isOpen, stepAt } from "../stores/data";
import { Badge, TableBody, StaticRow } from "../components/Views";
import { showRecordDetails } from "../components/RecordDetailsModal";

const OPEN_REPORT_IDS = new Set(["INC-2026-042", "INC-2026-041", "INC-2026-040", "INC-2026-039", "INC-2026-038"]);

function exportIncidents(event) {
  const table = event.currentTarget.closest("#s-incidents").querySelector(".tp.active table");
  if (!table) return;
  const csv = [...table.rows].map((row) => [...row.cells].map((cell) => {
    const value = (cell.innerText ?? cell.textContent).trim().replace(/\s+/g, " ");
    return '"' + value.replace(/"/g, '""') + '"';
  }).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = table.closest(".tp").id + ".csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

export default function IncidentsPage({ page, navigate, tabs, setTabs, store, actions }) {
  const addedIds = new Set((store.ui.rows["tbl-inc"] || []).map((row) => row.id));
  const live = store.recs.filter((record) =>
    record.wf === "WF-INC" && !OPEN_REPORT_IDS.has(record.id) && !addedIds.has(record.id),
  ).sort((a, b) => b.id.localeCompare(a.id));

  const viewIncident = (event) => {
    const row = event.currentTarget.closest("tr");
    const headers = row.closest("table").tHead.rows[0].cells;
    const fields = Object.fromEntries([...row.cells].slice(0, -1).map((cell, index) => {
      const badge = cell.querySelector(".b");
      const progress = cell.querySelector(".pf")?.style.width;
      return [
        headers[index].textContent.trim(),
        badge ? <span className={badge.className}>{badge.textContent}</span> : progress || cell.textContent.trim(),
      ];
    }));
    const id = row.cells[0].textContent.trim();
    if (store.recs.some((record) => record.id === id)) actions.showTrail(id);
    else showRecordDetails(actions, event, { id, historicalTable: true, fields });
  };

  return (
    <div
      className={"screen" + (page === "incidents" ? " active" : "")}
      id="s-incidents"
    >
      <div className="sh">
        <div>
          <h2>{"Incidents & Investigations"}</h2>
          <div className="sub">
            {
              "Vessel-reported incidents — Safety Manager appoints investigators and approves findings (ISM §9)"
            }
          </div>
        </div>
        <div className="sh-actions">
          <button
            className="tbtn pri"
            onClick={(event) =>
              actions.openForm("m-investigate", event.currentTarget)
            }
          >
            <i className="fa-solid fa-magnifying-glass"></i>
            {" Open Investigation"}
          </button>
          <button type="button" className="tbtn" onClick={exportIncidents}>
            <i className="fa-solid fa-file-export"></i>
            {" Export"}
          </button>
        </div>
      </div>
      <div className="al al-i"><i className="fa-solid fa-ship" aria-hidden="true" /><div>
          <strong>{"Vessel-originated data:"}</strong>
          {
            " Masters report incidents. You classify severity, appoint the investigator, and approve the final report. Serious incidents are automatically copied to the DPA."
          }
      </div></div>
      <div className="tabs">
        <button
          className={
            "tb" +
            ((tabs["inc-panels"] || "tp-inc-open") === "tp-inc-open"
              ? " active"
              : "")
          }
          onClick={(event) =>
            setTabs((t) => ({ ...t, ["inc-panels"]: "tp-inc-open" }))
          }
        >
          {"Open (5)"}
        </button>
        <button
          className={
            "tb" +
            ((tabs["inc-panels"] || "tp-inc-open") === "tp-inc-inv"
              ? " active"
              : "")
          }
          onClick={(event) =>
            setTabs((t) => ({ ...t, ["inc-panels"]: "tp-inc-inv" }))
          }
        >
          {"Under Investigation (3)"}
        </button>
        <button
          className={
            "tb" +
            ((tabs["inc-panels"] || "tp-inc-open") === "tp-inc-rev"
              ? " active"
              : "")
          }
          onClick={(event) =>
            setTabs((t) => ({ ...t, ["inc-panels"]: "tp-inc-rev" }))
          }
        >
          {"Reports for Approval (1)"}
        </button>
        <button
          className={
            "tb" +
            ((tabs["inc-panels"] || "tp-inc-open") === "tp-inc-closed"
              ? " active"
              : "")
          }
          onClick={(event) =>
            setTabs((t) => ({ ...t, ["inc-panels"]: "tp-inc-closed" }))
          }
        >
          {"Closed (42)"}
        </button>
      </div>
      <div className="tab-panels" id="inc-panels">
        <div
          className={
            "tp" +
            ((tabs["inc-panels"] || "tp-inc-open") === "tp-inc-open"
              ? " active"
              : "")
          }
          id="tp-inc-open"
        >
          <div className="tw">
            <table id="tbl-inc">
              <thead>
                <tr>
                  <th>{"ID"}</th>
                  <th>{"Date"}</th>
                  <th>{"Vessel"}</th>
                  <th>{"Type"}</th>
                  <th>{"Severity"}</th>
                  <th>{"Reported By"}</th>
                  <th>{"Description"}</th>
                  <th>{"Investigator"}</th>
                  <th>{"Actions"}</th>
                </tr>
              </thead>
              <TableBody
                tableId="tbl-inc"
                cols={9}
                paginated={false}
                store={store}
                actions={actions}
              >
                {live.map((record) => {
                  const role = roleAt(record);
                  const canAct = isOpen(record) && role === ROLE;
                  return (
                    <tr key={record.id}>
                      <td>
                        <strong>{record.id}</strong>
                        <div className="incident-step">
                          <Badge color={isOpen(record) ? "blue" : "green"}>
                            {isOpen(record) ? "Step " + (record.idx + 1) + "/" + WF[record.wf].steps.length : record.status}
                          </Badge>
                          {isOpen(record) && <div className="muted">{stepAt(record)[1].split(" — ")[0]} · {RL[role] || role}</div>}
                        </div>
                      </td>
                      <td>{record.created?.replace(/^(\d{2}) ([A-Za-z]{3})$/, "$2 $1") || "—"}</td>
                      <td>{record.vessel}</td>
                      <td>{record.data.type || "—"}</td>
                      <td>{record.data.sev || "—"}</td>
                      <td>{RL[record.by] || record.by}</td>
                      <td>{record.data.desc || record.title}</td>
                      <td>{RL[record.data.investigator_role] || "—"}</td>
                      <td>
                        <button type="button" className={"tbtn sm" + (canAct ? " pri" : "")}
                          onClick={(event) => canAct ? actions.openRec(record.id, event.currentTarget) : actions.showTrail(record.id)}>
                          {canAct ? "Act" : "View"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
                <StaticRow rowKey="tbl-inc:INC-2026-042" store={store}><td>{"INC-2026-042"}</td><td>{"Apr 27"}</td><td>{"MV Crystal Bay"}</td><td><span className="b b-red">{"Navigation"}</span></td><td><span className="b b-red">{"Serious"}</span></td><td>{"Master"}</td><td>{"Near collision during maneuvering in port"}</td><td>{"DPA (led)"}</td><td><button className="tbtn sm" onClick={() => navigate("workflows")}>{"Track"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-inc:INC-2026-041" store={store}><td>{"INC-2026-041"}</td><td>{"Apr 26"}</td><td>{"MV Oceanic Pride"}</td><td><span className="b b-gold">{"Injury"}</span></td><td><span className="b b-gold">{"Medium"}</span></td><td>{"C. Officer"}</td><td>{"Hand injury during mooring"}</td><td><span className="b b-red">{"Not assigned"}</span></td><td><button className="tbtn pri" onClick={(event) => actions.openForm("m-investigate", event.currentTarget)}>{"Appoint"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-inc:INC-2026-040" store={store}><td>{"INC-2026-040"}</td><td>{"Apr 25"}</td><td>{"MT Pacific Star"}</td><td><span className="b b-teal">{"Environmental"}</span></td><td><span className="b b-blue">{"Low"}</span></td><td>{"C. Engineer"}</td><td>{"Minor oil spill during bunkering — contained"}</td><td>{"Env. Compliance Off."}</td><td><button type="button" className="tbtn" onClick={viewIncident}>{"View"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-inc:INC-2026-039" store={store}><td>{"INC-2026-039"}</td><td>{"Apr 23"}</td><td>{"MT Global Horizon"}</td><td><span className="b b-purple">{"Equipment"}</span></td><td><span className="b b-blue">{"Low"}</span></td><td>{"2nd Engineer"}</td><td>{"Lifeboat davit winch motor failure"}</td><td>{"Fleet Safety Off."}</td><td><button className="tbtn" onClick={(event) => actions.openForm("m-escalate", event.currentTarget)}>{"To Technical"}</button></td></StaticRow>
                <StaticRow rowKey="tbl-inc:INC-2026-038" store={store}><td>{"INC-2026-038"}</td><td>{"Apr 20"}</td><td>{"MV Sea Venture"}</td><td><span className="b b-gold">{"Injury"}</span></td><td><span className="b b-blue">{"Low"}</span></td><td>{"Bosun"}</td><td>{"Slip on wet deck — minor bruising"}</td><td>{"Vessel (Master)"}</td><td><button className="tbtn sm" onClick={(event) => actions.openForm("f-invrep", event.currentTarget)}>{"Review Vessel Report"}</button></td></StaticRow>
              </TableBody>
            </table>
          </div>
        </div>
        <div
          className={
            "tp" +
            ((tabs["inc-panels"] || "tp-inc-open") === "tp-inc-inv"
              ? " active"
              : "")
          }
          id="tp-inc-inv"
        >
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>{"ID"}</th>
                  <th>{"Vessel"}</th>
                  <th>{"Subject"}</th>
                  <th>{"Investigator"}</th>
                  <th>{"Method"}</th>
                  <th>{"Started"}</th>
                  <th>{"Due"}</th>
                  <th>{"Progress"}</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                <StaticRow rowKey="tbl-incidents-1:INC-2026-037" store={store}><td>{"INC-2026-037"}</td><td>{"MV Crystal Bay"}</td><td>{"Fire alarm false activation"}</td><td>{"David Chen (Safety Supt.)"}</td><td>{"5-Why"}</td><td>{"Apr 15"}</td><td>{"May 15"}</td><td><div className="pb" style={{ width: "120px" }}><div className="pf brand" style={{ width: "60%" }}></div></div></td><td><button type="button" className="tbtn sm" onClick={viewIncident}>View</button></td></StaticRow>
                <StaticRow rowKey="tbl-incidents-1:INC-2026-035" store={store}><td>{"INC-2026-035"}</td><td>{"MV Oceanic Pride"}</td><td>{"Cargo securing failure"}</td><td>{"DPA"}</td><td>{"RCA"}</td><td>{"Apr 08"}</td><td>{"May 08"}</td><td><div className="pb" style={{ width: "120px" }}><div className="pf brand" style={{ width: "80%" }}></div></div></td><td><button type="button" className="tbtn sm" onClick={viewIncident}>View</button></td></StaticRow>
                <StaticRow rowKey="tbl-incidents-1:INC-2026-033" store={store}><td>{"INC-2026-033"}</td><td>{"MT Pacific Star"}</td><td>{"Engine room flooding (minor)"}</td><td>{"Capt. James Wilson (you)"}</td><td>{"Bow-Tie"}</td><td>{"Apr 02"}</td><td>{"May 02"}</td><td><div className="pb" style={{ width: "120px" }}><div className="pf g" style={{ width: "95%" }}></div></div></td><td><button type="button" className="tbtn sm" onClick={viewIncident}>View</button></td></StaticRow>
              </tbody>
            </table>
          </div>
        </div>
        <div
          className={
            "tp" +
            ((tabs["inc-panels"] || "tp-inc-open") === "tp-inc-rev"
              ? " active"
              : "")
          }
          id="tp-inc-rev"
        >
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>{"ID"}</th>
                  <th>{"Vessel"}</th>
                  <th>{"Root Cause"}</th>
                  <th>{"Proposed CAPA"}</th>
                  <th>{"Investigator"}</th>
                  <th>{"Actions"}</th>
                </tr>
              </thead>
              <tbody>
                <StaticRow rowKey="tbl-incidents-2:INC-2026-036" store={store}><td>{"INC-2026-036"}</td><td>{"MV Sea Venture"}</td><td>{"Snap-back zone not marked on poop deck"}</td><td>{"Paint snap-back zones fleet-wide; mooring toolbox talk"}</td><td>{"Ahmad Hassan (FSO)"}</td><td><button className="tbtn pri sm" onClick={(event) => actions.openForm("f-invrep", event.currentTarget)}>{"Review Report"}</button></td></StaticRow>
              </tbody>
            </table>
          </div>
        </div>
        <div
          className={
            "tp" +
            ((tabs["inc-panels"] || "tp-inc-open") === "tp-inc-closed"
              ? " active"
              : "")
          }
          id="tp-inc-closed"
        >
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>{"ID"}</th>
                  <th>{"Vessel"}</th>
                  <th>{"Type"}</th>
                  <th>{"Severity"}</th>
                  <th>{"Root Cause"}</th>
                  <th>{"CAPA"}</th>
                  <th>{"Closed"}</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                <StaticRow rowKey="tbl-incidents-3:INC-2026-030" store={store}><td>{"INC-2026-030"}</td><td>{"MV Sea Venture"}</td><td>{"Injury"}</td><td>{"Low"}</td><td>{"Inadequate PPE usage"}</td><td>{"CAPA-2026-018"}</td><td>{"Apr 12"}</td><td><button type="button" className="tbtn sm" onClick={viewIncident}>View</button></td></StaticRow>
                <StaticRow rowKey="tbl-incidents-3:INC-2026-028" store={store}><td>{"INC-2026-028"}</td><td>{"MT Global Horizon"}</td><td>{"Navigation"}</td><td>{"Medium"}</td><td>{"Bridge team fatigue"}</td><td>{"CAPA-2026-016"}</td><td>{"Apr 05"}</td><td><button type="button" className="tbtn sm" onClick={viewIncident}>View</button></td></StaticRow>
                <StaticRow rowKey="tbl-incidents-3:INC-2026-025" store={store}><td>{"INC-2026-025"}</td><td>{"MV Crystal Bay"}</td><td>{"Equipment"}</td><td>{"Low"}</td><td>{"Maintenance overdue"}</td><td>{"CAPA-2026-014"}</td><td>{"Mar 28"}</td><td><button type="button" className="tbtn sm" onClick={viewIncident}>View</button></td></StaticRow>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
