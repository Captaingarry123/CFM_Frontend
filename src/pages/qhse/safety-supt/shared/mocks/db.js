const records = {
  "tbl-inc": [
    { ID:"INC-2026-043", Date:"28 Apr 2026", Vessel:"MV Sea Venture", Type:"Injury", Severity:"Minor", "Reported By":"Master", Description:"Crew member caught finger in hatch cover cleat", Status:"Investigation", Action:"Open" },
    { ID:"INC-2026-039", Date:"26 Apr 2026", Vessel:"MT Global Horizon", Type:"Equipment", Severity:"Moderate", "Reported By":"Master", Description:"Lifeboat davit winch motor failure", Status:"Under investigation", Action:"Review" },
  ],
  "tbl-capa": [
    { CAPA:"CAPA-2026-019", Source:"INC-2026-043", Vessel:"MV Sea Venture", "Root Cause":"Snap-back zones not clearly marked", "Corrective action":"Repaint zones and conduct mooring toolbox talk", Owner:"Master", Due:"12 May 2026", Status:"In progress", Action:"Review" },
    { CAPA:"CAPA-2026-017", Source:"INC-2026-039", Vessel:"MT Global Horizon", "Root Cause":"Calibration checks were not completed", "Corrective action":"Add monthly gas detector calibration check", Owner:"Chief Officer", Due:"08 May 2026", Status:"Verification", Action:"Open" },
  ],
  "tbl-eq": [
    { Equipment:"Lifeboat davit winch motor", Type:"LSA", Vessel:"MT Global Horizon", Qty:"1", "Last Service":"12 Feb 2026", "Next Service":"12 Aug 2026", Status:"Defect open", Action:"Review" },
    { Equipment:"Portable gas detector", Type:"FFA / safety equipment", Vessel:"MV Sea Venture", Qty:"2", "Last Service":"18 Mar 2026", "Next Service":"18 Sep 2026", Status:"Calibration due", Action:"Open" },
  ],
  "tbl-insp": [
    { ID:"INSP-091", Vessel:"MV Crystal Bay", Type:"Pre-PSC readiness", Inspector:"Safety Superintendent", Date:"01 May 2026", Port:"Singapore", Findings:"4", Major:"1", Status:"Planned", Action:"Open" },
    { ID:"INSP-086", Vessel:"MT Global Horizon", Type:"Quarterly safety", Inspector:"Fleet Safety Officer", Date:"30 Mar 2026", Port:"Fujairah", Findings:"6", Major:"1", Status:"Report submitted", Action:"Review" },
  ],
  "tbl-inv": [
    { Ref:"INC-2026-039", Incident:"Lifeboat davit winch motor failure", Vessel:"MT Global Horizon", Method:"Root cause analysis", "Root Cause":"Maintenance and defect escalation delay", Submitted:"26 Apr 2026", Status:"In progress", Action:"Continue" },
  ],
  "tbl-ra": [
    { "RA ID":"RA-010", Vessel:"MV Sea Venture", Task:"Anchor windlass overhaul", "L × S":"4 × 4", Score:"16 · High", Stage:"Technical review", Action:"Review" },
    { "RA ID":"RA-008", Vessel:"MT Global Horizon", Task:"Hot work — cargo pump room", "L × S":"3 × 3", Score:"9 · Medium", Stage:"Superintendent review", Action:"Open" },
  ],
  "tbl-psc": [
    { Ref:"PSC-2026-057", Vessel:"MV Crystal Bay", Port:"Singapore", MOU:"Tokyo MOU", ETA:"01 May 2026", Result:"Readiness check due", Action:"Open" },
    { Ref:"PSC-2026-054", Vessel:"MV Crystal Bay", Port:"Singapore", MOU:"Tokyo MOU", ETA:"18 Apr 2026", Result:"3 deficiencies · no detention", Action:"Review" },
  ],
  "tbl-activities": [
    { Ref:"DRL-2026-119", Type:"Drill", Vessel:"MV Crystal Bay", Activity:"Man Overboard drill", "Planned / held":"30 Apr 2026", "Scheduled by":"Fleet Safety Officer", "Current step":"Vessel report", With:"Master", Photos:"—", Action:"Open" },
    { Ref:"TBT-2026-065", Type:"Toolbox talk", Vessel:"MT Global Horizon", Activity:"Enclosed space atmosphere testing", "Planned / held":"30 Apr 2026", "Scheduled by":"Fleet Safety Officer", "Current step":"Vessel report", With:"Master", Photos:"—", Action:"Open" },
    { Ref:"DRL-2026-117", Type:"Drill", Vessel:"MV Oceanic Pride", Activity:"Man Overboard drill", "Planned / held":"22 Apr 2026", "Scheduled by":"Fleet Safety Officer", "Current step":"Office evaluation", With:"Safety Manager", Photos:"2", Action:"Review" },
  ],
  "tbl-esc": [
    { Ref:"ESC-2026-018", From:"Safety Manager", Subject:"Crystal Bay extinguisher service before arrival", Related:"PSC-2026-057", Priority:"Critical", Status:"Awaiting acknowledgement", With:"DPA", Action:"Acknowledge" },
    { Ref:"ESC-2026-022", From:"System alert", Subject:"RA-010 completeness check overdue", Related:"RA-010", Priority:"High", Status:"Open", With:"Safety Superintendent", Action:"Review" },
  ],
  "tbl-esc-raised": [
    { Ref:"ESC-2026-021", "Escalated to":"Safety Manager", Subject:"Support for Crystal Bay inspection", Related:"INSP-091", Priority:"Normal", Status:"Open", With:"Safety Manager", Action:"Follow up" },
  ],
  "tbl-bud": [
    { Ref:"BUD-2026-061", Item:"Portable gas detectors × 3", Line:"S-LSA", Vessel:"MV Sea Venture", Amount:"$3,900", "Requested by":"Fleet Safety Officer", Status:"Pending approval", With:"Safety Superintendent", Action:"Review" },
    { Ref:"BUD-2026-060", Item:"PPE replenishment — fleet", Line:"S-PPE", Vessel:"Fleet", Amount:"$6,800", "Requested by":"Fleet Safety Officer", Status:"Pending approval", With:"Safety Manager", Action:"Open" },
    { Ref:"CLM-2026-012", Item:"Emergency extinguisher service", Line:"S-LSA", Vessel:"MV Crystal Bay", Amount:"$2,400", "Requested by":"Fleet Safety Officer", Status:"Claim submitted", With:"Safety Superintendent", Action:"Review" },
  ],
  "tbl-bud-lines": [
    { Line:"S-LSA", Description:"Life-saving appliances", Holder:"Safety Manager", "Annual plan":"$80,000", Allocated:"$80,000", Committed:"$28,000", Spent:"$61,000", Available:"-$9,000", Used:"111%", Action:"View" },
    { Line:"S-PPE", Description:"Personal protective equipment", Holder:"Safety Manager", "Annual plan":"$35,000", Allocated:"$35,000", Committed:"$6,800", Spent:"$24,000", Available:"$4,200", Used:"88%", Action:"View" },
    { Line:"S-TRN", Description:"Safety training", Holder:"Safety Manager", "Annual plan":"$50,000", Allocated:"$50,000", Committed:"—", Spent:"$38,000", Available:"$12,000", Used:"76%", Action:"View" },
  ],
  "tbl-reports": [
    { Report:"April Safety Summary", Type:"Fleet report", Period:"Apr 2026", "Generated on":"28 Apr 2026", Status:"Ready", Action:"Open" },
    { Report:"Q1 Inspection Review", Type:"Inspection", Period:"Jan–Mar 2026", "Generated on":"05 Apr 2026", Status:"Ready", Action:"Open" },
  ],
};

