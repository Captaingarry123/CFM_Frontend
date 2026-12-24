# Template portal

Copy this folder to start a new portal. Follow [docs/NEW_PORTAL_GUIDE.md](../../../docs/NEW_PORTAL_GUIDE.md).

| File | Purpose |
|---|---|
| `index.jsx` | Portal identity (id, title, URL) and the call to `definePortal` |
| `nav.js` | Sidebar sections and items |
| `screens.js` | Which component renders each nav item |
| `ExampleDashboardScreen.jsx` | Example of the standard dashboard: up to 6 numbers from the API, a "Needs your action" list, one section. Replace the data with your portal's. |
| `ExampleCrewListScreen.jsx` | Example of the screen pattern: service call, loading/error, `Select`, `DataTable`, tokens. Delete it in your copy. |

To see it running, run `npm start` and open http://localhost:3000/dev/portal-template. That route exists only in development, never in production builds. It's covered by `src/layout/__tests__/PortalShell.test.jsx`.
