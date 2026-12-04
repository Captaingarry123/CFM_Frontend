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
  basePath: '/client/template',    // must match the slug used in App.js
  defaultScreen: 'dashboard',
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
