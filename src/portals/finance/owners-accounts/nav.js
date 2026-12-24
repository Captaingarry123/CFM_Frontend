/** Sidebar of the Owners' Accounts portal. Ids are URL segments and permission keys: never rename them after release. */
const nav = [
  {
    category: "Owners' Accounts",
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'fa-solid fa-gauge-high' },
      { id: 'inbox', label: 'Live Inbox', icon: 'fa-solid fa-inbox' },
      { id: 'owners', label: 'Owners & Receivables', icon: 'fa-solid fa-people-roof' },
      { id: 'owner-invoices', label: 'Owner Invoices', icon: 'fa-solid fa-file-invoice-dollar' },
      { id: 'cash-calls', label: 'Cash Calls', icon: 'fa-solid fa-hand-holding-dollar' },
    ],
  },
  {
    category: 'Finance',
    items: [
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
