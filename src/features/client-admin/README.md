# Client admin panel (new backend)

Screens for a client's administrator, served at `/client-admin`. They talk to the new
backend (`/api/v2`) through `src/services/v2/`, with their own sign-in.

| Screen | What it does | Backend route |
|---|---|---|
| Users | Logins with access from/until dates, role, suspend. Access changes need a reason. | `/api/v2/admin/users` |
| Vessels | Add vessels (4-character code, IMO). Code, IMO or status changes need a reason. | `/api/v2/admin/vessels`, `/api/v2/vessels` |
| Vessel Hub | One owner per vessel per area. Gaps, bulk assign, transfer with reason, workload. | `/api/v2/admin/vessel-hub`, `/api/v2/admin/vessel-assignments/*` |
| Teams | Lead + members per department. A lead sees the team's vessels. | `/api/v2/admin/teams` |
| Leave Cover | A colleague covers someone's vessels for fixed dates; switches back on its own. | `/api/v2/admin/leave-cover` |
| Approval Limits | How much each position may approve, in and outside the budget, and the gift limit. The Managing Director confirms every change. | `/api/v2/admin/approval-rules`, workflow `APL` |
| History (inside each edit panel) | Who changed what, when and why. Read-only. | `/api/v2/audit` |

## Run it locally

1. Start the backend (`dexcentral-backend`, see its `docs/README.md`) with
   `CORS_ORIGINS=http://localhost:3000`.
2. In this repo, `REACT_APP_API_V2_URL=http://localhost:4000 npm start`
   (that URL is also the default in development).
3. Open http://localhost:3000/client-admin and sign in as a client administrator.

In AWS the website and the API share one domain, so `REACT_APP_API_V2_URL` is empty.

## Rules

- The server records who made each change. The browser never sends `createdBy`.
- Lists are paged on the server: clients have 1,000+ vessels. Print/PDF/Excel export the page on screen.
- The old admin panel (`/admin`, old backend) stays until this one has been proven in the pilot.
