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
  CAPA: 0,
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
};
/* who a step escalates to when its SLA is breached */
const SUP = {
  CREW: "MASTER",
  VSO: "MASTER",
  MASTER: "SUPT",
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
      ["SUPT", "Investigate — RCA, witnesses, evidence", "14d (Serious 30d)"],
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
    form: "f-insp",
    trigger: "Quarterly plan, pre-PSC, post-incident or DPA request",
    steps: [
      ["SM", "Plan & assign inspector", "30d before"],
      ["SUPT", "Conduct on-board inspection", "on date"],
      ["SUPT", "Submit report & findings", "7d"],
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
    name: "Drill Record & Evaluation",
    form: "f-drill",
    trigger: "SOLAS III/19 schedule, directive, or crew change > 25%",
    steps: [
      ["MASTER", "Schedule per SOLAS / company plan", "monthly"],
      ["MASTER", "Conduct drill", "on date"],
      ["VSO", "Upload drill record", "48h"],
      ["FSO", "Evaluate drill", "5d"],
      ["SM", "Order repeat drill if Fair / Poor", "3d"],
      ["SA", "Update drill register", "2d"],
    ],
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
    short: "Budget",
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
    ],
    note: "A request stops at the first level whose limit covers the amount. The Fleet Safety Officer can approve up to $1,000 directly.",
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
    [
      "Safety spend per item",
      "—",
      "≤ $1,000",
      "≤ $5,000",
      "≤ $15,000",
      "≤ $50,000",
      "Unlimited",
    ],
    [
      "Risk assessment approval",
      "—",
      "Completeness check",
      "Score < 12",
      "Score 12–19",
      "Score ≥ 20",
      "—",
    ],
    [
      "Incident investigation report",
      "—",
      "Sev 1–2 (vessel report)",
      "Recommend",
      "Sev 1–3 approve",
      "Sev 4–5 approve",
      "Sev 5 informed",
    ],
    [
      "CAPA closure",
      "—",
      "Verify evidence",
      "Verify (Major)",
      "Close",
      "Close (DPA-raised)",
      "—",
    ],
    [
      "Inspection report approval",
      "—",
      "Prepare",
      "Prepare",
      "Approve",
      "Joint visits",
      "—",
    ],
    [
      "Safety bulletin issue",
      "Chase acks",
      "Draft",
      "Draft",
      "Approve & issue",
      "Fleet directives",
      "—",
    ],
    [
      "SMS procedure change",
      "—",
      "Propose",
      "Propose",
      "Recommend",
      "Approve",
      "Policy only",
    ],
    [
      "Stop-work / hold vessel",
      "—",
      "Recommend",
      "Recommend",
      "Order stop-work",
      "Hold vessel",
      "Informed",
    ],
    ["User & role admin", "—", "—", "—", "—", "Full", "—"],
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
        B("Open", "brand"),
      ],
    },
  },

  "f-eq": {
    title: "Equipment Record / Defect Report",
    icon: "fa-fire-extinguisher",
    prefix: "EQ",
    wf: "WF-EQ",
    step: 2,
    next: "Technical Superintendent — work order (48h)",
    route:
      "Defects go to Technical. Detainable items also alert the PSC Coordinator and Safety Manager at once.",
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
    next: "Recipient notified",
    route:
      "Recipient gets an alert; if not acknowledged in the matrix time it moves one level up.",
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
              "Technical Superintendent",
              "Crewing Superintendent",
              "HR Director",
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
              "Equipment defect",
              "Crew competency gap",
              "SLA breached — no response",
              "Safety concern",
            ],
            req: 1,
          },
          {
            l: "Priority",
            k: "pri",
            t: "select",
            o: ["Normal", "High", "Critical"],
          },
          { l: "Related record", k: "ref", p: "INC-, EQ-, RA-..." },
          { l: "Vessel", k: "vessel", t: "select", o: VS_NA },
          { l: "Subject", k: "subj", req: 1 },
          { l: "Details & recommendation", t: "textarea", req: 1 },
          { l: "Attachments", t: "file" },
        ],
      },
    ],
    target: {
      table: "tbl-esc",
      row: (v, id) => [
        `<strong>${id}</strong>`,
        B("→ Outgoing", "brand"),
        RL[ROLE],
        v.to,
        v.subj,
        B(
          v.pri,
          v.pri === "Critical" ? "red" : v.pri === "High" ? "gold" : "blue",
        ),
        today(),
        B("Escalated", "purple"),
        '<button class="tbtn sm">View</button>',
      ],
    },
    toast: (v, id) => `${id} escalated to ${v.to}`,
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
              "Safety Superintendent",
              "Fleet Safety Officer",
              "Safety Manager (myself)",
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
        ? { ref: c[0] + " — " + c[2], rc: "Vessel report: " + c[6], capa: "" }
        : { ref: c[0] + " — " + c[1], rc: c[2] || "", capa: c[3] || "" },
    btns: DEC3,
    sections: [
      {
        h: "Report",
        f: [
          { l: "Incident", k: "ref", t: "ro" },
          { l: "Investigator", t: "ro", v: "—" },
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
    pre: (c) => ({ ref: c[0], vessel: c[1], task: c[2], score: c[4] }),
    btns: DEC3,
    sections: [
      {
        h: "Risk assessment",
        f: [
          { l: "RA", k: "ref", t: "ro" },
          { l: "Vessel", k: "vessel", t: "ro" },
          { l: "Task", k: "task", t: "ro" },
          { l: "Initial score", k: "score", t: "ro" },
          { l: "Prepared by", t: "ro", v: "—" },
          { l: "Superintendent review", t: "ro", v: "—" },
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
          { l: "FSO classification", t: "ro", v: "—" },
          { l: "Decision notes", t: "textarea" },
        ],
      },
    ],
  },

  "f-bud": {
    title: "Spend Approval",
    icon: "fa-sack-dollar",
    wf: "WF-BUD",
    step: 3,
    next: "Finance — release PO",
    route:
      "Your limit is $15,000. Anything above must be forwarded to the DPA.",
    pre: (c) => ({ ref: c[0], desc: c[2], vessel: c[3], req: c[4], amt: c[5] }),
    btns: [
      { l: "Reject", a: "reject", c: "danger" },
      { l: "Escalate to DPA", a: "escalate", c: "orange" },
      { l: "Approve", a: "approve", c: "success", i: "fa-check" },
    ],
    sections: [
      {
        f: [
          { l: "Request", k: "ref", t: "ro" },
          { l: "Description", k: "desc", t: "ro" },
          { l: "Vessel", k: "vessel", t: "ro" },
          { l: "Requested by", k: "req", t: "ro" },
          { l: "Amount", k: "amt", t: "ro" },
          {
            l: "Budget line",
            t: "select",
            o: [
              "Safety Equipment & LSA",
              "Safety Training & Drills",
              "PPE & Consumables",
            ],
          },
          {
            l: "Quotes attached",
            t: "select",
            o: ["3 quotes", "2 quotes", "Single source — justified"],
          },
          { l: "Conditions / remarks", t: "textarea" },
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
          { l: "Verified by", t: "ro", v: "—" },
          { l: "Evidence", t: "ro", v: "—" },
          {
            l: "Effective?",
            t: "select",
            o: ["Yes", "Partly — follow up", "No"],
            req: 1,
          },
          { l: "Remarks", t: "textarea" },
        ],
      },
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
        ? { ref: c[2] + " — " + c[3], type: "", f: "" }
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
          { l: "Master response", t: "ro", v: "—" },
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
    ],
  },

  "m-inspection": {
    title: "Schedule Safety Inspection",
    icon: "fa-calendar-plus",
    prefix: "INSP",
    wf: "WF-INSP",
    step: 1,
    next: "Inspector notified",
    route:
      "The inspector and Master are notified; the PSC Coordinator is copied for pre-PSC inspections.",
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
            o: [
              "Safety Superintendent",
              "Fleet Safety Officer",
              "Safety Manager",
            ],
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
        a === "draft" ? "—" : today(),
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
          { l: "Drafted by", t: "ro", v: "—" },
          {
            l: "Acknowledge within",
            t: "select",
            o: ["7 days", "3 days", "48 hours"],
          },
          { l: "Edits / comments", t: "textarea" },
        ],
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
          { l: "Permits reviewed", t: "number" },
          {
            l: "Non-compliances",
            k: "nc",
            t: "rows",
            n: 2,
            cols: [
              { l: "Permit" },
              { l: "Vessel", t: "select", o: VS },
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
            o: ["Safety Superintendent", "DPA"],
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
    null,
    null,
    "f-drill",
    "f-drill-eval",
    "m-drill",
    "f-reg-update",
  ],
  "WF-EQ": [null, "f-act", null, null, "f-act"],
  "WF-BUD": ["f-bud-req", "f-bud", "f-bud", null, null, null],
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
  i === 4 && !/Fair|Poor/.test(r.data.shore_rating || "");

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
  add("INC-2026-043", "WF-INC", 1, "MV Sea Venture", "Finger caught in hatch cover cleat", { type: "Injury", sev: "2 Minor", desc: "AB sustained a finger injury while securing the hatch cover." });
  add("INC-2026-039", "WF-INC", 3, "MT Global Horizon", "Lifeboat davit winch motor failure", { type: "Equipment", sev: "2 Minor", investigator_role: "SUPT" });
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
  add("DRL-2026-119", "WF-DRILL", 2, "MV Crystal Bay", "Man Overboard drill", { drill: "Man Overboard", plan_date: "2026-04-30", drill_reason: "Monthly plan (SOLAS III/19)", scenario: "MOB from poop deck at night; rescue boat recovery with dummy." }, "FSO");
  add("DRL-2026-118", "WF-DRILL", 3, "MV Oceanic Pride", "Fire drill", { drill: "Fire", plan_date: "2026-04-29", drill_reason: "Monthly plan (SOLAS III/19)", scenario: "Galley fire; boundary cooling; SCBA entry." }, "FSO");
  add("DRL-2026-115", "WF-DRILL", 3, "MT Global Horizon", "Enclosed Space Rescue drill", { drill: "Enclosed Space Rescue", plan_date: "2026-02-22", drill_reason: "Company drill matrix", scenario: "Casualty in cargo tank; tripod rescue; EEBD." }, "SUPT");
  add("DRL-2026-116", "WF-DRILL", 4, "MT Pacific Star", "Fire & Abandon Ship drill", { drill: "Fire & Abandon Ship", plan_date: "2026-04-25", date_done: "2026-04-25", rating: "Good", shore_rating: "Good", notes: "Combined drill; all stations manned." }, "FSO");
  add("DRL-2026-117", "WF-DRILL", 5, "MV Oceanic Pride", "Man Overboard drill — rated Fair", { drill: "Man Overboard", plan_date: "2026-04-22", date_done: "2026-04-22", rating: "Satisfactory", shore_rating: "Fair", feedback: "Launch time too long and lookout posting late — repeat within 7 days." }, "FSO");
  add("SB-2026-015", "WF-BUL", 1, "All", "Pilot ladder securing — lessons learned", { title: "Pilot ladder securing — lessons learned" }, "FSO");
  add("SB-2026-014", "WF-BUL", 4, "All", "Enclosed space — atmosphere testing is mandatory", { title: "Enclosed space — atmosphere testing", ack: "3/5 acknowledged" }, "SM");
  const task = (id, by, assignee, title, rel, due, priority, idx, vessel) => {
    const data = { task: title, rel, due, pri: priority, assignee_role: assignee, instr: "See related record " + rel, closeout: idx >= 3 ? "All vessels’ April drill records uploaded and cross-checked." : "" };
    add(id, "WF-TSK", idx, vessel, title, data, by);
  };
  task("TSK-2026-084", "SM", "SUPT", "Pre-PSC safety inspection — MV Crystal Bay", "INSP-2026-091", "2026-05-01", "Critical", 2, "MV Crystal Bay");
  task("TSK-2026-085", "SUPT", "FSO", "Enclosed space focus inspection — MT Global Horizon", "INSP-2026-090", "2026-05-28", "High", 1, "MT Global Horizon");
  task("TSK-2026-086", "SM", "SA", "Chase SB-2026-014 acknowledgements (2 vessels)", "SB-2026-014", "2026-04-30", "Normal", 2, "All");
  task("TSK-2026-087", "SM", "SA", "Upload April drill records to register", "April 2026", "2026-05-03", "Normal", 3, "All");
  task("TSK-2026-088", "FSO", "SA", "File April PPE issue logs from MT Pacific Star", "PPE log", "2026-05-05", "Normal", 1, "MT Pacific Star");
  store.seq = Object.assign(store.seq, { INC: 43, NM: 90, RA: 10, INSP: 91, CAPA: 19, DRL: 119, SB: 15, TSK: 88 });
  return store;
}
const recById = (id) => STORE.recs.find((r) => r.id === id);
const resolveRole = (r, x) =>
  x === "ASSIGNEE" ? r.data.assignee_role : x === "ASSIGNER" ? r.by : x;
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
    r.hist.push([
      "SYS",
      w.steps[r.idx][0] === "SYS"
        ? w.steps[r.idx][1]
        : "Step skipped — " + w.steps[r.idx][1],
      nowStr(),
    ]);
    r.idx++;
  }
  if (r.idx >= w.steps.length) {
    r.status = "Closed";
    r.hist.push(["SYS", "Workflow complete — record closed", nowStr()]);
  }
}
function applyAct(r, f, a, label, v) {
  Object.entries(v || {}).forEach(([k, x]) => {
    if (k !== "ref" && x !== "" && !(Array.isArray(x) && !x.length))
      r.data[k] = x;
  });
  {
    const sa = stepAt(r)[1];
    r.hist.push([
      ROLE,
      sa.startsWith(label) ? sa.split(" — ")[0] : sa + " — " + label,
      nowStr(),
    ]);
  }
  const flow = f.flow && f.flow[a];
  if (flow) return flow(r);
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
      v.title || v.task || v.item || v.topic || short(v.desc || f.title, 60),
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
  S("f-nm-classify", { endOn: ["close"] });
  S("f-ack-chase", { endOn: ["close"] });
  S("f-invrep", { rejectAsReturn: 1 });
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
  if (r.status === "Closed") return B("Closed", "green");
  if (r.idx === 0) return B("Clarification Requested", "gold");
  if (r.idx === 1) return B("Assigned", "blue");
  if (r.idx === 2)
    return r.status === "Returned"
      ? B("Reopened", "gold")
      : B("Acknowledged", "teal");
  return B("Closed Out · Pending Verification", "purple");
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
  if (!STORE || !Array.isArray(STORE.recs)) STORE = seedStore();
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
  if (r.wf === "WF-TSK") {
    p.assignee = RL[r.data.assignee_role];
    p.ref = r.id;
  }
  return p;
}
export function resetDemo() {
  STORE = seedStore();
  STORE.ui = { rows: {}, decisions: {}, drafts: {} };
  saveStore();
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
  const draftKey =
    formId + ":" + (context?.recordId || context?.rowKey || "new");
  if (a === "draft") {
    STORE.ui.drafts[draftKey] = v;
    saveStore();
    return "Saved as draft";
  }
  delete STORE.ui.drafts[draftKey];
  if (f.prep) f.prep(v);
  let id = r?.id || (f.prefix ? nextId(f.prefix) : null);
  if (r) applyAct(r, f, a, label, v);
  if (f.wf && f.prefix && id && (!r || r.wf !== f.wf)) createRec(f, id, v);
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
        B("Submitted", "blue"),
        esc(f.next || "—"),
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
  const message = f.toast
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
  B,
  esc,
  short,
};
