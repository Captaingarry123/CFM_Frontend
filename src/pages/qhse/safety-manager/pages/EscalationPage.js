import React from "react";
import { RL, ROLE, roleAt, isOpen } from "../stores/data";
// Page content extracted from the supplied HTML to preserve its layout.
export default function EscalationPage({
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
      className={"screen" + (page === "escalation" ? " active" : "")}
      id="s-escalation"
    >
      <div className="sh">
        <div>
          <h2>{"Escalation Hub"}</h2>
          <div className="sub">
            {
              "Safety Manager ↔ DPA ↔ QHSE Manager ↔ PSC Coordinator ↔ Technical ↔ Crewing"
            }
          </div>
        </div>
        <div className="sh-actions">
          <button className="tbtn" onClick={() => navigate("escmatrix")}>
            <i className="fa-solid fa-table-cells"></i>
            {" Full Matrix"}
          </button>
          <button className="tbtn" onClick={() => actions.runSlaCheck()}>
            <i className="fa-solid fa-stopwatch"></i>
            {" Run SLA check (demo)"}
          </button>
          <button
            className="tbtn orange"
            onClick={(event) =>
              actions.openForm("m-escalate", event.currentTarget)
            }
          >
            <i className="fa-solid fa-arrow-up"></i>
            {" New Escalation"}
          </button>
        </div>
      </div>
      <div className="card" style={{ marginBottom: "14px" }}>
        <div className="ch">
          <h3>{"Escalation Rules — Safety Division"}</h3>
        </div>
        <div className="tw">
          <table>
            <thead>
              <tr>
                <th>{"Trigger"}</th>
                <th>{"From"}</th>
                <th>{"To"}</th>
                <th>{"Timeframe"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{"Serious incident / fatality / LTI"}</td>
                <td>{"Master → Safety Manager"}</td>
                <td>{"DPA immediately + MD"}</td>
                <td>{"Within 1 hour"}</td>
              </tr>
              <tr>
                <td>{"Detainable PSC deficiency with safety scope"}</td>
                <td>{"PSC Coordinator"}</td>
                <td>{"Safety Manager → DPA"}</td>
                <td>{"Within 4 hours"}</td>
              </tr>
              <tr>
                <td>{"Budget > $15,000"}</td>
                <td>{"Safety Manager"}</td>
                <td>{"DPA (≤$50K) / MD (>$50K)"}</td>
                <td>{"Next business day"}</td>
              </tr>
              <tr>
                <td>{"High-risk RA (score ≥ 15)"}</td>
                <td>{"Safety Superintendent"}</td>
                <td>{"Safety Manager; DPA if rejected twice"}</td>
                <td>{"48 hours"}</td>
              </tr>
              <tr>
                <td>{"LSA/FFA defect needing repair"}</td>
                <td>{"Fleet Safety Officer"}</td>
                <td>{"Technical Dept (copy Safety Mgr)"}</td>
                <td>{"24 hours"}</td>
              </tr>
              <tr>
                <td>{"Crew competency gap found in investigation"}</td>
                <td>{"Safety Manager"}</td>
                <td>{"Crewing Superintendent / HR Director"}</td>
                <td>{"7 days"}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <h4 className="subh">Escalation register — live</h4>
      <div className="al al-i">
        <i className="fa-solid fa-scale-balanced"></i>
        <div>
          Every escalation is a record: <strong>Raise → Acknowledge → Resolve → Raiser confirms</strong>. Return, Escalate further, Reopen and Withdraw always need a reason, kept in the audit trail and on the related record. SLA breaches raise <strong>AUTO</strong> escalations to the next level.
        </div>
      </div>
      <EscalationRegister store={store} actions={actions} />
    </div>
  );
}

function escStatus(record) {
  if (record.data.withdrawn || record.status === "Rejected") return ["Withdrawn", "gray"];
  if (record.status === "Closed") return ["Closed", "green"];
  if (record.idx === 0) return ["Returned", "gold"];
  if (record.idx === 1) return ["Escalated", "purple"];
  if (record.idx === 2) return record.status === "Returned" ? ["Reopened", "gold"] : ["Acknowledged", "teal"];
  return ["Resolved · Pending Confirmation", "purple"];
}

function priorityBadge(priority) {
  return ["b", priority === "Critical" ? "b-red" : priority === "High" ? "b-gold" : "b-blue"].join(" ");
}

function EscalationRegister({ store, actions }) {
  const all = store.recs.filter((record) => record.wf === "WF-ESC");
  const ids = new Set(store.recs.map((record) => record.id));
  const related = (ref) => {
    if (!ref) return "—";
    const alternate = ref.replace(/^(RA|INSP)-(\d{3})$/, "$1-2026-$2");
    const id = ids.has(ref) ? ref : ids.has(alternate) ? alternate : null;
    return id ? <button type="button" className="lnk escalation-record-link" onClick={() => actions.showTrail(id)}>{ref}</button> : ref;
  };
  const subject = (title) => title.length > 46 ? title.slice(0, 45) + "…" : title;
  const toMe = all
    .filter((record) => record.data.esc_to_role === ROLE || (record.data.chain || []).includes(ROLE))
    .sort((a, b) => Number(isOpen(b)) - Number(isOpen(a)));
  const byMe = all
    .filter((record) => (record.data.raiser_role === ROLE || record.by === ROLE) && !toMe.includes(record))
    .sort((a, b) => Number(isOpen(b)) - Number(isOpen(a)));
  const count = (test) => all.filter(test).length;
  const renderRows = (rows, empty) =>
    rows.length ? rows.map((record) => {
      const [label, color] = escStatus(record);
      const mine = isOpen(record) && roleAt(record) === ROLE;
      const action = { 0: "Resubmit / Withdraw", 1: "Acknowledge", 2: "Resolve", 3: "Confirm" }[record.idx] || "Act";
      return (
        <tr key={record.id}>
          <td style={{ whiteSpace: "nowrap" }}><strong>{record.id}</strong></td>
          <td>{record.data.auto ? <><span className="b b-red">AUTO</span>{" "}<span className="muted">{RL[record.data.raiser_role] || ""}</span></> : (RL[record.data.raiser_role] || record.by)}</td>
          <td title={record.title}>{subject(record.title)}</td>
          <td>{related(record.data.rel)}</td>
          <td><span className={priorityBadge(record.data.pri)}>{record.data.pri || "Normal"}</span></td>
          <td>
            <span className={"b b-" + color}>{label}</span>
            {record.data.chain?.length ? <span className="muted" style={{ fontSize: 10 }}>{" via " + record.data.chain.map((role) => RL[role] || role).join(" → ")}</span> : null}
          </td>
          <td>{isOpen(record) ? (RL[roleAt(record)] || roleAt(record)) : "—"}</td>
          <td>
            <button
              className={"tbtn sm" + (mine ? " pri" : "")}
              onClick={(event) => mine ? actions.openRec(record.id, event.currentTarget) : actions.showTrail(record.id)}
            >
              {mine ? action : "View"}
            </button>
          </td>
        </tr>
      );
    }) : (
      <tr><td colSpan={8} className="muted" style={{ textAlign: "center", padding: 16 }}>{empty}</td></tr>
    );

  return (
    <div className="esc-reg">
      <div className="kpi-row">
        <div className="kpi"><div className="kl">To acknowledge</div><div className="kv" style={{ color: "var(--brand-light)" }}>{count((record) => isOpen(record) && roleAt(record) === ROLE && record.idx === 1)}</div><div className="kd">Escalated to me</div></div>
        <div className="kpi"><div className="kl">To resolve</div><div className="kv" style={{ color: "var(--gold)" }}>{count((record) => isOpen(record) && roleAt(record) === ROLE && record.idx === 2)}</div><div className="kd">Acknowledged / Reopened</div></div>
        <div className="kpi"><div className="kl">Raised by me — open</div><div className="kv">{byMe.filter(isOpen).length}</div><div className="kd">{count((record) => isOpen(record) && roleAt(record) === ROLE && (record.idx === 0 || record.idx === 3))} need my answer</div></div>
        <div className="kpi"><div className="kl">Auto-escalations (SLA)</div><div className="kv" style={{ color: "var(--danger)" }}>{toMe.filter((record) => record.data.auto && isOpen(record)).length}</div><div className="kd">Open, to me</div></div>
      </div>
      <div className="card" style={{ marginBottom: 14 }}>
        <div className="ch"><h3><i className="fa-solid fa-inbox" style={{ color: "var(--brand)", marginRight: 6 }} />Escalated to me — action required</h3></div>
        <div className="tw">
          <table>
            <thead><tr><th>Ref</th><th>From</th><th>Subject</th><th>Related</th><th>Priority</th><th>Status</th><th>With</th><th>Action</th></tr></thead>
            <tbody>{renderRows(toMe, "Nothing escalated to you")}</tbody>
          </table>
        </div>
      </div>
      <div className="card">
        <div className="ch"><h3><i className="fa-solid fa-arrow-up" style={{ color: "var(--brand)", marginRight: 6 }} />Raised by me</h3></div>
        <div className="tw">
          <table>
            <thead><tr><th>Ref</th><th>Escalated to</th><th>Subject</th><th>Related</th><th>Priority</th><th>Status</th><th>With</th><th>Action</th></tr></thead>
            <tbody>
              {byMe.length ? byMe.map((record) => {
                const [label, color] = escStatus(record);
                const mine = isOpen(record) && roleAt(record) === ROLE;
                const action = { 0: "Resubmit / Withdraw", 1: "Acknowledge", 2: "Resolve", 3: "Confirm" }[record.idx] || "Act";
                return (
                  <tr key={record.id}>
                    <td style={{ whiteSpace: "nowrap" }}><strong>{record.id}</strong></td>
                    <td>{RL[record.data.esc_to_role] || record.data.to}</td>
                    <td title={record.title}>{subject(record.title)}</td>
                    <td>{related(record.data.rel)}</td>
                    <td><span className={priorityBadge(record.data.pri)}>{record.data.pri || "Normal"}</span></td>
                    <td><span className={"b b-" + color}>{label}</span></td>
                    <td>{isOpen(record) ? (RL[roleAt(record)] || roleAt(record)) : "—"}</td>
                    <td>
                      <button className={"tbtn sm" + (mine ? " pri" : "")} onClick={(event) => mine ? actions.openRec(record.id, event.currentTarget) : actions.showTrail(record.id)}>
                        {mine ? action : "View"}
                      </button>
                    </td>
                  </tr>
                );
              }) : <tr><td colSpan={8} className="muted" style={{ textAlign: "center", padding: 16 }}>You have not raised any escalations</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
