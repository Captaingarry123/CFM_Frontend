import { useState } from "react";
import { workflows, isMyStep } from "../../shared/workflows";
import EmptyTable from "./EmptyTable";
import KpiRow from "./KpiRow";
import { getWorkflowDemoRows } from "../../shared/mocks/db";
import { sanitizeSearchQuery } from "../../../shared/utils/search";

export { EmptyTable };

function iconForPanel(title = "") {
  const text = title.toLowerCase();
  if (text.includes("waiting")) return "fa-inbox";
  if (text.includes("submitted") || text.includes("acted")) return "fa-paper-plane";
  if (text.includes("portal")) return "fa-building";
  if (text.includes("completed")) return "fa-circle-check";
  if (text.includes("task")) return "fa-list-check";
  if (text.includes("workflow")) return "fa-diagram-project";
  if (text.includes("matrix")) return "fa-table-cells";
  return "fa-table-list";
}

function Panel({ title, columns, id }) {
  return (
    <section className="card mb-3">
      <div className="ch">
        <h3><i className={`fa-solid ${iconForPanel(title)} section-heading-icon`} aria-hidden="true" />{title}</h3>
      </div>
      <EmptyTable id={id} columns={columns} />
    </section>
  );
}

export function TableSwitcher({ items, label, searchable = false }) {
  const [active, setActive] = useState(0);
  const [query, setQuery] = useState("");
  const current = items[active];
  const panelId = `${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-panel`;
  return (
    <>
      <div className={searchable ? "flex flex-wrap items-center gap-2 mb-3" : undefined}>
      <div className={`table-switcher${searchable ? " inbox-table-switch order-last flex-none !mb-0 !gap-1 !p-1 max-[760px]:w-full" : ""}`} role="tablist" aria-label={label}>
        {items.map((item, index) => <button type="button" role="tab" aria-selected={index === active} aria-controls={panelId} className={`table-switch-tab${index === active ? " active" : ""}`} key={item.id} onClick={() => setActive(index)}>{item.title}</button>)}
      </div>
      {searchable && <div className="order-first flex min-w-[280px] flex-1 items-center gap-2"><label className="visually-hidden" htmlFor="live-inbox-search">Search live inbox</label><i className="fa-solid fa-magnifying-glass -mr-8 z-10 pointer-events-none text-[var(--text2)]" aria-hidden="true" /><input id="live-inbox-search" type="search" maxLength={120} autoComplete="off" className="fc w-full pl-8" value={query} onChange={(event) => setQuery(sanitizeSearchQuery(event.target.value))} placeholder="Search reference, vessel, subject…" /><button type="button" className="tbtn shrink-0 !px-2 !py-1.5 !text-[11px]" onClick={() => setQuery("")} disabled={!query}>Clear</button></div>}
      </div>
      <div id={panelId} role="tabpanel" aria-label={current.title}>
        {searchable ? <section className="card mb-3"><div className="ch"><h3><i className={`fa-solid ${iconForPanel(current.title)} section-heading-icon`} aria-hidden="true" />{current.title}</h3></div><EmptyTable id={current.id} columns={current.columns} searchQuery={query} /></section> : <Panel id={current.id} title={current.title} columns={current.columns} />}
      </div>
    </>
  );
}

export function InboxContent() {
  const items = [
    { id:"tbl-inbox-me", title:"Waiting on me", columns:["Ref","Record","Vessel","Workflow","My step","From","SLA","Action"] },
    { id:"tbl-inbox-progress", title:"Submitted / acted on by me", columns:["Ref","Record","Vessel","Workflow","My last action","Now","Action"] },
    { id:"tbl-inbox-external", title:"With other QHSE portals", columns:["Ref","Record","Now with","Status","Action"] },
    { id:"tbl-inbox-no-portal", title:"Waiting on roles without a portal", columns:["Ref","Record","Waiting on","Action"] },
    { id:"tbl-inbox-completed", title:"Completed — I took part", columns:["Ref","Record","Vessel","Workflow","Outcome","My last action","Action"] },
  ];
  return <><KpiRow items={[{label:"Waiting on me"},{label:"With other QHSE portals"},{label:"No portal (simulated)"},{label:"Closed by flow"}]} /><TableSwitcher items={items} label="Inbox tables" searchable /></>;
}

