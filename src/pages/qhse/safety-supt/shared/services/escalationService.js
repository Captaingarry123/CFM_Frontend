import { create } from "zustand";
import { useDemoDataStore } from "../../stores/DemoDataContext";
import { escalationSeed } from "../mocks/escalationSeed";
import { capaSeed } from "../mocks/capaSeed";
import { withIncidentSeed } from "../mocks/incidentSeed";
import { withTaskSeed } from "../mocks/taskSeed";
import { withRiskSeed } from "../mocks/riskSeed";
import { withActivitySeed } from "../mocks/activitySeed";
import { workflows } from "../workflows";

export const escalationStorageKey = "dexcentral_qhse_v4";
const legacyKey = "dexcentral-ssupt-escalations-v1";
const referenceNotes = [
  { to: ["MASTER", "SUPT", "SM"], ref: "DRL-2026-119", text: "Drill scheduled for MV Crystal Bay: Man Overboard drill — due 2026-04-30", time: "27 Apr, 09:00", read: [] },
  { to: ["MASTER", "SUPT", "SM"], ref: "TBT-2026-065", text: "Toolbox Talk scheduled for MT Global Horizon: Enclosed space — atmosphere testing — due 2026-04-30", time: "27 Apr, 11:30", read: [] },
  { to: ["FSO", "SUPT", "SM"], ref: "DRL-2026-115", text: "Overdue: MT Global Horizon has not reported the Enclosed Space Rescue drill due 22 Feb", time: "28 Apr, 07:00", read: [] },
  { to: ["SUPT"], ref: "ESC-2026-022", text: "AUTO-ESCALATION from Fleet Safety Officer: SLA breached — RA-010", time: "28 Apr, 06:00", read: [] },
  { to: ["SUPT"], ref: "ESC-2026-023", text: "AUTO-ESCALATION: DRL-2026-115 drill not reported (due 22 Feb)", time: "28 Apr, 06:00", read: [] },
];
function withReferenceNotes(native) {
  if (native.ssuptReferenceNotesLoaded) return native;
  const notes = native.notes || [];
  return { ...native, ssuptReferenceNotesLoaded: true, notes: [...notes, ...referenceNotes.filter((reference) =>
    !notes.some(({ ref, text }) => ref === reference.ref && text === reference.text))] };
}
export const initialWorkflowDemo = () => withActivitySeed(withRiskSeed(withTaskSeed(withIncidentSeed({
  seq: { ESC: 24, CAPA: 23 }, notes: [], ledger: [], recs: [...escalationSeed, ...capaSeed],
}))));
export const me = "Safety Superintendent";
const manager = "Safety Manager";
const roles = {
  SYS: "DexCentral (auto)", MASTER: "Master", FSO: "Fleet Safety Officer", SUPT: me, SM: manager,
  SA: "Safety Assistant", QM: "QHSE Manager", TECH: "Technical Superintendent", CRW: "Crewing Superintendent",
  PSC: "PSC Coordinator", ENV: "Env. Compliance Officer", VC: "Vetting Coordinator", DPA: "DPA",
  HR: "HR Director", MD: "MD Director", VSO: "Vessel Safety Officer", CREW: "Crew Member",
  CO: "Chief Officer", CE: "Chief Engineer", BSN: "Bosun", ABOS: "AB / OS", CCK: "Chief Cook",
};
export const roleLabel = (role) => roles[role] || role;
const roleCode = (label) => Object.keys(roles).find((code) => roles[code] === label) || label;
const supervisors = {
  Master: me, "Fleet Safety Officer": me, [me]: manager, [manager]: "DPA",
  "Safety Assistant": "Fleet Safety Officer", "QHSE Manager": "DPA", DPA: "MD Director",
};
export const escalationSteps = ["f-esc-resubmit", "f-esc-ack", "f-esc-resolve", "f-esc-confirm"];
export const escalationActions = ["Resubmit / Withdraw", "Acknowledge", "Resolve", "Confirm"];
function fromNative(record) {
  const { data = {}, hist = [], idx } = record;
  const status = record.status === "Closed" ? "Closed" : record.status === "Rejected" || data.withdrawn ? "Withdrawn"
    : ["Returned", "Escalated", record.status === "Returned" ? "Reopened" : "Acknowledged", "Resolved · Pending Confirmation"][idx];
  return { ...data, id: record.id, step: idx, subj: data.subj || record.title, vessel: record.vessel, status,
    to: roleLabel(data.esc_to_role) || data.to, raiser: roleLabel(data.raiser_role || record.by), submittedBy: roleLabel(record.by),
    chain: (data.chain || []).map(roleLabel), created: record.created, subs: record.subs || [],
    history: hist.map(([role, action, date]) => ({ role: roleLabel(role), action, date })) };
}

