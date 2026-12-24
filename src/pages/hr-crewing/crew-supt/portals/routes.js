/** Page URL segments for /client/crew-supt/:screenId — same pattern as QHSE dedicated portals. */
export const SLUG = "crew-supt";
export const BASE_PATH = '/client/' + SLUG;
export const DEFAULT_PAGE_ID = "s-dash";
export const SCREEN_IDS = [
  "s-dash",
  "s-inbox",
  "s-approvals",
  "s-worldmap",
  "s-crew-profiles",
  "s-onboard",
  "s-vessel-ops",
  "s-fleet",
  "s-manning",
  "s-crewchange",
  "s-joining",
  "s-crew-calendar",
  "s-pool",
  "s-crew-pool",
  "s-manningagent",
  "s-portagent",
  "s-rotation",
  "s-gantt",
  "s-budget",
  "s-contracts",
  "s-wages",
  "s-mlc",
  "s-grievance-esc",
  "s-stcw",
  "s-safety",
  "s-dpa",
  "s-kpi",
  "s-perf",
  "s-reports",
  "s-retention",
  "s-recruit",
  "s-training",
  "s-competency",
  "s-travel",
  "s-accommodation",
  "s-expenses",
  "s-tasks",
  "s-agent-monitor",
  "s-co-interviews",
  "s-rejection-reports",
  "s-hierarchy",
  "s-comms",
  "s-escalation",
  "s-meetings",
  "s-ai-crew",
  "s-ai-schedule",
  "s-ai-chat",
  "s-ai-compliance",
  "s-audit",
  "s-crew-profile-detail",
  "s-fleet-vessels",
  "s-profile"
];

// Menu items merged on 5 Dec 2026: each was a second door into the same screen.
// Old links still work.
export const SCREEN_ALIASES = {
  's-flagpsc': 's-mlc',             // "Flag State & PSC": same compliance screen
  's-vessel-perf': 's-reports',     // "Vessel Performance": same reports screen
  's-travel-approvals': 's-travel', // "Travel Approvals": a tab of Travel & Logistics
  's-skynav': 's-travel',           // "SkyNav Book Flight": a tab of Travel & Logistics
};
