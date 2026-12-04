# How to build a new portal

This guide is for anyone adding a portal to the DexCentral frontend. Every new portal follows it, so that all portals look the same and share fixes.

## The rules

1. **A portal is a nav list plus a screen map, rendered by `PortalShell`.** Don't write your own sidebar, top bar, theme toggle, logout or layout CSS.
2. **Screens are shared.** If a screen already exists in `src/components/<domain>/` (Training, Payroll, Crew Changes, Compliance, Budget, ...), use it. If two roles need the same screen with small differences, add a prop. Never copy a screen into a portal folder.
3. **Colours and spacing come from tokens** (`src/ui/tokens.css`). Use Tailwind classes such as `bg-dx-surface`, `text-dx-text`, `text-dx-muted`, `border-dx-border` and `bg-dx-brand`, or `var(--dx-…)` in CSS. Never write a hex colour like `#1e40af` in portal code.
4. **No new global CSS files.** Use Tailwind classes, or a `*.module.css` file next to the component.
5. **All backend calls go through `src/services/`** (moving to `src/api/` later). A screen never calls `api.get`, `axios` or `fetch` directly. That way, switching to the new backend only changes one place.
6. **No fake numbers.** If the API for a figure doesn't exist yet, show "—" and leave a `TODO(api):` comment. Don't type in a plausible-looking number.
7. **No `dangerouslySetInnerHTML`.** Labels and data are rendered as text.
8. **Explain why in comments.** Each portal folder and each shared component starts with a comment that says what it is for and why it is built that way. Write that, not a description of what each line does.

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

- The standard Crewing Officer look, with dark and light themes
- URL per screen, so the back button, refresh and shared links all work
- Screens hidden when super-admin switches them off
- A sidebar that collapses on desktop and slides in on mobile
- Global search, notifications, the profile page and logout
- An error screen per screen. A crash shows "Something went wrong" with a reference ID instead of a white page, and it is reported to Sentry with the file and line.
- An `X-Request-Id` header on every API call, so a crash can be matched to the backend log

## Before you open a PR

- [ ] No hex colours, no new `.css` files outside `*.module.css`
- [ ] No `api.get`, `axios` or `fetch` inside screens
- [ ] No hard-coded numbers pretending to be data
- [ ] No copied screens; shared components reused or extended with a prop
- [ ] Folder starts with a short "why" comment
- [ ] `npm test` and `npm run build` pass