function toNative(record, previous) {
  const { id, step, vessel, status, chain, to, raiser, submittedBy, history, created, subs, ...details } = record;
  return {
    ...previous, id, wf: "WF-ESC", idx: step, title: details.subj, vessel: vessel || "All",
    created: created || previous?.created || history[0]?.date,
    by: previous?.by || (details.auto ? "SYS" : roleCode(submittedBy || raiser)),
    status: status === "Closed" ? "Closed" : status === "Withdrawn" ? "Rejected"
      : ["Returned", "Reopened"].includes(status) ? "Returned" : "In Progress",
    data: { ...previous?.data, ...details, to, esc_to_role: roleCode(to), raiser_role: roleCode(raiser),
      chain: chain.map(roleCode), withdrawn: status === "Withdrawn" },
    hist: history.map(({ role, action, date }) => [roleCode(role), action, date]), subs: subs || previous?.subs || [],
  };
}

function load() {
  let native;
  try { native = JSON.parse(localStorage.getItem(escalationStorageKey) || "null"); } catch { /* Use demo data. */ }
  if (!Array.isArray(native?.recs)) {
    native = { seq: { ESC: 24, CAPA: 23 }, notes: [], ledger: [], recs: [...escalationSeed, ...capaSeed] };
    try {
      const legacy = JSON.parse(localStorage.getItem(legacyKey) || "null");
      if (Array.isArray(legacy?.records)) {
        const previous = new Map(native.recs.map((item) => [item.id, item]));
        native.recs = [...legacy.records.map((record) => toNative(record, previous.get(record.id))),
          ...native.recs.filter((item) => !legacy.records.some(({ id }) => id === item.id))];
        native.ssuptEscalationDraft = legacy.draft;
      }
    } catch { /* Use demo data. */ }
  }
  native = withReferenceNotes(withActivitySeed(withRiskSeed(withTaskSeed(withIncidentSeed(native)))));
  return {
    native, sourceRecords: native.recs.filter(({ wf }) => wf !== "WF-ESC"),
    records: native.recs.filter(({ wf }) => wf === "WF-ESC").map(fromNative), draft: native.ssuptEscalationDraft || null,
  };
}

export const isOpen = ({ status }) => !["Closed", "Withdrawn"].includes(status);
export const owner = (record) => isOpen(record) ? ([0, 3].includes(record.step) ? record.raiser : record.to) : null;
const event = (action, role = me) => ({ role, action, date: new Date().toLocaleString("en-GB") });
const notification = (record, recipient, text, time) => ({
  to: [roleCode(recipient)], ref: record.id, text, time, read: [],
});
const nextId = (records, seq) => `ESC-2026-${String(Math.max(24, seq || 0, ...records.map(({ id }) => Number(id.split("-").at(-1)) || 0)) + 1).padStart(3, "0")}`;
const needed = (value, message) => {
  if (!String(value || "").trim()) throw new Error(message);
};

