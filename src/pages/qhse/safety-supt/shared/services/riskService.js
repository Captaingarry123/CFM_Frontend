import { escalationStorageKey, useEscalationStore } from "./escalationService";

export const canReviewRisk = (record) => record?.wf === "WF-RA" && record.idx === 3
  && !["Closed", "Rejected"].includes(record.status);

function needsManager(data) {
  const score = String(data.scoreLabel || data.score || "");
  return /\b(high|extreme)\b/i.test(score) || Number(score.match(/\d+/)?.[0]) >= 12;
}

export function saveRiskReview(id, action, values, fields) {
  const store = useEscalationStore.getState();
  store.refresh();
  const { native } = useEscalationStore.getState();
  const record = native.recs.find((entry) => entry.id === id);
  if (!canReviewRisk(record)) throw new Error("This assessment is no longer awaiting technical review.");
  if (!["return", "approve"].includes(action)) throw new Error("Choose a review action.");
  const returning = action === "return";
  if (returning && !values.reason?.trim()) throw new Error("Enter a reason for returning the assessment.");
  if (!returning && !["Low", "Medium", "High"].includes(values.residual)) throw new Error("Select the agreed residual risk.");
  const manager = needsManager(record.data);
  const idx = returning ? 2 : manager ? 4 : 6;
  const label = returning ? "Returned to vessel" : manager ? "Recommended to Safety Manager" : "Approved — ready for publication";
  const date = new Date().toLocaleString("en-GB");
  const updated = { ...record, idx, status: returning ? "Returned" : "In Progress",
    data: { ...record.data, ...values },
    hist: [...(record.hist || []), ["SUPT", returning ? `${label} — ${values.reason}` : label, date]],
    subs: [...(record.subs || []), { by: "SUPT", action: label, date, step: "Technical review & recommend",
      form: "RA Technical Review", vals: fields }],
  };
  const note = { ref: id, to: returning ? [record.by, "FSO"] : [manager ? "SM" : "FSO"], text: label, time: date, read: [] };
  localStorage.setItem(escalationStorageKey, JSON.stringify({
    ...native, recs: native.recs.map((entry) => entry.id === id ? updated : entry), notes: [note, ...(native.notes || [])],
  }));
  store.refresh();
  return `${id} — ${label}`;
}
