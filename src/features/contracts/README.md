# Contracts and job offer letters

One screen, `ContractsScreen`, for every HR/Crewing portal. Pass the portal's role:

```jsx
import { ContractsScreen } from '../../features/contracts';
<ContractsScreen role="crew-supt" />
```

## The approval chain (decided by Ganesh, 8 Dec 2026)

| Step | Who | Can do |
|---|---|---|
| Draft | Crewing Officer | create, edit, submit, cancel |
| Superintendent check | Crew Superintendent | send to Manager, or return with a reason |
| Manager approval | Crewing Manager | approve and send to crew, return or cancel with a reason |
| With crew to sign | Crew member, or Crewing Officer recording the signed copy | sign, or decline with a reason |
| Signed / Cancelled | nobody | final; an amendment is a new document |

HR Director, Fleet Director, MD and Crewing Assistant can see everything and act on nothing.

Every step is saved in the document's history with the person's name, role, time and, when a document goes back or is stopped, the reason. The rules live in `workflow.js`; the backend enforces the same rules, so change both together.

## Data

`src/services/contractsApi.js` (`/api/v2/contracts`). The list is scoped on the server to the user's vessels.

## Checks

- Duration 1 to 11 months (MLC 2006 Standard A2.5.1: service periods on board must be less than 12 months).
- Crew and vessel are picked from the live lists, never typed.
