/** Page URL segments for /client/crewing-officer/:screenId — same pattern as QHSE dedicated portals. */
export const SLUG = "crewing-officer";
export const BASE_PATH = '/client/' + SLUG;
export const DEFAULT_PAGE_ID = "s-dash";
export const SCREEN_IDS = [
  "s-dash",
  "s-inbox",
  "s-mytasks",
  "s-crewdb",
  "s-crewprofile",
  "s-fleet-vessels",
  "s-signonoff",
  "s-crewchange",
  "s-joining",
  "s-contracts",
  "s-rotation",
  "s-gantt",
  "s-manning",
  "s-manningpool",
  "s-approvals",
  "s-screening",
  "s-interviews",
  "s-talent",
  "s-premedical",
  "s-expiry",
  "s-stcw",
  "s-flagstate",
  "s-mlc",
  "s-travel",
  "s-skynav",
  "s-immigration",
  "s-logistics",
  "s-accommodation",
  "s-payroll",
  "s-incidents",
  "s-emergency",
  "s-appraisals",
  "s-grievance",
  "s-training",
  "s-safety",
  "s-technical",
  "s-provisions",
  "s-manningagents",
  "s-portagents",
  "s-vendors",
  "s-taskdelegate",
  "s-teammonitor",
  "s-escalations",
  "s-kpi",
  "s-budget",
  "s-reports",
  "s-comms",
  "s-hierarchy",
  "s-vessellinks",
  "s-aimatch",
  "s-aischedule",
  "s-crewprofile-detail",
  "s-account",
  "s-profile"
];

// Menu items merged on 5 Dec 2026 (duplicates of one screen). Old links still work.
export const SCREEN_ALIASES = {
  's-uplinks': 's-escalations',   // was "Upward Links": Escalations, outgoing tab
  's-downlinks': 's-escalations', // was "Downward Links": Escalations, incoming tab
  's-complaints': 's-grievance',  // was "Complaints (Review)": same grievance hub, review side
  's-evaluation': 's-training',   // was "Familiarization & Eval": now a tab of Training
};
