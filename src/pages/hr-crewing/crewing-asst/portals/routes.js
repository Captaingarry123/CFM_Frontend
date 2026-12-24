/** Page URL segments for /client/crewing-asst/:screenId — same pattern as QHSE dedicated portals. */
export const SLUG = "crewing-asst";
export const BASE_PATH = '/client/' + SLUG;
export const DEFAULT_PAGE_ID = "s-dashboard";
export const SCREEN_IDS = [
  "s-dashboard",
  "s-inbox",
  "s-mytasks",
  "s-crewdb",
  "s-crewprofile",
  "s-crewprofile-detail",
  "s-crewchange",
  "s-accommodation",
  "s-joining",
  "s-leaving",
  "s-docregistry",
  "s-certificates",
  "s-flagstate",
  "s-medical",
  "s-expiry",
  "s-upload",
  "s-archive",
  "s-travel",
  "s-training",
  "s-compliance",
  "s-audit",
  "s-comms",
  "s-masters",
  "s-reports",
  "s-escalations",
  "s-vessellinks",
  "s-hierarchy",
  "s-aialerts",
  "s-aiassist",
  "s-settings",
  "s-auditlog",
  "s-fleet-vessels",
  "s-profile"
];

// Menu items merged on 5 Dec 2026: "Upward Links" and "Downward Links" were the
// outgoing and incoming halves of one escalations list. Old links still work.
export const SCREEN_ALIASES = {
  's-uplinks': 's-escalations',
  's-downlinks': 's-escalations',
};
