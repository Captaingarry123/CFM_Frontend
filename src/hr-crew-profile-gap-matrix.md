# HR Crew Profile Gap Matrix

This matrix maps the requested HR Crew Profile flow against the current implementation and what was aligned.

| Tab | Requested Flow | Previous State | Alignment Implemented |
|---|---|---|---|
| Personal Info | Identity + ID docs + assignment card with rule states | Mostly present; some assignment highlights static | Assignment card now reads backend `ruleFlags` for sign-off and days onboard red state |
| Certificates | Cert list with status lifecycle and actions | Present; status existed but not unified with backend profile metrics | Backend profile summary now includes expiry-driven compliance inputs used by hero and welfare views |
| Sea Service | Full history + summary | Present | Kept existing flow; data continues from `seaServiceRecords` |
| Training | Course lifecycle records | Present | Kept existing flow; data continues from `trainingRecords` |
| Medical | Treatment log + static health context | Present | Kept existing flow; data continues from `medicalRecords` |
| Payroll | Read-only payroll summary | Placeholder rows | Left as current module dependency; planned next integration to payroll routes |
| Welfare AI | Dynamic score, fatigue risk, narrative with risk cues | Static hardcoded values/text | Now driven by backend `profileSummary` + `ruleFlags` with dynamic score/risk text |
| Next of Kin | Editable emergency/allotment contact | Present | Kept existing flow |
| Documents | Unified uploaded/AI docs with status + view | Mixed metadata and inconsistent status display | Documents table now consumes normalized backend `documentsSummary` first; status badge normalization added |
| Travel History | Movement table + live summary + active visas | Table present but summary stats hardcoded; active visas empty | Travel summary cards now computed from live history; active visas derived from identification rows |

## Hero Score Cards

| Metric | Previous State | Alignment Implemented |
|---|---|---|
| AI Fit Score | Placeholder (`—`) | Backend-computed in `profileSummary.aiFitScore`, rendered live |
| Welfare Score | Placeholder (`—`) | Backend-computed in `profileSummary.welfareScore`, rendered live |
| Compliance | Placeholder (`—`) | Backend-computed in `profileSummary.compliancePercent`, rendered live |

## Backend Rule Outputs Added

- `profileSummary.rules.signOffDueCritical`
- `profileSummary.rules.daysOnboardExceeded`
- `profileSummary.rules.daysOnboard`
- `profileSummary.rules.contractDurationDays`
- `profileSummary.rules.expiredCount`
- `profileSummary.rules.expiringCount`

These are returned by `GET /api/client/crew/:id` and consumed in the frontend profile hero/assignment/welfare sections.
