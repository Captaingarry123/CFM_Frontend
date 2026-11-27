import { workflows } from "../workflows";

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
    { ID:"INSP-084", Vessel:"MV Sea Venture", Type:"Enclosed space", Inspector:"Safety Superintendent", Date:"22 Mar 2026", Port:"Singapore", Findings:"3", Major:"0", Status:"Report submitted", Action:"Review" },
    { ID:"INSP-082", Vessel:"MT Pacific Star", Type:"Quarterly safety", Inspector:"Fleet Safety Officer", Date:"14 Mar 2026", Port:"Busan", Findings:"5", Major:"1", Status:"Under review", Action:"Review" },
    { ID:"INSP-079", Vessel:"MV Oceanic Pride", Type:"Post-incident", Inspector:"Fleet Safety Officer", Date:"10 Mar 2026", Port:"Shanghai", Findings:"2", Major:"0", Status:"Closed", Action:"View" },
    { ID:"INSP-076", Vessel:"MT Global Horizon", Type:"Pre-PSC readiness", Inspector:"Safety Superintendent", Date:"06 Mar 2026", Port:"Fujairah", Findings:"7", Major:"2", Status:"Action required", Action:"Review" },
    { ID:"INSP-073", Vessel:"MV Crystal Bay", Type:"Quarterly safety", Inspector:"Safety Manager", Date:"18 Feb 2026", Port:"Singapore", Findings:"4", Major:"0", Status:"Report submitted", Action:"Review" },
    { ID:"INSP-070", Vessel:"MT Pacific Star", Type:"Enclosed space", Inspector:"Fleet Safety Officer", Date:"04 Feb 2026", Port:"Rotterdam", Findings:"3", Major:"1", Status:"Planned", Action:"Open" },
    { ID:"INSP-067", Vessel:"MV Sea Venture", Type:"Post-incident", Inspector:"Safety Superintendent", Date:"20 Jan 2026", Port:"Hamburg", Findings:"6", Major:"2", Status:"Under review", Action:"Review" },
    { ID:"INSP-064", Vessel:"MV Oceanic Pride", Type:"Quarterly safety", Inspector:"Fleet Safety Officer", Date:"08 Jan 2026", Port:"Shanghai", Findings:"2", Major:"0", Status:"Closed", Action:"View" },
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

