import { create } from "zustand";

export const useSafetyManagerStore = create((set) => ({
  revision: 0,
  bump: () => set((s) => ({ revision: s.revision + 1 })),
}));

function notifyStore() {
  useSafetyManagerStore.getState().bump();
}

const TITLES = {
  dash: ["fa-gauge-high", "Dashboard"],
  approvals: ["fa-stamp", "Approvals"],
  escalation: ["fa-arrow-up-right-from-square", "Escalation Hub"],
  incidents: ["fa-triangle-exclamation", "Incidents & Investigations"],
  "near-miss": ["fa-eye", "Near Misses"],
  observations: ["fa-clipboard-check", "Safety Observations"],
  risk: ["fa-scale-balanced", "Risk Assessments"],
  ptw: ["fa-file-signature", "Permit to Work"],
  drills: ["fa-person-running", "Drill Compliance"],
  emergency: ["fa-truck-medical", "Emergency Response"],
  inspections: ["fa-magnifying-glass", "Vessel Safety Inspections"],
  "psc-ready": ["fa-anchor", "PSC Readiness (Safety)"],
  "ncr-capa": ["fa-wrench", "Safety NCRs & CAPA"],
  equipment: ["fa-fire-extinguisher", "LSA / FFA Equipment"],
  training: ["fa-graduation-cap", "Safety Training"],
  bulletins: ["fa-bullhorn", "Bulletins & Campaigns"],
  team: ["fa-users-gear", "My Team & Tasks"],
  kpi: ["fa-chart-pie", "Safety KPIs"],
  reports: ["fa-file-lines", "Reports"],
  budget: ["fa-sack-dollar", "Safety Budget"],
  settings: ["fa-gear", "Settings & Access"],
  workflows: ["fa-diagram-project", "Workflows"],
  escmatrix: ["fa-table-cells", "Escalation Matrix"],
  inbox: ["fa-inbox", "Live Inbox"],
};
/* ===================== DexCentral QHSE — shared UI engine ===================== */
// Form schemas define fields and route decisions; React components render them.
const FORMS = {};
const AUDIT_REASON = {
  h: "Reason (audit)",
  f: [
    {
      l: "Reason / note †",
      k: "audit_reason",
      t: "textarea",
      full: 1,
      p: "Why you are returning, rejecting or escalating — the other person and the auditor will read this",
      reqOn: ["return", "reject", "escalate", "reopen", "withdraw"],
      h: "Required for Return / Reject / Reopen / Escalate / Withdraw — kept in the audit trail",
    },
  ],
};
const YEAR = new Date().getFullYear();
const today = () =>
  new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
