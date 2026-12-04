# Template portal

Copy this folder to start a new portal. Follow [docs/NEW_PORTAL_GUIDE.md](../../../docs/NEW_PORTAL_GUIDE.md).

| File | Purpose |
|---|---|
| `index.jsx` | Portal identity (id, title, URL) and the call to `definePortal` |
| `nav.js` | Sidebar sections and items |
| `screens.js` | Which component renders each nav item |
| `TemplateDashboard.jsx` | Example screen styled with design tokens. Delete it in your copy. |

This folder isn't registered in `App.js`, so it never appears in the app. It's covered by `src/layout/__tests__/PortalShell.test.jsx`.
