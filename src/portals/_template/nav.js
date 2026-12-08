/**
 * Sidebar for the template portal. COPY THIS FOLDER to start a new portal.
 *
 * Rules:
 * - `id` is the URL segment (/client/<slug>/<id>) and the super-admin permission key,
 *   so keep it short, lowercase, hyphenated, and never rename it after release.
 * - `label` is plain text (no HTML).
 * - `icon` is a Font Awesome 6 class.
 * - One entry per screen. If two roles need the same screen, both nav files point
 *   at the same shared component; never copy a screen into a portal folder.
 */
const nav = [
  {
    category: 'Overview',
    items: [{ id: 'dashboard', label: 'Dashboard', icon: 'fa-solid fa-gauge' }],
  },
  {
    category: 'Crew',
    items: [
      { id: 'crew-list', label: 'Crew List', icon: 'fa-solid fa-list' },
      { id: 'crew-database', label: 'Crew Database', icon: 'fa-solid fa-users' },
      { id: 'contracts', label: 'Contracts & Offer Letters', icon: 'fa-solid fa-file-signature' },
    ],
  },
];

export default nav;