const SEQ = {
  INC: 0,
  NM: 0,
  OBS: 0,
  RA: 0,
  JSA: 0,
  PTWA: 0,
  DRL: 0,
  INSP: 0,
  EQ: 0,
  CAPA: 21,
  TBT: 0,
  MTG: 0,
  PPE: 0,
  SB: 0,
  NCRR: 0,
  BUD: 0,
  TSK: 0,
  ESC: 0,
  INV: 0,
  TRQ: 0,
  ERT: 0,
  RPT: 0,
}; /* id counters — your backend should issue real IDs */
function nextId(p) {
  const n = (SEQ[p] = (SEQ[p] || 0) + 1);
  return p + "-" + YEAR + "-" + String(n).padStart(3, "0");
}
function slug(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
}
function B(t, c) {
  return `<span class="b b-${c || "gray"}">${t}</span>`;
}
function esc(s) {
  return String(s == null ? "" : s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
}
function short(s, n) {
  s = String(s || "");
  n = n || 60;
  return s.length > n ? s.slice(0, n - 1) + "…" : s;
}

/* ===================== DexCentral QHSE — shared data ===================== */
/* ===== MASTER DATA — filled from your API =====
   Vessel names used by every form dropdown. Empty until you call setVessels(['Name 1','Name 2',...]).
   The *_ALL / *_NA arrays are the same list with a leading "All"/"N/A" option. */
const VS = ["MV Oceanic Pride", "MT Pacific Star", "MV Crystal Bay", "MT Global Horizon", "MV Sea Venture"];
const VS_ALL = ["All Vessels", ...VS];
const VS_ALLS = ["All", ...VS];
const VS_NA = ["N/A", ...VS];
const CURRENT_USER = {
  name: "Capt. James Wilson",
  initials: "JW",
}; /* set from your auth / profile API */
const RL = {
  CREW: "Crew Member",
  BSN: "Bosun",
  ABOS: "AB Seaman",
  CCK: "Cook",
  EXT: "External investigator",
  CO: "Chief Officer",
  "2O": "2nd Officer",
  "3O": "3rd Officer (Safety Officer)",
  "2E": "2nd Engineer",
  "3E": "3rd Engineer",
  ETO: "Electro-Technical Officer",
  OW: "Oiler / Wiper",
  INVESTIGATOR: "Lead investigator (appointed)",
  INSPECTOR: "Inspector (appointed)",
  VSO: "Vessel Safety Officer",
  MASTER: "Master",
  SA: "Safety Assistant",
  FSO: "Fleet Safety Officer",
  SUPT: "Safety Superintendent",
  SM: "Safety Manager",
  QM: "QHSE Manager",
  PSC: "PSC Coordinator",
  ENV: "Env. Compliance Officer",
  TECH: "Technical Superintendent",
  CRW: "Crewing Superintendent",
  DPA: "DPA",
  MD: "MD Director",
  FIN: "Finance",
  SYS: "DexCentral (auto)",
  OWNER: "CAPA Owner",
  ASSIGNER: "Assigner",
  ASSIGNEE: "Assignee",
  RAISER: "Raised by",
  ESCTO: "Escalated to",
  REQUESTER: "Requester",
  HOLDER: "Budget holder",
  APPROVER: "Spend approver",
  NCROWNER: "NCR Owner",
  VC: "Vetting Coordinator",
  VINSP: "Vetting Inspector",
  CE: "Chief Engineer",
  SCHED: "Office scheduler",
};
/* who a step escalates to when its SLA is breached */
const SUP = {
  CREW: "MASTER",
  VSO: "MASTER",
  MASTER: "SUPT",
  CO: "MASTER",
  "2O": "MASTER",
  "3O": "MASTER",
  BSN: "CO",
  ABOS: "BSN",
  CE: "MASTER",
  "2E": "CE",
  "3E": "2E",
  ETO: "CE",
  OW: "2E",
  CCK: "MASTER",
  SA: "FSO",
  FSO: "SUPT",
  SUPT: "SM",
  SM: "DPA",
  QM: "DPA",
  PSC: "QM",
  ENV: "QM",
  TECH: "SM",
  CRW: "SM",
  OWNER: "FSO",
  DPA: "MD",
  ASSIGNEE: "ASSIGNER",
  INVESTIGATOR: "SM",
  INSPECTOR: "SM",
};

/* steps: [role, action, SLA] */
const WF = {
  "WF-INC": {
    short: "Incident",
    icon: "fa-triangle-exclamation",
    name: "Incident Reporting & Investigation",
    form: "f-inc",
    trigger:
      "Any injury, damage, fire, collision, grounding, pollution or security event",
    steps: [
      ["MASTER", "Report incident (initial report)", "2h Serious / 24h"],
      ["FSO", "Verify & classify severity", "4h"],
      ["SM", "Confirm class, appoint investigator", "24h"],
      ["INVESTIGATOR", "Investigate — RCA, witnesses, evidence", "14d (Serious 30d)"],
      ["SM", "Approve investigation report", "5d"],
      ["OWNER", "Implement CAPA on board", "per CAPA due"],
      ["FSO", "Verify CAPA evidence", "7d"],
      ["SM", "Close incident, issue lessons learned", "3d"],
    ],
    note: "Severity 4–5: the DPA is notified automatically at Step 1 and may take over as investigator. Environmental incidents route Step 4 to the Env. Compliance Officer.",
  },
  "WF-NM": {
    short: "Near Miss",
    icon: "fa-eye",
    name: "Near Miss Reporting",
    form: "f-nm",
    trigger: "Any unplanned event that could have caused harm but did not",
    steps: [
      ["CREW", "Report near miss (anonymous allowed)", "24h"],
      ["MASTER", "Review & immediate action", "48h"],
      ["FSO", "Classify potential & trend", "48h"],
      ["SM", "Decide: investigate or close", "48h"],
      ["FSO", "Draft lessons learned", "5d"],
      ["SM", "Approve & issue bulletin", "2d"],
      ["MASTER", "Acknowledge on board", "7d"],
    ],
    note: "High-potential near misses (potential severity 4–5) are treated like incidents and enter WF-INC at Step 3.",
  },
  "WF-RA": {
    short: "Risk Assessment",
    icon: "fa-scale-balanced",
    name: "Risk Assessment & JSA Approval",
    form: "f-ra",
    trigger: "New or non-routine task, or annual review of an existing RA",
    steps: [
      ["VSO", "Prepare RA / JSA", "before task"],
      ["MASTER", "Review & sign", "24h"],
      ["FSO", "Completeness check", "24h"],
      ["SUPT", "Technical review & recommend", "48h"],
      ["SM", "Approve (score ≥ 12)", "48h"],
      ["DPA", "Sign-off (score ≥ 20)", "48h"],
      ["FSO", "Publish to fleet risk register", "24h"],
    ],
    note: "Score < 12 is approved at Step 4 by the Superintendent and skips Steps 5–6. Score ≥ 20: work may not start until the DPA signs off.",
  },
  "WF-INSP": {
    short: "Inspection",
    icon: "fa-magnifying-glass",
    name: "Shore Safety Inspection",
    form: "m-inspection",
    trigger: "Quarterly plan, pre-PSC, post-incident or DPA request",
    steps: [
      ["SM", "Plan & assign inspector", "30d before"],
      ["INSPECTOR", "Conduct on-board inspection", "on date"],
      ["INSPECTOR", "Submit report & findings", "7d"],
      ["MASTER", "Respond to findings", "14d"],
      ["SM", "Approve inspection report", "5d"],
      ["FSO", "Raise CAPA for each finding", "2d"],
    ],
    note: "The Fleet Safety Officer can be the inspector at Steps 2–3 for Quarterly Safety and Enclosed Space inspections.",
  },
  "WF-CAPA": {
    short: "CAPA",
    icon: "fa-rotate",
    name: "Corrective & Preventive Action",
    form: "m-capa",
    trigger: "Incident, near miss, inspection finding, audit or PSC deficiency",
    steps: [
      ["FSO", "Create CAPA & assign owner", "2d"],
      ["OWNER", "Carry out action", "by due date"],
      ["OWNER", "Upload evidence", "by due date"],
      ["FSO", "Verify evidence", "7d"],
      ["SM", "Close CAPA", "3d"],
      ["QM", "Effectiveness review (Major only)", "90d"],
    ],
  },
  "WF-PTW": {
    short: "Permit to Work",
    icon: "fa-file-signature",
    name: "High-Risk Permit to Work",
    form: "f-ptw-audit",
    trigger:
      "Hot work, enclosed space entry, work aloft/overside, electrical isolation",
    steps: [
      ["MASTER", "Issue permit on board", "before work"],
      ["SYS", "Notify shore (FSO)", "immediate"],
      ["VSO", "Upload gas log / isolation record", "before entry"],
      ["MASTER", "Close permit on completion", "same day"],
      ["FSO", "Audit permit", "72h"],
      ["SM", "Weekly non-compliance review", "7d"],
    ],
  },
  "WF-DRILL": {
    short: "Drill",
    icon: "fa-person-running",
    name: "Drill — Schedule, Conduct & Evaluate",
    form: "f-drill-sched",
    trigger: "SOLAS III/19 schedule, directive, or crew change > 25%",
    steps: [
      ["SCHED", "Schedule drill & issue to vessel (office)", "30d before"],
      ["SYS", "Issue to vessel; notify Master, Fleet Safety Officer, Safety Superintendent & Safety Manager", "immediate", ["MASTER", "FSO", "SUPT", "SM"]],
      ["MASTER", "Acknowledge drill schedule", "48h"],
      ["MASTER", "Conduct drill & submit report — photos, brief notes, observations, lessons learned", "48h after drill"],
      ["FSO", "Evaluate drill report", "5d"],
      ["SM", "Order repeat drill (Fair / Poor only)", "3d"],
      ["SA", "Update drill register & next due date", "2d"],
    ],
  },
  "WF-TBT": {
    short: "Toolbox Talk",
    icon: "fa-people-group",
    name: "Toolbox Talk & Onboard Training — Schedule, Conduct & Review",
    form: "f-tbt-sched",
    trigger: "A safety campaign, procedure change, or onboard training need",
    steps: [
      ["SCHED", "Schedule topic & issue material to vessel (office)", "14d before"],
      ["SYS", "Issue to vessel; notify Master, Fleet Safety Officer, Safety Superintendent & Safety Manager", "immediate", ["MASTER", "FSO", "SUPT", "SM"]],
      ["MASTER", "Acknowledge schedule", "48h"],
      ["MASTER", "Conduct & submit report — attendance, photos, brief notes, observations, lessons learned", "48h after session"],
      ["FSO", "Review report", "5d"],
      ["SA", "Update crew training records", "2d"],
    ],
  },
  "WF-MTG": {
    short: "Safety Meeting",
    icon: "fa-people-group",
    name: "Shipboard Safety Committee Meeting",
    form: "f-mtg-report",
    trigger: "Monthly shipboard safety committee meeting (SMS requirement)",
    steps: [
      ["MASTER", "Hold meeting & submit minutes — attendance, photos, actions, crew concerns", "3d after meeting"],
      ["FSO", "Review minutes; raise CAPA for safety actions", "5d"],
      ["SA", "File minutes & track actions", "2d"],
    ],
    note: "Vessel-initiated. Emailed minutes are entered by the Safety Assistant on the Master's behalf and start at step 2.",
  },
  "WF-EQ": {
    short: "Equipment Defect",
    icon: "fa-fire-extinguisher",
    name: "LSA / FFA Defect",
    form: "f-eq",
    trigger:
      "Defective, expired or missing life-saving or fire-fighting equipment",
    steps: [
      ["MASTER", "Report defect", "24h"],
      ["FSO", "Log & assess detainability", "24h"],
      ["TECH", "Raise work order / order spares", "48h"],
      ["TECH", "Repair or replace", "before next port"],
      ["FSO", "Verify & close", "3d"],
    ],
    note: "If the defect is PSC-detainable, Step 2 notifies the PSC Coordinator and Safety Manager immediately.",
  },
  "WF-BUD": {
    short: "Spend",
    icon: "fa-sack-dollar",
    name: "Safety Spend Approval",
    form: "f-bud-req",
    trigger: "Any safety equipment, PPE, training or service purchase",
    steps: [
      ["FSO", "Raise request with quotes", "—"],
      ["SUPT", "Approve ≤ $5,000", "2d"],
      ["SM", "Approve ≤ $15,000", "2d"],
      ["DPA", "Approve ≤ $50,000", "3d"],
      ["MD", "Approve > $50,000", "5d"],
      ["FIN", "Release PO", "3d"],
      ["REQUESTER", "Confirm receipt, upload invoice & prepare payment voucher", "on delivery"],
      ["APPROVER", "Authorise payment voucher", "2d"],
      ["DPA", "Co-sign payment voucher > $15,000", "2d"],
      ["FIN", "Pay against the authorised voucher", "by terms"],
    ],
    note: "A request stops at the first level whose limit covers the amount. The Fleet Safety Officer can approve up to $1,000 directly.",
  },
  "WF-OBS": {
    short: "Observation",
    icon: "fa-clipboard-check",
    name: "Safety Observation (vessel)",
    form: "f-obs",
    trigger: "Unsafe act / condition or good practice seen on board",
    steps: [
      ["VSO", "Report safety observation", "same day"],
      ["FSO", "Review — trend, close, or raise action", "3d"],
    ],
    note: "Submitted from the vessel portal; the Fleet Safety Officer reviews and trends.",
  },
  "WF-PPE": {
    short: "PPE Issue",
    icon: "fa-helmet-safety",
    name: "PPE Issue (vessel)",
    form: "f-ppe",
    trigger: "PPE issued to crew on board",
    steps: [
      ["MASTER", "Record PPE issued to crew", "on issue"],
      ["SA", "Update PPE register — stock and re-order", "7d"],
    ],
    note: "Submitted from the vessel portal; the Safety Assistant keeps the PPE register.",
  },
  "WF-BTU": {
    short: "Top-up / Transfer",
    icon: "fa-right-left",
    name: "Safety Budget Top-up / Transfer",
    form: "f-btu-req",
    trigger: "A budget holder needs a top-up or transfer between budget lines",
    steps: [
      ["SM", "Request top-up or transfer", "—"],
      ["DPA", "Approve or reject", "3d"],
      ["SYS", "Update budget ledger", "immediate"],
    ],
  },
  "WF-CLM": {
    short: "Claim",
    icon: "fa-receipt",
    name: "Safety Expense Claim",
    form: "f-claim",
    trigger: "A safety expense was paid before a purchase order could be raised",
    steps: [
      ["SUPT", "Submit claim with receipts and payment voucher", "—"],
      ["SM", "Review and approve claim", "2d"],
      ["FIN", "Settle or reconcile payment", "by terms"],
      ["SYS", "Close claim", "immediate"],
    ],
  },
  "WF-BGT": {
    short: "Annual Budget",
    icon: "fa-landmark",
    name: "Annual QHSE Budget",
    trigger: "Once a year (December) — DPA prepares, MD approves",
    steps: [
      ["DPA", "Prepare annual QHSE budget by division & line", "Nov"],
      ["MD", "Approve annual budget", "Dec"],
      ["FIN", "Open QHSE cost centre & release schedule", "Jan"],
    ],
  },
  "WF-FRL": {
    short: "Fund Release",
    icon: "fa-building-columns",
    name: "Fund Release (Finance → QHSE cost centre)",
    form: "f-frl-req",
    trigger: "Quarterly tranche, or extra funds when the unallocated pool is too small",
    steps: [
      ["DPA", "Request fund release (tranche, amount, purpose)", "—"],
      ["FIN", "Release funds to QHSE cost centre", "5d"],
    ],
    note: "Released funds enter the unallocated pool. Only released funds can be allocated.",
  },
  "WF-ALC": {
    short: "Allocation",
    icon: "fa-hand-holding-dollar",
    name: "Budget Allocation (DPA → budget holder)",
    form: "f-alloc",
    trigger:
      "DPA allocates released funds to a budget line held by the Safety Manager or QHSE Manager",
    steps: [
      ["DPA", "Allocate funds to a budget line", "—"],
      ["HOLDER", "Acknowledge allocation", "2d"],
    ],
    note:
      "The amount moves from the unallocated pool to the line when the DPA allocates; the holder acknowledges receipt. Allocation above the unallocated pool is refused.",
  },
  "WF-BUL": {
    short: "Bulletin",
    icon: "fa-bullhorn",
    name: "Safety Bulletin / Lessons Learned",
    form: "f-bul-draft",
    trigger: "Incident or near-miss lessons, DPA directive, campaign",
    steps: [
      ["FSO", "Draft bulletin", "5d"],
      ["SM", "Approve & issue", "2d"],
      ["SYS", "Distribute to vessels", "immediate"],
      ["MASTER", "Acknowledge & brief crew", "7d"],
      ["SA", "Chase non-acknowledgement", "day 5"],
      ["SM", "Escalate to DPA", "day 10"],
    ],
  },
  "WF-TSK": {
    short: "Task",
    icon: "fa-list-check",
    name: "Task Assignment & Close-Out",
    form: "m-assign",
    trigger:
      "Any task assigned down the Safety Division (L4 → L3/L2/L1, L3 → L2/L1, L2 → L1)",
    steps: [
      ["ASSIGNER", "Assign task with due date", "—"],
      ["ASSIGNEE", "Acknowledge", "24h"],
      ["ASSIGNEE", "Close Out — work done, evidence attached", "by due date"],
      ["ASSIGNER", "Verify Close-Out → Close or Reopen", "3d"],
    ],
    note: "Only the assigner can Close a task. The assignee Closes Out; if the assigner is not satisfied the task is Reopened and returns to the assignee.",
  },
  "WF-TRN": {
    short: "Training Gap",
    icon: "fa-graduation-cap",
    name: "Safety Training Gap",
    form: "f-train-req",
    trigger: "Expiring certificate, investigation finding, or audit NCR",
    steps: [
      ["FSO", "Identify gap", "—"],
      ["SM", "Set training requirement", "3d"],
      ["CRW", "Book course / onboard training", "14d"],
      ["CREW", "Complete training", "by due"],
      ["FSO", "Update training record", "3d"],
    ],
  },
  "WF-ESC": {
    short: "Escalation",
    icon: "fa-arrow-up-right-from-square",
    name: "Escalation — Raise, Acknowledge, Resolve & Confirm",
    form: "m-escalate",
    trigger:
      "Raised from a record or workflow decision, or automatically when a step's SLA is breached",
    steps: [
      ["RAISER", "Raise escalation", "—"],
      ["ESCTO", "Acknowledge escalation", "Critical 1h · High 4h · Normal 24h"],
      ["ESCTO", "Resolve — decision & action taken", "Critical 24h · other 3d"],
      ["RAISER", "Confirm resolution", "2d"],
    ],
    note:
      "Returns, further escalations, reopens, and withdrawals require an audit-trail reason.",
  },
  "WF-NCRR": {
    short: "NCR Request",
    icon: "fa-circle-question",
    name: "NCR Request",
    form: "f-ncr-req",
    trigger:
      "A Safety or QHSE role finds a possible non-conformity during an audit, inspection, or review",
    steps: [
      ["FSO", "Request NCR with objective evidence", "—"],
      ["QM", "Decide: raise NCR, record observation, or reject", "3d"],
    ],
    note:
      "Raising an NCR closes the request and opens a new NCR with the same evidence.",
  },
  "WF-NCR": {
    short: "NCR",
    icon: "fa-file-circle-exclamation",
    name: "Non-Conformity (NCR)",
    form: "f-ncr",
    trigger: "Internal or external audit, PSC, vetting, incident, or management review",
    steps: [
      ["QM", "Raise NCR, grade & assign owner", "2d"],
      ["NCROWNER", "Root cause & corrective action plan", "14d"],
      ["QM", "Accept corrective action plan", "5d"],
      ["NCROWNER", "Implement & upload evidence", "by due date"],
      ["QM", "Verify implementation & close NCR", "7d"],
      ["QM", "Effectiveness review (Major NCR)", "90d"],
    ],
    note:
      "Major NCRs are copied to the DPA and need an effectiveness review. Safety Division CAPAs are separate.",
  },
  "WF-AUD": {
    short: "Internal Audit",
    icon: "fa-clipboard-list",
    name: "Internal ISM / ISO Audit",
    form: "f-aud-plan",
    trigger:
      "Annual audit programme — every vessel and the office at least once every 12 months",
    steps: [
      ["QM", "Plan audit & appoint lead auditor", "30d before"],
      ["MASTER", "Acknowledge audit notice", "7d"],
      ["QM", "Conduct audit & submit report with findings", "7d after audit"],
      ["MASTER", "Respond to findings", "14d"],
      ["QM", "Review responses, raise NCRs, close audit", "7d"],
      ["DPA", "Note audit closure for management review", "7d"],
    ],
  },
  "WF-DOC": {
    short: "Document Change",
    icon: "fa-file-pen",
    name: "SMS Document Change",
    form: "f-doc-cr",
    trigger: "Anyone proposes a change to an SMS policy, procedure, form or checklist",
    steps: [
      ["REQUESTER", "Submit change request", "—"],
      ["QM", "Review & draft revision", "10d"],
      ["DPA", "Approve revision", "5d"],
      ["QM", "Publish & distribute to fleet", "2d"],
      ["MASTER", "Acknowledge & brief crew", "14d"],
    ],
  },
  "WF-MR": {
    short: "Mgmt Review",
    icon: "fa-users-rectangle",
    name: "Management Review (ISM §12)",
    form: "f-mr-plan",
    trigger: "Quarterly, or after a major incident or detention",
    steps: [
      ["QM", "Schedule review & request inputs", "30d before"],
      ["QM", "Compile management review pack", "5d before"],
      ["DPA", "Chair review & approve minutes", "on date"],
      ["QM", "Issue actions as tasks", "3d"],
    ],
  },
  "WF-VET": {
    short: "Vetting",
    icon: "fa-ship",
    name: "Vetting Inspection (SIRE 2.0 / CDI / Oil Major)",
    form: "f-vet-req",
    trigger:
      "Charterer or oil major requests an inspection, or an oil major approval is due to expire",
    steps: [
      ["VC", "Schedule inspection & notify vessel", "—"],
      ["MASTER", "Pre-vetting self-assessment (VIQ)", "14d before"],
      ["VC", "Review self-assessment, close gaps", "5d"],
      ["VINSP", "Inspection by accredited inspector", "on date"],
      ["VC", "Record report & observations", "2d"],
      ["MASTER", "Root cause & operator comments", "7d"],
      ["VC", "Submit operator responses", "14d from report"],
      ["QM", "Review result & close", "5d"],
    ],
  },
  "WF-PSC": {
    short: "PSC",
    icon: "fa-anchor",
    name: "Port State Control",
    form: "f-psc-pre",
    trigger:
      "Vessel due in a port where a PSC inspection is likely (ship risk profile and inspection window)",
    steps: [
      ["PSC", "Pre-arrival assessment", "5d before ETA"],
      ["MASTER", "Complete readiness checklist", "2d before ETA"],
      ["PSC", "Confirm readiness or escalate gaps", "1d before ETA"],
      ["MASTER", "Report PSC inspection result", "12h after"],
      ["PSC", "Record deficiencies & action codes", "24h"],
      ["MASTER", "Rectify deficiencies & upload evidence", "per action code"],
      ["PSC", "Verify rectification", "3d"],
      ["QM", "Review detention or major deficiencies", "5d"],
    ],
  },
  "WF-EMR": {
    short: "Emissions",
    icon: "fa-smog",
    name: "Monthly Emissions & Regulatory Reporting",
    form: "f-emr-data",
    trigger: "Monthly — Chief Engineer submits fuel and voyage data by the 5th",
    steps: [
      ["CE", "Submit monthly fuel & voyage data", "5th of month"],
      ["ENV", "Validate data, update CII & ETS projection", "5d"],
      ["QM", "Review flagged vessel", "5d"],
      ["ENV", "Submit to verifier / IMO DCS / EU MRV", "by deadline"],
    ],
  },
  "WF-MRB": {
    short: "Record Books",
    icon: "fa-book-open",
    name: "MARPOL Record Book Review",
    trigger:
      "Monthly — vessel uploads Oil, Garbage, Ballast Water and ODS record books",
    steps: [
      ["MASTER", "Upload record book scans", "monthly"],
      ["ENV", "Review entries", "5d"],
      ["MASTER", "Correct entries or explain", "7d"],
      ["ENV", "Close review (repeat finding → NCR request)", "3d"],
    ],
    note: "No findings → closed at step 2.",
  },
  "WF-ESC": {
    short: "Escalation",
    icon: "fa-arrow-up-right-from-square",
    name: "Escalation — Raise, Acknowledge, Resolve & Confirm",
    form: "m-escalate",
    trigger:
      "Raised from the Escalation Hub, a record, or automatically when a step's SLA is breached",
    steps: [
      ["RAISER", "Raise escalation", "—"],
      ["ESCTO", "Acknowledge escalation", "Critical 1h · High 4h · Normal 24h"],
      ["ESCTO", "Resolve — decision & action taken", "Critical 24h · other 3d"],
      ["RAISER", "Confirm resolution", "2d"],
    ],
    note: "Every Return, Escalate further, Reopen and Withdraw needs a reason, kept in the audit trail. Auto-escalations are raised when a step's SLA is breached.",
  },
};

const ESC = {
  events: [
    [
      "Fatality / person missing",
      "Sev 5",
      "Master → DPA + Safety Manager by phone, immediately",
      "DPA activates shore ERT within 1h; MD informed",
      "MD Director within 1h; P&I Club",
      "Flag State, Class, P&I, next of kin (via Crewing) within 24h",
    ],
    [
      "Fire, explosion, collision, grounding",
      "Sev 4–5",
      "Master → DPA immediately; Safety Manager copied",
      "Safety Manager convenes ERT within 1h",
      "MD Director within 2h",
      "Flag State, Class, coastal state within 24h",
    ],
    [
      "Serious injury / LTI",
      "Sev 4",
      "Master → Fleet Safety Officer + Safety Manager within 2h",
      "DPA within 4h",
      "MD Director if > 3 days lost (24h)",
      "P&I Club and Flag State if reportable (24h)",
    ],
    [
      "Oil spill / pollution",
      "Sev 3–5",
      "Master → Env. Compliance Officer + DPA immediately; SOPEP contacts",
      "Safety Manager within 2h",
      "MD Director within 4h",
      "Coastal state (Master, immediately) and Flag within 24h",
    ],
    [
      "PSC detention / detainable deficiency",
      "Sev 4",
      "PSC Coordinator → Safety Manager + DPA within 1h",
      "QHSE Manager within 4h",
      "MD Director within 24h",
      "Flag State and Class within 24h",
    ],
    [
      "High-potential near miss",
      "Sev 3",
      "Fleet Safety Officer → Safety Manager within 24h",
      "DPA if not investigated in 48h",
      "—",
      "—",
    ],
    [
      "Risk assessment score ≥ 20",
      "Sev 3",
      "Safety Superintendent → Safety Manager within 24h",
      "DPA within 48h — work held",
      "—",
      "—",
    ],
    [
      "LSA / FFA defect",
      "Sev 2–4",
      "Fleet Safety Officer → Technical Superintendent within 24h",
      "Safety Manager if no work order in 72h",
      "DPA after 7 days",
      "PSC Coordinator if detainable",
    ],
    [
      "CAPA overdue",
      "Sev 2",
      "Reminder to owner 3 days before due; Fleet Safety Officer on due date",
      "Safety Manager at due + 7 days",
      "DPA at due + 30 days",
      "—",
    ],
    [
      "Drill overdue",
      "Sev 2",
      "Fleet Safety Officer → Master on due date",
      "Safety Manager at + 7 days",
      "DPA at + 30 days",
      "—",
    ],
    [
      "Bulletin not acknowledged",
      "Sev 1",
      "Safety Assistant → Master at day 5",
      "Safety Manager at day 10",
      "DPA at day 14",
      "—",
    ],
    [
      "Security threat / piracy",
      "Sev 5",
      "Master → CSO / DPA immediately",
      "ERT activated; MD Director",
      "—",
      "UKMTO / MSCHOA, Flag State",
    ],
    [
      "Medical emergency on board",
      "Sev 3–4",
      "Master → Radio Medical Advice + Fleet Safety Officer",
      "Safety Manager and Crewing Superintendent (relief, repatriation)",
      "DPA if MEDEVAC",
      "P&I Club",
    ],
  ],
  severity: [
    [
      "1 Negligible",
      "First aid only",
      "Contained on deck, no discharge",
      "< $5,000",
      "Internal only",
      "Monthly report",
      "green",
    ],
    [
      "2 Minor",
      "Medical treatment, no lost time",
      "Minor discharge, contained on board",
      "$5K – $50K",
      "Local, no media",
      "24h",
      "blue",
    ],
    [
      "3 Moderate",
      "Restricted work / 1–3 days lost",
      "Discharge < 1 m³ overboard",
      "$50K – $250K",
      "Charterer / PSC interest",
      "12h",
      "gold",
    ],
    [
      "4 Major",
      "LTI > 3 days, permanent injury",
      "Discharge 1–10 m³",
      "$250K – $1M",
      "Flag / national media",
      "2h",
      "red",
    ],
    [
      "5 Catastrophic",
      "Fatality or multiple serious injuries",
      "Discharge > 10 m³",
      "> $1M or loss of vessel",
      "International media, detention",
      "Immediately",
      "red",
    ],
  ],
  authority: [
    ["Spend per item (one approver, never own request)","Request","Request","≤ $5,000 (Safety lines)","≤ $15,000 (budget holder)","≤ $50,000","> $50,000"],
    ["Budget allocation & top-ups","—","—","—","Request top-up / transfer","Allocate; approve top-ups & transfers","Approve annual budget"],
    ["Payment voucher (before any payment)","Prepare","Prepare","Authorise if you approved the spend","Authorise if you approved the spend","Authorise / co-sign > $15,000","Authorise if you approved the spend"],
    ["Already-paid claim (retrospective)","Submit","Submit","≤ $5,000 (Safety lines)","≤ $15,000","≤ $50,000; co-sign > $15,000 or over balance","> $50,000"],
    ["Risk assessment approval","—","Completeness check","Score < 12","Score 12–19","Score ≥ 20","—"],
    ["Incident investigation report","—","Sev 1–2 (vessel report)","Recommend","Sev 1–3 approve","Sev 4–5 approve","Sev 5 informed"],
    ["CAPA closure","—","Verify evidence","Verify (Major)","Close","Close (DPA-raised)","—"],
    ["Inspection report approval","—","Prepare","Prepare","Approve","Joint visits","—"],
    ["Safety bulletin issue","Chase acks","Draft","Draft","Approve & issue","Fleet directives","—"],
    ["SMS procedure change","—","Propose","Propose","Recommend","Approve","Policy only"],
    ["Stop-work / hold vessel","—","Recommend","Recommend","Order stop-work","Hold vessel","Informed"],
    ["User & role admin","—","—","—","—","Full","—"],
  ],
};

/* ---------------- shared forms ---------------- */
const V = { l: "Vessel", k: "vessel", t: "select", o: VS, req: 1 };
const VALL = { l: "Vessel", k: "vessel", t: "select", o: VS_ALL, req: 1 };
const SEV = [
  "1 Negligible",
  "2 Minor",
  "3 Moderate",
  "4 Major",
  "5 Catastrophic",
];
const L5 = ["1", "2", "3", "4", "5"];
const sevB = (s) => {
  const n = parseInt(s) || 1;
  return B(
    n >= 4 ? "Serious" : n === 3 ? "Medium" : "Low",
    n >= 4 ? "red" : n === 3 ? "gold" : "blue",
  );
};
const typeB = (t) =>
  B(
    t || "—",
    {
      Injury: "gold",
      LTI: "red",
      Navigation: "red",
      Collision: "red",
      Grounding: "red",
      Fire: "red",
      Environmental: "teal",
      Pollution: "teal",
      Equipment: "purple",
    }[t] || "blue",
  );

Object.assign(FORMS, {
  "f-inc": {
    vesselOnly: true,
    title: "Incident Report",
    icon: "fa-triangle-exclamation",
    wide: 1,
    prefix: "INC",
    wf: "WF-INC",
    step: 1,
    next: "Fleet Safety Officer — verify & classify (4h)",
    route:
      "Goes to Fleet Safety Officer → Safety Manager. Severity 4–5 also alerts DPA immediately.",
    sections: [
      {
        h: "1. Event details",
        f: [
          V,
          { l: "Date & time (UTC)", k: "dt", t: "datetime-local", req: 1 },
          {
            l: "Location on board",
            k: "loc",
            t: "select",
            o: [
              "Main deck",
              "Forecastle",
              "Poop deck / mooring station",
              "Cargo hold / tank",
              "Engine room",
              "Pump room",
              "Accommodation",
              "Galley",
              "Bridge",
              "Gangway / ladder",
              "Alongside / quay",
            ],
            req: 1,
          },
          {
            l: "Voyage phase",
            t: "select",
            o: [
              "At sea",
              "Port — alongside",
              "Port — anchorage",
              "Manoeuvring / pilotage",
              "Dry dock",
              "Cargo operations",
              "Bunkering",
            ],
          },
          { l: "Port / position", p: "e.g. Singapore / 01°16′N 103°50′E" },
          {
            l: "Reported by (rank)",
            k: "rep",
            t: "select",
            o: [
              "Master",
              "Chief Officer",
              "Chief Engineer",
              "Vessel Safety Officer",
              "2nd Officer",
              "2nd Engineer",
              "Bosun",
              "Other",
            ],
            req: 1,
          },
        ],
      },
      {
        h: "2. Classification",
        f: [
          {
            l: "Incident type",
            k: "type",
            t: "select",
            o: [
              "Injury",
              "LTI",
              "Navigation",
              "Collision",
              "Grounding",
              "Fire",
              "Environmental",
              "Equipment",
              "Cargo",
              "Security",
              "Medical",
            ],
            req: 1,
          },
          { l: "Actual severity", k: "sev", t: "select", o: SEV, req: 1 },
          { l: "Potential severity", t: "select", o: SEV },
          { l: "Days lost (if injury)", t: "number", p: "0" },
          {
            l: "Reportable to Flag State?",
            t: "select",
            o: ["No", "Yes", "Unsure"],
          },
          {
            l: "P&I Club notified?",
            t: "select",
            o: ["No", "Yes", "Not required"],
          },
        ],
      },
      {
        h: "3. Persons involved",
        f: [
          {
            l: "Persons involved",
            k: "persons",
            t: "rows",
            cols: [
              { l: "Name" },
              { l: "Rank" },
              {
                l: "Injury type",
                t: "select",
                o: [
                  "None",
                  "Cut / laceration",
                  "Fracture",
                  "Burn",
                  "Sprain",
                  "Crush",
                  "Head injury",
                  "Other",
                ],
              },
              { l: "Body part" },
              {
                l: "Treatment",
                t: "select",
                o: [
                  "None",
                  "First aid on board",
                  "Medical ashore",
                  "Hospitalised",
                  "MEDEVAC",
                ],
              },
            ],
          },
        ],
      },
      {
        h: "4. Description",
        f: [
          {
            l: "What happened?",
            k: "desc",
            t: "textarea",
            req: 1,
            p: "Sequence of events, in plain words",
          },
          { l: "Immediate actions taken", t: "textarea", req: 1 },
          {
            l: "Immediate causes (initial view)",
            t: "check",
            o: [
              "PPE not worn",
              "Procedure not followed",
              "Equipment failure",
              "Poor housekeeping",
              "Fatigue",
              "Communication",
              "Weather",
              "Inadequate supervision",
              "Unknown yet",
            ],
          },
          { l: "Photos / statements", t: "file" },
        ],
      },
    ],
    target: [
      {
        table: "tbl-inc",
        row: (v, id, a, st) => [
          `<strong>${id}</strong>`,
          today(),
          v.vessel,
          typeB(v.type),
          sevB(v.sev),
          v.rep || "—",
          short(v.desc, 48),
          st || B("Awaiting classification", "gold"),
          `<button class="tbtn sm" onclick="openRec('${id}',this)">Open</button>`,
        ],
      },
    ],
  },

  "f-nm": {
    vesselOnly: true,
    title: "Near Miss Report",
    icon: "fa-eye",
    prefix: "NM",
    wf: "WF-NM",
    step: 1,
    next: "Master review (48h) → Fleet Safety Officer",
    route:
      "Master reviews, then Fleet Safety Officer classifies. High potential (4–5) goes to Safety Manager.",
    sections: [
      {
        h: "Near miss",
        f: [
          V,
          { l: "Date", t: "date", req: 1 },
          {
            l: "Category",
            k: "cat",
            t: "select",
            o: [
              "Fall from height",
              "Enclosed space",
              "Lifting ops",
              "Mooring",
              "Slip / trip",
              "Fire risk",
              "Navigation",
              "Electrical",
              "Hot work",
              "Pilot transfer",
              "Other",
            ],
            req: 1,
          },
          { l: "Potential severity", k: "pot", t: "select", o: SEV, req: 1 },
          { l: "Location on board" },
          {
            l: "Reported by",
            k: "rep",
            t: "select",
            o: [
              "Anonymous",
              "AB Seaman",
              "Bosun",
              "Oiler",
              "3rd Officer",
              "2nd Officer",
              "Chief Officer",
              "Cadet",
              "Other",
            ],
          },
          { l: "What happened?", k: "desc", t: "textarea", req: 1 },
          { l: "What could have happened?", t: "textarea" },
          { l: "Immediate action taken", t: "textarea" },
          { l: "Photo", t: "file" },
        ],
      },
    ],
    target: {
      table: "tbl-nm",
      row: (v, id, a, st) => [
        `<strong>${id}</strong>`,
        today(),
        v.vessel,
        v.cat,
        B(
          (parseInt(v.pot) || 1) >= 4
            ? "High"
            : (parseInt(v.pot) || 1) === 3
              ? "Medium"
              : "Low",
          (parseInt(v.pot) || 1) >= 4 ? "red" : "gold",
        ),
        v.rep || "Anonymous",
        short(v.desc, 44),
        st || B("With Master", "blue"),
        `<button class="tbtn sm" onclick="openRec('${id}',this)">Open</button>`,
      ],
    },
  },

  "f-obs": {
    vesselOnly: true,
    title: "Safety Observation",
    icon: "fa-clipboard-check",
    prefix: "OBS",
    next: "Logged — trended monthly",
    route:
      "Recorded in the observation register. Unsafe items with stop-work are copied to the Safety Manager.",
    sections: [
      {
        h: "Observation",
        f: [
          V,
          { l: "Date", t: "date", req: 1 },
          {
            l: "Category",
            k: "cat",
            t: "select",
            o: [
              "PPE",
              "Housekeeping",
              "Lifting",
              "Working at height",
              "Navigation",
              "Enclosed space",
              "Hot work",
              "Tools & equipment",
              "Mooring",
              "Behaviour",
            ],
            req: 1,
          },
          {
            l: "Type",
            k: "type",
            t: "select",
            o: ["Safe act", "Unsafe act", "Unsafe condition"],
            req: 1,
          },
          {
            l: "Observer (rank)",
            k: "obs",
            t: "select",
            o: [
              "Vessel Safety Officer",
              "Master",
              "Chief Officer",
              "Chief Engineer",
              "Bosun",
              "Fleet Safety Officer (visit)",
            ],
          },
          { l: "Stop-work applied?", t: "select", o: ["No", "Yes"] },
          { l: "Description", k: "desc", t: "textarea", req: 1 },
          { l: "Intervention / action taken", k: "act", t: "textarea", req: 1 },
        ],
      },
    ],
    target: {
      table: "tbl-obs",
      row: (v, id) => [
        `<strong>${id}</strong>`,
        today(),
        v.vessel,
        v.cat,
        B(
          v.type === "Safe act" ? "Safe" : "Unsafe",
          v.type === "Safe act" ? "green" : "red",
        ),
        v.obs,
        short(v.desc, 40),
        short(v.act, 40),
      ],
    },
  },

  "f-ra": {
    vesselOnly: true,
    title: "Risk Assessment",
    icon: "fa-scale-balanced",
    wide: 1,
    prefix: "RA",
    wf: "WF-RA",
    step: 1,
    next: "Master sign → FSO completeness check",
    route:
      "Master signs → Fleet Safety Officer → Superintendent → Safety Manager (≥12) → DPA (≥20).",
    sections: [
      {
        h: "1. Task",
        f: [
          V,
          {
            l: "Task / activity",
            k: "task",
            req: 1,
            p: "e.g. Cargo tank entry for inspection",
          },
          { l: "Location" },
          {
            l: "Frequency",
            t: "select",
            o: ["Routine", "Non-routine", "One-off", "Emergency"],
          },
          { l: "Team size", t: "number" },
          { l: "Planned date", t: "date" },
        ],
      },
      {
        h: "2. Hazards & controls (5 × 5 matrix)",
        f: [
          {
            l: "Hazard lines",
            k: "haz",
            t: "rows",
            n: 2,
            calc: [
              [2, 3, 4],
              [6, 7, 8],
            ],
            cols: [
              { l: "Hazard", w: 140 },
              { l: "Consequence", w: 120 },
              { l: "L", t: "select", o: L5 },
              { l: "S", t: "select", o: L5 },
              { l: "Initial risk", t: "calc" },
              { l: "Controls", w: 160 },
              { l: "Res. L", t: "select", o: L5 },
              { l: "Res. S", t: "select", o: L5 },
              { l: "Residual", t: "calc" },
            ],
          },
        ],
      },
      {
        h: "3. Requirements",
        f: [
          {
            l: "Permits required",
            t: "check",
            o: [
              "Hot work",
              "Enclosed space",
              "Work aloft",
              "Overside",
              "Electrical isolation",
              "None",
            ],
          },
          {
            l: "PPE required",
            t: "check",
            o: [
              "Helmet",
              "Safety shoes",
              "Gloves",
              "Goggles",
              "Harness",
              "SCBA",
              "Gas detector",
              "Coverall",
              "Ear protection",
            ],
          },
          {
            l: "Highest initial risk",
            k: "score",
            t: "select",
            o: ["Low (1–5)", "Medium (6–11)", "High (12–19)", "Extreme (≥ 20)"],
            req: 1,
          },
          { l: "Review date", t: "date" },
        ],
      },
    ],
    target: [
      {
        table: "tbl-ra",
        row: (v, id, a, st) => [
          `<strong>${id}</strong>`,
          v.vessel,
          short(v.task, 36),
          "—",
          B(
            v.score.split(" ")[0],
            v.score.startsWith("High") || v.score.startsWith("Extreme")
              ? "red"
              : v.score.startsWith("Medium")
                ? "gold"
                : "green",
          ),
          st || B("With Master", "blue"),
          `<button class="tbtn sm" onclick="openRec('${id}',this)">Open</button>`,
        ],
      },
    ],
  },

  "m-capa": {
    title: "Create CAPA",
    icon: "fa-rotate",
    prefix: "CAPA",
    wf: "WF-CAPA",
    step: 1,
    draftRow: true,
    next: "Owner action → evidence → FSO verification",
    route:
      "Owner is notified. Reminder 3 days before due; escalates to Safety Manager at due + 7 days.",
    sections: [
      {
        h: "Corrective / preventive action",
        f: [
          {
            l: "Source reference",
            k: "src",
            req: 1,
            p: "INC-, NM-, INSP-, NCR-",
          },
          { l: "Type", t: "select", o: ["Corrective", "Preventive", "Both"] },
          V,
          {
            l: "Owner",
            k: "owner",
            t: "select",
            o: [
              "Master",
              "Chief Officer",
              "Chief Engineer",
              "Vessel Safety Officer",
              "Safety Superintendent",
              "Fleet Safety Officer",
              "Technical Superintendent",
            ],
            req: 1,
          },
          { l: "Due date", k: "due", t: "date", req: 1 },
          { l: "Severity", t: "select", o: ["Minor", "Major"] },
          { l: "Root cause", k: "rc", t: "textarea", req: 1 },
          { l: "Action required", k: "act", t: "textarea", req: 1 },
          {
            l: "Verification method",
            t: "select",
            o: [
              "Document review",
              "Photo / video evidence",
              "Next inspection",
              "Remote interview",
            ],
          },
        ],
      },
    ],
    target: {
      table: "tbl-capa",
      row: (v, id) => [
        `<strong>${id}</strong>`,
        v.src,
        v.vessel,
        short(v.rc, 30),
        short(v.act, 36),
        v.owner,
        v.due || "—",
        B("In Progress", "blue"),
      ],
    },
  },

  "f-eq": {
    title: "Equipment Record / Defect Report",
    icon: "fa-fire-extinguisher",
    prefix: "EQ",
    wf: "WF-EQ",
    step: 2,
    vesselOnly: true,
    next: "Technical Superintendent — work order (48h)",
    route:
      "Defects go to Technical. Detainable items also alert the PSC Coordinator and Safety Manager at once.",
    prep: (v) => {
      if (v.det !== "Yes") return;
      STORE.notes.unshift({
        to: ["PSC", "SM"],
        ref: "EQ",
        text: `Detainable defect reported — ${v.item} on ${v.vessel}`,
        time: nowStr(),
        read: [],
      });
    },
    sections: [
      {
        h: "Equipment",
        f: [
          V,
          {
            l: "Equipment type",
            k: "etype",
            t: "select",
            o: ["LSA", "FFA", "Comms", "Navigation safety", "PPE"],
            req: 1,
          },
          { l: "Item", k: "item", req: 1, p: "e.g. Liferaft 25p (Stbd)" },
          { l: "Serial / tag no." },
          { l: "Location on board" },
          { l: "Quantity", k: "qty", t: "number", v: "1" },
          { l: "Last service", t: "date" },
          { l: "Next service due", t: "date" },
        ],
      },
      {
        h: "Condition",
        f: [
          {
            l: "Condition",
            k: "cond",
            t: "select",
            o: [
              "Serviceable",
              "Defective",
              "Expired / overdue service",
              "Missing",
              "Condemned",
            ],
            req: 1,
          },
          {
            l: "PSC detainable?",
            k: "det",
            t: "select",
            o: ["No", "Yes", "Possible"],
          },
          { l: "Defect description", t: "textarea" },
          {
            l: "Action required",
            t: "select",
            o: [
              "None",
              "Service at next port",
              "Replace before sailing",
              "Order spares",
              "Shore service",
              "Notify Class",
            ],
          },
          { l: "Evidence", t: "file" },
        ],
      },
    ],
    target: {
      table: "tbl-eq",
      row: (v, id) => [
        `<strong>${v.item}</strong><div class="muted" style="font-size:10px">${id}</div>`,
        v.etype,
        v.vessel,
        v.qty || 1,
        "—",
        "—",
        B(v.cond, v.cond === "Serviceable" ? "green" : "red"),
        v.det === "Yes" ? B("Detainable", "red") : B("To Technical", "blue"),
      ],
    },
    toast: (v, id) =>
      `${id} logged${v.det === "Yes" ? " — PSC Coordinator & Safety Manager alerted" : " → Technical Superintendent"}`,
  },

  "m-escalate": {
    title: "Raise Escalation",
    icon: "fa-arrow-up-right-from-square",
    prefix: "ESC",
    wf: "WF-ESC",
    step: 1,
    mine: false,
    next: "Waiting for the person escalated to to acknowledge",
    route:
      "The person you escalate to must Acknowledge, then Resolve, Return it to you with a reason, or Escalate further. You confirm the resolution.",
    btns: [
      { l: "Save Draft", a: "draft" },
      { l: "Escalate", a: "send", c: "orange", i: "fa-arrow-up" },
    ],
    prep: (v) => {
      const to = {
        "Safety Superintendent": "SUPT",
        "Safety Manager": "SM",
        DPA: "DPA",
        "QHSE Manager": "QM",
        "PSC Coordinator": "PSC",
        "Env. Compliance Officer": "ENV",
        "Vetting Coordinator": "VC",
        "Fleet Safety Officer": "FSO",
        "Technical Superintendent": "TECH",
        "Crewing Superintendent": "CRW",
        "MD Director": "MD",
      };
      v.esc_to_role = to[v.to] || v.to;
      if (!v.raiser_role) v.raiser_role = ROLE;
      v.title = v.subj;
    },
    sections: [
      {
        h: "Escalation",
        f: [
          {
            l: "Escalate to",
            k: "to",
            t: "select",
            o: [
              "Safety Superintendent",
              "Safety Manager",
              "DPA",
              "QHSE Manager",
              "PSC Coordinator",
              "Env. Compliance Officer",
              "Vetting Coordinator",
              "Fleet Safety Officer",
              "Technical Superintendent",
              "Crewing Superintendent",
              "MD Director",
            ],
            req: 1,
          },
          {
            l: "Reason",
            k: "why",
            t: "select",
            o: [
              "Serious incident",
              "Detention risk",
              "Budget above my limit",
              "Equipment defect not actioned",
              "Crew competency gap",
              "SLA breached — no response",
              "Safety concern",
              "Decision above my authority",
              "Regulatory / vetting risk",
            ],
            req: 1,
          },
          {
            l: "Priority",
            k: "pri",
            t: "select",
            o: ["Normal", "High", "Critical"],
            req: 1,
          },
          { l: "Related record", k: "rel", p: "INC-, EQ-, RA-, DRL-…" },
          { l: "Vessel", k: "vessel", t: "select", o: ["All", ...VS] },
          { l: "Decision needed by", k: "need_by", t: "date" },
          { l: "Subject", k: "subj", req: 1 },
          {
            l: "Details & decision needed",
            k: "details",
            t: "textarea",
            req: 1,
            p: "What happened, what you tried, and what you need the other person to decide",
          },
          { l: "Attachments", t: "file" },
        ],
      },
    ],
    toast: (v, id, a) =>
      a === "draft"
        ? "Draft saved"
        : `${id} escalated to ${v.to} — waiting for Acknowledge`,
  },
  "f-esc-resubmit": {
    title: "Returned Escalation",
    icon: "fa-rotate-left",
    wf: "WF-ESC",
    step: 1,
    next: "Back with the person escalated to",
    route:
      "Add the information asked for and resubmit, or withdraw the escalation.",
    btns: [
      { l: "Withdraw", a: "reject", c: "danger", i: "fa-xmark" },
      { l: "Resubmit", a: "send", c: "orange", i: "fa-arrow-up" },
    ],
    sections: [
      {
        h: "Escalation",
        f: [
          { l: "Escalation", k: "ref", t: "ro" },
          { l: "Raised by", k: "raiser", t: "ro" },
          { l: "Priority", k: "pri", t: "ro" },
          { l: "Reason", k: "why", t: "ro" },
          { l: "Related record", k: "rel", t: "ro" },
          { l: "Subject", k: "subj", t: "ro" },
          { l: "Details & decision needed", k: "details", t: "ro" },
        ],
      },
      {
        h: "Your answer",
        f: [
          {
            l: "Additional information",
            k: "more",
            t: "textarea",
            req: 1,
            p: "Required to resubmit",
          },
        ],
      },
    ],
  },
  "f-esc-ack": {
    title: "Acknowledge Escalation",
    icon: "fa-handshake",
    wf: "WF-ESC",
    step: 2,
    next: "Acknowledged — resolve within the SLA",
    route:
      "Acknowledge to accept it. Return it to the raiser if it is not an escalation matter or information is missing (reason required).",
    btns: [
      { l: "Return to raiser", a: "return", c: "gold", i: "fa-rotate-left" },
      { l: "Escalate further", a: "escalate", c: "orange", i: "fa-arrow-up" },
      { l: "Acknowledge", a: "acknowledge", c: "pri", i: "fa-check" },
    ],
    sections: [
      {
        h: "Escalation",
        f: [
          { l: "Escalation", k: "ref", t: "ro" },
          { l: "Raised by", k: "raiser", t: "ro" },
          { l: "Priority", k: "pri", t: "ro" },
          { l: "Reason", k: "why", t: "ro" },
          { l: "Related record", k: "rel", t: "ro" },
          { l: "Subject", k: "subj", t: "ro" },
          { l: "Details & decision needed", k: "details", t: "rotext" },
        ],
      },
      {
        h: "Acknowledgement",
        f: [
          { l: "Planned decision by", k: "plan_by", t: "date" },
          { l: "Note to raiser", k: "ack_note", t: "textarea" },
        ],
      },
      AUDIT_REASON,
    ],
  },
  "f-esc-resolve": {
    title: "Resolve Escalation",
    icon: "fa-gavel",
    wf: "WF-ESC",
    step: 3,
    wide: 1,
    next: "Raiser confirms the resolution",
    route:
      "Record the decision and the action taken. The raiser then confirms or reopens. Escalate further sends it one level up (reason required).",
    btns: [
      { l: "Return to raiser", a: "return", c: "gold", i: "fa-rotate-left" },
      { l: "Escalate further", a: "escalate", c: "orange", i: "fa-arrow-up" },
      { l: "Resolve", a: "approve", c: "success", i: "fa-gavel" },
    ],
    sections: [
      {
        h: "Escalation",
        f: [
          { l: "Escalation", k: "ref", t: "ro" },
          { l: "Raised by", k: "raiser", t: "ro" },
          { l: "Priority", k: "pri", t: "ro" },
          { l: "Reason", k: "why", t: "ro" },
          { l: "Related record", k: "rel", t: "ro" },
          { l: "Subject", k: "subj", t: "ro" },
          {
            l: "Details & decision needed",
            k: "details",
            t: "rotext",
          },
        ],
      },
      {
        h: "Decision",
        f: [
          {
            l: "Decision",
            k: "decision",
            t: "select",
            o: [
              "Approved as requested",
              "Approved with changes",
              "Action taken directly",
              "Not approved — alternative given",
              "Referred to another department",
            ],
            reqOn: ["approve"],
            conditionalMarker: true,
            h: "Required to Resolve — kept in the audit trail",
          },
          {
            l: "Action taken / instructions",
            k: "resolution",
            t: "textarea",
            reqOn: ["approve"],
            conditionalMarker: true,
            h: "Required to Resolve — kept in the audit trail",
          },
          { l: "Follow-up record created", k: "follow_ref", p: "TSK-, CAPA-, BUD-, DRL-…" },
          { l: "Evidence", t: "file" },
        ],
      },
      AUDIT_REASON,
    ],
  },
  "f-esc-confirm": {
    title: "Confirm Escalation Resolution",
    icon: "fa-flag-checkered",
    wf: "WF-ESC",
    step: 4,
    next: "Closed",
    route: "Close if the resolution answers your escalation. Reopen sends it back with your reason.",
    btns: [
      { l: "Reopen", a: "return", c: "gold", i: "fa-rotate-left" },
      { l: "Close", a: "close", c: "success", i: "fa-check" },
    ],
    sections: [
      {
        h: "Resolution received",
        f: [
          { l: "Escalation", k: "ref", t: "ro" },
          { l: "Subject", k: "subj", t: "ro" },
          { l: "Escalated to", k: "to", t: "ro" },
          { l: "Decision", k: "decision", t: "ro" },
          { l: "Action taken", k: "resolution", t: "ro" },
          { l: "Follow-up record", k: "follow_ref", t: "ro" },
        ],
      },
    ],
  },
  "f-doc-cr": {
    title: "Propose SMS Document Change",
    icon: "fa-file-pen",
    wf: "WF-DOC",
    step: 1,
    prefix: "DOC",
    draftRow: true,
    next: "QHSE Manager review (10d)",
    route:
      "The QHSE Manager reviews and drafts the revision; the DPA approves before it is published.",
    sections: [
      {
        f: [
          {
            l: "Document",
            k: "docno",
            t: "select",
            o: [
              "SMS-001 Safety & Environmental Policy",
              "SMS-010 Emergency Muster & Abandon Ship",
              "SMS-024 Enclosed Space Entry",
              "SMS-035 Hot Work Permit",
              "SMS-042 Navigation in Restricted Waters",
              "FORM-PTW-01 Permit to Work",
              "CHK-028 Bridge Departure Checklist",
              "Other (state below)",
            ],
            req: 1,
          },
          {
            l: "Type of change",
            t: "select",
            o: [
              "Correction",
              "Improvement",
              "New requirement (regulation)",
              "Lessons learned (incident / near miss)",
              "Delete document",
            ],
          },
          { l: "Related record", p: "INC-, NM-, NCR-, AUD-" },
          { l: "Proposed change", k: "title", req: 1, full: true },
          { l: "Reason", k: "desc", t: "textarea", req: 1 },
          { l: "Marked-up draft", t: "file" },
        ],
      },
    ],
    toast: (v, id) => `${id} sent to the QHSE Manager for review`,
  },

  "m-report": {
    title: "Generate Report",
    icon: "fa-file-lines",
    prefix: "RPT",
    mine: false,
    btns: [{ l: "Generate", a: "submit", c: "pri", i: "fa-file-export" }],
    route: "Report is generated and saved to Reports.",
    sections: [
      {
        f: [
          {
            l: "Report",
            k: "rep",
            t: "select",
            o: [
              "Monthly Fleet Safety Report",
              "Incident Investigation Pack",
              "Management Review Input",
              "Drill Compliance",
              "CAPA Status",
              "PTW Compliance",
              "Near Miss Trend",
              "My Records Summary",
            ],
            req: 1,
          },
          {
            l: "Period",
            t: "select",
            o: ["This month", "Last month", "This quarter", "Year to date"],
          },
          { l: "Vessels", t: "select", o: VS_ALL },
          { l: "Format", t: "select", o: ["PDF", "Excel", "Word"] },
          {
            l: "Send to",
            t: "select",
            o: ["Download only", "Safety Manager", "DPA", "DPA + QHSE Manager"],
          },
        ],
      },
    ],
    toast: (v) => `${v.rep} generated`,
  },
});

/* ---------- standard terminology (used on every portal) ---------- */
const TERMS = {
  esc: [
    ["Escalated","purple","Raised and sent to the person above; waiting for them to acknowledge."],
    ["Acknowledged","teal","The person escalated to has accepted it and is working on a decision."],
    ["Returned","gold","Sent back to the raiser with a reason — more information needed or not an escalation matter."],
    ["Resolved · Pending Confirmation","purple","Decision and action recorded; waiting for the raiser to confirm."],
    ["Reopened","gold","The raiser did not accept the resolution (reason required); back with the person escalated to."],
    ["Closed","green","Raiser confirmed the resolution (or an auto-escalation was resolved)."],
    ["Withdrawn","gray","The raiser withdrew a returned escalation (reason required)."],
  ],
  status: [
    ["Draft", "gray", "Saved but not sent. Only the creator can see it."],
    ["Submitted", "blue", "Sent into its workflow; the first reviewer has it."],
    ["In Progress", "blue", "Moving through workflow steps."],
    [
      "Returned",
      "gold",
      "Sent back one step for correction or more information.",
    ],
    ["Approved", "green", "A decision step was passed."],
    ["Rejected", "red", "Stopped at a decision step — the record ends."],
    ["Escalated", "purple", "Sent up a level under the Escalation Matrix."],
    ["Issued", "green", "A bulletin released to vessels."],
    ["Verified", "green", "Evidence checked and accepted."],
    ["Closed", "green", "Workflow complete. No further action."],
  ],
  task: [
    [
      "Assigned",
      "blue",
      "Task created and sent; waiting for the assignee to acknowledge (24h).",
    ],
    [
      "Acknowledged",
      "teal",
      "Assignee has accepted the task and is working on it.",
    ],
    [
      "Clarification Requested",
      "gold",
      "Assignee returned it to the assigner with a question.",
    ],
    [
      "Closed Out · Pending Verification",
      "purple",
      "Assignee finished the work and attached evidence.",
    ],
    [
      "Reopened",
      "gold",
      "Assigner did not accept the close-out; back with the assignee.",
    ],
    ["Closed", "green", "Assigner verified the close-out."],
  ],
  actions: [
    ["Submit", "Send a new record into its workflow."],
    ["Acknowledge", "Accept a task assigned to you."],
    ["Return", "Send back one step with a reason."],
    ["Approve", "Pass a decision step."],
    ["Reject", "Stop the record at a decision step."],
    ["Escalate", "Send up a level (see Escalation Matrix)."],
    ["Verify", "Check evidence / close-out and accept it."],
    [
      "Close Out",
      "Done by the person who did the work: finished, evidence attached.",
    ],
    [
      "Verify & Close",
      "Done by the assigner: accepts the close-out and closes the task.",
    ],
    [
      "Reopen",
      "Assigner rejects the close-out; task goes back to the assignee.",
    ],
    ["Close", "Final step of a record, by its owner."],
  ],
};

/* ===================== Safety Manager (L4) — review & decision forms ===================== */
const ROLE = "SM",
  MYLEVEL = 4;
const DEC3 = [
  { l: "Reject", a: "reject", c: "danger", i: "fa-xmark" },
  { l: "Return for revision", a: "return", c: "gold", i: "fa-rotate-left" },
  { l: "Approve", a: "approve", c: "success", i: "fa-check" },
];
Object.assign(FORMS, {
  "m-investigate": {
    title: "Appoint Investigator",
    icon: "fa-magnifying-glass",
    wf: "WF-INC",
    step: 3,
    prep: (values) => {
      const investigatorRole = {
        "David Chen — Safety Superintendent": "SUPT",
        "Ahmad Hassan — Fleet Safety Officer": "FSO",
        "Capt. James Wilson — myself": "SM",
        "Vessel Master (on-board)": "MASTER",
        "External investigator": "EXT",
      }[values.lead_investigator];
      if (investigatorRole) values.investigator_role = investigatorRole;
    },
    next: "Investigator notified — report due per SLA",
    route:
      "Investigator gets the case file. Severity 4–5 automatically copies the DPA.",
    pre: (c) => ({
      ref: c[0] + (c[2] ? " — " + c[2] : ""),
      desc: c[6] || c[1],
    }),
    btns: [
      { l: "Escalate to DPA", a: "escalate", c: "orange" },
      { l: "Appoint & start", a: "assign", c: "pri", i: "fa-play" },
    ],
    sections: [
      {
        h: "Case",
        f: [
          { l: "Record", k: "ref", t: "ro" },
          { l: "Summary", k: "desc", t: "ro" },
          { l: "Confirmed severity", t: "select", o: SEV, req: 1 },
          {
            l: "Classification",
            t: "select",
            o: [
              "Accident",
              "Incident",
              "Dangerous occurrence",
              "High-potential near miss",
            ],
          },
        ],
      },
      {
        h: "Investigation",
        f: [
          {
            l: "Lead investigator",
            t: "select",
            o: [
              "David Chen — Safety Superintendent",
              "Ahmad Hassan — Fleet Safety Officer",
              "Capt. James Wilson — myself",
              "Vessel Master (on-board)",
              "External investigator",
            ],
            req: 1,
          },
          {
            l: "Method",
            t: "select",
            o: [
              "5-Why",
              "Root Cause Analysis (RCA)",
              "Bow-Tie",
              "HFACS (human factors)",
              "Fault tree",
            ],
          },
          { l: "Report due", t: "date", req: 1 },
          { l: "Team members", p: "Names" },
          {
            l: "Notify",
            t: "check",
            o: [
              "DPA",
              "QHSE Manager",
              "Crewing Superintendent",
              "Technical Superintendent",
              "P&I Club",
              "Env. Compliance Officer",
            ],
          },
          {
            l: "Terms of reference",
            t: "textarea",
            req: 1,
            p: "Scope, evidence to collect, people to interview",
          },
        ],
      },
      {
        ...AUDIT_REASON,
        f: AUDIT_REASON.f.map((field) => ({
          ...field,
          reqOn: ["escalate"],
          h: "Required to Escalate — kept in the audit trail",
        })),
      },
    ],
  },

  "f-invrep": {
    title: "Review Investigation Report",
    icon: "fa-file-circle-check",
    wide: 1,
    wf: "WF-INC",
    step: 5,
    next: "CAPA issued to owner",
    route:
      "Approving creates the CAPAs and sends them to their owners. Returning sends the report back to the investigator.",
    pre: (c) =>
      c.length >= 9
        ? {
            ref: c[0] + " — " + c[2],
            rc: "Vessel report: " + c[6],
            capa: "Toolbox talk on board; housekeeping check",
          }
        : {
            ref: c[0] + " — " + c[1],
            investigator: (c[4] || "—").replace(
              " (FSO)",
              " — Fleet Safety Officer",
            ),
            rc: c[2] || "",
            capa: c[3] || "",
          },
    btns: DEC3,
    sections: [
      {
        h: "Report",
        f: [
          { l: "Incident", k: "ref", t: "ro" },
          { l: "Investigator", k: "investigator", t: "ro", v: "Ahmad Hassan — Fleet Safety Officer" },
          { l: "Root cause (from report)", k: "rc", t: "ro", full: 1 },
          { l: "Proposed CAPA", k: "capa", t: "ro", full: 1 },
        ],
      },
      {
        h: "Quality check",
        f: [
          {
            l: "Report quality",
            t: "checklist",
            o: [
              "Sequence of events is clear and time-stamped",
              'Root cause goes beyond "human error"',
              "Witness statements attached",
              "Evidence (photos, logs) attached",
              "Each root cause has a CAPA",
              "CAPA owners and due dates are realistic",
            ],
          },
        ],
      },
      {
        h: "Decision",
        f: [
          { l: "Final severity", t: "select", o: SEV },
          {
            l: "Lessons-learned bulletin?",
            t: "select",
            o: ["Yes — Fleet Safety Officer to draft", "No"],
          },
          { l: "Comments to investigator", t: "textarea" },
        ],
      },
      { ...AUDIT_REASON },
    ],
  },

  "m-risk": {
    title: "Approve Risk Assessment",
    icon: "fa-scale-balanced",
    wide: 1,
    wf: "WF-RA",
    step: 5,
    next: "Published to fleet risk register (or DPA if ≥ 20)",
    route:
      "Score ≥ 20 goes on to the DPA after your approval; the task cannot start until then.",
    pre: (c) => {
      if (!c[0].startsWith("SM-")) return { ref: c[0], vessel: c[1], task: c[2], score: c[4] };
      const [, ref, task, score] = c[2].match(/^(RA-\d+)\s+(.+?)\s+\(([^)]+)\)$/) || [];
      return { ref: ref || c[0], vessel: c[3], task: task || c[2], score: score || "—" };
    },
    btns: DEC3,
    sections: [
      {
        h: "Risk assessment",
        f: [
          { l: "RA", k: "ref", t: "ro" },
          { l: "Vessel", k: "vessel", t: "ro" },
          { l: "Task", k: "task", t: "ro" },
          { l: "Initial score", k: "score", t: "ro" },
          { l: "Prepared by", t: "ro", v: "Vessel Safety Officer (C/O) — signed by Master" },
          { l: "Superintendent review", t: "ro", v: "David Chen — Recommended" },
        ],
      },
      {
        h: "Controls check",
        f: [
          {
            l: "Control review",
            t: "checklist",
            o: [
              "Hazards cover all job steps",
              "Controls follow hierarchy (eliminate → PPE)",
              "Permit(s) identified",
              "Rescue / emergency arrangements",
              "Competent persons named",
              "Residual risk is ALARP",
            ],
          },
        ],
      },
      {
        h: "Decision",
        f: [
          {
            l: "Residual risk accepted",
            t: "select",
            o: ["Low", "Medium", "High — needs DPA"],
            req: 1,
          },
          { l: "Next review date", t: "date" },
          {
            l: "Additional controls / remarks",
            t: "textarea",
            p: "e.g. No work aloft when rolling > 5°",
          },
        ],
      },
      {
        h: "Reason (audit)",
        f: [
          {
            l: "Reason / note",
            k: "audit_reason",
            t: "textarea",
            reqOn: ["reject", "return"],
            conditionalMarker: true,
            p: AUDIT_REASON.f[0].p,
          },
        ],
      },
    ],
  },

  "f-nm-decide": {
    title: "Near Miss Decision",
    icon: "fa-eye",
    wf: "WF-NM",
    step: 4,
    next: "Fleet Safety Officer notified",
    route:
      "Investigate → enters the incident workflow at Step 3. Close → FSO drafts lessons learned.",
    pre: (c) => ({ ref: c[0] + " — " + c[2], desc: c[6], pot: c[4] }),
    btns: [
      { l: "Close — no action", a: "close", c: "" },
      { l: "Close + lessons learned", a: "approve", c: "success" },
      { l: "Investigate", a: "escalate", c: "pri", i: "fa-magnifying-glass" },
    ],
    sections: [
      {
        f: [
          { l: "Near miss", k: "ref", t: "ro" },
          { l: "Potential", k: "pot", t: "ro" },
          { l: "Description", k: "desc", t: "ro", full: 1 },
          { l: "FSO classification", t: "ro", v: "Recurring — 3rd in 60 days (fleet)" },
          { l: "Decision notes", t: "textarea" },
        ],
      },
    ],
  },

  "f-bud": {
    title: "Approve Spend Request",
    icon: "fa-sack-dollar",
    wf: "WF-BUD",
    step: 1,
    showStep: false,
    wfTitle: "Spend Request — Approve, Commit, Receive & Pay",
    wide: 1,
    apiRequired: true,
    next: "Finance — release PO",
    route:
      "You are the approver for this amount. Approving commits the money on the budget line at once; it can no longer be spent twice. Finance then releases the PO.",
    pre: (c) => ({ ref: c[0], desc: c[2], vessel: c[3], req: c[4], amt: c[5] }),
    btns: [
      { l: "Reject", a: "reject", c: "danger" },
      { l: "Return to requester", a: "return", c: "gold", i: "fa-rotate-left" },
      { l: "Approve", a: "approve", c: "success", i: "fa-check" },
    ],
    sections: [
      {
        h: "Request",
        f: [
          { l: "Request", k: "ref", t: "ro" },
          { l: "Requested by", k: "req", t: "ro" },
          { l: "Item / service", k: "desc", t: "ro" },
          { l: "Amount", k: "amt", t: "ro" },
          { l: "Budget line", k: "budget_line_display", t: "ro" },
          { l: "Available on line now", k: "available", t: "ro" },
        ],
      },
      {
        h: "Quotes",
        f: [
          {
            l: "Supplier quotes",
            k: "quotes",
            t: "rows",
            n: 0,
            readOnly: true,
            emptyText: "None reported",
            cols: [
              { l: "Supplier", t: "ro" },
              { l: "Amount (USD)", t: "ro" },
              { l: "Lead time", t: "ro" },
            ],
          },
        ],
      },
      {
        h: "Justification",
        f: [{ l: "Justification", k: "just", t: "ro", full: 1 }],
      },
      {
        h: "Approval",
        f: [
          {
            l: "Checks",
            k: "checks",
            t: "checklist",
            o: [
              "Within the line’s available balance",
              "Quotes compared / single source justified",
              "Needed for safety / compliance",
              "Supplier approved",
            ],
          },
          { l: "Conditions / remarks", k: "remarks", t: "textarea" },
        ],
      },
      AUDIT_REASON,
    ],
  },
  "f-bud-voucher": {
    title: "Authorise Payment Voucher",
    icon: "fa-file-invoice-dollar",
    wide: 1,
    apiRequired: true,
    route:
      "Three-way check — PO / approval, invoice, voucher. Authorise only if payee, account and amount match. Return sends it back to the requester with your reason.",
    btns: [
      { l: "Return to requester", a: "return", c: "gold", i: "fa-rotate-left" },
      { l: "Authorise payment", a: "authorize", c: "success", i: "fa-file-circle-check" },
    ],
    sections: [
      {
        h: "Payment voucher",
        f: [
          { l: "Voucher", k: "voucher", t: "ro", v: "PV-2026-201" },
          { l: "Pay to", k: "pay_to", t: "ro", v: "Bayside Maritime Training" },
          { l: "Method", k: "method", t: "ro", v: "Bank transfer to supplier" },
          { l: "Account", k: "account", t: "ro", v: "Demo Bank Manila · •••• 6789" },
          { l: "Amount to pay", k: "amount_to_pay", t: "ro", v: "$5,850" },
          { l: "Pay by", k: "pay_by", t: "date", v: "2026-05-05" },
          { l: "Invoice", k: "invoice", t: "ro", v: "BMT-2231 · $5,850" },
          { l: "PO / approved", k: "po_approved", t: "ro", v: "PO-2026-459 · approved $6,000" },
        ],
      },
      {
        h: "Evidence",
        f: [
          { l: "Request", k: "ref", t: "ro", v: "BUD-2026-059" },
          { l: "Item / service", k: "desc", t: "ro", v: "Enclosed space rescue training — Manila (6 officers)" },
          { l: "Delivered", k: "delivered", t: "ro", v: "Service completed" },
          { l: "Work done / remarks", k: "work_remarks", t: "textarea", v: "6 officers completed; certificates issued." },
        ],
      },
      {
        h: "Authorisation",
        f: [
          {
            l: "Checks",
            k: "checks",
            t: "rows",
            req: 1,
            v: [
              ["Payee matches the invoice / claimant", "Yes", ""],
              ["Account details verified (call-back or known supplier)", "Yes", ""],
              ["Amount ≤ invoice and within approval", "Yes", ""],
              ["Bill and delivery / completion report attached", "Yes", ""],
            ],
            cols: [
              { l: "Check item", t: "label" },
              { l: "Result", t: "select", o: ["Yes", "No", "N/A"] },
              { l: "Remarks" },
            ],
          },
          { l: "Remarks", k: "remarks", t: "textarea" },
        ],
      },
      AUDIT_REASON,
    ],
  },

  "f-bud-req": {
    title: "Spend Request",
    icon: "fa-sack-dollar",
    prefix: "BUD",
    wf: "WF-BUD",
    step: 1,
    stepTotal: 10,
    wfTitle: "Spend Request — Approve, Commit, Receive & Pay",
    apiRequired: true,
    next: "Budget holder review",
    route:
      "Charged to the budget line you pick. One approval by amount: never your own request. Approval commits the money; payment spends it.",
    sections: [
      {
        h: "Request",
        f: [
          { l: "Vessel", k: "vessel", t: "select", o: VS_ALLS, req: 1 },
          {
            l: "Budget line",
            k: "line_id",
            t: "select",
            o: ["S-LSA", "S-PPE", "S-TRN", "S-INS", "S-EMG"],
            req: 1,
          },
          { l: "Item / service", k: "item", req: 1 },
          { l: "Amount (USD)", k: "amt", t: "number", min: 0.01, step: 0.01, req: 1 },
          { l: "Needed by", k: "needed_by", t: "date" },
          { l: "Supplier (preferred)", k: "supplier" },
        ],
      },
      {
        h: "Quotes & justification",
        f: [
          {
            l: "Quotes",
            k: "quote_rows",
            t: "rows",
            n: 2,
            cols: [
              { l: "Supplier" },
              { l: "Amount (USD)", t: "number", min: 0, step: 0.01 },
              { l: "Lead time" },
            ],
          },
          { l: "Justification", k: "just", t: "textarea", req: 1 },
          { l: "Related record", k: "related", p: "CAPA-, EQ-, INSP-, NCR-" },
          {
            l: "Quotation files",
            k: "quote_files",
            t: "file",
            accept: ".pdf,.jpg,.jpeg,.png",
            h: "Attach a PDF or photo of each quotation.",
          },
        ],
      },
    ],
  },
  "f-btu-req": {
    title: "Request Top-up / Transfer",
    icon: "fa-right-left",
    prefix: "BTU",
    wf: "WF-BTU",
    step: 1,
    next: "DPA approval",
    route:
      "Top-ups use the unallocated pool. Transfers move available funds between your own budget lines and require DPA approval.",
    sections: [
      {
        f: [
          {
            l: "Type",
            k: "kind",
            t: "select",
            o: ["Top-up from unallocated pool", "Transfer between budget lines"],
            req: 1,
          },
          {
            l: "Destination line",
            k: "line_id",
            t: "select",
            o: ["S-LSA", "S-PPE", "S-TRN", "S-INS", "S-EMG"],
            req: 1,
          },
          { l: "Source line (transfer only)", k: "from_id", t: "select", o: ["S-LSA", "S-PPE", "S-TRN", "S-INS", "S-EMG"] },
          { l: "Amount (USD)", k: "amt", t: "number", req: 1 },
          { l: "Justification", k: "just", t: "textarea", req: 1 },
          { l: "Related spend request", k: "rel" },
        ],
      },
    ],
  },
  "f-claim": {
    title: "Already Paid — Claim / Settlement",
    icon: "fa-receipt",
    prefix: "CLM",
    wf: "WF-CLM",
    step: 1,
    stepTotal: 7,
    wfTitle: "Already Paid — Claim / Settlement (retrospective)",
    wide: 1,
    apiRequired: true,
    next: "Safety Manager review",
    route:
      "Use only when money has already been used before approval (emergency, cash in port, company card). Attach every receipt; the claim is approved retrospectively and flagged in the audit trail.",
    sections: [
      {
        h: "What was paid",
        f: [
          { l: "Vessel", k: "vessel", t: "select", o: VS_ALLS, req: 1 },
          { l: "Budget line", k: "line_id", t: "select", o: ["S-LSA", "S-PPE", "S-TRN", "S-INS", "S-EMG"], req: 1 },
          { l: "Item or service", k: "item", req: 1 },
          { l: "Amount paid (USD)", k: "amt", t: "number", min: 0.01, step: 0.01, req: 1 },
          { l: "Paid on", k: "paid_on", t: "date", req: 1 },
          { l: "Paid by", k: "paid_by", t: "select", o: ["Master", "Vessel Safety Officer", "Fleet Safety Officer", "Other"], req: 1 },
          { l: "Supplier", k: "supplier", req: 1 },
        ],
      },
      {
        h: "Why no prior approval",
        f: [
          { l: "Reason", k: "why_retro", t: "select", o: ["Emergency safety expenditure", "Port / agent cash advance", "Other"], req: 1 },
          { l: "Explanation", k: "just", t: "textarea", req: 1 },
          { l: "Related record", k: "rel", p: "ESC-, PSC-, INC-, EQ-" },
          { l: "Receipts / bills", k: "receipts", t: "file", req: 1, accept: ".pdf,.jpg,.jpeg,.png" },
          { l: "Completion evidence (photo / report)", k: "completion_evidence", t: "file", req: 1, accept: ".pdf,.jpg,.jpeg,.png" },
        ],
      },
      {
        h: "Payment voucher — settlement",
        f: [
          {
            l: "Pay to (payee)",
            k: "payee",
            h: "Supplier on the invoice, or the person / card being reimbursed.",
            req: 1,
          },
          { l: "Payment method", k: "payment_method", t: "select", o: ["Bank transfer", "Cash", "Card", "Other"], req: 1 },
          { l: "Bank name", k: "bank_name" },
          { l: "Account name", k: "account_name" },
          {
            l: "Account no. / IBAN",
            k: "account_no",
            h: "Shown masked on screen; full number only on the voucher for Finance.",
          },
          { l: "SWIFT / IFSC", k: "swift" },
          { l: "Amount to pay (USD)", k: "amount_to_pay", t: "number", min: 0.01, step: 0.01, req: 1 },
          { l: "Pay by", k: "pay_by", t: "date", req: 1 },
          { l: "Declaration", k: "declaration", t: "select", o: ["I confirm the payment and supporting evidence are accurate"], req: 1 },
        ],
      },
    ],
  },
  "f-drill-sched": {
    title: "Schedule Drill",
    icon: "fa-calendar-plus",
    prefix: "DRL",
    wf: "WF-DRILL",
    step: 1,
    stepTotal: 7,
    wfTitle: "Drill — Schedule, Conduct & Evaluate",
    mine: false,
    next: "Issued to vessel — Master acknowledges (48h)",
    route:
      "Issuing sends the drill to the Master and notifies the Fleet Safety Officer, Safety Superintendent and Safety Manager. The vessel reports back with photos, notes, observations and lessons learned.",
    btns: [
      { l: "Save Draft", a: "draft" },
      { l: "Issue to vessel", a: "issue", c: "pri", i: "fa-paper-plane" },
    ],
    sections: [
      {
        h: "Drill",
        f: [
          { ...V, o: ["MV Pacific Voyager", ...VS] },
          { l: "Drill type", k: "drill", t: "select", o: ["Fire", "Abandon Ship", "Fire & Abandon Ship", "Man Overboard", "Enclosed Space Rescue", "SOPEP / Oil Spill", "Security (ISPS)", "Steering Gear Failure", "Medical Emergency", "Collision / Flooding", "Combined"], req: 1 },
          { l: "Planned date", k: "plan_date", t: "date", req: 1 },
          { l: "Window", k: "window", t: "select", o: ["On the date", "Within 3 days", "Within 7 days", "Within the month"] },
          { l: "Reason", k: "drill_reason", t: "select", o: ["Monthly plan (SOLAS III/19)", "Company drill matrix", "Safety Manager directive", "Repeat — previous drill Fair / Poor", "Crew change > 25%", "Post-incident", "PSC / vetting preparation"], req: 1 },
        ],
      },
      {
        h: "Scenario & evidence",
        f: [
          { l: "Scenario & objectives", k: "scenario", t: "textarea", req: 1, p: "e.g. Fire in engine-room purifier room; muster, boundary cooling, SCBA team entry" },
          { l: "Equipment to be operated", k: "equip", t: "check", o: ["Lifeboat lowered", "Rescue boat launched", "Fire pumps / hydrants", "SCBA", "EEBD", "Emergency generator", "Steering gear (local)", "Gas detector", "Stretcher / rescue tripod", "Oil spill kit"] },
          { t: "info", l: "Vessel must send" },
          { l: "Evidence", k: "evidence", t: "check", o: ["Photos (minimum 2)", "Attendance list", "Brief notes", "Observations", "Lessons learned", "Debrief record"] },
          { l: "Scenario card / attachments", t: "file" },
        ],
      },
    ],
  },
  "f-tbt-sched": {
    title: "Schedule Toolbox Talk / Training",
    icon: "fa-calendar-plus",
    prefix: "TBT",
    wf: "WF-TBT",
    step: 1,
    stepTotal: 6,
    wfTitle: "Toolbox Talk & Onboard Training — Schedule, Conduct & Review",
    mine: false,
    next: "Issued to vessel — Master acknowledges (48h)",
    route: "Issuing sends the topic and material to the Master and notifies the Fleet Safety Officer, Safety Superintendent and Safety Manager.",
    btns: [
      { l: "Save Draft", a: "draft" },
      { l: "Issue to vessel", a: "issue", c: "pri", i: "fa-paper-plane" },
    ],
    sections: [
      {
        f: [
          { ...V, o: ["MV Pacific Voyager", ...VS] },
          { l: "Type", k: "type", t: "select", o: ["Toolbox talk", "Onboard training", "Familiarisation", "Campaign briefing"], req: 1 },
          { l: "Topic", k: "topic", req: 1, p: "e.g. Enclosed space — atmosphere testing" },
          { l: "Related record", k: "rel", p: "SB-, CAPA-, INC-" },
          { l: "Planned date", k: "plan_date", t: "date", req: 1 },
          { l: "Target group", k: "group", t: "check", o: ["All crew", "Deck", "Engine", "Catering", "Officers"] },
          { l: "Key points to cover", k: "points", t: "textarea", req: 1 },
          { l: "Training material", k: "material", t: "file" },
        ],
      },
    ],
  },
  "f-drill-report": {
    title: "Submit Drill Report",
    icon: "fa-person-running",
    wf: "WF-DRILL",
    step: 1,
    next: "Fleet Safety Officer evaluation",
    sections: [
      {
        f: [
          { l: "Drill", k: "drill", t: "ro" },
          { l: "Date conducted", k: "date_done", t: "date", req: 1 },
          { l: "Duration (minutes)", k: "dur", t: "number", req: 1 },
          { l: "Crew on board", k: "crew_total", t: "number" },
          { l: "Crew participated", k: "crew_part", t: "number" },
          { l: "Evidence files", k: "photos", t: "file" },
          { l: "Brief notes", k: "notes", t: "textarea", req: 1 },
          { l: "Master's rating", k: "rating", t: "select", o: ["Good", "Satisfactory", "Fair", "Poor"], req: 1 },
          { l: "Lessons learned", k: "lessons", t: "textarea", req: 1 },
        ],
      },
    ],
  },
  "f-drill-eval": {
    title: "Evaluate Drill Report",
    icon: "fa-person-running",
    wf: "WF-DRILL",
    step: 3,
    next: "Safety Manager review for Fair / Poor ratings",
    btns: [
      { l: "Return to Master", a: "return", c: "gold" },
      { l: "Submit evaluation", a: "eval", c: "pri" },
    ],
    sections: [
      {
        f: [
          { l: "Drill", k: "drill", t: "ro" },
          { l: "Master's rating", k: "rating", t: "ro" },
          { l: "Shore rating", k: "shore_rating", t: "select", o: ["Good", "Satisfactory", "Fair", "Poor"], req: 1 },
          { l: "Feedback to Master", k: "feedback", t: "textarea", req: 1 },
        ],
      },
    ],
  },
  "f-drill-repeat": {
    title: "Decide Repeat Drill",
    icon: "fa-rotate",
    wf: "WF-DRILL",
    step: 6,
    stepTotal: 7,
    wfTitle: "Drill — Schedule, Conduct & Evaluate",
    next: "Drill register (and a new scheduled drill if ordered)",
    btns: [
      { l: "No repeat — accept", a: "approve", i: "fa-check" },
      { l: "Order repeat drill", a: "escalate", c: "pri", i: "fa-rotate" },
    ],
    route:
      "Order repeat drill issues a new drill to the same vessel, notifying the Master and office.",
    sections: [
      {
        f: [
          { l: "Drill record", k: "ref", t: "ro" },
          { l: "Drill", k: "drill", t: "ro" },
          { l: "Shore rating", k: "shore_rating", t: "ro" },
          { l: "FSO feedback", k: "feedback", t: "rotext" },
          { l: "Repeat within", k: "repeat_in", t: "select", o: ["7 days", "14 days", "30 days"] },
          { l: "Instructions to Master", k: "scenario", t: "textarea" },
        ],
      },
    ],
    flow: {
      escalate: (record, _form, _action, values) => {
        const id = nextId("DRL");
        const title = "Repeat " + (record.data.drill || record.title) + " drill";
        const repeated = {
          id,
          wf: "WF-DRILL",
          idx: 0,
          vessel: record.vessel,
          title,
          data: {
            drill: record.data.drill,
            drill_reason: "Repeat — previous drill Fair / Poor",
            repeat_in: values.repeat_in || "7 days",
            rel: record.id,
            plan_date: "",
            scenario: values.scenario || record.data.scenario || "",
          },
          status: "In Progress",
          created: nowStr(),
          by: ROLE,
          hist: [[ROLE, "Repeat drill issued to vessel", nowStr()]],
        };
        moveTo(repeated, 1);
        STORE.recs.unshift(repeated);
        record.status = "In Progress";
        moveTo(record, record.idx + 1);
        record.hist.push(["SYS", "Repeat drill scheduled as " + id, nowStr()]);
      },
    },
  },
  "f-tbt-report": {
    title: "Submit Toolbox Talk Report",
    icon: "fa-people-group",
    wf: "WF-TBT",
    step: 1,
    next: "Fleet Safety Officer review",
    sections: [
      {
        f: [
          { l: "Topic", k: "topic", t: "ro" },
          { l: "Date conducted", k: "date_done", t: "date", req: 1 },
          { l: "Conducted by", k: "cond_by", req: 1 },
          { l: "Attendance / evidence", k: "photos", t: "file" },
          { l: "Notes", k: "notes", t: "textarea", req: 1 },
          { l: "Lessons learned", k: "lessons", t: "textarea", req: 1 },
        ],
      },
    ],
  },
  "f-tbt-review": {
    title: "Review Toolbox Talk Report",
    icon: "fa-people-group",
    wf: "WF-TBT",
    step: 3,
    next: "Training register updated",
    btns: [
      { l: "Return to Master", a: "return", c: "gold" },
      { l: "Approve report", a: "approve", c: "success" },
    ],
    sections: [
      {
        f: [
          { l: "Topic", k: "topic", t: "ro" },
          { l: "Date conducted", k: "date_done", t: "ro" },
          { l: "Evidence", k: "photos", t: "ro" },
          { l: "Notes", k: "notes", t: "ro" },
          { l: "Review remarks", k: "remarks", t: "textarea" },
        ],
      },
    ],
  },
  "f-btu-decide": {
    title: "Review Top-up / Transfer",
    icon: "fa-right-left",
    wf: "WF-BTU",
    step: 1,
    next: "Budget ledger updated",
    btns: [
      { l: "Reject", a: "reject", c: "danger" },
      { l: "Approve", a: "approve", c: "success" },
    ],
    sections: [
      {
        f: [
          { l: "Request", k: "ref", t: "ro" },
          { l: "Type", k: "kind", t: "ro" },
          { l: "Destination line", k: "line_id", t: "ro" },
          { l: "Amount", k: "amt", t: "ro" },
          { l: "Justification", k: "just", t: "ro" },
          { l: "Decision notes", k: "remarks", t: "textarea" },
        ],
      },
    ],
  },
  "f-claim-review": {
    title: "Review Expense Claim",
    icon: "fa-receipt",
    wf: "WF-CLM",
    step: 1,
    next: "Finance settlement",
    btns: [
      { l: "Reject", a: "reject", c: "danger" },
      { l: "Approve claim", a: "approve", c: "success" },
    ],
    sections: [
      {
        f: [
          { l: "Claim", k: "ref", t: "ro" },
          { l: "Item", k: "item", t: "ro" },
          { l: "Amount", k: "amt", t: "ro" },
          { l: "Supplier", k: "supplier", t: "ro" },
          { l: "Justification", k: "just", t: "ro" },
          { l: "Review remarks", k: "remarks", t: "textarea" },
        ],
      },
    ],
  },
  "f-claim-settle": {
    title: "Settle Expense Claim",
    icon: "fa-receipt",
    wf: "WF-CLM",
    step: 2,
    next: "Claim closed",
    btns: [{ l: "Record settlement", a: "close", c: "success" }],
    sections: [
      {
        f: [
          { l: "Claim", k: "ref", t: "ro" },
          { l: "Payment reference", k: "pay_ref", req: 1 },
          { l: "Settlement notes", k: "pay_notes", t: "textarea" },
        ],
      },
    ],
  },

  "f-capa-close": {
    title: "Close CAPA",
    icon: "fa-circle-check",
    wf: "WF-CAPA",
    step: 5,
    next: "Closed (Major → QHSE Manager 90-day review)",
    route:
      "Major CAPAs go to the QHSE Manager for an effectiveness review after 90 days.",
    pre: (c) =>
      c[0].startsWith("SM-")
        ? { ref: c[2] + " — " + c[3], act: c[2] }
        : { ref: c[0] + " — " + c[2], act: c[4] },
    btns: [
      { l: "Return to owner", a: "return", c: "gold", i: "fa-rotate-left" },
      { l: "Close", a: "close", c: "success", i: "fa-check" },
    ],
    sections: [
      {
        f: [
          { l: "CAPA", k: "ref", t: "ro" },
          { l: "Action", k: "act", t: "ro" },
          { l: "Verified by", k: "verified_by", t: "ro", v: "Ahmad Hassan — Fleet Safety Officer" },
          { l: "Evidence", k: "evidence", t: "ro", v: "4 photos, toolbox talk record" },
          {
            l: "Effective?",
            t: "select",
            o: ["Yes", "Partly — follow up", "No"],
            req: 1,
          },
          { l: "Remarks", t: "textarea" },
        ],
      },
      AUDIT_REASON,
    ],
  },

  "f-insp-signoff": {
    title: "Approve Inspection Report",
    icon: "fa-signature",
    wf: "WF-INSP",
    step: 5,
    next: "FSO raises CAPA per finding",
    route:
      "On sign-off the Fleet Safety Officer creates a CAPA for each open finding.",
    pre: (c) =>
      c[0].startsWith("SM-")
        ? { ref: c[2] + " — " + c[3], type: "Quarterly Safety", f: "2 findings, 0 critical" }
        : {
            ref: c[0] + " — " + c[1],
            type: c[2],
            f: c[6] + " findings, " + c[7] + " critical",
          },
    btns: [
      { l: "Return to inspector", a: "return", c: "gold", i: "fa-rotate-left" },
      { l: "Approve", a: "approve", c: "success", i: "fa-check" },
    ],
    sections: [
      {
        f: [
          { l: "Inspection", k: "ref", t: "ro" },
          { l: "Type", k: "type", t: "ro" },
          { l: "Findings", k: "f", t: "ro" },
          { l: "Master response", k: "master_response", t: "ro", v: "Received — 2 closed on board" },
          {
            l: "Overall rating",
            t: "select",
            o: ["Good", "Satisfactory", "Needs improvement", "Poor"],
            req: 1,
          },
          {
            l: "CAPA required for",
            t: "select",
            o: ["All open findings", "Critical only", "None"],
          },
          { l: "Remarks", t: "textarea" },
        ],
      },
      {
        h: "Reason (audit)",
        f: [
          {
            l: "Reason / note",
            k: "audit_reason",
            t: "textarea",
            reqOn: ["return"],
            conditionalMarker: true,
            p: AUDIT_REASON.f[0].p,
          },
        ],
      },
    ],
  },

  "m-inspection": {
    title: "Schedule Safety Inspection",
    icon: "fa-calendar-plus",
    prefix: "INSP",
    wf: "WF-INSP",
    step: 1,
    draftRow: true,
    next: "Inspector notified",
    route:
      "The inspector and Master are notified; the PSC Coordinator is copied for pre-PSC inspections.",
    prep: (v) => {
      v.inspector_role = {
        "David Chen": "SUPT",
        "Ahmad Hassan": "FSO",
        "Capt. James Wilson": "SM",
        "Safety Superintendent": "SUPT",
        "Fleet Safety Officer": "FSO",
        "Safety Manager": "SM",
      }[v.insp];
    },
    sections: [
      {
        f: [
          V,
          {
            l: "Type",
            k: "type",
            t: "select",
            o: [
              "Quarterly Safety",
              "Pre-PSC Safety Readiness",
              "Enclosed Space Focus",
              "Post-Incident",
              "Joint with DPA",
            ],
            req: 1,
          },
          {
            l: "Inspector",
            k: "insp",
            t: "select",
            o: ["David Chen", "Ahmad Hassan", "Capt. James Wilson"],
            req: 1,
          },
          { l: "Date", k: "date", t: "date", req: 1 },
          { l: "Port", k: "port", p: "e.g. Singapore" },
          {
            l: "Checklist",
            t: "select",
            o: [
              "Standard safety",
              "PSC readiness (safety items)",
              "Enclosed space",
            ],
          },
          { l: "Focus areas", t: "textarea" },
        ],
      },
    ],
    target: {
      table: "tbl-insp",
      row: (v, id) => [
        `<strong>${id}</strong>`,
        v.vessel,
        v.type,
        v.insp,
        v.date || "—",
        v.port || "—",
        "—",
        "—",
        B("Planned", "blue"),
        '<button class="tbtn sm" onclick="openForm(\'m-assign\',this)">Reassign</button>',
      ],
    },
  },

  "m-drill": {
    title: "Request Additional Drill",
    icon: "fa-person-running",
    prefix: "DRL",
    mine: false,
    next: "Master notified",
    btns: [{ l: "Send to Master", a: "submit", c: "pri", i: "fa-paper-plane" }],
    route: "Master schedules and reports back through the drill workflow.",
    sections: [
      {
        f: [
          { l: "Vessel", k: "vessel", t: "select", o: VS_ALL, req: 1 },
          {
            l: "Drill",
            t: "select",
            o: [
              "Enclosed Space Rescue",
              "Man Overboard",
              "Fire",
              "Abandon Ship",
              "SOPEP",
            ],
            req: 1,
          },
          { l: "Complete by", t: "date", req: 1 },
          {
            l: "Reason",
            t: "select",
            o: ["Overdue", "Poor previous rating", "Post-incident", "Campaign"],
          },
          { l: "Scenario / instructions", t: "textarea" },
        ],
      },
    ],
    toast: (v) => `Drill directive sent to ${v.vessel}`,
  },

  "m-bulletin": {
    title: "Issue Safety Bulletin",
    icon: "fa-bullhorn",
    prefix: "SB",
    wf: "WF-BUL",
    step: 2,
    draftRow: true,
    next: "Vessels must acknowledge in 7 days",
    route: "Safety Assistant chases at day 5; escalates to DPA at day 14.",
    btns: [
      { l: "Save Draft", a: "draft" },
      { l: "Issue to fleet", a: "issue", c: "pri", i: "fa-paper-plane" },
    ],
    sections: [
      {
        f: [
          {
            l: "Type",
            k: "type",
            t: "select",
            o: [
              "Safety Alert",
              "Lessons Learned",
              "Campaign",
              "Toolbox Talk Pack",
            ],
            req: 1,
          },
          {
            l: "Vessels",
            k: "ves",
            t: "select",
            o: ["All Vessels", "Tankers only", "Dry cargo only"],
          },
          { l: "Acknowledge by", t: "date", req: 1 },
          { l: "Related", p: "INC-, NM-" },
          { l: "Title", k: "title", req: 1, full: 1 },
          { l: "Message", t: "textarea", req: 1 },
          { l: "Attachment", t: "file" },
        ],
      },
    ],
    target: {
      table: "tbl-bul",
      row: (v, id, a) => [
        `<strong>${id}</strong>`,
        B(v.type, v.type === "Safety Alert" ? "red" : "blue"),
        v.title,
        a === "draft" ? "—" : "Apr 28",
        v.ves,
        a === "draft" ? "—" : "0 / " + VS.length,
        a === "draft" ? B("Draft", "gray") : B("Awaiting " + VS.length, "gold"),
      ],
    },
  },

  "f-bul-approve": {
    title: "Approve Bulletin Draft",
    icon: "fa-bullhorn",
    wf: "WF-BUL",
    step: 2,
    decide: false,
    next: "Issued to fleet",
    route: "Issuing distributes to all selected vessels.",
    pre: (c) => ({ ref: c[0], title: c[2] }),
    btns: [
      { l: "Return to FSO", a: "return", c: "gold", i: "fa-rotate-left" },
      { l: "Approve & issue", a: "issue", c: "success", i: "fa-paper-plane" },
    ],
    sections: [
      {
        f: [
          { l: "Draft", k: "ref", t: "ro" },
          { l: "Title", k: "title", t: "ro" },
          { l: "Drafted by", t: "ro", v: "Ahmad Hassan — Fleet Safety Officer" },
          {
            l: "Acknowledge within",
            t: "select",
            o: ["7 days", "3 days", "48 hours"],
          },
          { l: "Edits / comments", t: "textarea" },
        ],
      },
      {
        ...AUDIT_REASON,
        f: [{
          l: "Reason / note",
          k: "audit_reason",
          t: "textarea",
          reqOn: ["return"],
          p: AUDIT_REASON.f[0].p,
        }],
      },
    ],
  },

  "f-train-req": {
    title: "Safety Training Requirement",
    icon: "fa-graduation-cap",
    wf: "WF-TRN",
    step: 2,
    next: "Crewing Superintendent books course (14d)",
    route:
      "Sent to the Crewing portal; you are notified when the certificate is updated.",
    pre: (c) => ({ crew: c[0] + " — " + c[1], vessel: c[2] }),
    btns: [
      { l: "Submit to Crewing", a: "send", c: "pri", i: "fa-paper-plane" },
    ],
    sections: [
      {
        f: [
          { l: "Crew", k: "crew", t: "ro" },
          { l: "Vessel", k: "vessel", t: "ro" },
          {
            l: "Training",
            t: "select",
            o: [
              "Basic Safety Training (BST) renewal",
              "Advanced Fire Fighting",
              "Enclosed space rescue",
              "Medical First Aid",
              "Working at height",
              "Ship Security Officer",
            ],
            req: 1,
          },
          { l: "Deadline", t: "date", req: 1 },
          {
            l: "Delivery",
            t: "select",
            o: [
              "Shore course at next sign-off",
              "Onboard (e-learning)",
              "Onboard by Master",
            ],
          },
          {
            l: "Sign-on restriction",
            t: "select",
            o: ["None", "Cannot rejoin until completed"],
          },
          { l: "Reason", t: "textarea" },
        ],
      },
    ],
  },

  "f-ptw-review": {
    title: "Weekly PTW Non-Compliance Review",
    icon: "fa-file-signature",
    wf: "WF-PTW",
    step: 6,
    next: "Actions sent to Masters",
    mine: false,
    btns: [{ l: "Submit review", a: "submit", c: "pri" }],
    route: "Repeat non-compliance on the same vessel escalates to the DPA.",
    sections: [
      {
        f: [
          { l: "Week", t: "week", req: 1 },
          { l: "Permits reviewed", t: "number", v: "23" },
          {
            l: "Non-compliances",
            k: "nc",
            t: "rows",
            n: 2,
            cols: [
              { l: "Permit" },
              { l: "Vessel", t: "select", o: ["MV Pacific Voyager", ...VS] },
              {
                l: "Issue",
                t: "select",
                o: [
                  "Gas log missing",
                  "Late closure",
                  "No standby man",
                  "Not signed by Master",
                  "Expired permit used",
                ],
              },
              { l: "Action" },
            ],
          },
          { l: "Summary to DPA", t: "textarea" },
        ],
      },
    ],
    toast: () => "PTW review recorded — actions sent to Masters",
  },

  "f-ert": {
    title: "Plan ERT Exercise",
    icon: "fa-truck-medical",
    prefix: "ERT",
    mine: false,
    btns: [{ l: "Plan exercise", a: "submit", c: "pri" }],
    route: "ERT members and the Master receive calendar invites.",
    sections: [
      {
        f: [
          { l: "Quarter", k: "q", t: "select", o: ["Q2", "Q3", "Q4"], req: 1 },
          {
            l: "Scenario",
            k: "sc",
            t: "select",
            o: [
              "Engine room fire + MEDEVAC",
              "Collision in TSS",
              "Oil spill + media",
              "Piracy",
              "Grounding",
              "Enclosed space casualty",
            ],
            req: 1,
          },
          V,
          { l: "Date", k: "date", t: "date", req: 1 },
          {
            l: "Participants",
            t: "check",
            o: [
              "DPA",
              "Safety Manager",
              "Technical",
              "Crewing",
              "Env. Compliance",
              "P&I Club",
              "Media adviser",
            ],
          },
        ],
      },
    ],
    target: {
      table: "tbl-ert",
      row: (v) => [v.q, v.sc, v.vessel, B(v.date || "Planned", "blue")],
    },
  },

  "f-alloc-ack": {
    title: "Acknowledge Allocation",
    icon: "fa-handshake",
    wf: "WF-ALC",
    step: 2,
    route: "Confirm receipt of the allocation. Return it with a reason if the amount or line is wrong.",
    btns: [
      { l: "Return to DPA", a: "return", c: "gold" },
      { l: "Acknowledge", a: "acknowledge", c: "pri" },
    ],
    sections: [{ f: [
      { l: "Allocation", k: "ref", t: "ro" },
      { l: "Budget line", k: "line_id", t: "ro" },
      { l: "Amount", k: "amt", t: "ro" },
      { l: "Period", k: "period", t: "ro" },
      { l: "Purpose / conditions", k: "purpose", t: "rotext" },
      { l: "Reason / note", k: "audit_reason", t: "textarea", reqOn: ["return"] },
    ] }],
  },
  "f-deleg": {
    title: "Delegate Approvals",
    icon: "fa-user-clock",
    mine: false,
    btns: [{ l: "Save delegation", a: "submit", c: "pri" }],
    route: "Delegate can approve up to $5,000; above that routes to the DPA.",
    sections: [
      {
        f: [
          {
            l: "Delegate to",
            t: "select",
            o: ["David Chen — Safety Superintendent", "Suresh Menon — DPA"],
            req: 1,
          },
          { l: "From", t: "date", req: 1 },
          { l: "To", t: "date", req: 1 },
          {
            l: "Scope",
            t: "check",
            o: [
              "Spend ≤ $5,000",
              "RA approval (score < 15)",
              "CAPA closure",
              "Bulletin issue",
            ],
          },
        ],
      },
    ],
    toast: () => "Delegation saved",
  },
});

