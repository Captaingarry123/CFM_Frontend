# Forms hub (frontend)

One Forms screen for every portal, on the new backend (`/api/v2/forms`).
Plan: https://claude.ai/artifact/41eCQj9rSwN8kXa7XRjPAv

| File | What |
|---|---|
| `FormsHubScreen.jsx` | Department tabs, view (waiting on me, started by me, all), filters, records table with A4 / Excel export, New form |
| `RecordView.jsx` | One record: the form, Save / Submit / Accept / Return / Comment / Forward / Cancel, history thread, print |
| `FieldInput.jsx` | Every field type, editable or read-only |
| `FormsLibraryScreen.jsx` | Client admin: the company's forms and the DexCentral starter library |
| `formRules.js` | Pure rules (status words, history lines, cleaning drafts), tested in `__tests__` |

Rules:
- The server decides what each role may start and see. The screen never filters for security.
- States are words, never colour alone.
- To add the hub to a rebuilt portal: `forms: FormsHubScreen` in its `screens.js` and a `forms` item in `nav.js`.
  Until then every role can use it at `/forms`.