function getWorkflowReferenceRows(id) {
  const tableId = {
    "WF-INC":"tbl-inc", "WF-RA":"tbl-ra", "WF-INSP":"tbl-insp",
    "WF-CAPA":"tbl-capa", "WF-ESC":"tbl-esc", "WF-DRILL":"tbl-activities", "WF-TBT":"tbl-activities",
    "WF-BUD":"tbl-bud", "WF-CLM":"tbl-bud", "WF-TSK":"tbl-tasks-assigned-by-me",
  }[id];
  const sample = (Ref, Vessel, Subject, step, waiting, SLA, Progress) => ({ Ref, Vessel, Subject, "Current Step":step, "Waiting On":waiting, SLA, Progress, Action:"Review" });
  if (id === "WF-INC") return [
    sample("INC-2026-042", "MV Crystal Bay", "Near collision in port", "Investigate — RCA, witnesses, evidence", "Safety Superintendent", "26d", "In progress"),
    sample("INC-2026-041", "MV Oceanic Pride", "Hand injury during mooring", "Confirm class, appoint investigator", "Safety Manager", "4h overdue", "Returned"),
    sample("INC-2026-039", "MT Global Horizon", "Davit winch motor failure", "Verify & classify severity", "Fleet Safety Officer", "2h", "In progress"),
    sample("INC-2026-036", "MV Sea Venture", "Mooring snap-back", "Approve investigation report", "Safety Manager", "3d", "In progress"),
    sample("INC-2026-033", "MT Pacific Star", "Engine room flooding (minor)", "Verify CAPA evidence", "Fleet Safety Officer", "5d", "In progress"),
  ];
  if (id === "WF-NM") return [
    sample("NM-2026-089", "MV Oceanic Pride", "Unsecured scaffolding", "Classify potential & trend", "Fleet Safety Officer", "1d", "In progress"),
    sample("NM-2026-088", "MT Pacific Star", "Enclosed space entry without gas test", "Classify potential & trend", "Fleet Safety Officer", "6h overdue", "Overdue"),
    sample("NM-2026-090", "MV Sea Venture", "Pilot ladder securing", "Review & immediate action", "Master", "1d", "In progress"),
  ];
  if (id === "WF-RA") return [
    sample("RA-006", "MV Crystal Bay", "Working at height — painting", "Technical review & recommend", "Safety Superintendent", "1d", "In progress"),
    sample("RA-007", "MT Pacific Star", "Cargo tank entry", "Technical review & recommend", "Safety Superintendent", "2d", "In progress"),
    sample("RA-010", "MV Sea Venture", "Anchor windlass overhaul", "Review & sign", "Master", "2h overdue", "Overdue"),
    sample("RA-008", "MT Global Horizon", "Hot work — pump room", "Technical review & recommend", "Safety Superintendent", "2d", "In progress"),
  ];
  if (id === "WF-INSP") return [
    sample("INSP-091", "MV Crystal Bay", "Pre-PSC safety readiness", "Plan & assign inspector", "Safety Manager", "3d", "In progress"),
    sample("INSP-086", "MT Global Horizon", "Quarterly safety", "Respond to findings", "Master", "8d overdue", "Overdue"),
    sample("INSP-088", "MV Oceanic Pride", "DPA visit (joint)", "Conduct on-board inspection", "Safety Superintendent", "6d", "In progress"),
  ];
  if (id === "WF-CAPA") return [
    sample("CAPA-2026-021", "MV Crystal Bay", "Bridge fatigue — rest hours", "Create CAPA & assign owner", "Fleet Safety Officer", "22d", "In progress"),
    sample("CAPA-2026-020", "MV Crystal Bay", "Monthly equipment checklist", "Carry out action", "CAPA Owner", "Due today", "Overdue"),
    sample("CAPA-2026-019", "MV Sea Venture", "Snap-back zone marking", "Upload evidence", "CAPA Owner", "5d", "In progress"),
    sample("CAPA-2026-017", "MT Pacific Star", "Gas detector calibration", "Verify evidence", "Fleet Safety Officer", "2d", "In progress"),
  ];
  if (id === "WF-PTW") return [
    sample("PTW-CB-0412", "MV Crystal Bay", "Enclosed space — No.3 DB tank", "Notify shore (FSO)", "Fleet Safety Officer", "1h overdue", "Overdue"),
    sample("PTW-OP-0341", "MV Oceanic Pride", "Work aloft — foremast", "Upload gas log / isolation record", "Vessel Safety Officer", "4h overdue", "Overdue"),
    sample("PTW-GH-0197", "MT Global Horizon", "Hot work — pump room", "Close permit on completion", "Master", "2d", "In progress"),
  ];
  if (id === "WF-EQ") return [
    sample("EQ-2026-057", "MV Crystal Bay", "Galley extinguishers expired", "Raise work order / order spares", "Technical Superintendent", "1d overdue", "Overdue"),
    sample("EQ-2026-056", "MT Global Horizon", "Davit winch motor", "Log & assess detainability", "Fleet Safety Officer", "1d", "In progress"),
    sample("EQ-2026-055", "MV Crystal Bay", "Liferaft condemned (starboard)", "Log & assess detainability", "Fleet Safety Officer", "Budget with DPA", "In progress"),
  ];
  if (id === "WF-BUL") return [
    sample("SB-2026-015", "All vessels", "Pilot ladder securing", "Acknowledge & brief crew", "Master", "2d", "Issued"),
    sample("SB-2026-014", "All vessels", "Enclosed space atmosphere testing", "Acknowledge & brief crew", "Master", "6d", "Issued"),
  ];
  if (id === "WF-TRN") return [
    sample("TRQ-2026-008", "MV Oceanic Pride", "Enclosed space refresher — 8 crew", "Book course / onboard training", "Crewing Superintendent", "1d", "In progress"),
    sample("TRQ-2026-007", "MV Oceanic Pride", "Chief Officer BST renewal", "Complete training", "Crew Member", "10d", "In progress"),
  ];
  if (id === "WF-OBS") return [
    { Ref:"OBS-2026-314", Vessel:"MV Pacific Voyager", Subject:"Port gangway safety net missing", "Current Step":"Review — trend, close, or raise action", "Waiting On":"Fleet Safety Officer", SLA:"3 days", Progress:"In progress", Action:"Review" },
    { Ref:"OBS-2026-315", Vessel:"MT Global Horizon", Subject:"Good practice — clear snap-back zone markings", "Current Step":"Report safety observation", "Waiting On":"Fleet Safety Officer", SLA:"Same day", Progress:"Submitted", Action:"Review" },
  ];
  if (id === "WF-PPE") return [
    { Ref:"PPE-2026-041", Vessel:"MV Crystal Bay", Subject:"Immersion suits issued to 4 joining crew", "Current Step":"Update PPE register — stock and re-order", "Waiting On":"Safety Assistant", SLA:"7 days", Progress:"In progress", Action:"Review" },
    { Ref:"PPE-2026-042", Vessel:"MT Pacific Star", Subject:"Safety helmets issued to deck team", "Current Step":"Record PPE issued to crew", "Waiting On":"Safety Assistant", SLA:"On issue", Progress:"Submitted", Action:"Review" },
  ];
  if (!tableId) return [];
  const rows = records[tableId] || [];
  const filtered = id === "WF-TBT" ? rows.filter((row) => String(row.Type).toLowerCase().includes("toolbox"))
    : id === "WF-DRILL" ? rows.filter((row) => String(row.Type).toLowerCase() === "drill")
    : id === "WF-CLM" ? rows.filter((row) => String(row.Ref || "").startsWith("CLM-"))
    : rows;
  return filtered.slice(0, 3).map((row) => ({
    Ref: row.ID || row.CAPA || row.Ref || row["RA ID"] || "—",
    Vessel: row.Vessel || "Fleet",
    Subject: row.Description || row.Incident || row.Equipment || row.Item || row.Task || row.Activity || row.Subject || "Safety workflow item",
    "Current Step": row.Status || row.Stage || "In progress",
    "Waiting On": row.Owner || row.With || row.Inspector || "Safety Superintendent",
    SLA: row.Due || row.ETA || "Within target",
    Progress: row.Status || "In progress",
    Action: "Review",
  }));
}

