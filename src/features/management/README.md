# Reporting to management

Three screens on the new backend (`/api/v2`), in the portals of the people who send, approve or read them.

| Menu id | Screen | What it is for |
|---|---|---|
| `dept-reports` | Department Reports | Weekly, monthly and quarterly reports of each department: write, accept, read a copy, and see which are missing |
| `spend-requests` | Spending Requests | Money a manager may not spend alone. The company sets the limit |
| `off-hire` | Off-hire & Delays | A vessel that stands still, from the first hour until the cause is dealt with |

The Managing Director and Fleet Director portals show Department Reports under their old id `direct-reports`.

- The server decides who sends, receives and reads what (`src/modules/management` in the backend). Do not repeat those rules here.
- A request that looks like part of a larger one is answered with 409 `possible_split`. The form then shows the similar requests and asks why it is separate.
- The supplier comes from the supplier list (`features/suppliers`), or is `null` for not chosen yet. A request keeps its id, so a misspelled name is not another supplier.
- A figure nobody typed stays empty. Never fill it with 0 or a sample.
- `managementRules.js` holds the words and pure rules and has the tests. `RecordsScreen` is the list, form and record of a workflow.
- A menu item is not enough: add the id to the portal's `routes.js`, and to `CORE_UTILITY_SECTIONS` in `utils/portalConfigHelper.js`, or saved portal settings hide it.
