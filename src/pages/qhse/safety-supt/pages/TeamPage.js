import { useEffect, useState } from "react";
import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import { escalationStorageKey, roleLabel, useEscalationStore } from "../shared/services/escalationService";
import { taskOpen, taskOwner } from "../shared/services/taskService";
import { RecordTrail } from "./EscalationPage";

const actions = [
  ["Clarify & Re-issue", "m-assign"], ["Acknowledge", "f-task-ack"],
  ["Close Out", "f-task-close"], ["Verify Close-Out", "f-task-verify"],
];
const stages = [
  ["Clarification Requested", "gold"], ["Assigned", "blue"], ["Acknowledged", "teal"],
  ["Closed Out · Pending Verification", "purple"],
];
const formatDue = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", timeZone: "UTC" });
};

function TaskTable({ rows, outgoing, onView, openForm }) {
  const columns = ["Task", "Title", ...(outgoing ? ["Assigned To"] : ["Related", "Assigned By"]), "Due", "Priority", "Status", "Action"];
  return (
    <section className="card task-table-card">
      <div className="ch">
        <h3><i className={`fa-solid ${outgoing ? "fa-user-plus" : "fa-inbox"} mr-1.5 text-[var(--brand)]`} aria-hidden="true" /> {outgoing ? "Tasks I assigned" : "Tasks assigned to me"}</h3>
        {outgoing && <button type="button" className="tbtn pri sm" onClick={() => openForm("m-assign")}><i className="fa-solid fa-plus" aria-hidden="true" /> Assign Task</button>}
      </div>
      <div className="tw"><table id={outgoing ? "tbl-tasks-assigned-by-me" : "tbl-tasks-assigned"}>
        <thead><tr>{columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
        <tbody>{rows.map((row) => {
          const { data, id, idx, status } = row;
          const [label, tone] = status === "Closed" ? ["Closed", "green"] : status === "Rejected" ? ["Rejected", "red"]
            : idx === 2 && status === "Returned" ? ["Reopened", "gold"] : stages[idx] || [status, "blue"];
          const action = taskOpen(row) && taskOwner(row) === "SUPT" && actions[idx];
          return <tr key={id}>
            <td><button className="lnk font-bold" type="button" onClick={() => onView(id)}>{id}</button></td>
            <td>{row.title}</td>
            {outgoing ? <td>{roleLabel(data.assignee_role)}</td> : <><td>{data.rel || "—"}</td><td>{roleLabel(row.by)}</td></>}
            <td>{formatDue(data.due)}</td>
            <td><span className={`b b-${{ Critical: "red", High: "gold" }[data.pri] || "blue"}`}>{data.pri || "Normal"}</span></td>
            <td><span className={`b b-${tone}`}>{label}</span></td>
            <td>{action ? <button type="button" className="tbtn pri sm" onClick={() => openForm(action[1], id)}>{action[0]}</button> : <span className="muted">—</span>}</td>
          </tr>;
        })}{rows.length === 0 && <tr><td colSpan={columns.length} className="muted !p-4 text-center">{outgoing ? "You have not assigned any tasks" : "No tasks assigned to you"}</td></tr>}</tbody>
      </table></div>
    </section>
  );
}

export default function TeamPage() {
  const { openForm } = useFormModal();
  const { sourceRecords, records, refresh } = useEscalationStore();
  const [viewed, setViewed] = useState(null);
  useEffect(() => {
    refresh();
    const sync = (event) => { if (!event.key || event.key === escalationStorageKey) refresh(); };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [refresh]);
  const tasks = sourceRecords.filter(({ wf }) => wf === "WF-TSK");
  const incoming = tasks.filter(({ data }) => data.assignee_role === "SUPT").sort((a, b) => taskOpen(b) - taskOpen(a));
  const outgoing = tasks.filter(({ by }) => by === "SUPT").sort((a, b) => taskOpen(b) - taskOpen(a));
  const count = (rows, idx) => rows.filter((row) => taskOpen(row) && row.idx === idx).length;
  const trail = tasks.find(({ id }) => id === viewed);
  return (
    <div className="screen active team-tasks">
      <ScreenHeader
        title="Tasks"
        sub="Assign → Acknowledge → Close Out → Verify & Close"
      >
        <button
          type="button"
          className="tbtn pri"
          onClick={() => openForm("m-assign")}
        >
          <i className="fa-solid fa-user-plus" aria-hidden="true" /> Assign Task
        </button>
      </ScreenHeader>
      <div className="kpi-row">
        {[
          ["To Acknowledge", count(incoming, 1), "Within 24h"],
          ["To Close Out", count(incoming, 2), "Acknowledged / Reopened", "gold"],
          ["To Verify & Close", count(outgoing, 3), "Closed Out by my team", "brand-light"],
          ["Assigned by me — open", outgoing.filter(taskOpen).length, "Fleet Safety Officer, Safety Assistant"],
        ].map(([label, value, detail, tone]) => <div className="kpi" key={label}>
          <div className="kl">{label}</div><div className="kv" style={tone ? { color: `var(--${tone})` } : undefined}>{value}</div><div className="kd">{detail}</div>
        </div>)}
      </div>
      <TaskTable rows={incoming} onView={setViewed} openForm={openForm} />
      <TaskTable rows={outgoing} outgoing onView={setViewed} openForm={openForm} />
      {trail && <RecordTrail entry={{ related: trail }} records={records} onClose={() => setViewed(null)}
        onEscalate={(id) => { setViewed(null); openForm("m-escalate", id); }} />}
    </div>
  );
}
