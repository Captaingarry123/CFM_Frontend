import { useState } from "react";
import { workflows, isMyStep, workflowMeta } from "../../shared/workflows";
import { forms } from "../../shared/forms";
import { useFormModal } from "../../stores/FormModalContext";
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
      <div className={searchable ? "flex flex-wrap items-center gap-2 mb-3 inbox-switcher-toolbar" : undefined}>
      <div className={`table-switcher${searchable ? " inbox-table-switch order-last flex-none !mb-0 !gap-1 !p-1 max-[760px]:w-full" : ""}`} role="tablist" aria-label={label}>
        {items.map((item, index) => <button type="button" role="tab" aria-selected={index === active} aria-controls={panelId} className={`table-switch-tab${index === active ? " active" : ""}`} key={item.id} onClick={() => setActive(index)}>{item.title}</button>)}
      </div>
      {searchable && <div className="order-first inbox-search flex min-w-[280px] flex-1 items-center gap-2"><label className="visually-hidden" htmlFor="live-inbox-search">Search live inbox</label><i className="fa-solid fa-magnifying-glass -mr-8 z-10 pointer-events-none text-[var(--text2)]" aria-hidden="true" /><input id="live-inbox-search" type="search" maxLength={120} autoComplete="off" className="fc w-full pl-8" value={query} onChange={(event) => setQuery(sanitizeSearchQuery(event.target.value))} placeholder="Search reference, vessel, subject…" /><button type="button" className="tbtn shrink-0 !px-2 !py-1.5 !text-[11px]" onClick={() => setQuery("")} disabled={!query}>Clear</button></div>}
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

const WORKFLOW_ORDER = [
  "WF-INC", "WF-NM", "WF-RA", "WF-INSP", "WF-CAPA", "WF-PTW", "WF-DRILL", "WF-TBT", "WF-MTG", "WF-EQ", "WF-BUD", "WF-OBS", "WF-PPE", "WF-CLM", "WF-BGT", "WF-FRL", "WF-ALC", "WF-BTU", "WF-BUL", "WF-TSK", "WF-TRN", "WF-ESC", "WF-NCRR", "WF-NCR", "WF-AUD", "WF-DOC", "WF-MR", "WF-VET", "WF-PSC", "WF-EMR", "WF-MRB",
];
const WORKFLOW_LABELS = {
  "WF-INC":"Incident", "WF-NM":"Near Miss", "WF-RA":"Risk Assessment", "WF-INSP":"Inspection", "WF-CAPA":"CAPA", "WF-PTW":"Permit to Work", "WF-DRILL":"Drill", "WF-TBT":"Toolbox Talk", "WF-MTG":"Safety Meeting", "WF-EQ":"Equipment Defect", "WF-BUD":"Spend", "WF-OBS":"Observation", "WF-PPE":"PPE Issue", "WF-CLM":"Claim", "WF-BGT":"Annual Budget", "WF-FRL":"Fund Release", "WF-ALC":"Allocation", "WF-BTU":"Top-up / Transfer", "WF-BUL":"Bulletin", "WF-TSK":"Task", "WF-TRN":"Training Gap", "WF-ESC":"Escalation", "WF-NCRR":"NCR Request", "WF-NCR":"NCR", "WF-AUD":"Internal Audit", "WF-DOC":"Document Change", "WF-MR":"Mgmt Review", "WF-VET":"Vetting", "WF-PSC":"PSC", "WF-EMR":"Emissions", "WF-MRB":"Record Books",
};