/* ===================== DexCentral QHSE — cross-portal record flow ===================== */
const PORTALS = [
  "SA",
  "FSO",
  "SUPT",
  "SM",
  "QM", "VC", "PSC", "ENV", "DPA", "VSO", "CREW",
  "MASTER", "CO", "2O", "3O", "BSN", "ABOS", "CE", "2E", "3E", "ETO", "OW", "CCK",
]; /* roles that have a portal in this build */
const LSKEY = "dexcentral_qhse_v4";
const STEPFORM = {
  "WF-INC": [
    "f-inc",
    "f-inc-classify",
    "m-investigate",
    "f-invrep-sub",
    "f-invrep",
    null,
    "f-capa-verify",
    "f-act",
  ],
  "WF-NM": [
    "f-nm",
    null,
    "f-nm-classify",
    "f-nm-decide",
    "f-bul-draft",
    "f-bul-approve",
    null,
  ],
  "WF-RA": ["f-ra", null, "f-ra-check", "f-ra-review", "m-risk", null, "f-act"],
  "WF-INSP": [
    "m-inspection",
    "f-insp",
    "f-insp",
    null,
    "f-insp-signoff",
    "m-capa",
  ],
  "WF-CAPA": ["m-capa", null, null, "f-capa-verify", "f-capa-close", null],
  "WF-PTW": [null, null, null, null, "f-ptw-audit", "f-ptw-review"],
  "WF-DRILL": [
    "f-drill-sched",
    null,
    null,
    "f-drill-report",
    "f-drill-eval",
    "f-drill-repeat",
    "f-act",
  ],
  "WF-EQ": [null, "f-act", null, null, "f-act"],
  "WF-BUD": ["f-bud-req", "f-bud", "f-bud", null, null, null, null, "f-bud-voucher", null, null],
  "WF-TBT": ["f-tbt-sched", null, null, "f-tbt-report", "f-tbt-review", "f-act"],
  "WF-BTU": [null, "f-btu-decide", null],
  "WF-ALC": [null, "f-alloc-ack"],
  "WF-CLM": [null, "f-claim-review", "f-claim-settle", null],
  "WF-BUL": [
    "f-bul-draft",
    "f-bul-approve",
    null,
    null,
    "f-ack-chase",
    "m-escalate",
  ],
  "WF-TRN": [null, "f-train-req", null, null, "f-act"],
  "WF-TSK": ["m-assign", "f-task-ack", "f-task-close", "f-task-verify"],
  "WF-ESC": ["f-esc-resubmit", "f-esc-ack", "f-esc-resolve", "f-esc-confirm"],
};
/* conditional steps */
const RALVL = (s) =>
  /Extreme/.test(s) ? 4 : /High/.test(s) ? 3 : /Medium/.test(s) ? 2 : 1;
