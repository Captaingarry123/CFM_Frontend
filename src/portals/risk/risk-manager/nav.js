/** Sidebar of the Risk & Compliance Manager. Ids are URL segments and permission keys: never rename them after release. */
const nav = [
  {
    category: 'Risk picture',
    items: [
      { id: 'dashboard', label: 'Company Risk Picture', icon: 'fa-solid fa-gauge-high' },
      { id: 'heat-map', label: 'Risk Heat Map', icon: 'fa-solid fa-table-cells' },
      { id: 'risk-register', label: 'Risk Register', icon: 'fa-solid fa-list-check' },
      { id: 'indicators', label: 'Key Risk Indicators', icon: 'fa-solid fa-gauge-high' },
      { id: 'indicator-trends', label: 'Indicator Trends', icon: 'fa-solid fa-chart-line' },
      { id: 'losses-savings', label: 'Losses vs Savings', icon: 'fa-solid fa-scale-unbalanced' },
      { id: 'loss-events', label: 'Loss Events', icon: 'fa-solid fa-sack-xmark' },
    ],
  },
  {
    category: 'Act',
    items: [
      { id: 'inbox', label: 'Live Inbox', icon: 'fa-solid fa-inbox' },
      { id: 'recommendations', label: 'Recommendations', icon: 'fa-solid fa-lightbulb' },
      { id: 'treatment-actions', label: 'Treatment Actions', icon: 'fa-solid fa-shield-halved' },
      { id: 'risk-reports', label: 'Monthly Risk Reports', icon: 'fa-solid fa-file-lines' },
      { id: 'team', label: 'Risk & Compliance Team', icon: 'fa-solid fa-people-group' },
      { id: 'risk-log', label: 'Risk Log', icon: 'fa-solid fa-clock-rotate-left' },
      { id: 'escalations', label: 'Escalations', icon: 'fa-solid fa-arrow-up-right-from-square' },
    ],
  },
  {
    category: 'Compliance',
    items: [
      { id: 'vendor-screening', label: 'Vendor Screening', icon: 'fa-solid fa-user-shield' },
      { id: 'bank-changes', label: 'Bank-Detail Changes', icon: 'fa-solid fa-building-columns' },
      { id: 'gifts-interests', label: 'Gifts & Interests', icon: 'fa-solid fa-gift' },
      { id: 'data-protection', label: 'Data Protection', icon: 'fa-solid fa-user-lock' },
      { id: 'regulatory-changes', label: 'Regulatory Changes', icon: 'fa-solid fa-scale-balanced' },
    ],
  },
  {
    category: 'Departments (read-only)',
    items: [
      { id: 'qhse', label: 'Safety & Compliance (QHSE)', icon: 'fa-solid fa-helmet-safety' },
      { id: 'po-tracking', label: 'PO Tracking', icon: 'fa-solid fa-location-dot' },
      { id: 'vessel-budgets', label: 'Vessel Budgets', icon: 'fa-solid fa-wallet' },
      { id: 'hub-stock', label: 'Hub Stock', icon: 'fa-solid fa-warehouse' },
      { id: 'vendors', label: 'Vendors', icon: 'fa-solid fa-handshake' },
      { id: 'goods-discrepancies', label: 'Goods Discrepancies', icon: 'fa-solid fa-triangle-exclamation' },
      { id: 'released-to-finance', label: 'Released to Finance', icon: 'fa-solid fa-money-check-dollar' },
    ],
  },
  {
    category: 'Reference',
    items: [
      { id: 'data-sources', label: 'Data Sources', icon: 'fa-solid fa-plug' },
      { id: 'hierarchy', label: 'Hierarchy & Connections', icon: 'fa-solid fa-sitemap' },
      { id: 'workflows', label: 'Workflows', icon: 'fa-solid fa-diagram-project' },
      { id: 'settings', label: 'Settings & Access', icon: 'fa-solid fa-gear' },
    ],
  },
];

export default nav;
