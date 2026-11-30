import { escalationStorageKey, roleLabel, useEscalationStore } from "./escalationService";

export const taskAssignees = {
  "Ahmad Hassan — Fleet Safety Officer (L2)": "FSO",
  "Maria Santos — Safety Assistant (L1)": "SA",
};
export const taskOpen = ({ status }) => !["Closed", "Rejected"].includes(status);
export const taskOwner = (task, step = task.idx) => [0, 3].includes(step) ? task.by : task.data.assignee_role;

export function saveTask(recordId, action, values, fields) {
  const store = useEscalationStore.getState();
  store.refresh();
  const { native } = useEscalationStore.getState();
  const previous = native.recs.find(({ id }) => id === recordId);
  const assignee = taskAssignees[values.who];
  const date = new Date().toLocaleString("en-GB");
  const drafts = { ...native.ssuptTaskDrafts };
  let next = native;
  let task;
  let label;
  let recipient;
  const required = (...keys) => {
    if (keys.some((key) => !String(values[key] || "").trim())) throw new Error("Complete the required fields.");
  };
  if (recordId && (previous?.wf !== "WF-TSK" || !taskOpen(previous) || taskOwner(previous) !== "SUPT")) {
    throw new Error("This task is no longer waiting for your action.");
  }
  if (action === "draft" && previous?.idx === 2) {
    drafts[recordId] = values;
    localStorage.setItem(escalationStorageKey, JSON.stringify({ ...native, ssuptTaskDrafts: drafts }));
    store.refresh();
    return "Task progress saved";
  }
  if (action === "assign" && (!previous || previous.idx === 0)) {
    required("who", "task", "due", "instr");
    if (!assignee) throw new Error("Select a team member.");
    const sequence = Math.max(88, native.seq?.TSK || 0, ...native.recs.filter(({ wf }) => wf === "WF-TSK")
      .map(({ id }) => Number(id.split("-").at(-1)) || 0)) + 1;
    const id = previous?.id || `TSK-2026-${String(sequence).padStart(3, "0")}`;
    if (!previous) next = { ...native, seq: { ...native.seq, TSK: sequence } };
    task = { ...previous, id, wf: "WF-TSK", idx: 1, status: "In Progress", by: "SUPT",
      created: previous?.created || date, title: values.task, vessel: values.vessel || "All",
      data: { ...previous?.data, ...values, desc: values.task, pri: values.pri || "Normal", assignee_role: assignee } };
    label = previous ? "Clarified & re-issued" : `Assigned to ${roleLabel(assignee)} — waiting for Acknowledge`;
    recipient = assignee;
  } else {
    const key = `${previous?.idx}:${action}`;
    const transition = {
      "1:return": [0, "Returned", "Clarification requested"],
      "1:acknowledge": [2, "In Progress", "Acknowledged"],
      "2:closeout": [3, "In Progress", "Closed Out — pending verification"],
      "3:return": [2, "Returned", "Reopened"],
      "3:close": [3, "Closed", "Verified & closed"],
    }[key];
    if (!transition) throw new Error("This action is no longer available.");
    if (action === "return") required("reason");
    if (action === "closeout") required("closeout", "done");
    const [idx, status, message] = transition;
    task = { ...previous, idx, status, data: { ...previous.data, ...values } };
    label = message;
    recipient = previous.idx === 3 ? previous.data.assignee_role : previous.by;
  }
  delete drafts[task.id];
  task.hist = [...(previous?.hist || []), ["SUPT", values.reason ? `${label} — ${values.reason}` : label, date]];
  task.subs = [...(previous?.subs || []), { by: "SUPT", date, action: label, step: "Task Assignment & Close-Out", vals: fields }];
  const note = { to: [recipient], ref: task.id, text: label, time: date, read: [] };
  localStorage.setItem(escalationStorageKey, JSON.stringify({
    ...next, recs: previous ? next.recs.map((record) => record.id === task.id ? task : record) : [task, ...next.recs],
    notes: [note, ...(next.notes || [])], ssuptTaskDrafts: drafts,
  }));
  store.refresh();
  return `${task.id} — ${label}`;
}
