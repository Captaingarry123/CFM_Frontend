const incident = (id, idx, vessel, title, data, by = "MASTER") => ({
  id, wf: "WF-INC", idx, vessel, title, by, status: "In Progress", created: "28 Apr",
  data: { desc: title, ...data },
  hist: [[by, "Created & submitted", "28 Apr, 08:10"]],
});

export const incidentSeed = [
  {
    ...incident("INC-2026-044", 0, "MV Pacific Voyager", "Burn to hand from steam kettle in galley", {
      type: "Injury", sev: "2 Minor", loc: "Galley",
      desc: "Steam kettle lid lifted while the pressure was still up; scald to the back of the right hand. First aid given, cold water 20 min.",
    }, "CCK"),
    hist: [["CCK", "Reported from the vessel (MV Pacific Voyager) — waiting for the Master on board: Report incident", "28 Apr, 05:50"]],
  },
  incident("INC-2026-043", 1, "MV Sea Venture", "Finger caught in hatch cover cleat", { type: "Injury", sev: "2 Minor" }),
  incident("INC-2026-039", 3, "MT Global Horizon", "Lifeboat davit winch motor failure", {
    type: "Equipment", sev: "2 Minor", investigator_role: "SUPT",
  }),
];

export function withIncidentSeed(native) {
  if (native.seq?.INC != null || native.recs.some(({ wf }) => wf === "WF-INC")) return native;
  return { ...native, seq: { ...native.seq, INC: 44 }, recs: [...native.recs, ...incidentSeed] };
}
