import React, { useState } from "react";
import { WF, ROLE, roleAt, stepAt, isOpen } from "../stores/data";
// Dashboard summary values and vessel status are carried over from the supplied portal reference.
// "Needs My Action" and "Team Workload" are computed from the workflow store.
const KPIS = [
  ["Fleet Safety Score", "87.4%", "var(--brand-light)", "", 87.4],
  ["Open Incidents", "5", "var(--danger)", "3 under investigation"],
  ["LTIF (YTD)", "0.32", "var(--success)", "Target < 0.50"],
  ["Safety NCRs Open", "6", "var(--gold)", "1 overdue"],
  ["Drill Compliance", "92%", "var(--success)", "1 vessel overdue"],
  ["RAs Awaiting Review", "4", undefined, "2 high-risk"],
];
const INC_TYPES = [
  ["Injury", "var(--danger)", 12, 80],
  ["Nav", "var(--brand-light)", 8, 55],
  ["Env", "var(--gold)", 5, 35],
  ["Fire", "#1a8fe3", 3, 22],
  ["Equip", "var(--purple)", 2, 15],
];
const TEAM_ROWS = [
  ["SUPT", "David Chen · Safety Supt. (L3)", "r"],
  ["FSO", "Ahmad Hassan · Fleet Safety Off. (L2)", "o"],
  ["SA", "Maria Santos · Safety Asst. (L1)", "g"],
];
export default function DashPage({ page, navigate, store, actions }) {
  const [escalationAlertOpen, setEscalationAlertOpen] = useState(false);
  const fleet = [
    ["MV Oceanic Pride", "82%", 3, "Apr 22", "Jun 12", "Attention", "gold"],
    ["MT Pacific Star", "94%", 0, "Apr 25", "Jul 03", "Compliant", "green"],
    ["MV Crystal Bay", "78%", 4, "Apr 18", "May 01", "Critical", "red"],
    ["MT Global Horizon", "91%", 1, "Apr 26", "May 28", "Compliant", "green"],
    ["MV Sea Venture", "88%", 0, "Apr 24", "Jun 20", "Compliant", "green"],
  ];
  const mine = store.recs
    .filter((r) => isOpen(r) && roleAt(r) === ROLE)
    .slice(0, 5);
  const load = TEAM_ROWS.map(([role, label, color]) => [
    label,
    color,
    store.recs.filter(
      (r) => r.wf === "WF-TSK" && isOpen(r) && r.data.assignee_role === role,
    ).length,
  ]);
  const max = Math.max(1, ...load.map((x) => x[2]));
  return (
    <div className={"screen" + (page === "dash" ? " active" : "")} id="s-dash">
      <div className="sh">
        <div>
          <h2>{"Safety Manager Dashboard"}</h2>
          <div className="sub">
            {"Fleet safety performance — Safety Division, QHSE Department — April 2026"}
          </div>
        </div>
        <div className="sh-actions">
          <button
            className="tbtn pri"
            onClick={(event) =>
              actions.openForm("m-assign", event.currentTarget)
            }
          >
            <i className="fa-solid fa-user-plus"></i>
            {" Assign Task"}
          </button>
          <button
            className="tbtn"
            onClick={(event) =>
              actions.openForm("m-bulletin", event.currentTarget)
            }
          >
            <i className="fa-solid fa-bullhorn"></i>
            {" Issue Bulletin"}
          </button>
        </div>
      </div>
      <div className="dashboard-insight-area">
        <div className="ai-panel">
          <div className="ai-label">
            <i className="fa-solid fa-robot"></i>
            {" DexCentral AI Safety Insight"}
          </div>
          {"MV Crystal Bay is your highest-risk vessel: 4 open NCRs, overdue galley extinguisher (PSC-detainable), and a serious near-collision (INC-2026-042) — pre-PSC inspection on May 01 should be treated as critical. Enclosed-space near misses rose 2 in 30 days (MT Pacific Star, MT Global Horizon) — recommend a fleet-wide enclosed space campaign. Near-miss reporting is 7.2/vessel/month vs target 10."}
        </div>
        <div
          className={
            "dashboard-escalation-alert" +
            (escalationAlertOpen ? " is-open" : "")
          }
        >
          <button
            className="dashboard-alert-toggle"
            type="button"
            aria-label="Open escalation summary"
            aria-expanded={escalationAlertOpen}
            aria-controls="dashboard-escalation-summary"
            onClick={() => setEscalationAlertOpen(true)}
            tabIndex={escalationAlertOpen ? -1 : 0}
          >
            <i className="fa-solid fa-chevron-left" aria-hidden="true" />
            <i
              className="fa-solid fa-triangle-exclamation"
              aria-hidden="true"
            />
            <span className="dashboard-alert-count">0</span>
          </button>
          <div
            className="dashboard-escalation-panel"
            id="dashboard-escalation-summary"
            aria-hidden={!escalationAlertOpen}
            inert={escalationAlertOpen ? undefined : ''}
          >
            <div className="dashboard-escalation-panel-inner">
              <div className="esc-banner">
              <span className="ei">
                <i className="fa-solid fa-triangle-exclamation" />
              </span>
              <button
                className="esc-banner-content"
                type="button"
                onClick={() => navigate("escalation")}
              >
                <span className="et">
                  3 Escalations Pending — 1 from Safety Portal, 1 from QHSE, 1
                  from Technical
                </span>
                <span className="es">
                  PSC detention risk MV Crystal Bay, NCR escalation from QHSE
                  audit, Main engine safety system alert from Technical
                </span>
              </button>
              <button
                className="dashboard-alert-close"
                type="button"
                aria-label="Close escalation summary"
                aria-expanded="true"
                aria-controls="dashboard-escalation-summary"
                onClick={() => setEscalationAlertOpen(false)}
              >
                <i className="fa-solid fa-chevron-right" aria-hidden="true" />
              </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="kpi-row dashboard-kpis">
        {KPIS.map(([label, value, color, detail, progress], i) => (
          <div className="kpi" key={label}>
            <div className="kl">{label}</div>
            <div className="kv" style={color ? { color } : undefined}>
              {value}
            </div>
            {i === 0 ? (
              <div className="pb">
                <div className="pf brand" style={{ width: `${progress}%` }}></div>
              </div>
            ) : (
              <div className="kd">{detail}</div>
            )}
          </div>
        ))}
      </div>
      <div className="row dashboard-grid dashboard-grid-two">
        <div className="c2 card">
          <div className="ch">
            <h3>
              <i
                className="fa-solid fa-ship"
                style={{ color: "var(--brand)", marginRight: "6px" }}
              ></i>
              {" Vessel Safety Status"}
            </h3>
            <button className="tbtn" onClick={() => navigate("inspections")}>
              {"Inspections"}
            </button>
          </div>
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>{"Vessel"}</th>
                  <th>{"Score"}</th>
                  <th>{"NCRs"}</th>
                  <th>{"Last Drill"}</th>
                  <th>{"Next Inspection"}</th>
                  <th>{"Status"}</th>
                </tr>
              </thead>
              <tbody>
                {fleet.map(([vessel, score, ncrs, lastDrill, nextInspection, status, tone]) => (
                  <tr key={vessel}><td style={{ fontWeight: 600 }}>{vessel}</td><td>{score}</td>
                    <td style={ncrs ? { color: "var(--gold)" } : undefined}>{ncrs}</td><td>{lastDrill}</td><td>{nextInspection}</td>
                    <td><span className={`b b-${tone}`}>{status}</span></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="c2 card">
          <div className="ch">
            <h3>
              <i
                className="fa-solid fa-list-check"
                style={{ color: "var(--brand)", marginRight: "6px" }}
              ></i>
              {" Needs My Action Today"}
            </h3>
            <button className="tbtn" onClick={() => navigate("approvals")}>
              {"All Approvals"}
            </button>
          </div>
          {mine.length ? (
            mine.map((r) => (
              <div
                className="tl-item click"
                key={r.id}
                onClick={() => navigate("inbox")}
              >
                <div
                  className="tl-dot"
                  style={{
                    borderColor: "var(--brand)",
                    color: "var(--brand)",
                    background: "rgba(229,57,53,.1)",
                  }}
                >
                  <i className={"fa-solid " + WF[r.wf].icon}></i>
                </div>
                <div className="tl-body">
                  <div className="tt">{r.id + " — " + r.title}</div>
                  <div className="tm">
                    {WF[r.wf].short +
                      " · " +
                      stepAt(r)[1] +
                      (r.vessel && r.vessel !== "All" ? " · " + r.vessel : "")}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="muted" style={{ textAlign: "center", padding: 18 }}>
              {"Nothing needs your action"}
            </div>
          )}
        </div>
      </div>
      <div className="row dashboard-grid dashboard-grid-three">
        <div className="c3 card">
          <div className="ch">
            <h3>{"Incidents by Type (YTD)"}</h3>
          </div>
          <div className="chart-bars">
            {INC_TYPES.map(([label, color, count, height]) => (
              <div className="bar-col" key={label}>
                <div className="bar-val">{count}</div>
                <div
                  className="bar"
                  style={{ height: height + "%", background: color }}
                ></div>
                <div className="bar-lbl">{label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="c3 card">
          <div className="ch">
            <h3>{"My Team Workload"}</h3>
            <button className="tbtn" onClick={() => navigate("team")}>
              {"Team"}
            </button>
          </div>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            {load.map(([label, color, n]) => (
              <div key={label}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "11.5px",
                  }}
                >
                  <span>{label}</span>
                  <span className="muted">
                    {n + (n === 1 ? " open task" : " open tasks")}
                  </span>
                </div>
                <div className="pb">
                  <div
                    className={"pf " + color}
                    style={{ width: Math.round((n / max) * 100) + "%" }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="c3 card">
          <div className="ch">
            <h3>{"Quick Actions"}</h3>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <button
              className="tbtn pri"
              style={{ justifyContent: "center" }}
              onClick={(event) =>
                actions.openForm("m-investigate", event.currentTarget)
              }
            >
              <i className="fa-solid fa-magnifying-glass"></i>
              {" Open Investigation"}
            </button>
            <button
              className="tbtn blue"
              style={{ justifyContent: "center" }}
              onClick={(event) =>
                actions.openForm("m-inspection", event.currentTarget)
              }
            >
              <i className="fa-solid fa-calendar-plus"></i>
              {" Schedule Safety Inspection"}
            </button>
            <button
              className="tbtn gold"
              style={{ justifyContent: "center" }}
              onClick={(event) =>
                actions.openForm("m-capa", event.currentTarget)
              }
            >
              <i className="fa-solid fa-rotate"></i>
              {" Create CAPA"}
            </button>
            <button
              className="tbtn"
              style={{ justifyContent: "center" }}
              onClick={(event) =>
                actions.openForm("f-drill-sched", event.currentTarget)
              }
            >
              <i className="fa-solid fa-person-running"></i>
              {" Request Additional Drill"}
            </button>
            <button
              className="tbtn orange"
              style={{ justifyContent: "center" }}
              onClick={(event) =>
                actions.openForm("m-escalate", event.currentTarget)
              }
            >
              <i className="fa-solid fa-arrow-up-right-from-square"></i>
              {" Escalate to DPA"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