export const getDemoRows = (id) => records[id] || [];
export const demoCounts = {
  investigations: 2, inspections: 2, riskReviews: 2, spendApprovals: 2,
  teamLoad: 4, waitingOnMe: 2, otherPortals: 1, noPortal: 1, closed: 2,
  toAcknowledge: 1, toResolve: 1, raisedOpen: 1, autoEscalations: 1,
};

export function getWorkflowDemoRows(id) {
  const tableId = {
    "WF-INC":"tbl-inc", "WF-NM":"tbl-inc", "WF-RA":"tbl-ra", "WF-INSP":"tbl-insp",
    "WF-CAPA":"tbl-capa", "WF-ESC":"tbl-esc", "WF-DRILL":"tbl-activities", "WF-TBT":"tbl-activities",
    "WF-BUD":"tbl-bud", "WF-CLM":"tbl-bud",
  }[id];
  if (id === "WF-NM") return [{ Ref:"NM-2026-090", Vessel:"MV Sea Venture", Subject:"Pilot ladder secured to stanchion only", "Current Step":"Master review", "Waiting On":"Master", SLA:"48 hours", Progress:"In progress" }];
  if (!tableId) return [];
  const rows = records[tableId] || [];
  const filtered = id === "WF-TBT" ? rows.filter((row) => String(row.Type).toLowerCase().includes("toolbox"))
    : id === "WF-DRILL" ? rows.filter((row) => String(row.Type).toLowerCase() === "drill")
    : rows;
  return filtered.slice(0, 3).map((row) => ({
    Ref: row.ID || row.CAPA || row.Ref || row["RA ID"] || "—",
    Vessel: row.Vessel || "Fleet",
    Subject: row.Description || row.Incident || row.Equipment || row.Item || row.Task || row.Activity || row.Subject || "Safety workflow item",
    "Current Step": row.Status || row.Stage || "In progress",
    "Waiting On": row.Owner || row.With || row.Inspector || "Safety Superintendent",
    SLA: row.Due || row.ETA || "Within target",
    Progress: row.Status || "In progress",
  }));
}
records["tbl-inbox-me"] = [
  { Ref:"INC-2026-039", Record:"Lifeboat davit winch motor failure", Vessel:"MT Global Horizon", Workflow:"Incident investigation", "My step":"Investigation", From:"Fleet Safety Officer", SLA:"14 days", Action:"Continue" },
  { Ref:"RA-010", Record:"Anchor windlass overhaul", Vessel:"MV Sea Venture", Workflow:"Risk assessment", "My step":"Technical review", From:"Fleet Safety Officer", SLA:"24 hours", Action:"Review" },
];
records["tbl-inbox-progress"] = [
  { Ref:"INSP-091", Record:"Pre-PSC safety readiness", Vessel:"MV Crystal Bay", Workflow:"Vessel inspection", "My last action":"Assigned inspector", Now:"Inspection planned", Action:"Open" },
];
records["tbl-inbox-external"] = [
  { Ref:"PSC-2026-057", Record:"Singapore arrival readiness", "Now with":"PSC Coordinator", Status:"In progress", Action:"View" },
];
records["tbl-inbox-no-portal"] = [
  { Ref:"TSK-2026-087", Record:"Upload April drill records", "Waiting on":"Safety Assistant", Action:"Follow up" },
];
records["tbl-inbox-completed"] = [
  { Ref:"ESC-2026-016", Record:"Relief AB for Oceanic Pride", Vessel:"MV Oceanic Pride", Workflow:"Escalation", Outcome:"Resolution confirmed", "My last action":"Confirmed resolution", Action:"View" },
];
records["tbl-tasks-assigned"] = [
  { Task:"TSK-2026-084", Title:"Pre-PSC inspection — Crystal Bay", Related:"INSP-091", "Assigned By":"Safety Manager", Due:"01 May 2026", Priority:"Critical", Status:"Acknowledged", Action:"Open" },
  { Task:"TSK-2026-085", Title:"Enclosed space focus inspection", Related:"INSP-090", "Assigned By":"Safety Superintendent", Due:"28 May 2026", Priority:"High", Status:"Assigned", Action:"Open" },
];
records["tbl-tasks-assigned-by-me"] = [
  { Task:"TSK-2026-088", Title:"File April PPE issue logs", "Assigned To":"Safety Assistant", Due:"05 May 2026", Priority:"Normal", Status:"Open", Action:"Follow up" },
];

