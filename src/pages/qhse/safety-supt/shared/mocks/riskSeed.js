function risk(id, idx, vessel, title, score, scoreLabel, matrix, by = "VSO") {
  return { id, wf: "WF-RA", idx, vessel, title, by, status: "In Progress", created: "28 Apr",
    data: { task: title, desc: title, score, scoreLabel, matrix },
    hist: [[by, "Created & submitted", "28 Apr, 08:10"]] };
}

export const riskSeed = [
  risk("RA-008", 3, "MT Global Horizon", "Hot work — cargo pump room", "Medium (6–11)", "Medium 10", "2 × 5"),
  risk("RA-006", 4, "MV Crystal Bay", "Working at height — painting", "High (12–19)", "High 12", "3 × 4"),
  { ...risk("RA-010", 2, "MV Sea Venture", "Anchor windlass overhaul", "High (12–19)"),
    data: { task: "Anchor windlass overhaul", desc: "Anchor windlass overhaul", score: "High (12–19)", esc_idx: 2 } },
  { ...risk("RA-011", 1, "MV Pacific Voyager", "Cargo hold entry — tank top inspection", "High (12–19)", undefined, undefined, "CO"),
    hist: [["CO", "Prepare RA / JSA — submitted from the vessel (MV Pacific Voyager)", "27 Apr, 18:20"]] },
];

export function withRiskSeed(native) {
  if (native.seq?.RA != null) return native;
  const existing = new Set(native.recs.map(({ id }) => id));
  return { ...native, seq: { ...native.seq, RA: 11 }, recs: [...native.recs, ...riskSeed.filter(({ id }) => !existing.has(id))] };
}
