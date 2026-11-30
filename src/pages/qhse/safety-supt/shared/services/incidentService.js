import { escalationStorageKey, useEscalationStore } from "./escalationService";

export const canInvestigate = (record) => record?.wf === "WF-INC" && record.idx === 3
  && !["Closed", "Rejected"].includes(record.status) && (record.data?.investigator_role || "SUPT") === "SUPT";

export function saveInvestigation(recordId, action, values, submittedFields) {
  const store = useEscalationStore.getState();
  store.refresh();
  const { native } = useEscalationStore.getState();
  const record = native.recs.find(({ id }) => id === recordId);
  if (!canInvestigate(record)) throw new Error("This investigation is no longer assigned to you.");

  const drafts = { ...native.ssuptInvestigationDrafts };
  if (action === "draft") {
    drafts[recordId] = values;
    localStorage.setItem(escalationStorageKey, JSON.stringify({ ...native, ssuptInvestigationDrafts: drafts }));
    store.refresh();
    return "Investigation report draft saved";
  }
  if (!values.inc || !values.m || !values.rc?.trim()) {
    throw new Error("Select an incident and method, and enter the root cause statement.");
  }
  delete drafts[recordId];
  const date = new Date().toLocaleString("en-GB");
  const updated = {
    ...record, idx: 4, status: "In Progress",
    data: { ...record.data, ...values },
    hist: [...(record.hist || []), ["SUPT", "Submitted investigation report → Safety Manager", date]],
    subs: [...(record.subs || []), {
      step: "Investigate — RCA, witnesses, evidence", by: "SUPT", date, action: "Submit", form: "Investigation Report",
      vals: submittedFields,
    }],
  };
  const note = { to: ["SM"], ref: recordId, text: "Investigation report ready for approval", time: date, read: [] };
  localStorage.setItem(escalationStorageKey, JSON.stringify({
    ...native, recs: native.recs.map((item) => item.id === recordId ? updated : item),
    notes: [note, ...(native.notes || [])], ssuptInvestigationDrafts: drafts,
  }));
  store.refresh();
  return `${recordId} — Sent to Safety Manager for approval`;
}
