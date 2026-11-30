const task = (number, by, assignee, title, rel, due, pri, idx, vessel) => ({
  id: `TSK-2026-${number}`, wf: "WF-TSK", title, by, idx, vessel, status: "In Progress", created: "28 Apr",
  data: { task: title, desc: title, assignee_role: assignee, rel, due, pri, instr: `See related record ${rel}`,
    ...(idx === 3 ? { closeout: "All 5 vessels' April drill records uploaded to the register" } : {}) },
  hist: [[by, "Assign task with due date — Assigned", "28 Apr, 08:30"],
    ...(idx >= 2 ? [[assignee, "Acknowledge — Acknowledged", "28 Apr, 09:05"]] : []),
    ...(idx === 3 ? [[assignee, "Close Out — Closed Out", "28 Apr, 16:40"]] : [])],
});

const seed = [
  task("084", "SM", "SUPT", "Pre-PSC safety inspection — MV Crystal Bay", "INSP-091", "2026-05-01", "Critical", 2, "MV Crystal Bay"),
  task("085", "SUPT", "FSO", "Enclosed space focus inspection — MT Global Horizon", "INSP-090", "2026-05-28", "High", 1, "MT Global Horizon"),
  task("086", "SM", "SA", "Chase SB-2026-014 acknowledgements (2 vessels)", "SB-2026-014", "2026-04-30", "Normal", 2, "All"),
  task("087", "SM", "SA", "Upload April drill records to register", "April 2026", "2026-05-03", "Normal", 3, "All"),
  task("088", "FSO", "SA", "File April PPE issue logs from MT Pacific Star", "PPE log", "2026-05-05", "Normal", 1, "MT Pacific Star"),
  task("080", "QM", "VC", "Update Shell & BP approval status for all tankers", "Oil major approvals", "2026-05-08", "High", 1, "All"),
  task("081", "QM", "PSC", "Fire-safety focus briefing pack for Tokyo MOU arrivals", "PSC-2026-057", "2026-04-30", "High", 2, "All"),
  task("082", "QM", "ENV", "SEEMP Part III corrective plan — MV Crystal Bay", "EMR-2026-118", "2026-05-10", "High", 3, "MV Crystal Bay"),
];

export function withTaskSeed(native) {
  if (native.seq?.TSK != null || native.recs.some(({ wf }) => wf === "WF-TSK")) return native;
  return { ...native, seq: { ...native.seq, TSK: 88 }, recs: [...native.recs, ...seed] };
}
