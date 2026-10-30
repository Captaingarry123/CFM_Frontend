export const PORTAL_BASE = "/client/safety-superintendent";
export const DEFAULT_PAGE_ID = "dash";
export const navigationGroups = ["Core", "My Work", "Oversight"];

/** Absolute URL for a screen id, e.g. pagePath("inbox") -> "/safety-superintendent/inbox". */
export const pagePath = (id) => `${PORTAL_BASE}/${id}`;

export const navigation = [
  {
    id: "dash",
    label: "Dashboard",
    icon: "fa-gauge-high",
    group: "Core",
  },
  {
    id: "inbox",
    label: "Live Inbox",
    icon: "fa-inbox",
    group: "Core",
  },
  {
    id: "create",
    label: "Create Record",
    icon: "fa-square-plus",
    group: "Core",
  },
  {
    id: "workflows",
    label: "Workflows",
    icon: "fa-diagram-project",
    group: "Core",
  },
  {
    id: "escmatrix",
    label: "Escalation Matrix",
    icon: "fa-table-cells",
    group: "Core",
  },
  {
    id: "investigations",
    label: "Investigations",
    icon: "fa-file-circle-check",
    group: "My Work",
  },
  {
    id: "inspections",
    label: "Vessel Inspections",
    icon: "fa-magnifying-glass",
    group: "My Work",
  },
  {
    id: "activities",
    label: "Drills & Toolbox Talks",
    icon: "fa-person-running",
    group: "My Work",
  },
  {
    id: "risk",
    label: "RA Technical Review",
    icon: "fa-scale-balanced",
    group: "My Work",
  },
  {
    id: "spend",
    label: "Spend Approvals \u2264 $5K",
    icon: "fa-sack-dollar",
    group: "My Work",
  },
  {
    id: "psc",
    label: "Pre-PSC Readiness",
    icon: "fa-anchor",
    group: "My Work",
  },
  {
    id: "team",
    label: "Tasks",
    icon: "fa-list-check",
    group: "Oversight",
  },
  {
    id: "incidents",
    label: "Incidents",
    icon: "fa-triangle-exclamation",
    group: "Oversight",
  },
  {
    id: "capa",
    label: "CAPA Status",
    icon: "fa-rotate",
    group: "Oversight",
  },
  {
    id: "equipment",
    label: "LSA / FFA Defects",
    icon: "fa-fire-extinguisher",
    group: "Oversight",
  },
  {
    id: "escalation",
    label: "Escalations",
    icon: "fa-arrow-up-right-from-square",
    group: "Oversight",
  },
  {
    id: "reports",
    label: "Reports",
    icon: "fa-file-lines",
    group: "Oversight",
  },
  {
    id: "settings",
    label: "Settings & Access",
    icon: "fa-gear",
    group: "Oversight",
  },
];

const extraScreens = [{ id: "profile", label: "My Profile", icon: "fa-id-card" }];
export const getNavItem = (id) =>
  navigation.find((item) => item.id === id) || extraScreens.find((item) => item.id === id);