WF["WF-RA"].skip = (r, i) =>
  (i === 4 && RALVL(r.data.score || "") < 3) ||
  (i === 5 && RALVL(r.data.score || "") < 4);
WF["WF-BUD"].skip = (r, i) => {
  const a = +String(r.data.amt || "0").replace(/[^0-9.]/g, "") || 0;
  return i >= 1 && i <= 4 && a <= [1000, 5000, 15000, 50000][i - 1];
};
WF["WF-CAPA"].skip = (r, i) => i === 5 && !/Major/.test(r.data.severity || "");
WF["WF-DRILL"].skip = (r, i) =>
  i === 5 && !/Fair|Poor/.test(r.data.shore_rating || "");

let STORE = null;
function nowStr() {
  return new Date().toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}
function seedStore() {
  const store = { seq: Object.assign({}, SEQ), recs: [], ui: { rows: {}, decisions: {}, drafts: {} } };
  const add = (id, wf, idx, vessel, title, data, by = "MASTER") => {
    const workflow = WF[wf];
    const hist = [[by, "Created & submitted — " + workflow.short, "28 Apr, 08:10"]];
    for (let i = 0; i < idx; i++) {
      const step = workflow.steps[i];
      hist.push([step[0], step[1], `28 Apr, ${String(9 + i).padStart(2, "0")}:00`]);
    }
    store.recs.push({ id, wf, idx, vessel, title, data: { desc: title, title, ...data }, status: "In Progress", created: "28 Apr", by, hist });
  };
  // Fictional sample records mirrored from the supplied Safety Manager Portal.
  const observationTitle = "Gangway safety net missing — port side";
  add("OBS-2026-314", "WF-OBS", 0, "MV Pacific Voyager", observationTitle, {
    type: "Unsafe condition",
    loc: "Main deck, port gangway",
  }, "BSN");
  store.recs.at(-1).hist = [["BSN", "Reported from the vessel (MV Pacific Voyager) — waiting for the Vessel Safety Officer on board: Report safety observation", "28 Apr, 07:15"]];
  add("INC-2026-044", "WF-INC", 0, "MV Pacific Voyager", "Burn to hand from steam kettle in galley", {
    type: "Injury",
    sev: "2 Minor",
    loc: "Galley",
    desc: "Steam kettle lid lifted while the pressure was still up; scald to the back of the right hand. First aid given, cold water 20 min.",
  }, "CCK");
  store.recs.at(-1).hist = [["CCK", "Reported from the vessel (MV Pacific Voyager) — waiting for the Master on board: Report incident", "28 Apr, 05:50"]];
  add("INC-2026-043", "WF-INC", 1, "MV Sea Venture", "Finger caught in hatch cover cleat", { type: "Injury", sev: "2 Minor", desc: "AB sustained a finger injury while securing the hatch cover." });
  add("INC-2026-039", "WF-INC", 3, "MT Global Horizon", "Lifeboat davit winch motor failure", { type: "Equipment", sev: "2 Minor", investigator_role: "SUPT" });
  add("NM-2026-091", "WF-NM", 1, "MV Pacific Voyager", "Crew member stood in the bight of a mooring line", {
    pot: "4 Major",
    loc: "Poop deck",
    desc: "During let-go aft an OS stepped into the bight of the spring line as the line came under tension. Bosun stopped the winch.",
  }, "ABOS");
  store.recs.at(-1).hist = [["ABOS", "Report near miss — submitted from the vessel (MV Pacific Voyager)", "28 Apr, 06:40"]];
  add("NM-2026-090", "WF-NM", 2, "MV Sea Venture", "Pilot ladder secured to stanchion only", { pot: "3 Moderate" }, "CREW");
  add("NM-2026-089", "WF-NM", 3, "MV Oceanic Pride", "Unsecured scaffolding during painting", { pot: "4 Major" }, "CREW");
  add("RA-2026-010", "WF-RA", 2, "MV Sea Venture", "Anchor windlass overhaul", { task: "Anchor windlass overhaul", score: "High (12–19)" }, "VSO");
  add("RA-2026-008", "WF-RA", 3, "MT Global Horizon", "Hot work — cargo pump room", { task: "Hot work — cargo pump room", score: "Medium (6–11)" }, "VSO");
  add("RA-2026-006", "WF-RA", 4, "MV Crystal Bay", "Working at height — painting", { task: "Working at height — painting", score: "High (12–19)" }, "VSO");
  add("INSP-2026-091", "WF-INSP", 1, "MV Crystal Bay", "Pre-PSC safety readiness — Singapore May 01", { type: "Pre-PSC Safety Readiness", date: "2026-05-01", inspector_role: "SUPT" }, "SM");
  add("INSP-2026-090", "WF-INSP", 1, "MT Global Horizon", "Enclosed space focus inspection — Jebel Ali", { type: "Enclosed Space Focus", insp: "Ahmad Hassan", inspector_role: "FSO", date: "2026-05-28", port: "Jebel Ali" }, "SM");
  add("INSP-2026-086", "WF-INSP", 4, "MT Global Horizon", "Quarterly safety inspection — Fujairah", { type: "Quarterly Safety", insp: "Ahmad Hassan", inspector_role: "FSO", date: "2026-03-30", port: "Fujairah", rating: "Satisfactory" }, "SM");
  add("CAPA-2026-019", "WF-CAPA", 3, "MV Sea Venture", "Paint snap-back zones, mooring toolbox talk", { act: "Paint snap-back zones, mooring toolbox talk", owner: "Master", severity: "Minor" }, "FSO");
  add("CAPA-2026-017", "WF-CAPA", 4, "MT Pacific Star", "Gas detector calibration routine", { act: "Monthly gas detector calibration check", owner: "Chief Officer", severity: "Major" }, "FSO");
  add("NCR-2026-048", "WF-NCR", 1, "MV Crystal Bay", "PMS overdue items > 30 days on main engine", { ism: "§10 Maintenance", src: "Internal audit", ncr_sev: "Major NC", owner: "Technical Superintendent", due: "2026-05-25" }, "QM");
  add("NCR-2026-047", "WF-NCR", 2, "MV Oceanic Pride", "Safety training records incomplete — 3 crew", { ism: "§6 Resources & personnel", src: "Internal audit", ncr_sev: "Minor NC", owner: "Master", rc: "Training matrix not updated after crew change at Manila; no cross-check at sign-on.", cap: "Crewing to update matrix within 48h of crew change; Master to verify at sign-on; FSO monthly check." }, "QM");
  add("NCR-2026-044", "WF-NCR", 4, "MT Global Horizon", "SMS document revision out of date on board", { ism: "§11 Documentation", src: "External audit", ncr_sev: "Minor NC", owner: "Master", cap: "Replace with current revisions; document control checklist added to monthly master review.", evid: "Photos of updated SMS binders, signed checklist" }, "QM");
  add("NCR-2026-039", "WF-NCR", 5, "MT Global Horizon", "Bridge watch-keeping — fatigue (rest hours breached)", { ism: "§7 Shipboard operations", src: "Incident investigation", ncr_sev: "Major NC", owner: "Master", cap: "Additional watch officer; rest-hour software alerts", evid: "Rest-hour records Jan–Apr" }, "QM");
  add('AUD-2026-024','WF-AUD',2,'MV Crystal Bay','Full ISM internal audit — Singapore',{type:'Internal ISM audit',auditor:'Robert Chen — QHSE Manager',date:'2026-05-15',port:'Singapore'},'QM');
  add('AUD-2026-025','WF-AUD',1,'MV Sea Venture','ISM + ISPS + MLC internal audit — Mumbai',{type:'ISM + ISPS + MLC',auditor:'External auditor (contract)',date:'2026-06-10',port:'Mumbai'},'QM');
  add('DOC-2026-043','WF-DOC',1,'All','SMS-035 Hot Work Procedure — add gas-free certificate step',{docno:'SMS-035 Hot Work Permit',title:'Add gas-free certificate step before hot work in pump rooms',desc:'Lessons learned from RA-008 review'},'SM');
  add('MR-2026-004','WF-MR',1,'All','Management Review Q2 2026 — 20 May',{period:'Q2 2026',date:'2026-05-20'},'QM');
  add('VET-2026-031','WF-VET',2,'MT Pacific Star','SIRE 2.0 — Shell, Singapore 06 May',{itype:'SIRE 2.0',major:'Shell',port:'Singapore',date:'2026-05-06'},'VC');
  add('VET-2026-029','WF-VET',4,'MT Global Horizon','CDI inspection — Jebel Ali',{itype:'CDI',major:'Charterer',port:'Jebel Ali',date:'2026-04-27'},'VC');
  add('VET-2026-027','WF-VET',6,'MT Pacific Star','BP vetting — 5 observations, responses due 02 May',{itype:'Oil major own',major:'BP',port:'Rotterdam',obs_count:'5',high_count:'0'},'VC');
  add('VET-2026-025','WF-VET',7,'MT Global Horizon','SIRE 2.0 ExxonMobil — 3 observations, responses submitted',{itype:'SIRE 2.0',major:'ExxonMobil',port:'Fujairah',obs_count:'3',high_count:'0'},'VC');
  add('EMR-2026-121','WF-EMR',1,'MT Pacific Star','April 2026 fuel & voyage data',{month:'2026-04',total:'1,284 t'},'CE');
  add('EMR-2026-122','WF-EMR',1,'MV Crystal Bay','April 2026 fuel & voyage data',{month:'2026-04',total:'742 t'},'CE');
  add('EMR-2026-118','WF-EMR',2,'MV Crystal Bay','March 2026 — CII projected D',{month:'2026-03',rating:'D',flag:'Yes — projected D/E or ETS over budget'},'CE');
  add('EMR-2026-115','WF-EMR',3,'MT Global Horizon','Q1 2026 — EU MRV submission',{month:'2026-03',rating:'B',flag:'No'},'CE');
  add('MRB-2026-064','WF-MRB',1,'MT Global Horizon','April ORB Part I & Garbage Record Book',{books:'ORB I, GRB'},'MASTER');
  add('MRB-2026-061','WF-MRB',3,'MV Oceanic Pride','March ORB Part I — corrections returned by Master',{books:'ORB I'},'MASTER');
  add("PSC-2026-057", "WF-PSC", 2, "MV Crystal Bay", "Singapore arrival 01 May — High Risk Ship", { port: "Singapore", mou: "Tokyo MOU", eta: "2026-05-01", srp: "High Risk Ship" }, "PSC");
  add("PSC-2026-056", "WF-PSC", 4, "MV Oceanic Pride", "Shanghai — inspected 02 May", { port: "Shanghai", mou: "Tokyo MOU", eta: "2026-05-02", srp: "Standard" }, "PSC");
  add("PSC-2026-054", "WF-PSC", 6, "MV Crystal Bay", "Singapore 18 Apr — 3 deficiencies", { port: "Singapore", mou: "Tokyo MOU", result: "Deficiencies — no detention", def_count: "3" }, "PSC");
  add("PSC-2026-050", "WF-PSC", 7, "MV Sea Venture", "Mumbai 02 Mar — 3 deficiencies (ISM-related)", { port: "Mumbai", mou: "Indian Ocean MOU", result: "Deficiencies — no detention", def_count: "3" }, "PSC");
  add('DRL-2026-120','WF-DRILL',2,'MV Pacific Voyager','Fire drill',{drill:'Fire',plan_date:'2026-05-02',scenario:'Engine room fire — purifier room',drill_reason:'Monthly SOLAS drill'},'FSO');
  add('DRL-2026-119','WF-DRILL',2,'MV Crystal Bay','Man Overboard drill',{drill:'Man Overboard',plan_date:'2026-04-30',drill_reason:'Monthly plan (SOLAS III/19)',scenario:'MOB from poop deck at night; rescue boat recovery with dummy.'},'FSO');
  add('DRL-2026-118','WF-DRILL',3,'MV Oceanic Pride','Fire drill',{drill:'Fire',plan_date:'2026-04-29',drill_reason:'Monthly plan (SOLAS III/19)',scenario:'Galley fire; boundary cooling; SCBA entry.'},'FSO');
  add('DRL-2026-115','WF-DRILL',3,'MT Global Horizon','Enclosed Space Rescue drill',{drill:'Enclosed Space Rescue',plan_date:'2026-02-22',drill_reason:'Company drill matrix',scenario:'Casualty in cargo tank; tripod rescue; EEBD.'},'SUPT');
  add('DRL-2026-116','WF-DRILL',4,'MT Pacific Star','Fire & Abandon Ship drill',{drill:'Fire & Abandon Ship',plan_date:'2026-04-25',drill_reason:'Monthly plan (SOLAS III/19)',date_done:'2026-04-25',dur:'45',crew_total:'28',crew_part:'28',cond_by:'Master',rating:'Good',photos:['muster_boat_deck.jpg','lifeboat_lowered.jpg','fire_party_scba.jpg','debrief_mess.jpg'],notes:'Fire in engine-room workshop, followed by abandon ship. Alarm 14:00; muster complete 14:04; lifeboat No.1 lowered to water and manoeuvred.',obs:[['Muster complete in 4 min','Muster','Good practice','—'],['Portable radio battery flat on fire party','Equipment','Equipment defect','Spare charged; charging log started']],lessons:'Add radio battery check to the weekly fire-party equipment round.',debrief:'Yes'},'FSO');
  add('DRL-2026-117','WF-DRILL',5,'MV Oceanic Pride','Man Overboard drill — rated Fair',{drill:'Man Overboard',plan_date:'2026-04-22',date_done:'2026-04-22',dur:'30',crew_total:'24',crew_part:'24',cond_by:'Chief Officer',rating:'Satisfactory',shore_rating:'Fair',photos:['mob_rescue_boat.jpg','mob_lookouts.jpg'],notes:'MOB starboard side; Williamson turn; rescue boat launched in 9 min.',obs:[['Rescue boat launch took 9 min (target 5)','Equipment','Deficiency','Davit brake adjusted']],lessons:'Practise rescue-boat launch monthly with the duty crew.',feedback:'Launch time too long and lookout posting late — repeat within 7 days.'},'FSO');
  add('DRL-2026-113','WF-DRILL',6,'MV Sea Venture','Fire & Abandon Ship drill',{drill:'Fire & Abandon Ship',plan_date:'2026-04-24',date_done:'2026-04-24',dur:'40',crew_total:'23',crew_part:'22',cond_by:'Master',rating:'Good',shore_rating:'Good',photos:['muster.jpg','boat_deck.jpg','debrief.jpg'],notes:'Combined drill; all stations manned.',lessons:'Absentee (watchkeeper) to be briefed separately.'},'FSO');
  add('TBT-2026-065','WF-TBT',2,'MT Global Horizon','Enclosed space — atmosphere testing',{type:'Campaign briefing',topic:'Enclosed space — atmosphere testing',rel:'SB-2026-014',plan_date:'2026-04-30',points:'Test before entry and every 30 min; record in gas log; never enter on a single reading.'},'FSO');
  add('TBT-2026-064','WF-TBT',4,'MV Crystal Bay','Galley fire extinguishers — use & checks',{type:'Toolbox talk',topic:'Galley fire extinguishers — use & checks',rel:'PSC-2026-057',plan_date:'2026-04-26',date_done:'2026-04-26',cond_by:'Chief Officer',dur:'20',att:[['A. Dela Cruz','Cook','Yes'],['R. Mendoza','Bosun','Yes'],['K. Singh','AB','Yes'],['L. Tan','OS','Yes']],photos:['galley_tbt.jpg','extinguisher_demo.jpg','sign_sheet.jpg'],notes:'Demonstrated wet-chemical extinguisher; checked service tags.',obs:[['Two extinguishers past service date found','Concern']],lessons:'Monthly tag check added to the galley checklist.'},'SUPT');
  add('TBT-2026-063','WF-TBT',5,'MV Sea Venture','Mooring snap-back zones',{type:'Toolbox talk',topic:'Mooring snap-back zones',rel:'CAPA-2026-019',plan_date:'2026-04-22',date_done:'2026-04-22',cond_by:'Chief Officer',dur:'15',att:[['J. Ramos','Bosun','Yes'],['P. Garcia','AB','Yes'],['E. Cruz','AB','Yes']],photos:['snapback_zone_paint.jpg'],notes:'Walked the mooring stations; showed new painted zones.',lessons:'Crew want zones repainted after every dry-dock.',follow:'None'},'FSO');
  add('MTG-2026-020','WF-MTG',1,'MV Crystal Bay','Safety committee — April',{date_done:'2026-04-25',chair:'Master',n:'14',items:[['Galley extinguishers','Two past service date','Order replacements','Chief Officer','2026-04-30'],['Pre-PSC readiness','Singapore 01 May','Readiness check with PSC Coordinator','Master','2026-04-29']],photos:['meeting_mess_room.jpg'],notes:'All departments present; previous actions reviewed.',concerns:'Crew asked for more rest after cargo ops.'},'MASTER');
  add('MTG-2026-019','WF-MTG',2,'MV Oceanic Pride','Safety committee — April',{date_done:'2026-04-20',chair:'Master',n:'12',items:[['MOB drill result','Rated Fair','Monthly rescue-boat practice','Chief Officer','2026-05-20']],photos:['meeting.jpg'],notes:'4 actions raised; 2 still open.',capa_need:'None'},'MASTER');
  add("BUD-2026-055", "WF-BUD", 6, "MV Crystal Bay", "Liferaft 25p × 2 — replacement", {"item":"Liferaft 25p × 2 — replacement","line_id":"S-LSA","amt":"28000","po":"PO-2026-455","supplier":"Northstar Life-Saving","just":"Two liferafts condemned at annual service (EQ-2026-051).","quotes":[["Northstar Life-Saving","28000","10 days"],["Harbour Survival Systems","29400","14 days"]],"approver_role":"DPA","committed":28000}, "FSO");
  store.recs.at(-1).hist = [["FSO","Raise spend request — $28,000","06 Apr, 09:00"],["DPA","Approve ≤ $50,000 — Approve","07 Apr, 16:10"],["FIN","Release purchase order — PO-2026-455","09 Apr, 10:00"]];
  add("BUD-2026-057", "WF-BUD", 6, "All", "Fire extinguisher annual service — fleet", {"item":"Fire extinguisher annual service — fleet","line_id":"S-LSA","amt":"9000","po":"PO-2026-457","supplier":"Marine Fire Services","just":"Annual service due; 2 vessels flagged by PSC readiness.","approver_role":"SM","committed":9000}, "FSO");
  store.recs.at(-1).hist = [["FSO","Raise spend request — $9,000","14 Apr, 10:20"],["SM","Approve ≤ $15,000 (budget holder) — Approve","15 Apr, 09:30"],["FIN","Release purchase order — PO-2026-457","16 Apr, 11:00"]];
  add("BUD-2026-058", "WF-BUD", 6, "MT Pacific Star", "Coveralls & chemical gloves", {"item":"Coveralls & chemical gloves","line_id":"S-PPE","amt":"4000","po":"PO-2026-458","supplier":"Seaguard PPE","just":"Replacement after PPE audit.","approver_role":"SUPT","committed":4000}, "FSO");
  store.recs.at(-1).hist = [["FSO","Raise spend request — $4,000","18 Apr, 08:40"],["SUPT","Approve ≤ $5,000 (Safety Division lines) — Approve","18 Apr, 15:00"],["FIN","Release purchase order — PO-2026-458","19 Apr, 10:00"]];
  add("BUD-2026-059", "WF-BUD", 7, "All", "Enclosed space rescue training — Manila (6 officers)", {"item":"Enclosed space rescue training — Manila (6 officers)","line_id":"S-TRN","amt":"6000","po":"PO-2026-459","supplier":"Bayside Maritime Training","recv_on":"2026-04-24","recv_ok":"Service completed","inv_no":"BMT-2231","inv_amt":"5850","pv_no":"PV-2026-201","payee":"Bayside Maritime Training","pay_method":"Bank transfer to supplier","pay_amt":"5850","pay_by":"2026-05-05","recv_notes":"6 officers completed; certificates issued.","just":"CAPA from NM-2026-088.","approver_role":"SM","committed":6000}, "SUPT");
  store.recs.at(-1).hist = [["SUPT","Raise spend request — $6,000","02 Apr, 11:00"],["SM","Approve ≤ $15,000 (budget holder) — Approve","03 Apr, 09:10"],["FIN","Release purchase order — PO-2026-459","04 Apr, 10:00"],["SUPT","Confirm receipt, upload invoice & prepare payment voucher — BMT-2231 $5,850 · PV-2026-201","25 Apr, 16:30"]];
  add("BUD-2026-056", "WF-BUD", 6, "MV Crystal Bay", "Internal audit travel — Singapore", {"item":"Internal audit travel — Singapore","line_id":"Q-AUD","amt":"5000","po":"PO-2026-456","supplier":"Corporate travel desk","just":"AUD-2026-024 on board MV Crystal Bay.","approver_role":"DPA","committed":5000}, "QM");
  store.recs.at(-1).hist = [["QM","Raise spend request — $5,000","20 Apr, 10:00"],["DPA","Approve ≤ $50,000 — Approve","20 Apr, 17:45"],["FIN","Release purchase order — PO-2026-456","21 Apr, 09:00"]];
  add("BUD-2026-054", "WF-BUD", 6, "All", "EU MRV / IMO DCS verification fee — accredited verifier", {"item":"EU MRV / IMO DCS verification fee — accredited verifier","line_id":"Q-ENV","amt":"8000","po":"PO-2026-454","supplier":"Accredited emissions verifier (demo)","just":"Annual verification of 2025 emissions reports.","approver_role":"QM","committed":8000}, "ENV");
  store.recs.at(-1).hist = [["ENV","Raise spend request — $8,000","10 Apr, 09:00"],["QM","Approve ≤ $15,000 (budget holder) — Approve","11 Apr, 10:30"],["FIN","Release purchase order — PO-2026-454","12 Apr, 09:00"]];
  add("BUD-2026-061", "WF-BUD", 1, "MV Oceanic Pride", "Portable gas detectors × 3", {"item":"Portable gas detectors × 3","line_id":"S-LSA","amt":"3900","supplier":"Gasline Instruments","just":"Two detectors failed calibration (CAPA-2026-017).","quotes":[["Gasline Instruments","3900","5 days"],["Detecta Safety","4150","7 days"]]}, "FSO");
  store.recs.at(-1).hist = [["FSO","Raise spend request — $3,900","27 Apr, 10:00"]];
  add("BUD-2026-060", "WF-BUD", 2, "MV Sea Venture", "PPE replenishment — fleet", { item: "PPE replenishment — fleet", line_id: "S-PPE", amt: "6800", supplier: "Seaguard PPE", just: "Stock below minimum on 3 vessels.", quotes: [["Seaguard PPE", "6800", "7 days"]] }, "FSO");
  add("SB-2026-015", "WF-BUL", 1, "All", "Pilot ladder securing — lessons learned", { title: "Pilot ladder securing — lessons learned" }, "FSO");
  add("SB-2026-014", "WF-BUL", 4, "All", "Enclosed space — atmosphere testing is mandatory", { title: "Enclosed space — atmosphere testing", ack: "3/5 acknowledged" }, "SM");
  const task = (id, by, assignee, title, rel, due, priority, idx, vessel) => {
    const data = { task: title, rel, due, pri: priority, assignee_role: assignee, instr: "See related record " + rel, closeout: idx >= 3 ? "All vessels’ April drill records uploaded and cross-checked." : "" };
    add(id, "WF-TSK", idx, vessel, title, data, by);
  };
  task("TSK-2026-084", "SM", "SUPT", "Pre-PSC safety inspection — MV Crystal Bay", "INSP-091", "2026-05-01", "Critical", 2, "MV Crystal Bay");
  task("TSK-2026-085", "SUPT", "FSO", "Enclosed space focus inspection — MT Global Horizon", "INSP-2026-090", "2026-05-28", "High", 1, "MT Global Horizon");
  task("TSK-2026-086", "SM", "SA", "Chase SB-2026-014 acknowledgements (2 vessels)", "SB-2026-014", "2026-04-30", "Normal", 2, "All");
  task("TSK-2026-087", "SM", "SA", "Upload April drill records to register", "April 2026", "2026-05-03", "Normal", 3, "All");
  task("TSK-2026-088", "FSO", "SA", "File April PPE issue logs from MT Pacific Star", "PPE log", "2026-05-05", "Normal", 1, "MT Pacific Star");
  const addEsc = (id, by, to, idx, title, extra, status) => {
    add(id, "WF-ESC", status === "Closed" ? 4 : idx, extra.vessel || "All", title, {
      ...extra,
      subj: title,
      to: RL[to] || to,
      esc_to_role: to,
      raiser_role: extra.raiser || by,
      why: extra.why,
      pri: extra.pri,
      rel: extra.rel || "",
      details: extra.details || title,
      auto: !!extra.auto,
      decision: extra.decision || "",
      resolution: extra.resolution || "",
      vessel: extra.vessel || "All",
    }, by);
    const record = store.recs[store.recs.length - 1];
    if (status) record.status = status;
  };
  addEsc("ESC-2026-016", "SM", "CRW", 4, "Relief AB for MV Oceanic Pride (INC-041 injury)", { pri: "High", why: "Crew competency gap", rel: "INC-2026-041", vessel: "MV Oceanic Pride", details: "Injured AB signed off in Shanghai; deck crew one short for mooring ops.", decision: "Action taken directly", resolution: "Relief AB joins at Shanghai 30 Apr." }, "Closed");
  addEsc("ESC-2026-017", "DPA", "SM", 1, "Fleet-wide enclosed space campaign — plan by May 10", { pri: "High", why: "Safety concern", rel: "SB-2026-014", details: "Two enclosed-space near misses in 30 days. Prepare a fleet campaign plan by 10 May." });
  addEsc("ESC-2026-018", "SM", "DPA", 1, "PSC detention risk — MV Crystal Bay fire extinguishers", { pri: "Critical", why: "Detention risk", rel: "PSC-2026-057", vessel: "MV Crystal Bay", details: "Galley extinguishers past service date; vessel is a High Risk Ship arriving Singapore 01 May." });
  addEsc("ESC-2026-019", "PSC", "SM", 2, "MV Crystal Bay Singapore arrival — galley extinguisher detainable", { pri: "Critical", why: "Detention risk", rel: "PSC-2026-057", vessel: "MV Crystal Bay", details: "Readiness check found two expired extinguishers. Need a decision on service before ETA 01 May.", plan_by: "2026-04-29" });
  addEsc("ESC-2026-021", "SUPT", "SM", 1, "Workload — support for Crystal Bay inspection", { pri: "Normal", why: "Decision above my authority", rel: "INSP-091", vessel: "MV Crystal Bay", details: "Pre-PSC inspection 01 May clashes with the INC-2026-039 investigation deadline." });
  addEsc("ESC-2026-020", "FSO", "TECH", 1, "Davit winch motor — no work order after 48h", { pri: "High", why: "Equipment defect not actioned", rel: "INC-2026-039", vessel: "MT Global Horizon", details: "Lifeboat davit winch motor failed (INC-2026-039). No work order raised after 48h; LSA is detainable." });
  addEsc("ESC-2026-022", "SYS", "SUPT", 1, "SLA breached — RA-010: Completeness check (24h)", { auto: true, raiser: "FSO", pri: "High", why: "SLA breached — no response", rel: "RA-010", vessel: "MV Sea Venture", details: 'Fleet Safety Officer has not completed "Completeness check" within 24h.' });
  addEsc("ESC-2026-023", "SYS", "SUPT", 1, "SLA breached — DRL-2026-115: drill not reported (due 22 Feb)", { auto: true, raiser: "MASTER", pri: "High", why: "SLA breached — no response", rel: "DRL-2026-115", vessel: "MT Global Horizon", details: "Master has not reported the Enclosed Space Rescue drill due 2026-02-22." });
  addEsc("ESC-2026-024", "VC", "QM", 1, "BP responses at risk — Master root causes late", { pri: "High", why: "Regulatory / vetting risk", rel: "VET-2026-027", vessel: "MT Pacific Star", details: "2 of 5 observations still without root cause; responses due 02 May. Need QHSE Manager to push the Master / Technical." });
  store.seq = Object.assign(store.seq, { INC: 43, NM: 90, RA: 10, INSP: 91, DRL: 119, TBT: 65, BUD: 60, SB: 15, TSK: 88, ESC: 21, DOC: 43 });
  store.notes = [
    { to: ["FSO", "SUPT", "SM"], ref: "DRL-2026-115", text: "Overdue: MT Global Horizon has not reported the Enclosed Space Rescue drill due 22 Feb", time: "28 Apr, 07:00", read: [] },
    { to: ["PSC", "SM", "QM"], ref: "INSP-2026-091", text: "MV Crystal Bay arrives in Singapore 01 May as a High Risk Ship — readiness inspection required", time: "28 Apr, 07:30", read: [] },
    { to: ["MASTER", "FSO", "SM"], ref: "TBT-2026-065", text: "Toolbox talk scheduled for MT Global Horizon: Enclosed space — atmosphere testing — due 30 Apr", time: "27 Apr, 11:30", read: [] },
    { to: ["DPA"], ref: "BUD-2026-060", text: "Budget holder review requested for PPE replenishment — $6,800", time: "26 Apr, 15:00", read: [] },
    { to: ["SM"], ref: "ESC-2026-017", text: "Escalation from DPA: Fleet-wide enclosed space campaign — plan by May 10", time: "27 Apr, 11:20", read: [] },
    { to: ["SM"], ref: "ESC-2026-019", text: "Escalation from PSC Coordinator: MV Crystal Bay galley extinguisher is detainable", time: "26 Apr, 09:40", read: [] },
    { to: ["SM"], ref: "ESC-2026-021", text: "Escalation from Safety Superintendent: support for Crystal Bay inspection", time: "25 Apr, 17:20", read: [] },
    { to: ["SUPT"], ref: "ESC-2026-022", text: "AUTO-ESCALATION from Fleet Safety Officer: SLA breached — RA-010", time: "28 Apr, 06:00", read: [] },
    { to: ["SUPT"], ref: "ESC-2026-023", text: "AUTO-ESCALATION: DRL-2026-115 drill not reported (due 22 Feb)", time: "28 Apr, 06:00", read: [] },
    { to: ["QM"], ref: "ESC-2026-024", text: "Escalation from Vetting Coordinator: BP responses at risk", time: "28 Apr, 08:45", read: [] },
  ];
  return store;
}
const recById = (id) => STORE.recs.find((r) => r.id === id);
const resolveRole = (r, x) =>
  x === "ASSIGNEE"
    ? r.data.assignee_role
    : x === "ASSIGNER" || x === "REQUESTER" || x === "SCHED"
      ? r.by
      : x === "ESCTO"
        ? r.data.esc_to_role
        : x === "RAISER"
          ? r.data.raiser_role || r.by
          : x === "HOLDER"
            ? r.data.holder_role
            : x === "INVESTIGATOR"
              ? r.data.investigator_role || "SUPT"
              : x === "INSPECTOR"
                ? r.data.inspector_role || "SUPT"
                : x === "APPROVER" && r.wf === "WF-BUD"
                  ? r.data.approver_role || x
                  : x;
