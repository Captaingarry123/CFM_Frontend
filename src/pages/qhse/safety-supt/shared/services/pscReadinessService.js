import { escalationStorageKey, useEscalationStore } from "./escalationService";

export const historicalChecks = [
  { id: "PSCR-2026-011", vessel: "MT Pacific Star", port: "Singapore", mou: "Tokyo MOU", eta: "Apr 30", det: "None" },
  { id: "PSCR-2026-010", vessel: "MV Oceanic Pride", port: "Shanghai", mou: "Tokyo MOU", eta: "May 02", det: "Possible" },
];

export const readinessResult = (risk) => ({
  Yes: ["Detainable", "red"], Possible: ["Possible", "gold"], None: ["Ready", "green"],
}[risk] || ["Ready", "green"]);

export function saveReadiness(action, values) {
  const store = useEscalationStore.getState();
  store.refresh();
  const { native } = useEscalationStore.getState();
  const checks = native.ssuptReadinessChecks || [];
  const draft = native.ssuptReadinessDraft;
  if (action === "submit" && !["vessel", "port", "eta", "det"].every((key) => values[key]?.trim())) {
    throw new Error("Complete the required readiness fields.");
  }
  const sequence = Math.max(11, native.seq?.PSCR || 0) + Number(!draft);
  const id = draft?.id || `PSCR-2026-${String(sequence).padStart(3, "0")}`;
  const record = { ...values, id };
  localStorage.setItem(escalationStorageKey, JSON.stringify({
    ...native,
    seq: { ...native.seq, PSCR: sequence },
    ssuptReadinessDraft: action === "draft" ? record : null,
    ssuptReadinessChecks: action === "submit" ? [record, ...checks] : checks,
  }));
  store.refresh();
  return `${id} — ${action === "draft" ? "Draft saved" : "Readiness check submitted"}`;
}
