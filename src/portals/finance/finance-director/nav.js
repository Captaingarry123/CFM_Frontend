/** Sidebar of the Finance Director portal. Ids are URL segments and permission keys: never rename them after release. */
const nav = [
  {
    category: 'Finance Director',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'fa-solid fa-gauge-high' },
      { id: 'inbox', label: 'Live Inbox', icon: 'fa-solid fa-inbox' },
      { id: 'dept-reports', label: 'Department Reports', icon: 'fa-solid fa-clipboard-list' },
      { id: 'spend-requests', label: 'Spending Requests', icon: 'fa-solid fa-money-bill' },
      { id: 'payments', label: 'Payments to Release', icon: 'fa-solid fa-money-check-dollar' },
      { id: 'fund-transfers', label: 'Fund Transfers', icon: 'fa-solid fa-right-left' },
      { id: 'bank-account-changes', label: 'Bank Account Changes', icon: 'fa-solid fa-building-columns' },
      { id: 'cash-to-master', label: 'Cash to Master', icon: 'fa-solid fa-ship' },
      { id: 'owner-reports', label: "Owners' Monthly Reports", icon: 'fa-solid fa-file-invoice' },
      { id: 'budget-packs', label: 'Budgets & Forecasts', icon: 'fa-solid fa-chart-pie' },
      { id: 'month-end', label: 'Month-End Close', icon: 'fa-solid fa-calendar-check' },
    ],
  },
  {
    category: 'Finance',
    items: [
      { id: 'cash-accounts', label: 'Cash & Bank Accounts', icon: 'fa-solid fa-building-columns' },
      { id: 'owners', label: 'Owners & Receivables', icon: 'fa-solid fa-people-roof' },
      { id: 'cash-calls', label: 'Cash Calls', icon: 'fa-solid fa-hand-holding-dollar' },
      { id: 'crew-payroll', label: 'Crew Payroll', icon: 'fa-solid fa-users-line' },
      { id: 'budget-vs-actual', label: 'Budget vs Actual', icon: 'fa-solid fa-chart-column' },
      { id: 'released-to-finance', label: 'Released to Finance', icon: 'fa-solid fa-money-check-dollar' },
      { id: 'team', label: 'Finance Team', icon: 'fa-solid fa-people-group' },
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
