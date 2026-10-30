// Tiles for the Create Record page and the Dashboard quick-create card.
// form = id in config/forms/index.js, goto = page id.
export const createGroups = [
 {
  "group": "Events",
  "items": [
   {
    "icon": "fa-triangle-exclamation",
    "name": "Incident Report",
    "desc": "Injury, damage, fire, pollution — WF-INC",
    "form": "f-inc"
   },
   {
    "icon": "fa-eye",
    "name": "Near Miss",
    "desc": "Anonymous allowed — WF-NM",
    "form": "f-nm"
   },
   {
    "icon": "fa-clipboard-check",
    "name": "Safety Observation",
    "desc": "Safe / unsafe act or condition",
    "form": "f-obs"
   }
  ]
 },
 {
  "group": "Risk & permits",
  "items": [
   {
    "icon": "fa-scale-balanced",
    "name": "Risk Assessment",
    "desc": "5 × 5 matrix, auto-scored — WF-RA",
    "form": "f-ra"
   },
   {
    "icon": "fa-list-ol",
    "name": "Job Safety Analysis",
    "desc": "Step-by-step hazards & controls",
    "form": "f-jsa"
   },
   {
    "icon": "fa-file-signature",
    "name": "PTW Audit",
    "desc": "Pick an active permit to audit",
    "goto": "ptw"
   }
  ]
 },
 {
  "group": "Inspections, drills & equipment",
  "items": [
   {
    "icon": "fa-person-running",
    "name": "Schedule Drill",
    "desc": "Office plan → vessel performs & reports — WF-DRILL",
    "form": "f-drill-sched"
   },
   {
    "icon": "fa-fire-extinguisher",
    "name": "Equipment Record / Defect",
    "desc": "Routes to Technical — WF-EQ",
    "form": "f-eq"
   },
   {
    "icon": "fa-rotate",
    "name": "CAPA",
    "desc": "Assign owner and due date",
    "form": "m-capa"
   }
  ]
 },
 {
  "group": "People",
  "items": [
   {
    "icon": "fa-chalkboard-user",
    "name": "Schedule Toolbox Talk / Training",
    "desc": "Office topic → vessel conducts & reports — WF-TBT",
    "form": "f-tbt-sched"
   },
   {
    "icon": "fa-helmet-safety",
    "name": "PPE Issue",
    "desc": "Per crew member",
    "form": "f-ppe"
   }
  ]
 },
 {
  "group": "Requests",
  "items": [
   {
    "icon": "fa-bullhorn",
    "name": "Bulletin Draft",
    "desc": "Safety Manager approves & issues",
    "form": "f-bul-draft"
   },
   {
    "icon": "fa-file-pen",
    "name": "SMS Change Request",
    "desc": "QHSE Manager reviews — DPA approves",
    "form": "f-doc-cr"
   },
   {
    "icon": "fa-circle-exclamation",
    "name": "NCR Request",
    "desc": "QHSE Manager raises the NCR",
    "form": "f-ncr-req"
   },
   {
    "icon": "fa-receipt",
    "name": "Already Paid — Claim",
    "desc": "Emergency / cash / card — receipts + voucher",
    "form": "f-claim"
   },
   {
    "icon": "fa-sack-dollar",
    "name": "Spend Request",
    "desc": "Auto-routed by amount",
    "form": "f-bud-req"
   },
   {
    "icon": "fa-arrow-up-right-from-square",
    "name": "Escalation",
    "desc": "Per escalation matrix",
    "form": "m-escalate"
   }
  ]
 }
]

export const quickCreate = [
 {
  "icon": "fa-triangle-exclamation",
  "name": "Incident Report",
  "desc": "On behalf of vessel",
  "form": "f-inc"
 },
 {
  "icon": "fa-calendar-plus",
  "name": "Schedule Drill",
  "desc": "Issue to vessel",
  "form": "f-drill-sched"
 },
 {
  "icon": "fa-fire-extinguisher",
  "name": "Equipment Defect",
  "desc": "LSA / FFA",
  "form": "f-eq"
 },
 {
  "icon": "fa-rotate",
  "name": "CAPA",
  "desc": "From a finding",
  "form": "m-capa"
 },
 {
  "icon": "fa-chalkboard-user",
  "name": "Schedule Toolbox Talk",
  "desc": "Topic & material to vessel",
  "form": "f-tbt-sched"
 }
]
