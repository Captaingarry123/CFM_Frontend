import { matrixWorkflows, roleLabels } from "../escalationMatrixReference";
import { workflowOpenRecords } from "../workflowReference";
import { escalationStorageKey, initialWorkflowDemo, useEscalationStore } from "./escalationService";
import { canReportInspection } from "./inspectionService";
import { canInvestigate } from "./incidentService";
import { activityForms, canScheduleActivity } from "./activityService";
import { spendData, spendOwner } from "./spendService";

export const inboxRole = "SUPT";
const portals = new Set(["SA", "FSO", "SUPT", "SM", "QM", "VC", "PSC", "ENV", "DPA", "VSO", "CREW",
  "MASTER", "CO", "CE", "2O", "3O", "2E", "3E", "ETO", "BSN", "ABOS", "OW", "CCK"]);
const flows = new Map(matrixWorkflows.map((workflow) => [workflow.id, workflow]));
export const workflowFor = (record) => flows.get(record.wf);
export const inboxRoleName = (code) => roleLabels[code] || code || "—";
export const inboxOpen = ({ status }) => !["Draft", "Closed", "Rejected"].includes(status);
const closed = ({ status }) => ["Closed", "Rejected"].includes(status);
const spend = ({ wf }) => ["WF-BUD", "WF-CLM"].includes(wf);
export const inboxStep = (record) => workflowFor(record)?.steps[record.idx];
export function inboxOwner(record) {
  const [role] = inboxStep(record) || [];
  const { by, data = {}, idx } = record;
  if (spend(record)) return idx === 2 ? data.holder_role || "SM" : spendOwner(record);
  if (["ASSIGNER", "REQUESTER", "SCHED"].includes(role)) return by;
  return ({
    ASSIGNEE: data.assignee_role, INVESTIGATOR: data.investigator_role || "SUPT", INSPECTOR: data.inspector_role || "SUPT",
    ESCTO: data.esc_to_role, HOLDER: data.holder_role, RAISER: data.raiser_role || by,
  })[role] || role;
}

function activeRecords(native) {
  return [...new Map([...workflowOpenRecords, ...spendData(native).records, ...native.recs].map((record) => [record.id, record])).values()]
    .filter((record) => workflowFor(record));
}

export const lastParticipation = (record) => (record.hist || []).findLast(([role]) => role === inboxRole);
export function inboxGroups(native) {
  const records = activeRecords(native);
  const open = records.filter(inboxOpen);
  const participated = (record) => record.by === inboxRole || Boolean(lastParticipation(record));
  return {
    mine: open.filter((record) => inboxOwner(record) === inboxRole),
    team: open.filter((record) => inboxOwner(record) !== inboxRole && portals.has(inboxOwner(record))),
    external: open.filter((record) => !portals.has(inboxOwner(record))),
    submitted: open.filter((record) => inboxOwner(record) !== inboxRole && participated(record)),
    completed: records.filter((record) => closed(record) && participated(record)),
    closedCount: records.filter(closed).length,
  };
}

export function inboxAction(record) {
  if (canInvestigate(record)) return "f-invrep-sub";
  if (canReportInspection(record)) return "f-insp";
  if (canScheduleActivity(record)) return activityForms[record.wf];
  const { wf, idx } = record;
  if (wf === "WF-RA" && idx === 3) return "f-ra-review";
  if (wf === "WF-ESC") return ["f-esc-resubmit", "f-esc-ack", "f-esc-resolve", "f-esc-confirm"][idx];
  if (wf === "WF-TSK") return ["m-assign", "f-task-ack", "f-task-close", "f-task-verify"][idx];
  if (spend(record) && idx <= 1) return idx === 0
    ? wf === "WF-CLM" ? "f-claim" : "f-bud-req"
    : wf === "WF-CLM" ? "f-clm" : "f-bud";
  return "f-act";
}

export function advanceInboxRecord(id, { simulated = false, remarks } = {}) {
  const store = useEscalationStore.getState();
  store.refresh();
  const { native } = useEscalationStore.getState();
  const all = activeRecords(native);
  const record = all.find((item) => item.id === id);
  const role = record && inboxOwner(record);
  if (!record || !role || !inboxOpen(record) || (simulated ? portals.has(role) : role !== inboxRole || inboxAction(record) !== "f-act")) {
    throw new Error("This workflow step is no longer available.");
  }
  const [ , step ] = inboxStep(record);
  const idxNext = record.idx + 1;
  const workflow = workflowFor(record);
  const date = new Date().toLocaleString("en-GB");
  const data = { ...record.data };
  const ledger = [...spendData(native).ledger];
  const movement = (type, amt, extra = {}) => ledger.push({ n: Math.max(0, ...ledger.map(({ n }) => n || 0)) + 1,
    date, type, amt, line: data.line_id, ref: id, by: role, note: step, ...extra });
  let idx = idxNext;
  if (spend(record) && record.idx === 4) {
    data.committed = Number(data.amt);
    movement("COMMIT", data.committed);
    if (record.wf === "WF-CLM") idx = 6;
  }
  if (record.wf === "WF-BUD" && record.idx === 5) data.po ||= `PO-2026-${id.split("-").at(-1)}`;
  if (record.wf === "WF-BUD" && record.idx === 7 && (Number(data.amt) <= 15000 || role === "DPA")) idx = 9;
  if ((record.wf === "WF-BUD" && record.idx === 9) || (record.wf === "WF-CLM" && record.idx === 6)) {
    data.paid = Number(data.pay_amt || data.inv_amt || data.amt);
    data.pay_ref ||= `PAY-2026-${id.split("-").at(-1)}`;
    movement("PAY", data.paid, { release: Number(data.committed || 0) });
  }
  if (record.wf === "WF-FRL" && record.idx === 1) {
    if (!ledger.some(({ type }) => type === "RELEASE")) {
      movement("RELEASE", 212500, { ref: "FRL-2026-001", date: "06 Jan, 11:00" });
      movement("RELEASE", 212500, { ref: "FRL-2026-002", date: "02 Apr, 10:30" });
    }
    data.released = Number(data.amt);
    data.fin_ref ||= `FIN-REL-${id.split("-").at(-1)}`;
    movement("RELEASE", data.released);
  }
  while (workflow.steps[idx]?.[0] === "SYS") idx += 1;
  const stepClosed = idx >= workflow.steps.length;
  const label = `${simulated ? "(demo) " : ""}${step.split(" — ")[0]} — completed`;
  const updated = { ...record, data, idx, status: stepClosed ? "Closed" : "In Progress",
    hist: [...(record.hist || []), [role, remarks?.trim() ? `${label} · ${remarks.trim()}` : label, date]],
  };
  const recs = new Map(native.recs.map((item) => [item.id, item]));
  if (spend(record)) spendData(native).records.forEach((item) => recs.set(item.id, item));
  recs.set(id, updated);
  localStorage.setItem(escalationStorageKey, JSON.stringify({ ...native, recs: [...recs.values()], ledger }));
  store.refresh();
  return `${id} — ${stepClosed ? "Closed" : `Now with ${inboxRoleName(inboxOwner(updated))}`}`;
}

export function resetInboxDemo() {
  localStorage.setItem(escalationStorageKey, JSON.stringify(initialWorkflowDemo()));
  useEscalationStore.getState().refresh();
}
