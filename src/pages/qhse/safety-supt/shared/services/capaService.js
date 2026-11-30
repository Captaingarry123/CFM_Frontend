import { create } from "zustand";
import { escalationStorageKey } from "./escalationService";
import { escalationSeed } from "../mocks/escalationSeed";
import { capaSeed } from "../mocks/capaSeed";
import { withIncidentSeed } from "../mocks/incidentSeed";

function load() {
  try {
    const value = JSON.parse(localStorage.getItem(escalationStorageKey) || "null");
    if (Array.isArray(value?.recs)) {
      return withIncidentSeed(value.seq?.CAPA == null && !value.recs.some(({ wf }) => wf === "WF-CAPA")
        ? { ...value, seq: { ...value.seq, CAPA: 23 }, recs: [...value.recs, ...capaSeed] }
        : value);
    }
  } catch { /* Use the reference demo records. */ }
  return withIncidentSeed({ seq: { CAPA: 23, ESC: 24 }, recs: [...escalationSeed, ...capaSeed], notes: [], ledger: [] });
}

const ownerCodes = {
  Master: "MASTER", "Chief Officer": "CO", "Chief Engineer": "CE", "Vessel Safety Officer": "VSO",
  "Safety Superintendent": "SUPT", "Fleet Safety Officer": "FSO", "Technical Superintendent": "TECH",
};

export const useCapaStore = create((set) => ({
  native: load(),
  refresh: () => set({ native: load() }),
  saveCapa: (action, values) => {
    const state = load();
    if (action === "draft") {
      const native = { ...state, ssuptCapaDraft: values };
      localStorage.setItem(escalationStorageKey, JSON.stringify(native));
      set({ native });
      return "CAPA draft saved";
    }
    if (!ownerCodes[values.owner] || !["src", "vessel", "due", "rc", "act"].every((field) => values[field]?.trim())) {
      throw new Error("Complete the required CAPA fields.");
    }
    const sequence = Math.max(23, state.seq?.CAPA || 0, ...state.recs.filter(({ wf }) => wf === "WF-CAPA")
      .map(({ id }) => Number(id.split("-").at(-1)) || 0)) + 1;
    const id = `CAPA-2026-${String(sequence).padStart(3, "0")}`;
    const date = new Date().toLocaleString("en-GB");
    const record = {
      id, wf: "WF-CAPA", idx: 1, by: "SUPT", status: "In Progress", title: values.act, vessel: values.vessel,
      created: date, data: { ...values, desc: values.act, owner_role: ownerCodes[values.owner] },
      hist: [["SUPT", `Created & assigned to ${values.owner}`, date]],
      subs: [{ step: "Create CAPA", by: "SUPT", date, action: "Submit", form: "Create CAPA",
        vals: Object.entries(values).filter(([, value]) => value) }],
    };
    const note = { to: [ownerCodes[values.owner]], ref: id, text: `CAPA assigned to you: ${values.act}`, time: date, read: [] };
    const native = { ...state, recs: [record, ...state.recs], seq: { ...state.seq, CAPA: sequence },
      notes: [note, ...(state.notes || [])], ssuptCapaDraft: null };
    localStorage.setItem(escalationStorageKey, JSON.stringify(native));
    set({ native });
    return `${id} — Assigned to ${values.owner}`;
  },
}));
