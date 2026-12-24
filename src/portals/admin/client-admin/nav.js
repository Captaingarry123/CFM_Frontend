/**
 * Sidebar for the client admin panel (new backend).
 * Ids are URL segments: /client-admin/<id>. Don't rename them after release.
 */
const nav = [
  {
    category: 'People',
    items: [
      { id: 'users', label: 'Users', icon: 'fa-solid fa-users' },
      { id: 'teams', label: 'Teams', icon: 'fa-solid fa-people-group' },
      { id: 'leave-cover', label: 'Leave Cover', icon: 'fa-solid fa-umbrella-beach' },
    ],
  },
  {
    category: 'Fleet',
    items: [
      { id: 'vessels', label: 'Vessels', icon: 'fa-solid fa-ship' },
      { id: 'vessel-hub', label: 'Vessel Hub', icon: 'fa-solid fa-diagram-project' },
    ],
  },
  {
    category: 'Company',
    items: [{ id: 'approval-limits', label: 'Approval Limits', icon: 'fa-solid fa-scale-balanced' }],
  },
  {
    category: 'Forms',
    items: [{ id: 'forms-library', label: 'Forms Library', icon: 'fa-solid fa-file-lines' }],
  },
];

export default nav;