const workflowDemoSpec = {
  "WF-INC":["INC","Incident report and investigation follow-up","Safety Superintendent"], "WF-NM":["NM","Near-miss report and corrective follow-up","Fleet Safety Officer"],
  "WF-RA":["RA","Risk assessment and JSA review","Safety Superintendent"], "WF-INSP":["INSP","Vessel safety inspection and findings","Safety Superintendent"],
  "WF-CAPA":["CAPA","Corrective and preventive action follow-up","CAPA Owner"], "WF-PTW":["PTW","High-risk permit audit and close-out","Fleet Safety Officer"],
  "WF-DRILL":["DRL","Scheduled drill report and evaluation","Fleet Safety Officer"], "WF-TBT":["TBT","Toolbox talk attendance and review","Fleet Safety Officer"],
  "WF-MTG":["MTG","Shipboard safety committee minutes","Fleet Safety Officer"], "WF-EQ":["EQ","LSA / FFA equipment defect","Technical Superintendent"],
  "WF-BUD":["BUD","Safety spend approval and payment","Safety Superintendent"], "WF-OBS":["OBS","Safety observation and action tracking","Fleet Safety Officer"],
  "WF-PPE":["PPE","PPE issue register update","Safety Assistant"], "WF-CLM":["CLM","Retrospective claim and settlement","Safety Superintendent"],
  "WF-BGT":["BGT","Annual QHSE budget preparation","DPA"], "WF-FRL":["FRL","QHSE fund release request","Finance"],
  "WF-ALC":["ALC","Budget line allocation acknowledgement","Budget Holder"], "WF-BTU":["BTU","Budget top-up or transfer approval","DPA"],
  "WF-BUL":["SB","Safety bulletin acknowledgement","Master"], "WF-TSK":["TSK","Assigned task and evidence close-out","Safety Assistant"],
  "WF-TRN":["TRQ","Crew safety training requirement","Crewing Superintendent"], "WF-ESC":["ESC","Escalation acknowledgement and resolution","Safety Superintendent"],
  "WF-NCRR":["NCRR","Non-conformity request and decision","QHSE Manager"], "WF-NCR":["NCR","Non-conformity corrective action","NCR Owner"],
  "WF-AUD":["AUD","Internal ISM / ISO audit follow-up","QHSE Manager"], "WF-DOC":["DOC","SMS document change review","QHSE Manager"],
  "WF-MR":["MR","Management review actions","QHSE Manager"], "WF-VET":["VET","Vetting inspection responses","Vetting Coordinator"],
  "WF-PSC":["PSC","Port State Control readiness and rectification","PSC Coordinator"], "WF-EMR":["EMR","Monthly emissions reporting","Environmental Compliance Officer"],
  "WF-MRB":["MRB","MARPOL record book review","Environmental Compliance Officer"],
};
const demoVessels = ["MV Crystal Bay", "MV Sea Venture", "MV Oceanic Pride", "MT Global Horizon", "MT Pacific Star"];
const demoProgress = ["Submitted", "In progress", "Awaiting review", "Action required", "In progress"];