const roleAt = (r) => {
  const w = WF[r.wf];
  return r.idx < w.steps.length ? resolveRole(r, w.steps[r.idx][0]) : null;
};
const stepAt = (r) => {
  const w = WF[r.wf];
  return r.idx < w.steps.length ? w.steps[r.idx] : ["—", "Closed", "—"];
};
const isOpen = (r) => r.status !== "Closed" && r.status !== "Rejected";
function moveTo(r, i) {
  const w = WF[r.wf];
  r.idx = i;
  while (
    r.idx < w.steps.length &&
    (w.steps[r.idx][0] === "SYS" || (w.skip && w.skip(r, r.idx)))
  ) {
    const [role, label, , recipients] = w.steps[r.idx];
    const time = nowStr();
    if (role === "SYS" && recipients) {
      const to = recipients.filter((recipient) => recipient !== r.by);
      STORE.notes.unshift({
        to,
        ref: r.id,
        text: `${w.short} scheduled for ${r.vessel}: ${r.title}${r.data.plan_date ? " — due " + r.data.plan_date : ""}`,
        time,
        read: [],
      });
    }
    r.hist.push([
      "SYS",
      role === "SYS" ? label : "Step skipped — " + label,
      time,
    ]);
    r.idx++;
  }
  if (r.idx >= w.steps.length) {
    r.status = "Closed";
    r.hist.push(["SYS", "Workflow complete — record closed", nowStr()]);
  }
}
function applyAct(r, f, a, label, v) {
  const readOnly = new Set(
    (f.sections || [])
      .flatMap((section) => section.f)
      .filter((field) => ["ro", "rotext"].includes(field.t))
      .map((field) => field.k || slug(field.l)),
  );
  Object.entries(v || {}).forEach(([k, x]) => {
    if (
      k !== "ref" &&
      !readOnly.has(k) &&
      x !== "" &&
      !(Array.isArray(x) && !x.length)
    )
      r.data[k] = x;
  });
  {
    const sa = stepAt(r)[1];
    r.hist.push([
      ROLE,
      (sa.startsWith(label) ? sa.split(" — ")[0] : sa + " — " + label) +
        (v?.audit_reason ? ` — ${v.audit_reason}` : ""),
      nowStr(),
    ]);
  }
  const flow = f.flow && f.flow[a];
  if (flow) return flow(r, f, a, v);
  if (a === "reject" && !f.rejectAsReturn) {
    r.status = "Rejected";
    return;
  }
  if (a === "return" || a === "reject") {
    let i = r.idx - 1;
    while (i > 0 && WF[r.wf].steps[i][0] === "SYS") i--;
    r.idx = Math.max(0, i);
    r.status = "Returned";
    return;
  }
  if ((f.endOn || []).includes(a)) {
    r.status = "Closed";
    r.hist.push(["SYS", "Closed at this step", nowStr()]);
    return;
  }
  r.status = "In Progress";
  moveTo(r, Math.max(r.idx + 1, f.wf === r.wf && f.step ? f.step : 0));
}
function createRec(f, id, v) {
  const r = {
    id,
    wf: f.wf,
    idx: 0,
    vessel: v.vessel || "All",
    title:
      v.title || v.subj || v.task || v.item || v.topic || short(v.desc || f.title, 60),
    data: Object.assign({}, v),
    status: "In Progress",
    created: nowStr(),
    by: ROLE,
    hist: [[ROLE, "Created & submitted — " + f.title, nowStr()]],
  };
  moveTo(r, f.step || 1);
  STORE.recs.unshift(r);
  return r;
}
/* generic step action form (used when a step has no dedicated form in this portal) */
FORMS["f-act"] = {
  title: "Complete Step",
  icon: "fa-circle-check",
  sections: [
    {
      f: [
        { l: "Record", k: "ref", t: "ro" },
        { l: "Title", k: "title", t: "ro" },
        { l: "Step", k: "step", t: "ro" },
        { l: "Previous action", k: "prev", t: "ro" },
        { l: "Remarks", t: "textarea" },
        { l: "Attachment", t: "file" },
      ],
    },
  ],
  btns: [
    { l: "Return", a: "return", c: "gold", i: "fa-rotate-left" },
    { l: "Submit", a: "approve", c: "pri", i: "fa-check" },
  ],
  next: "Next step in workflow",
  mine: false,
};
/* per-form flow rules */
(function () {
  const S = (id, o) => {
    if (FORMS[id]) Object.assign(FORMS[id], o);
  };
  const spend = FORMS["f-bud"];
  const [request, quotes, justification, approval] = spend.sections;
  FORMS["f-appr-spend"] = {
    ...spend,
    apiRequired: false,
    route: "You are the one approver for this amount. Approving commits the money on the budget line at once. Finance then releases the PO.",
    next: "Amount committed now — Finance releases the PO",
    sections: [
      { ...request, f: [
        ...request.f,
        { ...quotes.f[0], l: "Quotes" },
        { ...justification.f[0], t: "rotext" },
      ] },
      approval,
      AUDIT_REASON,
    ],
    flow: {
      approve: (record) => {
        record.data.committed = Number(record.data.amt);
        record.data.approver_role = ROLE;
        record.status = "In Progress";
        moveTo(record, 5);
      },
    },
  };
  S("f-nm-classify", { endOn: ["close"] });
  S("f-ack-chase", { endOn: ["close"] });
  S("f-invrep", { rejectAsReturn: 1 });
  const escUp = (r) => {
    const cur = r.data.esc_to_role;
    const up = SUP[cur] || "DPA";
    r.data.chain = (r.data.chain || []).concat(cur);
    r.data.esc_to_role = up;
    r.data.to = RL[up] || up;
    r.status = "In Progress";
    r.idx = 1;
    r.hist.push(["SYS", `Escalated further: ${RL[cur] || cur} → ${RL[up] || up}`, nowStr()]);
    r._note = `escalated further → now with ${RL[up] || up} (acknowledge)`;
  };
  const escRet = (r) => {
    r.idx = 0;
    r.status = "Returned";
    r._note = `returned to ${RL[r.data.raiser_role] || "the raiser"} with your reason`;
  };
  S("f-esc-ack", { flow: { escalate: escUp, return: escRet } });
  S("f-esc-resolve", {
    flow: {
      escalate: escUp,
      return: escRet,
      approve: (r) => {
        const last = r.hist[r.hist.length - 1];
        if (last) last[1] += ` — ${r.data.decision || ""}: ${r.data.resolution || ""}`;
        r.status = "In Progress";
        moveTo(r, 3);
        r._note = isOpen(r)
          ? `resolved → ${RL[roleAt(r)] || roleAt(r)} to confirm`
          : "resolved";
      },
    },
  });
  S("f-esc-confirm", {
    endOn: ["close"],
    flow: {
      return: (r) => {
        r.idx = 2;
        r.status = "Returned";
        r._note = `reopened → back with ${RL[r.data.esc_to_role] || "the recipient"}`;
      },
    },
  });
  S("f-esc-resubmit", {
    flow: {
      send: (r) => {
        const last = r.hist[r.hist.length - 1];
        if (last) last[1] += " — added: " + (r.data.more || "");
        r.status = "In Progress";
        moveTo(r, 1);
        r._note = `resubmitted → ${RL[r.data.esc_to_role] || "recipient"}`;
      },
      reject: (r) => {
        r.status = "Rejected";
        r.data.withdrawn = true;
        r.hist.push(["SYS", "Escalation withdrawn by the raiser", nowStr()]);
        r._note = "withdrawn";
      },
    },
  });
  S("f-nm-decide", {
    endOn: ["close"],
    flow: {
      escalate: (r) => {
        r.status = "Closed";
        r.hist.push(["SYS", "Converted to incident investigation", nowStr()]);
        const id = nextId("INC");
        const n = {
          id,
          wf: "WF-INC",
          idx: 2,
          vessel: r.vessel,
          title: "From " + r.id + ": " + r.title,
          data: Object.assign({}, r.data, { type: "High-potential near miss" }),
          status: "In Progress",
          created: nowStr(),
          by: ROLE,
          hist: [[ROLE, "Created from near miss " + r.id, nowStr()]],
        };
        STORE.recs.unshift(n);
        r._note = `converted to ${id} — appoint an investigator`;
      },
    },
  });
})();

