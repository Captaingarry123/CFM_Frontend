import React from "react";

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
  ["David Chen · Safety Supt. (L3)", 9, 90, "r"],
  ["Ahmad Hassan · Fleet Safety Off. (L2)", 6, 60, "o"],
  ["Maria Santos · Safety Asst. (L1)", 4, 40, "g"],
];
const ACTIONS = [
  ["incidents", "fa-magnifying-glass", "var(--danger)", "rgba(232,69,69,.1)", "Appoint investigator — INC-2026-041 hand injury, MV Oceanic Pride", "Assigned by DPA · Due today"],
  ["risk", "fa-scale-balanced", "var(--gold)", "rgba(244,185,66,.1)", "Approve RA-006 working at height (High 12) — MV Crystal Bay", "Submitted by Vessel Safety Officer · Reviewed by Safety Supt."],
  ["ncr-capa", "fa-rotate", "#1a8fe3", "rgba(26,143,227,.1)", "Close CAPA-2026-021 — bridge team fatigue (rest hour review)", "Owner: you · Due May 20"],
  ["approvals", "fa-sack-dollar", "var(--success)", "rgba(46,204,113,.1)", "Approve PPE replenishment $6,800 — MV Sea Venture", "Within your ≤ $15,000 limit"],
];

export default function DashPage({ page, navigate, actions }) {
  const fleet = [
    ["MV Oceanic Pride", "82%", 3, "Apr 22", "Jun 12", "Attention", "gold"],
    ["MT Pacific Star", "94%", 0, "Apr 25", "Jul 03", "Compliant", "green"],
    ["MV Crystal Bay", "78%", 4, "Apr 18", "May 01", "Critical", "red"],
    ["MT Global Horizon", "91%", 1, "Apr 26", "May 28", "Compliant", "green"],
    ["MV Sea Venture", "88%", 0, "Apr 24", "Jun 20", "Compliant", "green"],
  ];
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
      <div className="ai-panel">
        <div className="ai-label">
          <i className="fa-solid fa-robot"></i>
          {" DexCentral AI Safety Insight"}
        </div>
        {"MV Crystal Bay is your highest-risk vessel: 4 open NCRs, overdue galley extinguisher (PSC-detainable), and a serious near-collision (INC-2026-042) — pre-PSC inspection on May 01 should be treated as critical. Enclosed-space near misses rose 2 in 30 days (MT Pacific Star, MT Global Horizon) — recommend a fleet-wide enclosed space campaign. Near-miss reporting is 7.2/vessel/month vs target 10."}
      </div>
      <button type="button" className="esc-banner" onClick={() => navigate("escalation")}>
        <span className="ei"><i className="fa-solid fa-triangle-exclamation" aria-hidden="true" /></span>
        <span>
          <span className="et">3 items need your decision — 1 from DPA, 1 from Safety Superintendent, 1 from PSC Coordinator</span>
          <span className="es">DPA directive on enclosed space · Liferaft replacement above your limit (sent to DPA) · Crystal Bay detention risk</span>
        </span>
        <i className="fa-solid fa-chevron-right" aria-hidden="true" />
      </button>
      <div className="kpi-row">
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
      <div className="row">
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
                    <td className={tone === "red" ? "dashboard-ncr-critical" : tone === "gold" ? "dashboard-ncr-attention" : undefined}>{ncrs}</td><td>{lastDrill}</td><td>{nextInspection}</td>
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
          {ACTIONS.map(([destination, icon, color, background, title, detail]) => (
            <button type="button" className="tl-item click dashboard-action" key={destination}
              onClick={() => navigate(destination)}>
              <span className="tl-dot" style={{ borderColor: color, color, background }}>
                <i className={"fa-solid " + icon} aria-hidden="true" />
              </span>
              <span className="tl-body"><span className="tt">{title}</span><span className="tm">{detail}</span></span>
            </button>
          ))}
        </div>
      </div>
      <div className="row">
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
            {TEAM_ROWS.map(([label, count, percent, color]) => (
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
                    {count} tasks
                  </span>
                </div>
                <div className="pb">
                  <div
                    className={"pf " + color}
                    style={{ width: percent + "%" }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <div className="al al-w dashboard-workload-warning">
            <i className="fa-solid fa-circle-info" aria-hidden="true" />
            Safety Supt. at 90% capacity — consider reassigning INSP-091.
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
              {" Schedule Drill"}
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
