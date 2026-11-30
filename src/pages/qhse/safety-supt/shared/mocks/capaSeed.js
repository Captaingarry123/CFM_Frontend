export const historicalCapa = {
  id: "CAPA-2026-020", source: "NCR-046", vessel: "MV Crystal Bay", rootCause: "Inspection schedule gap",
  action: "Monthly equipment checklist", owner: "C. Officer", due: "Apr 28", status: "Overdue",
};

export const capaSeed = [
  {
    id: "CAPA-2026-019", idx: 3, vessel: "MV Sea Venture", title: "Paint snap-back zones, mooring toolbox talk",
    data: { act: "Paint snap-back zones, mooring toolbox talk", owner: "Master", severity: "Minor" },
  },
  {
    id: "CAPA-2026-017", idx: 4, vessel: "MT Pacific Star", title: "Gas detector calibration routine",
    data: { act: "Monthly gas detector calibration check", owner: "Chief Officer", severity: "Major" },
  },
].map((record) => ({
  ...record, wf: "WF-CAPA", by: "FSO", status: "In Progress", created: "28 Apr",
  hist: [["FSO", "Created & submitted", "28 Apr, 08:10"]],
}));
