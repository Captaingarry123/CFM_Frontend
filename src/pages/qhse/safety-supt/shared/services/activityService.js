import { escalationStorageKey, useEscalationStore } from "./escalationService";

export const activityForms = { "WF-DRILL": "f-drill-sched", "WF-TBT": "f-tbt-sched" };
export const activityTypes = { "WF-DRILL": "Drill", "WF-TBT": "Toolbox Talk", "WF-MTG": "Safety Meeting" };
export const activityOpen = ({ status }) => !["Draft", "Closed", "Rejected"].includes(status);
export const activityWithVessel = (record) => activityOpen(record) && (record.wf === "WF-MTG" ? record.idx === 0 : [2, 3].includes(record.idx));
export const canScheduleActivity = (record) => Boolean(activityForms[record.wf]) && record.idx === 0 && record.by === "SUPT";

export function saveActivity(formId, id, action, values, fields) {
  const store = useEscalationStore.getState();
  store.refresh();
  const { native } = useEscalationStore.getState();
  const prior = native.recs.find((record) => record.id === id);
  const drill = formId === "f-drill-sched";
  const wf = drill ? "WF-DRILL" : "WF-TBT";
  const prefix = drill ? "DRL" : "TBT";
  if (id && (!prior || !canScheduleActivity(prior) || prior.wf !== wf)) throw new Error("This schedule is no longer editable.");
  const draft = action === "draft";
  const sequence = Math.max(drill ? 120 : 65, native.seq?.[prefix] || 0, ...native.recs.filter((record) => record.wf === wf)
    .map((record) => Number(record.id.split("-").at(-1)) || 0)) + Number(!prior);
  const ref = prior?.id || `${prefix}-2026-${String(sequence).padStart(3, "0")}`;
  const title = (drill ? values.drill && `${values.drill} drill` : values.topic) || "Untitled schedule";
  const date = new Date().toLocaleString("en-GB");
  const label = draft ? "Draft saved" : "Issued to vessel — Master to acknowledge";
  const record = { ...prior, id: ref, wf, idx: draft ? 0 : 2, by: "SUPT", title, vessel: values.vessel,
    created: prior?.created || date, status: draft ? "Draft" : "In Progress",
    data: { ...prior?.data, ...values, desc: title },
    hist: [...(prior?.hist || []), ["SUPT", draft ? label : "Scheduled activity", date],
      ...(!draft ? [["SYS", label, date]] : [])],
    subs: [...(prior?.subs || []), { by: "SUPT", action: label, date, step: "Schedule & issue", vals: fields }],
  };
  const note = { to: ["MASTER", "FSO", "SUPT", "SM"], ref, vessel: record.vessel,
    text: `${title} issued to ${record.vessel}`, time: date, read: [] };
  localStorage.setItem(escalationStorageKey, JSON.stringify({
    ...native, seq: { ...native.seq, [prefix]: sequence },
    recs: prior ? native.recs.map((item) => item.id === ref ? record : item) : [record, ...native.recs],
    notes: draft ? native.notes : [note, ...(native.notes || [])],
  }));
  store.refresh();
  return `${ref} — ${label}`;
}
