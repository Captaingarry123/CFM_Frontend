# How to build a new portal

This guide is for anyone adding a portal to the DexCentral frontend. Every new portal follows it, so that all portals look the same and share fixes.

## The rules

1. **A portal is a nav list plus a screen map, rendered by `PortalShell`.** Don't write your own sidebar, top bar, theme toggle, logout or layout CSS.
2. **Screens are shared.** If a screen already exists in `src/components/<domain>/` (Training, Payroll, Crew Changes, Compliance, Budget, ...), use it. If two roles need the same screen with small differences, add a prop. Never copy a screen into a portal folder.
3. **White background, navy text, one look.** There's no dark mode. Colours and spacing come from tokens (`src/ui/tokens.css`). Use Tailwind classes such as `bg-dx-surface`, `text-dx-text`, `text-dx-muted`, `border-dx-border` and `bg-dx-brand`, or `var(--dx-…)` in CSS. Never write a hex colour like `#1e40af` in portal code.
4. **Tables, pagination and dropdowns use the shared components** in `src/ui/`:
   - `DataTable`: a compact table with the standard pagination built in
   - `Pagination` with `usePagination`: for tables you build yourself, or server-side paging
   - `Select`: the standard dropdown. A plain `<select>` gets the same look automatically from `src/ui/base.css`.
   - Scrollbars are styled once for the whole app in `base.css`. Don't add `::-webkit-scrollbar` rules.
5. **No new global CSS files.** Use Tailwind classes, or a `*.module.css` file next to the component.
6. **All backend calls go through `src/services/`** (moving to `src/api/` later). A screen never calls `api.get`, `axios` or `fetch` directly. That way, switching to the new backend only changes one place.
7. **No fake numbers.** If the API for a figure doesn't exist yet, show "—" and leave a `TODO(api):` comment. Don't type in a plausible-looking number.
8. **No `dangerouslySetInnerHTML`.** Labels and data are rendered as text.
9. **Explain why in comments.** Each portal folder and each shared component starts with a comment that says what it is for and why it is built that way. Write that, not a description of what each line does.

## Folder layout

```
src/
  ui/                 design system: tokens.css, base.css, DataTable, Pagination, Select, usePagination
  layout/             PortalShell (sidebar, top bar, error boundary). Don't edit per portal.
  services/           ALL backend calls, one file per resource (sharedCrewApi.js, crewChangesApi.js, ...)
  components/<domain> shared screens used by many portals (training, payroll, crewchanges, ...)
  portals/
    _template/        copy this
    <department>/<role>/
      index.jsx       portal id, title, URL, profile settings
      nav.js          sidebar items
      screens.js      nav id -> component
      <Role>Screen.jsx  only screens that truly belong to this one role
```

## How to call the API

1. Look in `src/services/` for an existing function, e.g. `listSharedCrew()` in `sharedCrewApi.js`.
2. If there isn't one, add it to the file for that resource. Use the shared `api` client from `src/utils/api.js`, which adds the login token and the `X-Request-Id` header and reports server errors:
   ```js
   // src/services/contractsApi.js
   import { api } from '../utils/api';
   export const listContracts = (params = {}) => api.get('/contracts', { params });
   ```
3. Call it from the screen with loading and error handling. See `src/portals/_template/ExampleCrewListScreen.jsx`:
   ```js
   listContracts().then((res) => setRows(res.data.data)).catch(() => toast.error('Could not load contracts'));
   ```
4. Never import `axios`, call `fetch`, or call `api.get` inside a screen or portal file.

## Don't

- Copy an existing portal folder. Copy `_template`.
- Write a sidebar, top bar, theme toggle or logout button.
- Use hex colours, dark backgrounds, or new global `.css` files.
- Write your own table, pagination, dropdown or scrollbar styles.
- Call the backend outside `src/services/`.
- Type in numbers that look like real data.
- Use `dangerouslySetInnerHTML` or keep business data in `localStorage`. Data in `localStorage` is visible only in that one browser.

## Steps

### 1. Copy the template

```
cp -r src/portals/_template src/portals/<department>/<role>
# e.g. src/portals/finance/payroll-manager
```

### 2. Set the portal identity (`index.jsx`)

```js
const PORTAL = {
  portalId: 'payroll-manager',          // permission key in super-admin; never rename after release
  title: 'Payroll Manager Portal',
  basePath: '/client/payroll-manager',  // must match the slug in App.js (step 5)
  defaultScreen: 'dashboard',
};
```

### 3. List the screens in `nav.js`

```js
{ category: 'Payroll', items: [
  { id: 'payroll-runs', label: 'Payroll Runs', icon: 'fa-solid fa-money-check' },
]}
```

`id` becomes the URL (`/client/payroll-manager/payroll-runs`) and the permission key that super-admin uses to switch the screen on or off.

### 4. Map ids to components in `screens.js`

```js
import WagePayrollScreen from '../../../components/payroll/WagePayrollScreen';
export default { 'payroll-runs': WagePayrollScreen };
```

Each screen receives a `goTo(screenId)` prop for links inside the portal.

### 5. Register the portal in `src/App.js`

Do these two things:

```js
// near the other lazy imports
const PayrollManagerPortal = lazy(() => import('./portals/finance/payroll-manager'));

// in ClientRoutes, with the other role checks
if (isPayrollManagerUser(user)) {
  return <RankPortalClientRoutes slug="payroll-manager" defaultScreen="dashboard"
           Portal={PayrollManagerPortal} ChangePassword={StaffChangePassword} />;
}
```

The `is…User` check matches on the user's `loginRole`. Prefer an exact `loginRole` match over guessing from the job title text. Title-text matching is how several existing portals get confused with each other.

### 6. Check it

```
npm start                       # log in as that role and click every menu item
CI=true npm test                # must pass
npm run build                   # must pass
```

## What you get for free from PortalShell

- The standard look: a white background and navy text, based on the Crewing Officer portal
- URL per screen, so the back button, refresh and shared links all work
- Screens hidden when super-admin switches them off
- A sidebar that collapses on desktop and slides in on mobile
- Global search, notifications, the profile page and logout
- An error screen per screen. A crash shows "Something went wrong" with a reference ID instead of a white page, and it is reported to Sentry with the file and line.
- An `X-Request-Id` header on every API call, so a crash can be matched to the backend log

## Before you open a PR

- [ ] No hex colours, no new `.css` files outside `*.module.css`, no custom scrollbars
- [ ] Tables use `DataTable` or `Pagination`; dropdowns use `Select` or a plain `<select>`
- [ ] No `api.get`, `axios` or `fetch` inside screens
- [ ] No hard-coded numbers pretending to be data
- [ ] No copied screens; shared components reused or extended with a prop
- [ ] Folder starts with a short "why" comment
- [ ] `npm test` and `npm run build` pass