/* ===================== Tasks: Assign → Acknowledge → Close Out → Verify & Close ===================== */
/* [role, label shown in the 'Assign to' dropdown, level] — swap for real users (with their role) once you have an API */
const TEAM = [
  ["SUPT", "Safety Superintendent (L3)", 3],
  ["FSO", "Fleet Safety Officer (L2)", 2],
  ["SA", "Safety Assistant (L1)", 1],
];
const MYTEAM = TEAM.filter((x) => x[2] < MYLEVEL);
function taskStatus(r) {
  if (r.status === "Closed") return ["Closed", "green"];
  if (r.idx === 0) return ["Clarification Requested", "gold"];
  if (r.idx === 1) return ["Assigned", "blue"];
  if (r.idx === 2)
    return r.status === "Returned"
      ? ["Reopened", "gold"]
      : ["Acknowledged", "teal"];
  return ["Closed Out · Pending Verification", "purple"];
}
const priB = (p) =>
  B(p || "Normal", p === "Critical" ? "red" : p === "High" ? "gold" : "blue");
FORMS["m-assign"] = {
  title: "Assign Task",
  icon: "fa-user-plus",
  prefix: "TSK",
  wf: "WF-TSK",
  step: 1,
  mine: false,
  next: "Assignee must Acknowledge within 24h",
  route:
    "The assignee Acknowledges, then Closes Out with evidence. You Verify & Close, or Reopen.",
  btns: [{ l: "Assign", a: "assign", c: "pri", i: "fa-paper-plane" }],
  prep: (v) => {
    const m = TEAM.find((x) => x[1] === v.who);
    if (m) v.assignee_role = m[0];
  },
  sections: [
    {
      f: [
        {
          l: "Assign to",
          k: "who",
          t: "select",
          o: MYTEAM.map((x) => x[1]),
          req: 1,
        },
        { l: "Task", k: "task", req: 1, full: 1 },
        { l: "Related record", k: "rel", p: "INC-, INSP-, RA-, SB-" },
        { l: "Vessel", k: "vessel", t: "select", o: VS_ALLS },
        { l: "Due date", k: "due", t: "date", req: 1 },
        {
          l: "Priority",
          k: "pri",
          t: "select",
          o: ["Normal", "High", "Critical"],
        },
        { l: "Instructions", k: "instr", t: "textarea", req: 1 },
        {
          l: "Expected close-out evidence",
          k: "evid",
          p: "e.g. signed report, photos, updated register",
        },
        { l: "Attachment", t: "file" },
      ],
    },
  ],
  toast: (v, id) =>
    `<strong>${id}</strong> Assigned to ${v.who.split(" — ")[0]} → waiting for Acknowledge`,
};
Object.assign(FORMS, {
  "f-task-ack": {
    title: "Acknowledge Task",
    icon: "fa-handshake",
    wf: "WF-TSK",
    step: 2,
    next: "Acknowledged — Close Out by due date",
    route:
      "Acknowledging tells the assigner you accept the task and due date. Use Request Clarification if something is unclear.",
    btns: [
      {
        l: "Request Clarification",
        a: "return",
        c: "gold",
        i: "fa-circle-question",
      },
      { l: "Acknowledge", a: "acknowledge", c: "pri", i: "fa-check" },
    ],
    sections: [
      {
        f: [
          { l: "Task", k: "ref", t: "ro" },
          { l: "Title", k: "task", t: "ro" },
          { l: "Assigned by", k: "req", t: "ro" },
          { l: "Due date", k: "due", t: "ro" },
          { l: "Priority", k: "pri", t: "ro" },
          { l: "Related record", k: "rel", t: "ro" },
          { l: "Instructions", k: "instr", t: "ro", full: 1 },
          { l: "Planned completion", k: "plan", t: "date" },
          { l: "Comment / question to assigner", t: "textarea" },
        ],
      },
    ],
  },
  "f-task-close": {
    title: "Close Out Task",
    icon: "fa-flag-checkered",
    wf: "WF-TSK",
    step: 3,
    next: "Closed Out — assigner to Verify & Close",
    route:
      "Close Out sends your work and evidence to the assigner. Only the assigner can Close the task.",
    btns: [
      { l: "Save Progress", a: "draft" },
      { l: "Close Out", a: "closeout", c: "pri", i: "fa-flag-checkered" },
    ],
    sections: [
      {
        h: "Task",
        f: [
          { l: "Task", k: "ref", t: "ro" },
          { l: "Title", k: "task", t: "ro" },
          { l: "Due date", k: "due", t: "ro" },
          { l: "Expected evidence", k: "evid", t: "ro" },
          { l: "Instructions", k: "instr", t: "ro", full: 1 },
        ],
      },
      {
        h: "Close-out",
        f: [
          { l: "What was done", k: "closeout", t: "textarea", req: 1 },
          {
            l: "Records created / updated",
            k: "recs",
            p: "e.g. INSP-…, DRL register",
          },
          { l: "Completed on", k: "done", t: "date", req: 1 },
          { l: "Hours spent", t: "number" },
          {
            l: "Open issues left",
            t: "textarea",
            p: "Anything the assigner should know",
          },
          { l: "Evidence", t: "file" },
        ],
      },
    ],
  },
  "f-task-verify": {
    title: "Verify Close-Out",
    icon: "fa-clipboard-check",
    wf: "WF-TSK",
    step: 4,
    next: "Closed",
    route:
      "Verify & Close ends the task. Reopen sends it back to the assignee with your reason.",
    btns: [
      { l: "Reopen", a: "return", c: "gold", i: "fa-rotate-left" },
      { l: "Verify & Close", a: "close", c: "success", i: "fa-check" },
    ],
    sections: [
      {
        h: "Close-out received",
        f: [
          { l: "Task", k: "ref", t: "ro" },
          { l: "Title", k: "task", t: "ro" },
          { l: "Assignee", k: "assignee", t: "ro" },
          { l: "Due date", k: "due", t: "ro" },
          { l: "What was done", k: "closeout", t: "ro", full: 1 },
          { l: "Records created / updated", k: "recs", t: "ro" },
        ],
      },
      {
        h: "Verification",
        f: [
          {
            l: "Checks",
            t: "checklist",
            o: [
              "Task done as instructed",
              "Evidence attached and readable",
              "Related records updated in DexCentral",
              "Completed by due date",
            ],
          },
          { l: "Reason (required to Reopen)", t: "textarea" },
        ],
      },
    ],
  },
});

