// Single source of truth for the sidebar, the route table and the top-bar title.
// Matches the Safety Manager Portal navigation; each item is {section, label, icon, id}.
// The route for an item is `${PORTAL_BASE}/${id}`.
export const PORTAL_BASE = "/client/safety-manager";

export const NAV_ITEMS = [
  { section: "Core", label: "Dashboard", icon: "fa-gauge-high", id: "dash" },
  { section: "Core", label: "Approvals", icon: "fa-stamp", id: "approvals" },
  { section: "Core", label: "Escalation Hub", icon: "fa-arrow-up-right-from-square", id: "escalation" },
  { section: "Core", label: "Live Inbox", icon: "fa-inbox", id: "inbox" },
  { section: "Core", label: "Workflows", icon: "fa-diagram-project", id: "workflows" },
  { section: "Core", label: "Escalation Matrix", icon: "fa-table-cells", id: "escmatrix" },
  { section: "Safety Operations", label: "Incidents & Investigations", icon: "fa-triangle-exclamation", id: "incidents" },
  { section: "Safety Operations", label: "Near Misses", icon: "fa-eye", id: "near-miss" },
  { section: "Safety Operations", label: "Safety Observations", icon: "fa-clipboard-check", id: "observations" },
  { section: "Safety Operations", label: "Risk Assessments", icon: "fa-scale-balanced", id: "risk" },
  { section: "Safety Operations", label: "Permit to Work", icon: "fa-file-signature", id: "ptw" },
  { section: "Safety Operations", label: "Drill Compliance", icon: "fa-person-running", id: "drills" },
  { section: "Safety Operations", label: "Emergency Response", icon: "fa-truck-medical", id: "emergency" },
  { section: "Inspections & Findings", label: "Vessel Safety Inspections", icon: "fa-magnifying-glass", id: "inspections" },
  { section: "Inspections & Findings", label: "PSC Readiness (Safety)", icon: "fa-anchor", id: "psc-ready" },
  { section: "Inspections & Findings", label: "Safety NCRs & CAPA", icon: "fa-wrench", id: "ncr-capa" },
  { section: "Equipment & Training", label: "LSA / FFA Equipment", icon: "fa-fire-extinguisher", id: "equipment" },
  { section: "Equipment & Training", label: "Safety Training", icon: "fa-graduation-cap", id: "training" },
  { section: "Equipment & Training", label: "Bulletins & Campaigns", icon: "fa-bullhorn", id: "bulletins" },
  { section: "Management", label: "My Team & Tasks", icon: "fa-users-gear", id: "team" },
  { section: "Management", label: "Safety KPIs", icon: "fa-chart-pie", id: "kpi" },
  { section: "Management", label: "Reports", icon: "fa-file-lines", id: "reports" },
  { section: "Management", label: "Safety Budget", icon: "fa-sack-dollar", id: "budget" },
  { section: "Management", label: "Settings & Access", icon: "fa-gear", id: "settings" },
  { section: "Management", label: "My Profile", icon: "fa-user", id: "profile" },
];

// Sidebar groups, in spec order: [{ section, items: [...] }]
export const NAV_SECTIONS = NAV_ITEMS.reduce((groups, item) => {
  const last = groups[groups.length - 1];
  if (last && last.section === item.section) last.items.push(item);
  else groups.push({ section: item.section, items: [item] });
  return groups;
}, []);

export const pathFor = (id) => `${PORTAL_BASE}/${id}`;
export const DEFAULT_PAGE = "dash";
export const navItemById = (id) => NAV_ITEMS.find((i) => i.id === id);
// "/safety-manager/near-miss" -> "near-miss" ("" when not a portal route)
export const pageIdFromPath = (pathname) => {
  const m = pathname.match(new RegExp(`^${PORTAL_BASE}/([^/]+)`));
  return m ? m[1] : "";
};