export function TasksContent() {
  const items = [
    { id:"tbl-tasks-assigned", title:"Tasks assigned to me", columns:["Task","Title","Related","Assigned By","Due","Priority","Status","Action"] },
    { id:"tbl-tasks-assigned-by-me", title:"Tasks I assigned", columns:["Task","Title","Assigned To","Due","Priority","Status","Action"] },
  ];
  return <><KpiRow items={[{label:"To Acknowledge"},{label:"To Close Out"},{label:"To Verify & Close"},{label:"Assigned by me — open"}]} /><TableSwitcher items={items} label="Task tables" /></>;
}
export function WorkflowsContent() {
  const [scope, setScope] = useState("mine");
  const [workflowId, setWorkflowId] = useState("WF-INC");
  const available = workflows.filter((w) => scope === "all" || w.steps.some(isMyStep));
  const workflow = available.find((w) => w.id === workflowId) || available[0];
  const records = workflow ? getWorkflowDemoRows(workflow.id) : [];

  return (
    <>
      <div className="workflow-controls">
        <div className="workflow-scope" role="group" aria-label="Filter workflows">
          <button type="button" className={`scope-button${scope === "mine" ? " active" : ""}`} aria-pressed={scope === "mine"} onClick={() => setScope("mine")}>Where I act</button>
          <button type="button" className={`scope-button${scope === "all" ? " active" : ""}`} aria-pressed={scope === "all"} onClick={() => setScope("all")}>All workflows</button>
        </div>
        <label className="workflow-picker-label" htmlFor="workflow-picker">Choose a workflow</label>
        <select id="workflow-picker" className="fc workflow-picker" value={workflow?.id || ""} onChange={(event) => setWorkflowId(event.target.value)}>
          {available.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
        <span className="workflow-count">{available.length} {scope === "mine" ? "workflows where you act" : "workflows"}</span>
      </div>
      {workflow && (
        <section className="card workflow-card">
          <div className="ch"><div><h3><i className="fa-solid fa-diagram-project section-heading-icon" aria-hidden="true" />{workflow.name}</h3><p className="workflow-intro">Follow each handoff and response target from report to close-out.</p></div><span className="workflow-step-count">{workflow.steps.length} steps</span></div>
          <div className="wf-flow">
            {workflow.steps.map((step, i) => (
              <article className={`wf-step${isMyStep(step) ? " you" : ""}`} key={`${workflow.id}-${i}`}>
                <div className="wf-step-heading"><span className="wn">{i + 1}</span><span className="wr">{step.role}</span></div>
                <div className="wa">{step.action}</div>
                <div className="ws">{step.sla}</div>
              </article>
            ))}
          </div>
          <div className="workflow-records-heading"><h4 className="subh">Live records in this workflow</h4><span>{records.length} records</span></div>
          <EmptyTable id={`workflow-${workflow.id}`} columns={["Ref", "Vessel", "Subject", "Current Step", "Waiting On", "SLA", "Progress"]} />
        </section>
      )}
    </>
  );
}
export function MatrixContent() {
  const tabs = [
    [
      "Event Escalation Matrix",
      [
        "Event",
        "Severity",
        "Immediate Notification",
        "Escalation Level 1",
        "Escalation Level 2",
        "Final / External",
      ],
    ],
    [
      "SLA Auto-Escalation",
      [
        "Workflow",
        "Step",
        "Owner",
        "SLA",
        "Reminder",
        "On Breach",
        "Still Not Actioned",
      ],
    ],
    [
      "Severity Classification",
      [
        "Severity",
        "People",
        "Environment",
        "Asset / Cost",
        "Reputation / Regulatory",
        "Report Within",
      ],
    ],
    [
      "Approval Authority",
      [
        "Decision",
        "L1 Safety Asst.",
        "L2 Fleet Safety Off.",
        "L3 Superintendent",
        "L4 Safety / QHSE Mgr",
        "L5 DPA",
        "L6 MD",
      ],
    ],
    ["Status & Terminology", ["Status / Action", "Description"]],
  ];
  const [active, setActive] = useState(0);
  return (
    <>
      <div className="tabs" role="tablist" aria-label="Escalation matrix">
        {tabs.map(([title], i) => (
          <button
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls="matrix-panel"
            key={title}
            className={`tb ${i === active ? "active" : ""}`}
            onClick={() => setActive(i)}
          >
            {title}
          </button>
        ))}
      </div>
      <div id="matrix-panel" role="tabpanel" aria-label={tabs[active][0]}>
        <EmptyTable id={`matrix-${active}`} columns={tabs[active][1]} />
      </div>
    </>
  );
}