export const useEscalationStore = create((set) => {
  const save = (data) => {
    const { native, records, sourceRecords, draft } = data;
    const previous = new Map(native.recs.map((item) => [item.id, item]));
    const updated = new Map([...records.map((item) => toNative(item, previous.get(item.id))), ...sourceRecords]
      .map((item) => [item.id, item]));
    const recs = [...records.filter(({ id }) => !previous.has(id)).map(({ id }) => updated.get(id)),
      ...native.recs.map((item) => updated.get(item.id) || item)];
    const sequence = Math.max(native.seq?.ESC || 24, ...records.map(({ id }) => Number(id.split("-").at(-1)) || 0));
    const next = { ...native, recs, seq: { ...native.seq, ESC: sequence }, ssuptEscalationDraft: draft };
    localStorage.setItem(escalationStorageKey, JSON.stringify(next));
    set({ ...data, native: next });
  };
  return {
    ...load(),
    refresh: () => set(load()),
    readNotifications: () => {
      const { native } = load();
      const notes = (native.notes || []).map((note) => note.to?.includes("SUPT") && !note.read?.includes("SUPT")
        ? { ...note, read: [...(note.read || []), "SUPT"] } : note);
      localStorage.setItem(escalationStorageKey, JSON.stringify({ ...native, notes }));
      set(load());
    },
    raise: (action, values) => {
      const state = load();
      if (action === "draft") { save({ ...state, draft: values }); return "Escalation draft saved"; }
      for (const field of ["to", "why", "pri", "subj", "details"]) needed(values[field], "Complete the required fields.");
      const id = nextId(state.records, state.native.seq?.ESC);
      const entry = event(`Raised to ${values.to} — ${values.why}`);
      const fields = [["Escalate to", values.to], ["Reason", values.why], ["Priority", values.pri], ["Related record", values.rel],
        ["Vessel", values.vessel], ["Decision needed by", values.need_by], ["Subject", values.subj], ["Details & decision needed", values.details]];
      const record = { ...values, id, raiser: me, step: 1, chain: [], status: "Escalated", history: [entry],
        subs: [{ step: "Raise escalation", by: "SUPT", date: entry.date, action: "Escalate", form: "Raise Escalation",
          vals: fields.filter(([, value]) => value) }] };
      const notes = [notification(record, values.to, `Escalation from ${me}: ${values.subj}`, entry.date), ...(state.native.notes || [])];
      save({ ...state, native: { ...state.native, notes }, records: [record, ...state.records], draft: null });
      return `${id} — Escalated to ${values.to}`;
    },
    act: (id, formId, action, values) => {
      const state = load();
      const record = state.records.find((item) => item.id === id);
      if (!record || owner(record) !== me || escalationSteps[record.step] !== formId) throw new Error("This escalation is no longer waiting for this action.");
      const { step } = record;
      const reason = values.reason?.trim();
      if (["return", "escalate", "reject"].includes(action)) needed(reason, "Enter a reason for this action.");
      let change;
      let note;
      if (step === 1 && action === "acknowledge") {
        change = { step: 2, status: "Acknowledged", plan_by: values.plan_by, ack_note: values.ack_note };
        note = ["Acknowledged", values.plan_by, values.ack_note].filter(Boolean).join(" — ");
      } else if (step === 2 && action === "approve") {
        needed(values.decision, "Choose a decision.");
        needed(values.resolution, "Enter the action taken.");
        change = { step: record.auto ? 4 : 3, status: record.auto ? "Closed" : "Resolved · Pending Confirmation",
          decision: values.decision, resolution: values.resolution, follow_ref: values.follow_ref, evidence: values.evidence };
        note = `Resolved — ${values.decision}: ${values.resolution}`;
      } else if ([1, 2, 3].includes(step) && action === "return") {
        change = { step: step === 3 ? 2 : 0, status: step === 3 ? "Reopened" : "Returned", last_reason: reason };
        note = `${change.status} — ${reason}`;
      } else if ([1, 2].includes(step) && action === "escalate") {
        const to = supervisors[record.to] || "DPA";
        change = { to, chain: [...record.chain, record.to], step: 1, status: "Escalated", last_reason: reason };
        note = `Escalated further to ${to} — ${reason}`;
      } else if (step === 0 && action === "send") {
        needed(values.more, "Enter the additional information.");
        change = { step: 1, status: "Escalated", more: values.more };
        note = `Resubmitted — ${values.more}`;
      } else if (step === 0 && action === "reject") {
        change = { step: 4, status: "Withdrawn" };
        note = `Withdrawn — ${reason}`;
      } else if (step === 3 && action === "close") {
        change = { step: 4, status: "Closed" };
        note = "Resolution confirmed — Closed";
      }
      if (!change) throw new Error("This action is unavailable for the current step.");
      const entry = event(note);
      const labels = { plan_by: "Planned decision by", ack_note: "Note to raiser", decision: "Decision", resolution: "Action taken",
        follow_ref: "Follow-up record", evidence: "Evidence", reason: "Reason / note", more: "Additional information" };
      const vals = Object.entries(values).filter(([key, value]) => labels[key] && value).map(([key, value]) => [labels[key], value]);
      const actionLabel = {
        acknowledge: "Acknowledge", approve: "Resolve", escalate: "Escalate further",
        return: step === 3 ? "Reopen" : "Return to raiser", send: "Resubmit", reject: "Withdraw", close: "Close",
      }[action];
      const form = ["Returned Escalation", "Acknowledge Escalation", "Resolve Escalation", "Confirm Escalation Resolution"][step];
      const subs = [...record.subs, { step: escalationActions[step], by: "SUPT", date: entry.date, action: actionLabel, form, vals }];
      const updated = { ...record, ...change, subs, history: [...record.history, entry] };
      const recipient = action === "approve" ? record.raiser : owner(updated);
      const notes = recipient && recipient !== me
        ? [notification(updated, recipient, `${note}: ${updated.subj}`, entry.date), ...(state.native.notes || [])] : state.native.notes;
      save({ ...state, native: { ...state.native, notes }, records: state.records.map((item) => item.id === id ? updated : item) });
      return `${id} — ${change.status}`;
    },
    checkSla: () => {
      const state = load();
      const demo = useDemoDataStore.getState();
      const records = [...state.records];
      const updates = [];
      let nativeCount = 0;
      const sourceRecords = state.sourceRecords.map((source) => {
        const { data = {}, idx, wf } = source;
        const step = workflows.find(({ id }) => id === wf)?.steps[idx];
        const role = roleLabel(data.inspector_role || data.investigator_role || data.assignee_role) || step?.role;
        const due = data.due || (["Master", "Chief Officer", "Vessel Safety Officer", "Chief Engineer"].includes(role) ? data.plan_date : "");
        const to = supervisors[role];
        if (!step || !to || ["Closed", "Rejected"].includes(source.status) || !/^\d{4}-\d{2}-\d{2}$/.test(due) ||
          due >= "2026-04-28" || data.esc_idx === idx) return source;
        const id = nextId(records, state.native.seq?.ESC);
        const action = step.action.split(" — ")[0];
        const note = `SLA breached — auto-escalated to ${to} (${id})`;
        records.unshift({ id, rel: source.id, raiser: role, to, auto: true, step: 1, chain: [], pri: "High",
          status: "Escalated", vessel: source.vessel, why: "SLA breached — no response",
          subj: `SLA breached — ${source.id}: ${action} (due ${due})`,
          details: `${role} has not completed "${action}" by ${due}.`, history: [event(note, "DexCentral (auto)")] });
        nativeCount++;
        return { ...source, data: { ...data, esc_idx: idx },
          hist: [...(source.hist || []), ["SYS", note, records[0].history[0].date]] };
      });
      for (const table of ["tbl-inbox-me", "tbl-tasks-assigned"]) {
        demo.rowsFor(table).forEach((row, index) => {
          const rel = row.Ref || row.Task;
          const due = row.Due || row.SLA;
          const step = row["My step"] || row.Status || "Review";
          const date = /^(\d{4}-\d{2}-\d{2}|\d{1,2} [A-Za-z]{3,9} \d{4})$/.test(due || "") ? Date.parse(due) : NaN;
          if (!rel || sourceRecords.some(({ id }) => id === rel) || !Number.isFinite(date) || date >= Date.UTC(2026, 3, 28) ||
            /complete|closed/i.test(row.Status || "") ||
            records.some((item) => item.auto && item.rel === rel && (!item.sourceStep || item.sourceStep === step))) return;
          const id = nextId(records, state.native.seq?.ESC);
          const note = `SLA breached — auto-escalated to ${manager} (${id})`;
          records.unshift({ id, rel, raiser: me, to: manager, auto: true, pri: "High", step: 1, chain: [],
            status: "Escalated", sourceStep: step, vessel: row.Vessel || "All", why: "SLA breached — no response",
            subj: `SLA breached — ${rel}: ${step} (due ${due})`,
            details: `${me} has not completed ${step} by ${due}.`, history: [event(note, "DexCentral (auto)")] });
          updates.push({ table, index, history: [...(row["SLA history"] || []), note] });
        });
      }
      if (nativeCount || updates.length) {
        save({ ...state, records, sourceRecords });
        updates.forEach(({ table, index, history }) => demo.updateRow(table, index, { "SLA history": history }));
      }
      return nativeCount + updates.length;
    },
  };
});