export const subscribe = (fn) => useSafetyManagerStore.subscribe(() => fn());
export const getSnapshot = () => useSafetyManagerStore.getState().revision;
export const getStore = () => STORE;
export function loadStore() {
  try {
    STORE = JSON.parse(localStorage.getItem(LSKEY) || "null");
  } catch {
    STORE = null;
  }
  const seeded = seedStore();
  if (!STORE || !Array.isArray(STORE.recs)) STORE = seeded;
  else {
    const activities = seeded.recs.filter((record) => ["WF-DRILL", "WF-TBT", "WF-MTG"].includes(record.wf));
    for (const activity of activities) {
      const existing = STORE.recs.find((record) => record.id === activity.id);
      if (!existing) {
        STORE.recs.push(activity);
        continue;
      }
      existing.data = { ...activity.data, ...existing.data };
      if (activity.id === "TBT-2026-064" && existing.idx === 3 && existing.hist.length === 1) {
        existing.idx = activity.idx;
      }
    }
    const inspectionTask = STORE.recs.find((record) => record.id === "TSK-2026-084");
    if (inspectionTask?.data?.rel === "INSP-2026-091") {
      inspectionTask.data.rel = "INSP-091";
    }
    for (const id of [
      "AUD-2026-024",
      "AUD-2026-025",
      "DOC-2026-043",
      "MR-2026-004",
      "VET-2026-031",
      "VET-2026-029",
      "VET-2026-027",
      "VET-2026-025",
      "EMR-2026-121",
      "EMR-2026-122",
      "EMR-2026-118",
      "EMR-2026-115",
      "MRB-2026-064",
      "MRB-2026-061",
      "INC-2026-044",
      "INC-2026-043",
      "NM-2026-091",
      "NM-2026-090",
      "NM-2026-089",
      "OBS-2026-314",
      "INSP-2026-091",
      "INSP-2026-090",
      "INSP-2026-086",
      "PSC-2026-057",
      "PSC-2026-056",
      "PSC-2026-054",
      "PSC-2026-050",
      "NCR-2026-048",
      "NCR-2026-047",
      "NCR-2026-044",
      "NCR-2026-039",
      "BUD-2026-055",
      "BUD-2026-057",
      "BUD-2026-058",
      "BUD-2026-059",
      "BUD-2026-056",
      "BUD-2026-054",
      "BUD-2026-061",
      "BUD-2026-060",
      "ESC-2026-016",
      "ESC-2026-017",
      "ESC-2026-018",
      "ESC-2026-019",
      "ESC-2026-020",
      "ESC-2026-021",
      "ESC-2026-022",
      "ESC-2026-023",
      "ESC-2026-024",
    ]) {
      if (!STORE.recs.some((record) => record.id === id)) {
        const legacy = id.startsWith("INSP-2026-") && STORE.recs.find(
          (record) => record.wf === "WF-INSP" && record.id === id.replace("INSP-2026-", "INSP-"),
        );
        if (legacy) continue;
        const record = seeded.recs.find((item) => item.id === id);
        if (record) STORE.recs.push(record);
      }
    }
    if (!Array.isArray(STORE.notes)) STORE.notes = seeded.notes;
    else {
      for (const note of seeded.notes) {
        if (note.ref?.startsWith("ESC-") && !STORE.notes.some((item) => item.ref === note.ref && item.text === note.text)) {
          STORE.notes.unshift(note);
        }
      }
    }
  }
  STORE.seq = STORE.seq || { ...SEQ };
  STORE.ui = STORE.ui || { rows: {}, decisions: {}, drafts: {} };
  notifyStore();
}
export function saveStore() {
  try {
    localStorage.setItem(LSKEY, JSON.stringify(STORE));
  } catch {}
  notifyStore();
}
nextId = function (p) {
  const max = STORE.recs.reduce(
    (n, r) =>
      r.id.startsWith(p + "-" + YEAR + "-")
        ? Math.max(n, Number(r.id.split("-").pop()) || 0)
        : n,
    SEQ[p] || 0,
  );
  const n = (STORE.seq[p] = Math.max(STORE.seq[p] || 0, max) + 1);
  return p + "-" + YEAR + "-" + String(n).padStart(3, "0");
};
export function recPre(r) {
  const h = r.hist.filter((x) => x[0] !== "SYS").pop() || r.hist[0];
  const p = {
    ...r.data,
    ref: r.id + " — " + r.vessel,
    vessel: r.vessel,
    desc: r.data.desc || r.title,
    title: r.data.title || r.title,
    task: r.data.task || r.title,
    act: r.data.act || r.title,
    amt: r.data.amt
      ? "$" + (+String(r.data.amt).replace(/[^0-9.]/g, "")).toLocaleString()
      : "",
    req: RL[r.by] || r.by,
    step: stepAt(r)[1],
    prev: `${h[1]} — ${RL[h[0]] || h[0]}, ${h[2]}`,
    vr: r.data.rating || "",
  };
  if (r.wf === "WF-BUD") {
    const lineDetails = {
      "S-LSA": { name: "LSA / FFA equipment & servicing", available: 7000 },
      "S-PPE": { name: "PPE & consumables", available: 6380 },
      "S-TRN": { name: "Safety training & drills", available: 6000 },
      "S-INS": { name: "Inspections & audit travel", available: 4000 },
      "S-EMG": { name: "Emergency response & contingency", available: 5000 },
    }[r.data.line_id];
    if (lineDetails) {
      p.budget_line_display = `${r.data.line_id} — ${lineDetails.name}`;
      p.available = "$" + lineDetails.available.toLocaleString("en-US");
    }
    if (Array.isArray(p.quotes)) {
      p.quotes = p.quotes.map((quote) =>
        Array.isArray(quote)
          ? quote
          : String(quote)
              .split(/\s+[—–-]\s+/)
              .map((part) => part.trim()),
      );
    }
  }
  if (r.wf === "WF-TSK") {
    p.assignee = RL[r.data.assignee_role];
    p.ref = r.id;
  }
  if (r.wf === "WF-INSP") {
    if (/^INSP-2026-(086|090|091)$/.test(r.id)) {
      p.ref = r.id.replace("INSP-2026-", "INSP-") + " — " + r.vessel;
    }
    p.f = r.data.f || (/^INSP-(2026-)?086$/.test(r.id) ? "2 findings, 0 critical" : "—");
  }
  if (r.wf === "WF-ESC") {
    p.ref = r.id;
    p.raiser = RL[r.data.raiser_role] || r.data.raiser_role || RL[r.by] || r.by;
    p.subj = r.data.subj || r.title;
    p.to = r.data.to || RL[r.data.esc_to_role] || r.data.esc_to_role;
  }
  return p;
}
export function resetDemo() {
  STORE = seedStore();
  STORE.ui = { rows: {}, decisions: {}, drafts: {} };
  saveStore();
}
export function runSlaCheck() {
  const demoDate = "2026-04-28";
  const vesselRoles = ["VSO", "CREW", "MASTER", "CO", "2O", "3O", "BSN", "ABOS", "CE", "2E", "3E", "ETO", "OW", "CCK"];
  let count = 0;
  for (const record of STORE.recs.filter((item) => item.wf !== "WF-ESC" && isOpen(item))) {
    const owner = roleAt(record);
    const recipient = SUP[owner];
    const due = record.data.due || (vesselRoles.includes(owner) ? record.data.plan_date : "");
    if (!recipient || recipient === "ASSIGNER" || !/^\d{4}-\d{2}-\d{2}$/.test(due) || due >= demoDate || record.data.esc_idx === record.idx) continue;
    if (record.id === "DRL-2026-115" && record.idx === 3 && recById("ESC-2026-023")) continue;
    const id = nextId("ESC");
    const step = stepAt(record)[1];
    const title = `SLA breached — ${record.id}: ${step.split(" — ")[0]} (due ${due})`;
    const time = nowStr();
    STORE.recs.unshift({
      id, wf: "WF-ESC", idx: 1, vessel: record.vessel, title, by: "SYS",
      created: time, status: "In Progress",
      data: {
        auto: true, raiser_role: owner, esc_to_role: recipient, to: RL[recipient] || recipient,
        pri: "High", why: "SLA breached — no response", rel: record.id, subj: title,
        details: `${RL[owner] || owner} has not completed "${step}" by ${due}.`,
      },
      hist: [["SYS", "SLA breached — raised automatically", time]],
    });
    record.data.esc_idx = record.idx;
    record.hist.push(["SYS", `SLA breached — auto-escalated to ${RL[recipient] || recipient} (${id})`, time]);
    STORE.notes.unshift({ to: [recipient], ref: id, text: title, time, read: [] });
    count++;
  }
  if (count) saveStore();
  return count;
}
export function simulate(id) {
  const r = recById(id);
  if (!r || !isOpen(r)) return "";
  const s = stepAt(r);
  r.hist.push([
    resolveRole(r, s[0]),
    "(demo) " + s[1] + " — completed",
    nowStr(),
  ]);
  r.status = "In Progress";
  moveTo(r, r.idx + 1);
  saveStore();
  return id + " — response simulated";
}
export function submitForm(formId, a, label, v, context) {
  const f = FORMS[formId],
    r = context?.recordId ? recById(context.recordId) : null;
  if (f.apiRequired)
    return "Nothing was saved. The QHSE workflow API is not configured.";
  if (formId === "f-appr-spend" && context?.recordId &&
      (!r || r.wf !== "WF-BUD" || !isOpen(r) || roleAt(r) !== ROLE || r.idx !== 2 || r.by === ROLE)) {
    return "This spend request is no longer awaiting your approval.";
  }
  if (formId === "f-appr-spend" && a === "approve" && r &&
      (!(Number(r.data.amt) > 0) || Number(r.data.amt) > 15000 || !r.data.line_id)) {
    return "This spend request is outside your approval authority or has no budget line.";
  }
  if (formId === "f-bul-approve" && (!r || r.wf !== f.wf || !isOpen(r) || roleAt(r) !== ROLE || r.idx !== f.step - 1))
    return "This bulletin is no longer awaiting your approval.";
  const draftKey =
    formId + ":" + (context?.recordId || context?.rowKey || "new");
  const isDraft = a === "draft";
  if (isDraft) {
    STORE.ui.drafts[draftKey] = v;
    if (!f.draftRow) {
      saveStore();
      return "Saved as draft";
    }
  } else {
    delete STORE.ui.drafts[draftKey];
    if (f.prep) f.prep(v);
  }
  let id = r?.id || (f.prefix ? nextId(f.prefix) : null);
  const submittedStep = r ? stepAt(r)[1] : "Raise escalation";
  if (!isDraft && r) applyAct(r, f, a, label, v);
  const created = !isDraft && f.wf && f.prefix && id && (!r || r.wf !== f.wf) ? createRec(f, id, v) : null;
  if (!isDraft && (f.wf === "WF-ESC" || formId === "f-appr-spend")) {
    const submitted = created || r;
    if (submitted?.wf === f.wf) {
      const vals = f.sections.flatMap((section) => section.f)
        .filter((field) => !field.readOnly && !["ro", "rotext", "info"].includes(field.t))
        .map((field) => [field.l, v[field.k || slug(field.l)]])
        .filter(([, value]) => Array.isArray(value) ? value.length > 0 : value != null && value !== "");
      (submitted.subs ||= []).push({ step: submittedStep, by: ROLE, date: nowStr(), action: label, vals });
    }
  }
  if (f.target) {
    for (const tg of Array.isArray(f.target) ? f.target : [f.target]) {
      const rows = STORE.ui.rows[tg.table] || (STORE.ui.rows[tg.table] = []);
      rows.unshift({
        id: id || String(Date.now()),
        cells: tg.row(
          Object.fromEntries(
            Object.entries(v).map(([k, x]) => [
              k,
              typeof x === "string" ? esc(x) : x,
            ]),
          ),
          id,
          a,
          null,
        ),
        formId,
      });
    }
  }
  if (f.mine !== false && id) {
    const rows =
      STORE.ui.rows["tbl-myrec"] || (STORE.ui.rows["tbl-myrec"] = []);
    rows.unshift({
      id,
      cells: [
        esc(id),
        esc(f.title),
        esc(v.vessel || "—"),
        today(),
        isDraft ? B("Draft", "gray") : B("Submitted", "blue"),
        isDraft ? "Not sent" : esc(f.next || "—"),
        `<button class="tbtn sm" onclick="openForm('${formId}')">Open</button>`,
      ],
    });
  }
  if (context?.rowKey && f.decide !== false && !f.target) {
    const statuses = {
      approve: ["Approved", "green"],
      close: ["Closed", "green"],
      sign: ["Approved", "green"],
      issue: ["Issued", "green"],
      return: ["Returned", "gold"],
      reject: ["Rejected", "red"],
      escalate: ["Escalated", "purple"],
      assign: ["Assigned", "blue"],
      verify: ["Verified", "green"],
    };
    STORE.ui.decisions[context.rowKey] = statuses[a] || [label, "blue"];
  }
  const message = isDraft ? `${id} saved as draft` : f.toast
    ? f.toast(v, id, a, label)
    : `${id || ""} ${label} → ${r ? r._note || (isOpen(r) ? RL[roleAt(r)] : r.status) : f.next || "recorded"}`;
  if (r) delete r._note;
  saveStore();
  return message;
}
if (typeof window !== "undefined") {
  loadStore();
  window.addEventListener("storage", (e) => {
    if (e.key === LSKEY) loadStore();
  });
}
export function setVessels(list) {
  const names = Array.isArray(list) ? list.map(String) : [];
  VS.splice(0, VS.length, ...names);
  VS_ALL.splice(0, VS_ALL.length, "All Vessels", ...names);
  VS_ALLS.splice(0, VS_ALLS.length, "All", ...names);
  VS_NA.splice(0, VS_NA.length, "N/A", ...names);
  notifyStore();
}
export function setCurrentUser(u) {
  Object.assign(CURRENT_USER, u || {});
  notifyStore();
}
export {
  CURRENT_USER,
  VS,
  TITLES,
  FORMS,
  WF,
  ESC,
  RL,
  SUP,
  ROLE,
  MYLEVEL,
  MYTEAM,
  TERMS,
  PORTALS,
  STEPFORM,
  recById,
  roleAt,
  stepAt,
  isOpen,
  resolveRole,
  slug,
  taskStatus,
  B,
  esc,
  short,
};
