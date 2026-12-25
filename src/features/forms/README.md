# Forms hub (frontend)

One Forms screen for every portal, on the new backend (`/api/v2/forms`).
Plan: https://claude.ai/artifact/41eCQj9rSwN8kXa7XRjPAv

| File | What |
|---|---|
| `FormsHubScreen.jsx` | Department tabs, view (waiting on me, started by me, all), filters, records table with A4 / Excel export, New form |
| `FormRecordsScreen.jsx` | The real records of some forms, with buttons to start them. The ship portals use it through `pages/vessel/crewPortals/shared/shipRecords.js`, which maps a screen to its forms |
| `ShipDashboard.jsx` | The dashboard of every rank portal, from the same records |
| `PostedList.jsx`, `postedLists.js` | The muster list and watch schedule in force, shown in full to everyone on board. A new one starts from the last |
| `RecordView.jsx` | One record: the form, Save / Submit / Accept / Return / Comment / Forward / Cancel, history thread, print |
| `FieldInput.jsx` | Every field type, editable or read-only |
| `FormDialog.jsx` | A form in a dialog, opened by a button in any portal. Draws the company's own form |
| `formDialogs.js` | The names a button can use, `openForm(name)`, and notes shown with a form |
| `FormDialogHost.jsx` | Shows what `openForm` asked for. Mounted once, in `App.js` |
| `notSaved.jsx` | What a button says when nothing is behind it yet. Never say "saved" without a server answer |
| `DuplicateQuestion.jsx` | "Is this a different incident?", for the office report and for the ship's report in `RecordView.jsx` |
| `FormsLibraryScreen.jsx` | Client admin: the company's forms and the DexCentral starter library |
| `formRules.js` | Pure rules (status words, history lines, cleaning drafts), tested in `__tests__` |

Rules:
- The server decides what each role may start and see. The screen never filters for security.
- A question whose label says UTC is typed and shown in UTC; other times are local.
- A screen without a server source shows `ExampleNote`. To make one real, add it to `shipRecords.js`.
  Until then only the demo login has it in the menu; a real crew login cannot open it (`isShown`).
- States are words, never colour alone.
- To add the hub to a rebuilt portal: `forms: FormsHubScreen` in its `screens.js` and a `forms` item in `nav.js`.
  Until then every role can use it at `/forms`.

A `file` question (`FieldInput.jsx`) uses `src/features/files`: Send waits while a file is on its way, and the
record shows the files as links. The library screen offers an update for a starter form that was improved.
