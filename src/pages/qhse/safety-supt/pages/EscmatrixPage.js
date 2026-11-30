import { Fragment, useState } from "react";
import ScreenHeader from "../../shared/components/ScreenHeader";
import Alert from "../../shared/components/Alert";
import {
  approvalAuthority, escalatesTo, escalationEvents, matrixWorkflows, roleLabels, severityLevels, terms,
} from "../shared/escalationMatrixReference";
import "./EscmatrixPage.css";

const roleCode = "SUPT";
const role = roleLabels[roleCode];
const tabs = [
  ["events", "Event Escalation Matrix"], ["sla", "SLA Auto-Escalation"],
  ["severity", "Severity Classification"], ["authority", "Approval Authority"], ["terms", "Status & Terminology"],
];
const slaRows = matrixWorkflows.flatMap(({ id, short, steps }) =>
  steps.flatMap(([owner, action, timing], index) => {
    const first = escalatesTo[owner];
    if (!/\d/.test(timing) || owner === "SYS" || !first) return [];
    return [{ id: `${id}-${index}`, name: short, step: `${index + 1}. ${action}`, owner, timing, first, next: escalatesTo[first] }];
  }),
);

function Badge({ tone, children }) {
  return <span className={`b b-${tone}`}>{children}</span>;
}

function Highlight({ text }) {
  const parts = text.split(role);
  return parts.map((part, index) => <Fragment key={index}>
    {index > 0 && <mark className="matrix-role">{role}</mark>}{part}
  </Fragment>);
}

function MatrixTable({ columns, children, className = "" }) {
  return <div className="matrix-table-wrap"><table className={className || undefined}>
    {columns && <thead><tr>{columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>}
    <tbody>{children}</tbody>
  </table></div>;
}

function TermCard({ title, entries, plain = false }) {
  return <section className="card matrix-term-card">
    <div className="ch"><h3>{title}</h3></div>
    <MatrixTable>{entries.map(([name, tone, description]) => <tr key={name}>
      <th scope="row">{plain ? name : <Badge tone={tone}>{name}</Badge>}</th>
      <td>{plain ? tone : description}</td>
    </tr>)}</MatrixTable>
  </section>;
}

export default function EscmatrixPage() {
  const [active, setActive] = useState("events");
  return (
    <div className="screen active superintendent-matrix">
      <ScreenHeader
        title="Escalation Matrix"
        sub="Notification times, SLA auto-escalation, severity and authority"
      />
      <div className="tabs" role="tablist" aria-label="Escalation matrix">
        {tabs.map(([id, title]) => <button key={id} id={`matrix-tab-${id}`} type="button" role="tab"
          className={`tb${active === id ? " active" : ""}`} aria-selected={active === id}
          aria-controls="matrix-panel" onClick={() => setActive(id)}>{title}</button>)}
      </div>
      <div id="matrix-panel" role="tabpanel" aria-labelledby={`matrix-tab-${active}`}>
        {active === "events" && <>
          <Alert>Who must be told, by when, and who it goes to next if nobody acts. Rows mentioning <mark className="matrix-role">{role}</mark> involve you.</Alert>
          <MatrixTable className="matrix-rules" columns={["Event", "Severity", "Immediate Notification", "Escalation Level 1", "Escalation Level 2", "Final / External"]}>
            {escalationEvents.map(([event, severity, ...cells]) => <tr key={event}>
              <th scope="row">{event}</th>
              <td><Badge tone={/[45]/.test(severity) ? "red" : /3/.test(severity) ? "gold" : "blue"}>{severity}</Badge></td>
              {cells.map((cell, index) => <td key={index}><Highlight text={cell} /></td>)}
            </tr>)}
          </MatrixTable>
        </>}
        {active === "sla" && <>
          <Alert icon="fa-robot">DexCentral sends a reminder at 75% of each step&apos;s SLA and auto-escalates to the next level up when the SLA is breached. Highlighted rows are steps you own or receive.</Alert>
          <MatrixTable className="matrix-rules" columns={["Workflow", "Step", "Owner", "SLA", "Reminder", "On Breach", "Still Not Actioned"]}>
            {slaRows.map(({ id, name, step, owner, timing, first, next }) => <tr key={id} className={owner === roleCode || first === roleCode ? "matrix-owned" : undefined}>
              <td>{name}</td><td>{step}</td><td>{roleLabels[owner] || owner}</td><td>{timing}</td>
              <td>At 75% of SLA → {roleLabels[owner] || owner}</td>
              <td><Badge tone="gold">→ {roleLabels[first] || first}</Badge></td>
              <td>{next ? `+50% more → ${roleLabels[next] || next}` : "—"}</td>
            </tr>)}
          </MatrixTable>
        </>}
        {active === "severity" && <MatrixTable className="matrix-rules" columns={["Severity", "People", "Environment", "Asset / Cost", "Reputation / Regulatory", "Report Within"]}>
          {severityLevels.map(([severity, ...values]) => <tr key={severity}>
            <td><Badge tone={values.at(-1)}>{severity}</Badge></td>
            {values.slice(0, -1).map((value, index) => <td key={index}>{value}</td>)}
          </tr>)}
        </MatrixTable>}
        {active === "authority" && <MatrixTable className="matrix-rules" columns={["Decision", "L1 Safety Asst.", "L2 Fleet Safety Off.", "L3 Supt. / Coordinators", "L4 Safety / QHSE Mgr", "L5 DPA", "L6 MD"]}>
          {approvalAuthority.map(([decision, ...values]) => <tr key={decision}>
            <th scope="row">{decision}</th>
            {values.map((value, index) => <td key={index} className={index === 2 ? "matrix-level" : undefined}>
              {value === "—" ? <span className="muted">—</span> : value}</td>)}
          </tr>)}
        </MatrixTable>}
        {active === "terms" && <>
          <Alert icon="fa-book">These words mean the same thing on every DexCentral portal. <strong>Close Out</strong> is done by the person who did the work. <strong>Close</strong> is done by the owner or assigner after verification. Nothing is Closed without verification.</Alert>
          <div className="matrix-terms-pair">
            <TermCard title="Record statuses" entries={terms.status} />
            <TermCard title="Task statuses" entries={terms.task} />
          </div>
          <TermCard title="Escalation statuses" entries={terms.esc} />
          <TermCard title="Actions (button names)" entries={terms.actions} plain />
        </>}
      </div>
    </div>
  );
}
