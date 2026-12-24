/** Sidebar of the Vessel Accountant portal. Ids are URL segments and permission keys: never rename them after release. */
const nav = [
  {
    category: 'Vessel Accountant',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'fa-solid fa-gauge-high' },
      { id: 'inbox', label: 'Live Inbox', icon: 'fa-solid fa-inbox' },
      { id: 'cash-calls', label: 'Cash Calls', icon: 'fa-solid fa-hand-holding-dollar' },
      { id: 'cash-to-master', label: 'Cash to Master', icon: 'fa-solid fa-ship' },
      { id: 'master-accounts', label: "Master's Cash Accounts", icon: 'fa-solid fa-wallet' },
      { id: 'owner-reports', label: "Owners' Monthly Reports", icon: 'fa-solid fa-file-invoice' },
      { id: 'journals', label: 'Journals & Accruals', icon: 'fa-solid fa-book' },
      { id: 'budget-packs', label: 'Budgets & Forecasts', icon: 'fa-solid fa-chart-pie' },
      { id: 'month-end', label: 'Month-End Close', icon: 'fa-solid fa-calendar-check' },
    ],
  },
  {
    category: 'Finance',
    items: [
      { id: 'budget-vs-actual', label: 'Budget vs Actual', icon: 'fa-solid fa-chart-column' },
      { id: 'vessel-budgets', label: 'Vessel Budgets (Technical)', icon: 'fa-solid fa-wallet' },
      { id: 'crew-payroll', label: 'Crew Payroll', icon: 'fa-solid fa-users-line' },
      { id: 'released-to-finance', label: 'Released to Finance', icon: 'fa-solid fa-money-check-dollar' },
    ],
  },
  {
    category: 'Work',
    items: [
      { id: 'tasks', label: 'Tasks', icon: 'fa-solid fa-list-check' },
      { id: 'escalations', label: 'Escalations', icon: 'fa-solid fa-arrow-up-right-from-square' },
      { id: 'gifts-interests', label: 'Gifts & Interests', icon: 'fa-solid fa-gift' },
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