export function getWorkflowDemoRows(id) {
  const existing = getWorkflowReferenceRows(id);
  const [prefix, subject, waiting] = workflowDemoSpec[id] || ["WF", "Workflow follow-up", "Safety Superintendent"];
  const minimumRows = 10;
  return Array.from({ length: Math.max(minimumRows, existing.length) }, (_, index) => existing[index] || ({
    Ref:`${prefix}-2026-${String(100 + index).padStart(3, "0")}`,
    Vessel:demoVessels[index % demoVessels.length],
    Subject:`${subject} — sample item ${index + 1}`,
    "Current Step":`Step ${index % 4 + 1} — ${subject}`,
    "Waiting On":waiting,
    SLA:["24h", "2d", "3d", "5d"][index % 4],
    Progress:demoProgress[index % demoProgress.length],
    Action:"Review",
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
  { Event:"Fatality / person missing", Severity:"Sev 5", "Immediate Notification":"Master → DPA + Safety Manager by phone, immediately", "Escalation Level 1":"DPA activates shore ERT within 1h; MD informed", "Escalation Level 2":"MD Director within 1h; P&I Club", "Final / External":"Flag State, Class, P&I, next of kin (via Crewing) within 24h" },
  { Event:"Fire, explosion, collision, grounding", Severity:"Sev 4–5", "Immediate Notification":"Master → DPA immediately; Safety Manager copied", "Escalation Level 1":"Safety Manager convenes ERT within 1h", "Escalation Level 2":"MD Director within 2h", "Final / External":"Flag State, Class, coastal state within 24h" },
  { Event:"Serious injury / LTI", Severity:"Sev 4", "Immediate Notification":"Master → Fleet Safety Officer + Safety Manager within 2h", "Escalation Level 1":"DPA within 4h", "Escalation Level 2":"MD Director if > 3 days lost (24h)", "Final / External":"P&I Club and Flag State if reportable (24h)" },
  { Event:"Oil spill / pollution", Severity:"Sev 3–5", "Immediate Notification":"Master → Env. Compliance Officer + DPA immediately; SOPEP contacts", "Escalation Level 1":"Safety Manager within 2h", "Escalation Level 2":"MD Director within 4h", "Final / External":"Coastal state (Master, immediately) and Flag within 24h" },
  { Event:"PSC detention / detainable deficiency", Severity:"Sev 4", "Immediate Notification":"PSC Coordinator → Safety Manager + DPA within 1h", "Escalation Level 1":"QHSE Manager within 4h", "Escalation Level 2":"MD Director within 24h", "Final / External":"Flag State and Class within 24h" },
  { Event:"High-potential near miss", Severity:"Sev 3", "Immediate Notification":"Fleet Safety Officer → Safety Manager within 24h", "Escalation Level 1":"DPA if not investigated in 48h", "Escalation Level 2":"—", "Final / External":"—" },
  { Event:"Risk assessment score ≥ 20", Severity:"Sev 3", "Immediate Notification":"Safety Superintendent → Safety Manager within 24h", "Escalation Level 1":"DPA within 48h — work held", "Escalation Level 2":"—", "Final / External":"—" },
  { Event:"LSA / FFA defect", Severity:"Sev 2–4", "Immediate Notification":"Fleet Safety Officer → Technical Superintendent within 24h", "Escalation Level 1":"Safety Manager if no work order in 72h", "Escalation Level 2":"DPA after 7 days", "Final / External":"PSC Coordinator if detainable" },
  { Event:"CAPA overdue", Severity:"Sev 2", "Immediate Notification":"Reminder to owner 3 days before due; Fleet Safety Officer on due date", "Escalation Level 1":"Safety Manager at due + 7 days", "Escalation Level 2":"DPA at due + 30 days", "Final / External":"—" },
  { Event:"Drill overdue", Severity:"Sev 2", "Immediate Notification":"Fleet Safety Officer → Master on due date", "Escalation Level 1":"Safety Manager at + 7 days", "Escalation Level 2":"DPA at + 30 days", "Final / External":"—" },
  { Event:"Bulletin not acknowledged", Severity:"Sev 1", "Immediate Notification":"Safety Assistant → Master at day 5", "Escalation Level 1":"Safety Manager at day 10", "Escalation Level 2":"DPA at day 14", "Final / External":"—" },
  { Event:"Security threat / piracy", Severity:"Sev 5", "Immediate Notification":"Master → CSO / DPA immediately", "Escalation Level 1":"ERT activated; MD Director", "Escalation Level 2":"—", "Final / External":"UKMTO / MSCHOA, Flag State" },
  { Event:"Medical emergency on board", Severity:"Sev 3–4", "Immediate Notification":"Master → Radio Medical Advice + Fleet Safety Officer", "Escalation Level 1":"Safety Manager and Crewing Superintendent (relief, repatriation)", "Escalation Level 2":"DPA if MEDEVAC", "Final / External":"P&I Club" },
];
const escalationByRole = {
  "Crew Member":"Master", "Vessel Safety Officer":"Master", Master:"Safety Superintendent",
  "Chief Officer":"Master", "Fleet Safety Officer":"Safety Superintendent",
  "Safety Superintendent":"Safety Manager", "Safety Manager":"DPA", DPA:"MD Director",
  "Safety Assistant":"Fleet Safety Officer", "CAPA Owner":"Fleet Safety Officer",
  Investigator:"Safety Manager", "Technical Superintendent":"Safety Manager",
  "PSC Coordinator":"QHSE Manager", "Environmental Compliance Officer":"QHSE Manager",
  "QHSE Manager":"DPA", Inspector:"Safety Manager", Assignee:"Assigner",
};
const matrixSlaRows = workflows.flatMap((workflow) => workflow.steps.flatMap((step, index) => {
  if (!/\d/.test(step.sla) || step.role === "System") return [];
  const nextRole = escalationByRole[step.role];
  if (!nextRole) return [];
  const followingRole = escalationByRole[nextRole];
  return [{
    Workflow:workflow.name,
    Step:`${index + 1}. ${step.action}`,
    Owner:step.role,
    SLA:step.sla,
    Reminder:`At 75% of SLA → ${step.role}`,
    "On Breach":`→ ${nextRole}`,
    "Still Not Actioned":followingRole ? `+50% more → ${followingRole}` : "—",
  }];
}));
records["matrix-1"] = matrixSlaRows;
records["matrix-2"] = [
  { Severity:"1 Negligible", People:"First aid only", Environment:"Contained on deck, no discharge", "Asset / Cost":"< $5,000", "Reputation / Regulatory":"Internal only", "Report Within":"Monthly report" },
  { Severity:"2 Minor", People:"Medical treatment, no lost time", Environment:"Minor discharge, contained on board", "Asset / Cost":"$5K – $50K", "Reputation / Regulatory":"Local, no media", "Report Within":"24h" },
  { Severity:"3 Moderate", People:"Restricted work / 1–3 days lost", Environment:"Discharge < 1 m³ overboard", "Asset / Cost":"$50K – $250K", "Reputation / Regulatory":"Charterer / PSC interest", "Report Within":"12h" },
  { Severity:"4 Major", People:"LTI > 3 days, permanent injury", Environment:"Discharge 1–10 m³", "Asset / Cost":"$250K – $1M", "Reputation / Regulatory":"Flag / national media", "Report Within":"2h" },
  { Severity:"5 Catastrophic", People:"Fatality or multiple serious injuries", Environment:"Discharge > 10 m³", "Asset / Cost":"> $1M or loss of vessel", "Reputation / Regulatory":"International media, detention", "Report Within":"Immediately" },
];
records["matrix-3"] = [
  { Decision:"Spend per item (one approver, never own request)", "L1 Safety Asst.":"Request", "L2 Fleet Safety Off.":"Request", "L3 Superintendent":"≤ $5,000 (Safety lines)", "L4 Safety / QHSE Mgr":"≤ $15,000 (budget holder)", "L5 DPA":"≤ $50,000", "L6 MD":"> $50,000" },
  { Decision:"Budget allocation & top-ups", "L1 Safety Asst.":"—", "L2 Fleet Safety Off.":"—", "L3 Superintendent":"—", "L4 Safety / QHSE Mgr":"Request top-up / transfer", "L5 DPA":"Allocate; approve top-ups & transfers", "L6 MD":"Approve annual budget" },
  { Decision:"Payment voucher (before any payment)", "L1 Safety Asst.":"Prepare", "L2 Fleet Safety Off.":"Prepare", "L3 Superintendent":"Authorise if you approved the spend", "L4 Safety / QHSE Mgr":"Authorise if you approved the spend", "L5 DPA":"Authorise / co-sign > $15,000", "L6 MD":"Authorise if you approved the spend" },
  { Decision:"Already-paid claim (retrospective)", "L1 Safety Asst.":"Submit", "L2 Fleet Safety Off.":"Submit", "L3 Superintendent":"≤ $5,000 (Safety lines)", "L4 Safety / QHSE Mgr":"≤ $15,000", "L5 DPA":"≤ $50,000; co-sign > $15,000 or over balance", "L6 MD":"> $50,000" },
  { Decision:"Risk assessment approval", "L1 Safety Asst.":"—", "L2 Fleet Safety Off.":"Completeness check", "L3 Superintendent":"Score < 12", "L4 Safety / QHSE Mgr":"Score 12–19", "L5 DPA":"Score ≥ 20", "L6 MD":"—" },
  { Decision:"Incident investigation report", "L1 Safety Asst.":"—", "L2 Fleet Safety Off.":"Sev 1–2 (vessel report)", "L3 Superintendent":"Recommend", "L4 Safety / QHSE Mgr":"Sev 1–3 approve", "L5 DPA":"Sev 4–5 approve", "L6 MD":"Sev 5 informed" },
  { Decision:"CAPA closure", "L1 Safety Asst.":"—", "L2 Fleet Safety Off.":"Verify evidence", "L3 Superintendent":"Verify (Major)", "L4 Safety / QHSE Mgr":"Close", "L5 DPA":"Close (DPA-raised)", "L6 MD":"—" },
  { Decision:"Inspection report approval", "L1 Safety Asst.":"—", "L2 Fleet Safety Off.":"Prepare", "L3 Superintendent":"Prepare", "L4 Safety / QHSE Mgr":"Approve", "L5 DPA":"Joint visits", "L6 MD":"—" },
  { Decision:"Safety bulletin issue", "L1 Safety Asst.":"Chase acks", "L2 Fleet Safety Off.":"Draft", "L3 Superintendent":"Draft", "L4 Safety / QHSE Mgr":"Approve & issue", "L5 DPA":"Fleet directives", "L6 MD":"—" },
  { Decision:"SMS procedure change", "L1 Safety Asst.":"—", "L2 Fleet Safety Off.":"Propose", "L3 Superintendent":"Propose", "L4 Safety / QHSE Mgr":"Recommend", "L5 DPA":"Approve", "L6 MD":"Policy only" },
  { Decision:"Stop-work / hold vessel", "L1 Safety Asst.":"—", "L2 Fleet Safety Off.":"Recommend", "L3 Superintendent":"Recommend", "L4 Safety / QHSE Mgr":"Order stop-work", "L5 DPA":"Hold vessel", "L6 MD":"Informed" },
  { Decision:"User & role admin", "L1 Safety Asst.":"—", "L2 Fleet Safety Off.":"—", "L3 Superintendent":"—", "L4 Safety / QHSE Mgr":"—", "L5 DPA":"Full", "L6 MD":"—" },
];
records["matrix-4"] = [
  { "Status / Action":"Open", Description:"Record submitted and awaiting action." },
  { "Status / Action":"Acknowledged", Description:"Assigned owner has accepted the current step." },
  { "Status / Action":"Returned", Description:"Sent back with a reason for correction." },
  { "Status / Action":"Closed", Description:"Workflow completed and resolution confirmed." },
];

// Keep the portal's register tables populated with additional local demo rows.
// These rows follow each table's existing shape so rendering and actions stay unchanged.
Object.entries(records).forEach(([tableId, rows]) => {
  if (!rows.length || tableId === "tbl-insp" || tableId === "matrix-0" || tableId === "matrix-1" || tableId === "matrix-2" || tableId === "matrix-3") return;
  const idKey = ["ID", "Ref", "CAPA", "RA ID", "Task", "Equipment", "Report", "Event", "Workflow", "Decision", "Status / Action"][
    ["ID", "Ref", "CAPA", "RA ID", "Task", "Equipment", "Report", "Event", "Workflow", "Decision", "Status / Action"].findIndex((key) => key in rows[0])
  ];
  const baseSequence = rows.length;
  for (let index = 0; index < 4; index += 1) {
    const copy = { ...rows[index % rows.length] };
    if (idKey) {
      const original = String(copy[idKey]);
      copy[idKey] = original.replace(/(\d+)$/, (_, number) => String(Number(number) + baseSequence + index + 1).padStart(number.length, "0"));
    }
    const descriptiveKey = ["Subject", "Description", "Title", "Activity", "Task", "Record", "Item"].find((key) => key in copy);
    if (descriptiveKey) copy[descriptiveKey] = `${copy[descriptiveKey]} (demo ${index + 1})`;
    rows.push(copy);
  }
});

