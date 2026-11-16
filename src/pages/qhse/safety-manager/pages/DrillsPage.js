import React, { useMemo, useState } from "react";
import { ROLE, roleAt, isOpen } from "../stores/data";
import { StaticRow } from "../components/Views";

const VESSEL_COMPLIANCE = [
  ["MV Oceanic Pride", "Apr 01", "Apr 01", "Apr 22 · Fair", "Mar 15", "N/A", "Feb 10", "96%"],
  ["MT Pacific Star", "Apr 25", "Apr 25", "Apr 03", "Mar 28", "Apr 03", "Mar 01", "100%"],
  ["MV Crystal Bay", "Apr 18", "Apr 18", "Due Apr 28", "Mar 20", "N/A", "Feb 15", "90%"],
  ["MT Global Horizon", "Apr 26", "Apr 26", "Apr 10", "Overdue (Feb 22)", "Apr 10", "Mar 12", "83%"],
  ["MV Sea Venture", "Apr 24", "Apr 24", "Apr 02", "Apr 02", "N/A", "Due May 05", "95%"],
];

const dateLabel = (record) => record.data.plan_date || record.data.date_done || "—";
const activityType = (record) =>
  record.wf === "WF-DRILL" ? "Drill" : record.data.type || "Toolbox talk";
const activityStatus = (record) => {
  if (!isOpen(record)) return record.status;
  if (record.wf === "WF-DRILL") {
    if (record.data.shore_rating && /Fair|Poor/.test(record.data.shore_rating))
      return "Repeat decision";
    if (record.idx >= 3) return "Report submitted";
    return "Scheduled";
  }
  if (record.idx >= 3) return "Report submitted";
  return "Scheduled";
};

export default function DrillsPage({ page, store, actions }) {
  const [filter, setFilter] = useState("All activities");
  const activities = useMemo(
    () =>
      store.recs
        .filter((record) => record.wf === "WF-DRILL" || record.wf === "WF-TBT")
        .filter((record) =>
          filter === "Drills"
            ? record.wf === "WF-DRILL"
            : filter === "Toolbox talks"
              ? record.wf === "WF-TBT"
              : true,
        )
        .sort((a, b) => dateLabel(a).localeCompare(dateLabel(b))),
    [store.recs, filter],
  );
  const scheduled = store.recs.filter(
    (record) =>
      (record.wf === "WF-DRILL" || record.wf === "WF-TBT") &&
      isOpen(record) &&
      record.idx < 3,
  ).length;
  const awaitingReview = store.recs.filter(
    (record) =>
      (record.wf === "WF-DRILL" || record.wf === "WF-TBT") &&
      isOpen(record) &&
      record.idx >= 3,
  ).length;

  return (
    <div className={"screen" + (page === "drills" ? " active" : "")} id="s-drills">
      <div className="sh">
        <div>
          <h2>Drill Compliance</h2>
          <div className="sub">SOLAS III/19 drill completion and quality by vessel</div>
        </div>
        <div className="sh-actions">
          <button className="tbtn" onClick={(event) => actions.openForm("f-tbt-sched", event.currentTarget)}>
            <i className="fa-solid fa-chalkboard-user" /> Schedule Toolbox Talk
          </button>
          <button className="tbtn pri" onClick={(event) => actions.openForm("f-drill-sched", event.currentTarget)}>
            <i className="fa-solid fa-calendar-plus" /> Schedule Drill
          </button>
        </div>
      </div>

      <div className="tw" style={{ marginBottom: 8 }}>
        <table>
          <thead><tr><th>Vessel</th><th>Fire</th><th>Abandon Ship</th><th>MOB</th><th>Enclosed Space</th><th>SOPEP</th><th>ISPS</th><th>Overall</th></tr></thead>
          <tbody>
            {VESSEL_COMPLIANCE.map((vessel) => (
              <StaticRow key={vessel[0]} rowKey={"tbl-drills-0:" + vessel[0]} store={store}>
                <td style={{ fontWeight: 600 }}>{vessel[0]}</td>
                {vessel.slice(1, 7).map((value, index) => (
                  <td key={index}>
                    {value === "N/A" ? "N/A" : (
                      <span className={"b " + (/Overdue/.test(value) ? "b-red" : /Fair|Due/.test(value) ? "b-gold" : "b-green")}>{value}</span>
                    )}
                  </td>
                ))}
                <td>{vessel[7]}</td>
              </StaticRow>
            ))}
          </tbody>
        </table>
      </div>

      <h4 className="subh">Scheduled &amp; reported — live</h4>
      <div className="al al-i">
        <i className="fa-solid fa-route" />
        <div>The office schedules each drill or toolbox talk and issues it to the vessel. The Master acknowledges, performs it and reports with photos, brief notes, observations and lessons learned. The Fleet Safety Officer evaluates; Fair / Poor drills come to you to order a repeat.</div>
      </div>

      <div className="kpi-row">
        <div className="kpi">
          <div className="kl">Vessels in register</div>
          <div className="kv">{VESSEL_COMPLIANCE.length}</div>
          <div className="kd">Safety Division fleet</div>
        </div>
        <div className="kpi">
          <div className="kl">Scheduled / awaiting vessel</div>
          <div className="kv" style={{ color: "var(--brand-light)" }}>{scheduled}</div>
          <div className="kd">Drills and toolbox talks</div>
        </div>
        <div className="kpi">
          <div className="kl">Reports awaiting office review</div>
          <div className="kv" style={{ color: "var(--gold)" }}>{awaitingReview}</div>
          <div className="kd">FSO review or register update</div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <div className="ch">
          <h3><i className="fa-solid fa-calendar-check" style={{ color: "var(--brand)", marginRight: 6 }} />Vessel activity register</h3>
          <div className="sh-actions" role="group" aria-label="Filter vessel activities">
            {["All activities", "Drills", "Toolbox talks"].map((item) => (
              <button
                key={item}
                className={"tbtn sm" + (filter === item ? " pri" : "")}
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="tw">
          <table>
            <thead>
              <tr><th>Reference</th><th>Activity</th><th>Type</th><th>Vessel</th><th>Planned / completed</th><th>Status</th><th>With</th><th>Action</th></tr>
            </thead>
            <tbody>
              {activities.map((record) => {
                const actionable = isOpen(record) && roleAt(record) === ROLE;
                const status = activityStatus(record);
                const color = /overdue|repeat/i.test(status) ? "b-gold" : /submitted/i.test(status) ? "b-green" : "b-blue";
                return (
                  <tr key={record.id}>
                    <td><strong>{record.id}</strong></td>
                    <td>{record.title}</td>
                    <td>{activityType(record)}</td>
                    <td>{record.vessel}</td>
                    <td>{dateLabel(record)}</td>
                    <td><span className={"b " + color}>{status}</span></td>
                    <td>{actionable ? roleAt(record) : isOpen(record) ? "Vessel / office" : "—"}</td>
                    <td>
                      <button
                        className={"tbtn sm" + (actionable ? " pri" : "")}
                        onClick={(event) => actionable ? actions.openRec(record.id, event.currentTarget) : actions.showTrail(record.id)}
                      >
                        {actionable ? "Act" : "View"}
                      </button>
                    </td>
                  </tr>
                );
              })}
              {!activities.length && <tr><td colSpan={8} className="muted">No matching activities.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