records["matrix-0"] = [
  { Event:"Fatality / life-threatening injury", Severity:"Critical", "Immediate Notification":"Immediate", "Escalation Level 1":"Master + DPA", "Escalation Level 2":"Safety Manager", "Final / External":"Flag / authorities as required" },
  { Event:"Major injury / high-potential near miss", Severity:"High", "Immediate Notification":"Within 1 hour", "Escalation Level 1":"Fleet Safety Officer", "Escalation Level 2":"Safety Superintendent", "Final / External":"Safety Manager" },
  { Event:"Equipment defect affecting safety", Severity:"Moderate", "Immediate Notification":"Within 4 hours", "Escalation Level 1":"Technical Superintendent", "Escalation Level 2":"Fleet Safety Officer", "Final / External":"Safety Manager if overdue" },
];
records["matrix-1"] = [
  { Workflow:"Incident investigation", Step:"Initial report", Owner:"Master", SLA:"2h serious / 24h", Reminder:"At 75%", "On Breach":"Fleet Safety Officer", "Still Not Actioned":"Safety Superintendent" },
  { Workflow:"Risk assessment", Step:"Technical review", Owner:"Safety Superintendent", SLA:"48h", Reminder:"At 75%", "On Breach":"Safety Manager", "Still Not Actioned":"DPA" },
  { Workflow:"Inspection findings", Step:"Vessel response", Owner:"Master", SLA:"14 days", Reminder:"3 days before due", "On Breach":"Fleet Safety Officer", "Still Not Actioned":"Safety Manager" },
];
records["matrix-2"] = [
  { Severity:"Critical", People:"Fatality / life-threatening", Environment:"Major pollution", "Asset / Cost":"Major loss / >$50k", "Reputation / Regulatory":"Detention / major breach", "Report Within":"Immediate" },
  { Severity:"High", People:"Serious injury / high potential", Environment:"Significant release", "Asset / Cost":"Major damage / $15k–$50k", "Reputation / Regulatory":"Reportable incident", "Report Within":"1 hour" },
  { Severity:"Moderate", People:"Medical treatment", Environment:"Contained release", "Asset / Cost":"Repairable / <$15k", "Reputation / Regulatory":"Internal reporting", "Report Within":"24 hours" },
];
records["matrix-3"] = [
  { Decision:"Technical review", "L1 Safety Asst.":"Prepare", "L2 Fleet Safety Off.":"Check", "L3 Superintendent":"Review", "L4 Safety / QHSE Mgr":"Approve", "L5 DPA":"Escalated", "L6 MD":"—" },
  { Decision:"Spend ≤ $5,000", "L1 Safety Asst.":"Prepare", "L2 Fleet Safety Off.":"Recommend", "L3 Superintendent":"Approve", "L4 Safety / QHSE Mgr":"Oversight", "L5 DPA":"—", "L6 MD":"—" },
  { Decision:"Spend > $50,000", "L1 Safety Asst.":"Prepare", "L2 Fleet Safety Off.":"Recommend", "L3 Superintendent":"Review", "L4 Safety / QHSE Mgr":"Recommend", "L5 DPA":"Approve", "L6 MD":"Final approval" },
];
records["matrix-4"] = [
  { "Status / Action":"Open", Description:"Record submitted and awaiting action." },
  { "Status / Action":"Acknowledged", Description:"Assigned owner has accepted the current step." },
  { "Status / Action":"Returned", Description:"Sent back with a reason for correction." },
  { "Status / Action":"Closed", Description:"Workflow completed and resolution confirmed." },
];

