import { escalationStorageKey, useEscalationStore } from "./escalationService";

export const inspectionPlan = { vessel: "MV Crystal Bay", type: "Pre-PSC Safety Readiness", date: "2026-05-01", port: "Singapore" };
export const canReportInspection = (record) => record?.wf === "WF-INSP" && [1, 2].includes(record.idx)
  && !["Closed", "Rejected"].includes(record.status) && (record.data?.inspector_role || "SUPT") === "SUPT";

export function saveInspection(id, action, values, fields) {
  const store = useEscalationStore.getState();
  store.refresh();
  const { native } = useEscalationStore.getState();
  const record = native.recs.find((item) => item.id === id);
  if (!canReportInspection(record)) throw new Error("This inspection is no longer assigned to you.");
  const drafts = { ...native.ssuptInspectionDrafts };
  if (action === "draft") {
    drafts[id] = values;
    localStorage.setItem(escalationStorageKey, JSON.stringify({ ...native, ssuptInspectionDrafts: drafts }));
    store.refresh();
    return "Inspection report draft saved";
  }
  if (!["vessel", "type", "date", "port", "rating"].every((key) => values[key]?.trim())) {
    throw new Error("Complete the required inspection fields.");
  }
  const findings = (values.findings || []).filter(([finding]) => finding?.trim());
  const date = new Date().toLocaleString("en-GB");
  const label = "Inspection report submitted — Master to respond to findings";
  const updated = { ...record, vessel: values.vessel, idx: 3, status: "In Progress",
    data: { ...record.data, ...values, findings },
    hist: [...(record.hist || []), ["SUPT", label, date]],
    subs: [...(record.subs || []), { by: "SUPT", action: "Submit", form: "Vessel Safety Inspection Report", date,
      step: "Submit report & findings", vals: fields }],
  };
  delete drafts[id];
  const note = { to: ["MASTER"], ref: id, vessel: updated.vessel, text: label, time: date, read: [] };
  localStorage.setItem(escalationStorageKey, JSON.stringify({
    ...native, recs: native.recs.map((item) => item.id === id ? updated : item),
    ssuptInspectionDrafts: drafts, notes: [note, ...(native.notes || [])],
  }));
  store.refresh();
  return `${id} — ${label}`;
}
