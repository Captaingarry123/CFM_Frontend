/** Sidebar of the Accounts Payable portal. Ids are URL segments and permission keys: never rename them after release. */
const nav = [
  {
    category: 'Accounts Payable',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'fa-solid fa-gauge-high' },
      { id: 'inbox', label: 'Live Inbox', icon: 'fa-solid fa-inbox' },
      { id: 'payments', label: 'Payments to Release', icon: 'fa-solid fa-money-check-dollar' },
      { id: 'expense-claims', label: 'Expense Claims', icon: 'fa-solid fa-receipt' },
      { id: 'month-end', label: 'Month-End Close', icon: 'fa-solid fa-calendar-check' },
    ],
  },
  {
    category: 'Finance',
    items: [
      { id: 'released-to-finance', label: 'Released to Finance', icon: 'fa-solid fa-money-check-dollar' },
      { id: 'vendors', label: 'Vendors', icon: 'fa-solid fa-handshake' },
      { id: 'cash-accounts', label: 'Cash & Bank Accounts', icon: 'fa-solid fa-building-columns' },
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
