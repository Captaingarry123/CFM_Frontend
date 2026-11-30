import React from "react";
import { ROLE, RL, WF, isOpen, roleAt, stepAt } from "../stores/data";
import { StaticRow } from "../components/Views";

const VESSEL_COMPLIANCE = [
  ["MV Oceanic Pride", "Apr 01", "Apr 01", "Apr 22 · Fair", "Mar 15", "N/A", "Feb 10", "96%"],
  ["MT Pacific Star", "Apr 25", "Apr 25", "Apr 03", "Mar 28", "Apr 03", "Mar 01", "100%"],
  ["MV Crystal Bay", "Apr 18", "Apr 18", "Due Apr 28", "Mar 20", "N/A", "Feb 15", "90%"],
  ["MT Global Horizon", "Apr 26", "Apr 26", "Apr 10", "Overdue (Feb 22)", "Apr 10", "Mar 12", "83%"],
  ["MV Sea Venture", "Apr 24", "Apr 24", "Apr 02", "Apr 02", "N/A", "Due May 05", "95%"],
];

const ACTIVITY_WORKFLOWS = ["WF-DRILL", "WF-TBT", "WF-MTG"];
const VESSEL_ROLES = ["MASTER", "VSO", "CREW", "CO", "CE"];
const DEMO_DATE = "2026-04-28";

const withVessel = (record) => isOpen(record) && VESSEL_ROLES.includes(roleAt(record));
const waitingOnMe = (record) => isOpen(record) && roleAt(record) === ROLE;

function activityLabel(record) {
  const name = record.wf === "WF-DRILL"
    ? (record.data.drill || "") + " drill"
    : record.wf === "WF-TBT" ? record.data.topic || record.title : record.title;
  return name.length > 40 ? name.slice(0, 39) + "…" : name;
}

function ActivityStep({ record }) {
  if (!isOpen(record)) return <span className="b b-green">Closed</span>;
  if (record.status === "Returned") return <span className="b b-gold">Returned</span>;
  const vessel = withVessel(record);
  const label = stepAt(record)[1].split(" — ")[0];
  const color = vessel ? "gold" : waitingOnMe(record) ? "brand" : "blue";
  return (
    <>
      <span className={"b b-" + color}>{vessel ? label : label.split(" (")[0]}</span>
      {vessel && record.data.plan_date && record.data.plan_date < DEMO_DATE && (
        <> <span className="b b-red">Overdue</span></>
      )}
    </>
  );
}

export default function DrillsPage({ page, store, actions }) {
  const activities = store.recs.filter((record) => ACTIVITY_WORKFLOWS.includes(record.wf))
    .sort((a, b) => Number(isOpen(b)) - Number(isOpen(a)));
  const kpis = [
    ["With vessel", activities.filter(withVessel).length, "Acknowledge / conduct & report", "var(--gold)"],
    ["Waiting on me", activities.filter(waitingOnMe).length, RL[ROLE], "var(--brand-light)"],
    ["In office review", activities.filter((record) => isOpen(record) && !withVessel(record) && !waitingOnMe(record)).length, "Evaluate / repeat / register"],
    ["Closed", activities.filter((record) => !isOpen(record)).length, "This period", "var(--success)"],
  ];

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
        {kpis.map(([label, value, detail, color]) => (
          <div className="kpi" key={label}>
            <div className="kl">{label}</div>
            <div className="kv" style={{ color }}>{value}</div>
            <div className="kd">{detail}</div>
          </div>
        ))}
      </div>
      <div className="tw">
        <table>
          <thead>
            <tr><th>Ref</th><th>Type</th><th>Vessel</th><th>Activity</th><th>Planned / held</th><th>Scheduled by</th><th>Current step</th><th>With</th><th>Photos</th><th>Action</th></tr>
          </thead>
          <tbody>
            {activities.map((record) => {
              const canAct = waitingOnMe(record);
              const photos = record.data.photos?.length || 0;
              return (
                <tr key={record.id}>
                  <td style={{ whiteSpace: "nowrap" }}><strong>{record.id}</strong></td>
                  <td>{WF[record.wf].short}</td>
                  <td>{record.vessel}</td>
                  <td>{activityLabel(record)}</td>
                  <td>{record.data.date_done || record.data.plan_date || "—"}</td>
                  <td>{record.data.unsched || record.wf === "WF-MTG" ? <span className="muted">Vessel-initiated</span> : RL[record.by] || record.by}</td>
                  <td><ActivityStep record={record} /></td>
                  <td>{isOpen(record) ? RL[roleAt(record)] : "—"}</td>
                  <td>{photos ? <><i className="fa-solid fa-image" aria-hidden="true" /> {photos}</> : <span className="muted">—</span>}</td>
                  <td>
                    <button type="button" className={"tbtn sm" + (canAct ? " pri" : "")}
                      onClick={(event) => canAct ? actions.openRec(record.id, event.currentTarget) : actions.showTrail(record.id)}>
                      {canAct ? "Act" : "View"}
                    </button>
                  </td>
                </tr>
              );
            })}
            {!activities.length && <tr><td colSpan={10} className="muted" style={{ textAlign: "center", padding: 16 }}>No records</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
