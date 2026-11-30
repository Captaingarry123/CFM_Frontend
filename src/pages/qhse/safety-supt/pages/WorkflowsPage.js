import { Fragment, useEffect, useState } from "react";
import ScreenHeader from "../../shared/components/ScreenHeader";
import { useFormModal } from "../stores/FormModalContext";
import { forms } from "../shared/forms";
import { matrixWorkflows, roleLabels } from "../shared/escalationMatrixReference";
import { workflowEntryForms, workflowOpenRecords, workflowReference } from "../shared/workflowReference";
import { escalationStorageKey, useEscalationStore } from "../shared/services/escalationService";
import { spendData, spendOwner } from "../shared/services/spendService";
import "./WorkflowsPage.css";

const workflows = matrixWorkflows.map((workflow) => ({ ...workflow, ...workflowReference[workflow.id] }));
const mine = new Set(["SUPT", "ASSIGNER", "ASSIGNEE", "REQUESTER", "SCHED"]);
const columns = ["Ref", "Vessel", "Subject", "Current Step", "Waiting On", "SLA", "Progress"];
const roleName = (code) => roleLabels[code] || code || "—";
const open = ({ status }) => !["Closed", "Rejected", "Draft"].includes(status);

function recordOwner(record, role) {
  const { data = {}, by, idx, wf } = record;
  if (["ASSIGNER", "REQUESTER", "SCHED"].includes(role)) return by;
  if (["WF-BUD", "WF-CLM"].includes(wf)) {
    if (idx === 2) return data.holder_role || "SM";
    return spendOwner(record);
  }
  return {
    ASSIGNEE: data.assignee_role, INVESTIGATOR: data.investigator_role || "SUPT",
    INSPECTOR: data.inspector_role || "SUPT", ESCTO: data.esc_to_role,
    HOLDER: data.holder_role, RAISER: data.raiser_role || by,
  }[role] || role;
}

function Badge({ tone, children }) {
  return <span className={`b b-${tone}`}>{children}</span>;
}

function WorkflowCard({ workflow, records, openForm }) {
  const { id, name, icon, trigger, form, vesselOnly, steps, note, live, instances } = workflow;
  const storedRows = records.filter((record) => record.wf === id && open(record) && (live || record.data?.entryForm)).map((record) =>
    [record.id, record.vessel, record.title, record.idx, "", recordOwner(record, steps[record.idx]?.[0])]);
  const rows = live ? storedRows : [...storedRows, ...instances];
  return <section className="card wf-card">
    <div className="ch">
      <div><h3><i className={`fa-solid ${icon}`} aria-hidden="true" /> {name} <span className="muted">· {id}</span></h3>
        <div className="muted workflow-trigger">Trigger: {trigger}</div></div>
      {vesselOnly ? <Badge tone="gray"><i className="fa-solid fa-ship" aria-hidden="true" /> Started by the vessel</Badge>
        : (forms[form] || workflowEntryForms[form]) && <button className="tbtn pri" type="button" onClick={() => openForm(form)}>
          <i className="fa-solid fa-plus" aria-hidden="true" /> Start
        </button>}
    </div>
    <div className="wf-flow">
      {steps.map(([owner, action, sla], index) => <Fragment key={index}>
        {index > 0 && <span className="wf-arr" aria-hidden="true"><i className="fa-solid fa-chevron-right" /></span>}
        <div className={`wf-step${mine.has(owner) ? " you" : ""}`}>
          <div className="wn">{index + 1}</div>
          <div className="wr">{roleName(owner)} {mine.has(owner) && <span className="youtag">YOU</span>}</div>
          <div className="wa">{action}</div>
          <div className="ws"><i className="fa-regular fa-clock" aria-hidden="true" /> {sla}</div>
        </div>
      </Fragment>)}
    </div>
    {note && <div className="al al-w workflow-note"><i className="fa-solid fa-code-branch" aria-hidden="true" /><div>{note}</div></div>}
    <h4 className="subh">Live records in this workflow</h4>
    <div className="workflow-table-wrap"><table>
      <thead><tr>{columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
      <tbody>{rows.map(([ref, vessel, subject, index, due, current]) => {
        const step = steps[index];
        if (!step) return null;
        const owner = current || step[0];
        const late = Boolean(due?.startsWith("-"));
        const progress = Math.round(index / Math.max(1, steps.length - 1) * 100);
        return <tr key={ref}>
          <td><strong>{ref}</strong></td><td>{vessel}</td><td>{subject}</td>
          <td><Badge tone={owner === "SUPT" ? "brand" : "blue"}>Step {index + 1} · {step[1].split(/[—(,;]/)[0].trim()}</Badge></td>
          <td>{roleName(owner)} {owner === "SUPT" && <Badge tone="brand">You</Badge>}</td>
          <td>{due ? <Badge tone={late ? "red" : "green"}>{late ? `${due.slice(1)} overdue` : `${due} left`}</Badge> : "—"}</td>
          <td><div className="pb workflow-progress" role="progressbar" aria-label={`Progress for ${ref}`} aria-valuenow={progress}>
            <div className={`pf ${late ? "r" : "g"}`} style={{ width: `${progress}%` }} /></div></td>
        </tr>;
      })}{!rows.length && <tr><td className="muted workflow-empty" colSpan={columns.length}>No open records</td></tr>}</tbody>
    </table></div>
  </section>;
}

export default function WorkflowsPage() {
  const { openForm } = useFormModal();
  const { native, refresh } = useEscalationStore();
  const [filter, setFilter] = useState("mine");
  useEffect(() => {
    refresh();
    const sync = (event) => { if (!event.key || event.key === escalationStorageKey) refresh(); };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [refresh]);
  const records = [...new Map([...workflowOpenRecords, ...spendData(native).records, ...native.recs]
    .map((record) => [record.id, record])).values()];
  const filters = [["mine", "Where I act"], ["all", "All workflows"], ...workflows.map(({ id, short }) => [id, short])];
  const visible = workflows.filter(({ id, steps }) => filter === "all" || id === filter || (filter === "mine" && steps.some(([owner]) => mine.has(owner))));
  return (
    <div className="screen active safety-workflows">
      <ScreenHeader title="Safety Workflows" sub="Your steps are highlighted" />
      <div className="chips" role="group" aria-label="Filter workflows">
        {filters.map(([id, label]) => <button type="button" key={id} aria-pressed={filter === id}
          className={`chip${filter === id ? " active" : ""}`} onClick={() => setFilter(id)}>{label}</button>)}
      </div>
      {visible.map((workflow) => <WorkflowCard key={workflow.id} workflow={workflow} records={records} openForm={openForm} />)}
    </div>
  );
}
