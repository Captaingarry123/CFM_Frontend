import { escalationStorageKey, useEscalationStore } from "./escalationService";
import { money, spendData } from "./spendService";
import { workflowEntryForms, workflowOpenRecords } from "../workflowReference";

const approved = 850000;
const qhseLines = [
  ["Q-AUD", "Audits & certification", 40000, 22000], ["Q-VET", "Vetting & inspections", 35000, 18000], ["Q-PSC", "PSC readiness", 25000, 9000],
  ["Q-ENV", "Environmental compliance & verification", 45000, 30000], ["Q-SYS", "QMS & document control", 20000, 6000],
];
const nextRoles = { FRL: "FIN", BTU: "DPA", SB: "SM", NCRR: "QM", DOC: "QM" };

export function workflowEntryBudget(native) {
  const { lines, ledger } = spendData(native);
  const recorded = ledger.some(({ type }) => type === "RELEASE");
  const released = recorded ? ledger.filter(({ type }) => type === "RELEASE").reduce((sum, { amt }) => sum + Number(amt), 0) : 425000;
  const qhse = qhseLines.map(([id, description, initialAllocation, paid]) => {
    const movements = ledger.filter((entry) => entry.line === id);
    const hasReference = movements.some(({ ref }) => /^ALC-2026-00[6-9]$|^ALC-2026-010$/.test(ref));
    const allocated = (hasReference ? 0 : initialAllocation) + movements.reduce((sum, { type, amt }) =>
      sum + (["ALLOCATE", "TOPUP", "TRANSFER_IN"].includes(type) ? Number(amt) : ["UNALLOCATE", "TRANSFER_OUT"].includes(type) ? -Number(amt) : 0), 0);
    const spent = hasReference ? movements.filter(({ type }) => type === "PAY").reduce((sum, { amt }) => sum + Number(amt), 0) : paid;
    const committed = movements.reduce((sum, { type, amt, release }) => sum + (type === "COMMIT" ? Number(amt) : type === "PAY" ? -Number(release || 0) : 0), 0)
      + (hasReference ? 0 : id === "Q-AUD" ? 5000 : id === "Q-ENV" ? 8000 : 0);
    return { id, description, allocated, available: allocated - spent - committed };
  });
  const unallocated = released - [...lines, ...qhse].reduce((sum, entry) => sum + entry.allocated, 0);
  return { lines, qhse, ledger, unallocated, unreleased: approved - released };
}

export function workflowEntryForm(formId, budget) {
  const form = workflowEntryForms[formId];
  const available = formId === "f-alloc" ? [...budget.lines, ...budget.qhse] : budget.lines;
  const options = available.map(({ id, description, available }) => `${id} — ${description} (available ${money(available)})`);
  return { ...form, sections: form.sections.map((section) => ({
    ...section, fields: section.fields.map((field) => field.k === "line" ? { ...field, o: options }
      : field.k === "from_line" ? { ...field, o: ["— (top-up from pool)", ...options] } : field),
  })) };
}

export function saveWorkflowEntry(formId, action, values, fields) {
  const store = useEscalationStore.getState();
  store.refresh();
  const { native } = useEscalationStore.getState();
  const budget = workflowEntryBudget(native);
  const form = workflowEntryForms[formId];
  const alloc = formId === "f-alloc";
  const topUp = formId === "f-btu-req";
  const release = formId === "f-frl-req";
  const draft = action === "draft";
  const line = values.line?.split(" — ")[0];
  const from = values.from_line?.split(" — ")[0];
  const transfer = topUp && values.kind?.startsWith("Transfer");
  const amt = Number(values.amt);
  const holder = line?.startsWith("Q-") ? "QM" : "SM";
  const title = alloc ? `Allocate ${money(amt)} to ${line || "budget line"}`
    : topUp ? `${transfer ? "Transfer" : "Top-up"} ${money(amt)} → ${line || "budget line"}`
      : release ? `${values.tranche || "Fund release"} — ${money(amt)}` : values.title || values.desc || form.title;
  if (!draft && (alloc || topUp || release)) {
    if (!(amt > 0 && Number.isFinite(amt))) throw new Error("Enter a positive amount.");
    if ((alloc || topUp) && !(alloc ? [...budget.lines, ...budget.qhse] : budget.lines).some(({ id }) => id === line)) {
      throw new Error("Select an available budget line.");
    }
    if (alloc && amt > budget.unallocated) throw new Error(`Only ${money(budget.unallocated)} is available in the unallocated pool.`);
    if (!alloc && !topUp && amt > budget.unreleased) throw new Error(`Only ${money(budget.unreleased)} is still unreleased.`);
    if (transfer) {
      const source = budget.lines.find(({ id }) => id === from);
      if (!source || from === line) throw new Error("Choose two different budget lines.");
      if (amt > source.available) throw new Error(`Only ${money(source.available)} is available on ${from}.`);
    }
  }
  const drafts = { ...native.ssuptWorkflowDrafts };
  if (draft) drafts[formId] = values;
  else delete drafts[formId];
  const minimum = { FRL: 3, ALC: 11, BTU: 4, SB: 15, NCRR: 8, DOC: 43 }[form.prefix];
  const sequence = Math.max(minimum, native.seq?.[form.prefix] || 0, ...[...native.recs, ...workflowOpenRecords]
    .filter(({ wf }) => wf === form.wf).map(({ id }) => Number(id.split("-").at(-1)) || 0)) + 1;
  const id = `${form.prefix}-2026-${String(sequence).padStart(3, "0")}`;
  const date = new Date().toLocaleString("en-GB");
  const recipient = alloc ? holder : nextRoles[form.prefix];
  const label = alloc ? "Funds allocated — holder to acknowledge"
    : `Submitted to ${{ FIN: "Finance", DPA: "DPA", SM: "Safety Manager", QM: "QHSE Manager" }[recipient]}`;
  const record = { id, wf: form.wf, idx: 1, by: "SUPT", vessel: values.vessel || "All", title, created: date, status: "In Progress",
    data: { ...values, entryForm: formId, ...(line && { line_id: line, holder_role: holder }),
      ...(transfer && { from_id: from }), ...(alloc && { allocated: amt }) },
    hist: [["SUPT", label, date]], subs: [{ by: "SUPT", step: form.title, action: label, date, vals: fields }],
  };
  const note = { ref: id, to: [recipient], text: label, time: date, read: [] };
  const movement = { n: Math.max(0, ...budget.ledger.map(({ n }) => n || 0)) + 1, date, line, ref: id, type: "ALLOCATE", amt,
    by: "SUPT", note: values.purpose };
  const next = draft ? native : { ...native, seq: { ...native.seq, [form.prefix]: sequence },
    recs: [record, ...native.recs], notes: [note, ...(native.notes || [])],
    ...(alloc && { ledger: [...budget.ledger, movement] }) };
  localStorage.setItem(escalationStorageKey, JSON.stringify({ ...next, ssuptWorkflowDrafts: drafts }));
  store.refresh();
  return draft ? "Draft saved" : `${id} — ${label}`;
}