export function WorkflowsContent() {
  const { openForm } = useFormModal();
  const [scope, setScope] = useState("mine");
  const [workflowId, setWorkflowId] = useState("all");
  const available = [...workflows].sort((a, b) => WORKFLOW_ORDER.indexOf(a.id) - WORKFLOW_ORDER.indexOf(b.id));
  const scopedWorkflows = scope === "mine" ? available.filter((item) => item.steps.some(isMyStep)) : available;
  const visibleWorkflows = workflowId === "all" ? scopedWorkflows : available.filter((item) => item.id === workflowId);

  return (
    <>
      <div className="workflow-controls" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
        <div className="workflow-scope" role="group" aria-label="Filter workflows" style={{ display: "inline-flex", width: "fit-content", flex: "0 0 auto" }}>
          <button type="button" className={`scope-button${scope === "mine" ? " active" : ""}`} aria-pressed={scope === "mine"} onClick={() => { setScope("mine"); setWorkflowId("all"); }}>Where I act</button>
          <button type="button" className={`scope-button${scope === "all" ? " active" : ""}`} aria-pressed={scope === "all"} onClick={() => { setScope("all"); setWorkflowId("all"); }}>All workflows</button>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", flex: "0 1 auto", minWidth: 0, marginLeft: "auto", gap: "10px" }}>
          <label className="workflow-picker-label" htmlFor="workflow-picker" style={{ position: "static", width: "auto", height: "auto", padding: 0, margin: 0, overflow: "visible", clip: "auto", whiteSpace: "nowrap", border: 0 }}>Choose a workflow</label>
          <select id="workflow-picker" className="fc workflow-picker" value={workflowId} onChange={(event) => setWorkflowId(event.target.value)} style={{ flex: "0 1 380px", width: "min(380px, 42vw)", minWidth: "220px", maxWidth: "380px" }}>
            <option value="all">All workflow tables</option>
            {available.map((item) => <option key={item.id} value={item.id}>{WORKFLOW_LABELS[item.id] || item.name}</option>)}
          </select>
        </div>
      </div>
      {!visibleWorkflows.length && <div className="al al-i"><i className="fa-solid fa-filter" aria-hidden="true" /><div>This workflow is outside “Where I act”. Choose “All workflows” to view it.</div></div>}
      {visibleWorkflows.map((workflow) => {
        const records = getWorkflowDemoRows(workflow.id);
        return <section className="card workflow-card" key={workflow.id}>
          <div className="ch"><div><h3><i className="fa-solid fa-diagram-project section-heading-icon" aria-hidden="true" />{workflow.name}</h3><p className="workflow-intro"><strong>Trigger:</strong> {workflowMeta[workflow.id]?.trigger || "Follow the workflow when the listed event or request occurs."}</p></div><div className="flex items-center gap-2"><span className="workflow-step-count">{workflow.steps.length} steps</span>{workflowMeta[workflow.id]?.formId && forms[workflowMeta[workflow.id].formId] && !workflowMeta[workflow.id].vesselEntry && <button type="button" className="tbtn pri" onClick={() => openForm(workflowMeta[workflow.id].formId)}><i className="fa-solid fa-plus" aria-hidden="true" /> Start</button>}{workflowMeta[workflow.id]?.vesselEntry && <span className="b b-gray"><i className="fa-solid fa-ship" aria-hidden="true" /> Started by the vessel</span>}</div></div>
          <div className="wf-flow" style={{ display: "grid", gridTemplateColumns: `repeat(${workflow.steps.length}, minmax(0, 1fr))`, alignItems: "stretch", gap: "12px", overflow: "hidden", padding: "4px 0 6px", scrollbarWidth: "none", msOverflowStyle: "none" }}>
            {workflow.steps.map((step, i) => <div key={`${workflow.id}-${i}`} style={{ position: "relative", minWidth: 0 }}>
              <article className={`wf-step${isMyStep(step) ? " you" : ""}`} style={{ width: "100%", minWidth: 0, height: "100%" }}>
                <div className="wf-step-heading"><span className="wn">{i + 1}</span><span className="wr">{step.role}</span></div>
                <div className="wa">{step.action}</div>
                <div className="ws">{step.sla}</div>
              </article>
              {i < workflow.steps.length - 1 && <div className="wf-arr" aria-hidden="true" style={{ position: "absolute", right: "-10px", top: "50%", transform: "translateY(-50%)", zIndex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text2)", background: "var(--card)", borderRadius: "50%", width: "18px", height: "18px" }}><i className="fa-solid fa-chevron-right" /></div>}
            </div>)}
          </div>
          {workflowMeta[workflow.id]?.note && <div className="al al-w mt-3"><i className="fa-solid fa-code-branch" aria-hidden="true" /><div>{workflowMeta[workflow.id].note}</div></div>}
          <div className="workflow-records-heading"><h4 className="subh">Live records in this workflow</h4><span>{records.length} records</span></div>
          <EmptyTable id={`workflow-${workflow.id}`} pageSize={4} columns={["Ref", "Vessel", "Subject", "Current Step", "Waiting On", "SLA", "Progress", "Action"]} />
        </section>;
      })}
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
  const [showMoreInformation, setShowMoreInformation] = useState(false);
  return (
    <>
      <div className="flex justify-end more-info-toggle">
        <button type="button" className="tbtn" aria-label={showMoreInformation ? "Hide more information" : "Show more information"} title={showMoreInformation ? "Hide more information" : "Show more information"} aria-expanded={showMoreInformation} onClick={() => setShowMoreInformation((visible) => !visible)}>
          <i className={`fa-solid ${showMoreInformation ? "fa-chevron-up" : "fa-chevron-down"}`} aria-hidden="true" />
        </button>
      </div>
      {showMoreInformation && <div className="al al-i mb-4"><i className="fa-solid fa-circle-info" aria-hidden="true" /><div>Use the matrix to identify who must be notified, by when, and who receives an item next if it is not actioned. DexCentral sends a reminder at 75% of a step’s SLA and auto-escalates to the next level when the SLA is breached. Severity, approval authority and status definitions are shown in the corresponding tabs.</div></div>}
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




