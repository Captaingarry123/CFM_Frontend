/**
 * Template portal. To make a new portal:
 *   1. Copy src/portals/_template to src/portals/<department>/<role>/
 *   2. Change PORTAL below, edit nav.js and screens.js
 *   3. Register it in App.js (see docs/NEW_PORTAL_GUIDE.md)
 * Full guide: docs/NEW_PORTAL_GUIDE.md
 */
import { definePortal } from '../../layout/PortalShell';
import nav from './nav';
import screens from './screens';

const PORTAL = {
  portalId: 'template',            // permission key + localStorage prefix
  title: 'Template Portal',
  // Real portals: '/client/<slug>', matching the slug in App.js.
  // The template uses a dev-only URL: open http://localhost:3000/dev/portal-template
  basePath: '/dev/portal-template',
  defaultScreen: 'dashboard',    // every portal opens on its dashboard
};

export default definePortal({
  ...PORTAL,
  nav,
  screens,
  profile: {
    loginRole: 'template',
    chips: ['Department', 'Role'],
    stats: [],                     // only real numbers from the API; no placeholders
  },
});
