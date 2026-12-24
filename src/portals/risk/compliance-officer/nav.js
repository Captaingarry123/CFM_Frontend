/** Sidebar of the Compliance Officer. Ids are URL segments and permission keys: never rename them after release. */
const nav = [
  {
    category: 'Compliance',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'fa-solid fa-gauge-high' },
      { id: 'inbox', label: 'Live Inbox', icon: 'fa-solid fa-inbox' },
      { id: 'vendor-screening', label: 'Vendor Screening', icon: 'fa-solid fa-user-shield' },
      { id: 'bank-changes', label: 'Bank-Detail Changes', icon: 'fa-solid fa-building-columns' },
      { id: 'gifts-interests', label: 'Gifts & Interests', icon: 'fa-solid fa-gift' },
      { id: 'data-protection', label: 'Data Protection', icon: 'fa-solid fa-user-lock' },
      { id: 'regulatory-changes', label: 'Regulatory Changes', icon: 'fa-solid fa-scale-balanced' },
      { id: 'recommendations', label: 'Recommendations', icon: 'fa-solid fa-lightbulb' },
    ],
  },
  {
    category: 'Reference data',
    items: [
      { id: 'vendors', label: 'Vendors', icon: 'fa-solid fa-handshake' },
      { id: 'supplier-portal', label: 'Supplier Portal', icon: 'fa-solid fa-globe' },
      { id: 'risk-register', label: 'Risk Register', icon: 'fa-solid fa-list-check' },
      { id: 'indicators', label: 'Key Risk Indicators', icon: 'fa-solid fa-gauge-high' },
      { id: 'team', label: 'Risk & Compliance Team', icon: 'fa-solid fa-people-group' },
      { id: 'risk-log', label: 'Risk Log', icon: 'fa-solid fa-clock-rotate-left' },
    ],
  },
  {
    category: 'Work',
    items: [
      { id: 'tasks', label: 'Tasks', icon: 'fa-solid fa-list-check' },
      { id: 'escalations', label: 'Escalations', icon: 'fa-solid fa-arrow-up-right-from-square' },
      { id: 'create', label: 'Create', icon: 'fa-solid fa-square-plus' },
    ],
  },
  {
    category: 'Reference',
    items: [
      { id: 'hierarchy', label: 'Hierarchy & Connections', icon: 'fa-solid fa-sitemap' },
      { id: 'workflows', label: 'Workflows', icon: 'fa-solid fa-diagram-project' },
      { id: 'settings', label: 'Settings & Access', icon: 'fa-solid fa-gear' },
    ],
  },
];

export default nav;
