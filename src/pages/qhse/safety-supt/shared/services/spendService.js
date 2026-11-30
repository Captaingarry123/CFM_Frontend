import { SAFETY_LEDGER_SEED, SAFETY_SPEND_SEED } from "../../../fleet-safety-officer/shared/mocks/budgetSeed";
import { escalationStorageKey, roleLabel, useEscalationStore } from "./escalationService";

export const safetyLines = [
  ["S-LSA", "LSA / FFA equipment & servicing", 150000],
  ["S-PPE", "PPE & consumables", 70000],
  ["S-TRN", "Safety training & drills", 90000],
  ["S-INS", "Inspections & audit travel", 50000],
  ["S-EMG", "Emergency response & contingency", 50000],
];
export const spendOpen = ({ status }) => !["Closed", "Rejected", "Draft"].includes(status);
const amount = (value) => Number(String(value ?? "").replace(/[$,\s]/g, ""));
export const money = (value) => `$${(amount(value) || 0).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
export const spendRole = (role) => ({ FIN: "Finance", SYS: "DexCentral (auto)", MD: "MD Director" }[role] || roleLabel(role));
const ranks = { SUPT: 2, SM: 3, QM: 3, DPA: 4, MD: 5 };
const approvers = [[5000, "SUPT"], [15000, "SM"], [50000, "DPA"], [Infinity, "MD"]];
const gate = (record) => {
  const index = approvers.findIndex(([limit, role]) => (ranks[role] > (ranks[record.by] || 1)) && amount(record.data.amt) <= limit);
  return index < 0 ? 4 : index + 1;
};
export function spendOwner(record, step = record.idx) {
  if (step === 0) return record.by;
  if (step < 5) return approvers[step - 1][1];
  if (record.wf === "WF-CLM") return step === 5 ? "DPA" : "FIN";
  return ({ 5: "FIN", 6: record.by, 7: approvers[gate(record) - 1][1], 8: "DPA", 9: "FIN" })[step];
}
export function spendStatus(record) {
  if (["Draft", "Returned", "Closed", "Rejected"].includes(record.status)) return record.status;
  if (record.idx <= 4) return record.wf === "WF-CLM" ? "Approve claim" : "Approve";
  return (record.wf === "WF-CLM"
    ? { 5: "Co-sign payment voucher", 6: "Settle claim" }
    : { 5: "Release purchase order", 6: "Confirm receipt, upload invoice & prepare payment voucher",
      7: "Authorise payment voucher", 8: "Co-sign payment voucher", 9: "Pay invoice" })[record.idx];
}

const isSpend = ({ wf }) => ["WF-BUD", "WF-CLM"].includes(wf);
const inSafety = (id) => safetyLines.some(([line]) => line === id);
const referenceRequests = SAFETY_SPEND_SEED.map(({ lineId, amt, ...record }) => ({
  ...record, created: record.hist[0]?.[2],
  data: { ...record.data, line_id: lineId, item: record.title, amt, div: "S", holder_role: "SM" },
}));
export function spendData(native) {
  const stored = native.recs.filter(isSpend);
  const records = (native.seq?.BUD != null || stored.length ? stored : referenceRequests)
    .filter((record) => inSafety(record.data.line_id) || record.status === "Draft");
  const ledger = native.ledger?.some(({ line }) => inSafety(line))
    ? native.ledger : [...(native.ledger || []), ...SAFETY_LEDGER_SEED];
  const lines = safetyLines.map(([id, description, plan]) => {
    let allocated = 0;
    let committed = 0;
    let spent = 0;
    const movements = ledger.filter(({ line }) => line === id).map((entry) => {
      const value = amount(entry.amt);
      if (["ALLOCATE", "TOPUP", "TRANSFER_IN"].includes(entry.type)) allocated += value;
      if (["UNALLOCATE", "TRANSFER_OUT"].includes(entry.type)) allocated -= value;
      if (entry.type === "COMMIT") committed += value;
      if (entry.type === "PAY") {
        spent += value;
        committed -= amount(entry.release);
      }
      return { ...entry, available: allocated - committed - spent };
    });
    return { id, description, plan, allocated, committed, spent, available: allocated - committed - spent, movements };
  });
  return { lines, records, ledger };
}
export function saveSpend(formId, recordId, action, values, fields) {
  const store = useEscalationStore.getState();
  store.refresh();
  const { native } = useEscalationStore.getState();
  const { lines, records, ledger } = spendData(native);
  const existing = records.find(({ id }) => id === recordId);
  const requestForm = ["f-bud-req", "f-claim"].includes(formId);
  const claim = formId === "f-claim" || existing?.wf === "WF-CLM";
  const prefix = claim ? "CLM" : "BUD";
  const date = new Date().toLocaleString("en-GB");
  const seq = { ...native.seq };
  const nextId = (key, minimum) => {
    seq[key] = Math.max(minimum, seq[key] || 0) + 1;
    return `${key}-2026-${String(seq[key]).padStart(3, "0")}`;
  };
  let record;
  let message;
  let movement;
  if (requestForm) {
    if (recordId && (!existing || existing.by !== "SUPT" || existing.idx !== 0)) throw new Error("This request can no longer be edited.");
    const line = lines.find(({ id }) => id === values.line?.split(" — ")[0]);
    const value = amount(values.amt);
    const draft = action === "draft";
    if (!draft) {
      if (!line) throw new Error("Select a Safety Division budget line.");
      if (!(value > 0 && Number.isFinite(value))) throw new Error("Enter a positive amount.");
      if (!claim && value > line.available) throw new Error(`${money(value)} exceeds ${money(line.available)} available on ${line.id}.`);
      if (claim && !(amount(values.pay_amt) > 0 && amount(values.pay_amt) <= value)) throw new Error("The settlement must be positive and cannot exceed the amount paid.");
    }
    const { acct_no, ...safeValues } = values;
    record = { ...existing, id: existing?.id || nextId(prefix, Math.max(claim ? 12 : 62,
      ...records.filter(({ id }) => id.startsWith(prefix + "-")).map(({ id }) => Number(id.split("-").at(-1)) || 0))),
      wf: claim ? "WF-CLM" : "WF-BUD", by: "SUPT", title: values.item || "Untitled request", vessel: values.vessel,
      status: draft ? "Draft" : "In Progress", created: existing?.created || date,
      data: { ...existing?.data, ...safeValues, line_id: line?.id, div: "S", holder_role: "SM",
        ...(acct_no && { acct_last4: acct_no.slice(-4) }),
        ...(claim && { over_bal: line && value > line.available }) } };
    record.idx = draft ? 0 : gate(record);
    if (claim && !draft && !record.data.pv_no) record.data.pv_no = nextId("PV", 201);
    message = draft ? "Draft saved" : `Submitted to ${spendRole(spendOwner(record))}`;
  } else {
    if (!existing || !spendOpen(existing) || spendOwner(existing) !== "SUPT" || existing.by === "SUPT") {
      throw new Error("This request is no longer waiting for your approval.");
    }
    const { idx, data } = existing;
    if (idx !== 1 || !["approve", "return", "reject"].includes(action)) throw new Error("This decision is no longer available.");
    if (action !== "approve" && !values.reason?.trim()) throw new Error("Enter a reason for the audit trail.");
    const value = amount(data.amt);
    const line = lines.find(({ id }) => id === data.line_id);
    if (action === "approve" && !claim && value > line.available) throw new Error("The amount now exceeds the available line balance.");
    const coSign = claim && (data.over_bal || value > line.available);
    record = { ...existing, idx: action === "approve" ? (claim && !coSign ? 6 : 5) : 0,
      status: action === "approve" ? "In Progress" : action === "return" ? "Returned" : "Rejected",
      data: { ...data, ...values, ...(action === "approve" && { committed: value }) } };
    if (action === "approve") movement = { n: Math.max(0, ...ledger.map(({ n }) => n || 0)) + 1,
      date, type: "COMMIT", line: data.line_id, amt: value, ref: record.id, by: "SUPT", note: record.title };
    message = action === "approve" ? `Approved — ${money(value)} committed`
      : action === "return" ? "Returned to requester" : "Rejected";
  }
  record.hist = [...(existing?.hist || []), ["SUPT", values.reason ? `${message} — ${values.reason}` : message, date]];
  record.subs = [...(existing?.subs || []), { by: "SUPT", date, action: message, step: "Spend Approvals", vals: fields }];
  const saved = new Map(native.recs.map((entry) => [entry.id, entry]));
  records.forEach((entry) => saved.set(entry.id, entry));
  saved.set(record.id, record);
  const recipients = record.status === "Draft" ? [] : requestForm ? [spendOwner(record)]
    : action === "approve" ? [existing.by, spendOwner(record)] : [existing.by];
  const notes = recipients.length ? [{ ref: record.id, to: [...new Set(recipients)], text: message, time: date, read: [] },
    ...(native.notes || [])] : native.notes;
  localStorage.setItem(escalationStorageKey, JSON.stringify({
    ...native, seq, recs: [...saved.values()], ledger: movement ? [...ledger, movement] : ledger, notes,
  }));
  store.refresh();
  return `${record.id} — ${message}`;
}
