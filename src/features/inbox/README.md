# Live Inbox (frontend)

One inbox for every portal, ship and office, on the new backend (`GET /api/v2/inbox`).

| File | What |
|---|---|
| `LiveInboxScreen.jsx` | The screen, laid out like the QHSE inbox: figures, then the cards Waiting on me, In progress with other people, and Completed, each with search and A4 / Excel export. Asks for the new login when nobody is signed in to the new backend |
| `WorkflowRecordView.jsx` | One task, escalation, declaration or action: details, history thread, and the steps this person may take |
| `useLiveInbox.js` | Loads the inbox and what is in progress every 30 seconds while the tab is visible; finished records when the screen opens and after an action |
| `inboxRules.js` | Pure rules (one row shape, filters, which questions a step asks), tested in `__tests__` |

Forms open in `features/forms/RecordView.jsx`, the same view as the Forms hub.

Rules:
- The server decides what is waiting on whom and who may act. The screen never filters for security.
- To add it to a portal: a menu item "Live Inbox" with id `inbox` (or `s-inbox` where the portal's ids start with `s-`) that renders `<LiveInboxScreen />`.
- Portals that keep hidden screens mounted must only render it while it is open, or it keeps polling. The rank portals use `crewPortals/shared/PortalInboxScreen.jsx`.
- A portal's own sign-out must also end the new login (`services/v2/session.js` `signOut`), because computers are shared.
- Steps with specialist risk questions are completed in the portal of that department; `canAnswerHere` decides which.

Not there yet: attaching files as evidence (names only), and the finance roles that have no login in the new backend.
