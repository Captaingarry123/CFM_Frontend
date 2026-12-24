/** Sidebar of the Risk Analyst. Ids are URL segments and permission keys: never rename them after release. */
const nav = [
  {
    category: 'Analyst',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'fa-solid fa-gauge-high' },
      { id: 'inbox', label: 'Live Inbox', icon: 'fa-solid fa-inbox' },
      { id: 'indicator-trends', label: 'Indicator Trends', icon: 'fa-solid fa-chart-line' },
      { id: 'indicators', label: 'Key Risk Indicators', icon: 'fa-solid fa-gauge-high' },
      { id: 'action-follow-up', label: 'Action Follow-up', icon: 'fa-solid fa-bell' },
      { id: 'data-quality', label: 'Data Quality', icon: 'fa-solid fa-clipboard-check' },
      { id: 'loss-events', label: 'Loss Events', icon: 'fa-solid fa-sack-xmark' },
      { id: 'risk-reports', label: 'Monthly Risk Reports', icon: 'fa-solid fa-file-lines' },
      { id: 'recommendations', label: 'Recommendations', icon: 'fa-solid fa-lightbulb' },
    ],
  },
  {
    category: 'Risk picture',
    items: [
      { id: 'heat-map', label: 'Risk Heat Map', icon: 'fa-solid fa-table-cells' },
      { id: 'risk-register', label: 'Risk Register', icon: 'fa-solid fa-list-check' },
      { id: 'losses-savings', label: 'Losses vs Savings', icon: 'fa-solid fa-scale-unbalanced' },
      { id: 'treatment-actions', label: 'Treatment Actions', icon: 'fa-solid fa-shield-halved' },
      { id: 'qhse', label: 'Safety & Compliance (QHSE)', icon: 'fa-solid fa-helmet-safety' },
      { id: 'data-sources', label: 'Data Sources', icon: 'fa-solid fa-plug' },
      { id: 'risk-log', label: 'Risk Log', icon: 'fa-solid fa-clock-rotate-left' },
      { id: 'team', label: 'Risk & Compliance Team', icon: 'fa-solid fa-people-group' },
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
