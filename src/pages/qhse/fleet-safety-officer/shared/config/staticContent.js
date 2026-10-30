// Report cards and the access matrix (Settings & Access) from the UI reference.
export const reportCards = [
 {
  "name": "Monthly Drill Compliance",
  "desc": "Feeds the Safety Manager's monthly report",
  "primary": true
 },
 {
  "name": "PTW Compliance",
  "desc": "For the weekly PTW review",
  "primary": false
 },
 {
  "name": "Near Miss Trend",
  "desc": "By category and vessel",
  "primary": false
 }
]

export const accessRows = [
 [
  "Incidents, near misses, observations",
  "CREATE + CLASSIFY",
  "Cannot appoint investigators or close",
  "full"
 ],
 [
  "Risk assessments / JSA",
  "CREATE + CHECK",
  "Completeness only; approval is L3/L4",
  "full"
 ],
 [
  "PTW, drills, inspections, equipment",
  "FULL",
  "Inspection sign-off by Safety Manager",
  "full"
 ],
 [
  "CAPA",
  "CREATE + VERIFY",
  "Closure by Safety Manager",
  "appr"
 ],
 [
  "Training, meetings, PPE",
  "FULL",
  "—",
  "full"
 ],
 [
  "Bulletins",
  "DRAFT",
  "Issue by Safety Manager",
  "appr"
 ],
 [
  "NCR register",
  "REQUEST",
  "QHSE Manager raises",
  "view"
 ],
 [
  "Spend",
  "RAISE",
  "Charged to a Safety line; approved by amount (SUPT ≤ $5K · SM ≤ $15K · DPA ≤ $50K · MD)",
  "full"
 ],
 [
  "PSC, vetting, environmental",
  "VIEW",
  "Owned by QHSE Division",
  "view"
 ],
 [
  "Budget, analytics, admin",
  "HIDDEN",
  "—",
  "hid"
 ]
]
