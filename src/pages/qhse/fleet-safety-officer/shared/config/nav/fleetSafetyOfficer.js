// Single source of truth for the Fleet Safety Officer sidebar, routes and
// top-bar title/icon (Doc 03 §4, Doc 00 §7.1). Route = /{portal}/{screenId}.
// Keeping the menu as data means Sidebar/TopBar stay generic and a new screen
// is added by editing one line here plus one route in portals/.../routes.js.
//
// badge: counts from the UI reference demo (Doc 03 §4). tone matches the
// reference .nb classes: danger (default red) | blue | warn. Live Inbox is 12,
// the number of records waiting on the Fleet Safety Officer in the demo store.

export const PORTAL_BASE = '/client/fleet-safety-officer'
export const DEFAULT_SCREEN = 'dash'

// Why: one helper builds every internal link so paths are never hand-typed.
export const portalPath = (id) => `${PORTAL_BASE}/${id}`

const navigation = [
  {
    group: 'Core',
    items: [
      { id: 'dash', label: 'Dashboard', icon: 'fa-gauge-high' },
      { id: 'inbox', label: 'Live Inbox', icon: 'fa-inbox', badge: { text: '12' } },
      { id: 'tasks', label: 'Tasks', icon: 'fa-list-check' },
      { id: 'create', label: 'Create Record', icon: 'fa-square-plus' },
      { id: 'myrec', label: 'My Records', icon: 'fa-folder-open', badge: { text: '2', tone: 'warn' } },
      { id: 'workflows', label: 'Workflows', icon: 'fa-diagram-project' },
      { id: 'escmatrix', label: 'Escalation Matrix', icon: 'fa-table-cells' },
    ],
  },
  {
    group: 'My Action Queue',
    items: [
      { id: 'incidents', label: 'Incidents', icon: 'fa-triangle-exclamation', badge: { text: '2' } },
      { id: 'near-miss', label: 'Near Misses', icon: 'fa-eye', badge: { text: '2', tone: 'blue' } },
      { id: 'risk', label: 'Risk Assessments', icon: 'fa-scale-balanced', badge: { text: '1', tone: 'blue' } },
      { id: 'ptw', label: 'Permit to Work Audits', icon: 'fa-file-signature', badge: { text: '2' } },
      { id: 'drills', label: 'Drill Records', icon: 'fa-person-running', badge: { text: '2', tone: 'blue' } },
      { id: 'capa', label: 'CAPA Verification', icon: 'fa-rotate', badge: { text: '2', tone: 'warn' } },
    ],
  },
  {
    group: 'Records & Registers',
    items: [
      { id: 'inspections', label: 'Safety Inspections', icon: 'fa-magnifying-glass' },
      { id: 'investigations', label: 'Investigation Reports', icon: 'fa-file-circle-check' },
      { id: 'observations', label: 'Safety Observations', icon: 'fa-clipboard-check' },
      { id: 'equipment', label: 'LSA / FFA Equipment', icon: 'fa-fire-extinguisher' },
      { id: 'training', label: 'Toolbox Talks & Training', icon: 'fa-chalkboard-user' },
      { id: 'meetings', label: 'Safety Meetings', icon: 'fa-people-group' },
      { id: 'ppe', label: 'PPE Register', icon: 'fa-helmet-safety' },
    ],
  },
  {
    group: 'Requests & Communication',
    items: [
      { id: 'bulletins', label: 'Bulletin Drafts', icon: 'fa-bullhorn' },
      { id: 'ncr', label: 'NCR Requests', icon: 'fa-circle-exclamation' },
      { id: 'spend', label: 'Spend Requests', icon: 'fa-sack-dollar' },
      { id: 'escalation', label: 'Escalations', icon: 'fa-arrow-up-right-from-square' },
      { id: 'reports', label: 'Reports', icon: 'fa-file-lines' },
      { id: 'settings', label: 'Settings & Access', icon: 'fa-gear' },
    ],
  },
]

// Flat lookup used by TopBar to find title/icon for the active route.
export const navItems = navigation.flatMap((section) => section.items)
const extraScreens = [
  { id: 'profile', label: 'My Profile', icon: 'fa-id-card' },
]
export const findNavItem = (id) =>
  navItems.find((item) => item.id === id) || extraScreens.find((item) => item.id === id)

export default navigation
