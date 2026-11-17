/**
 * Full 29-workflow catalogue from DexCentral HTML prototype (Doc 00 / UI ref).
 * JavaScript stand-in for Doc 00 mocks/engine workflow table.
 */

const RALVL = (s) => (/Extreme/.test(s) ? 4 : /High/.test(s) ? 3 : /Medium/.test(s) ? 2 : 1);

export const WF = {
  'WF-INC': {
    "short": "Incident",
    "icon": "fa-triangle-exclamation",
    "name": "Incident Reporting & Investigation",
    "form": "f-inc",
    "trigger": "Any injury, damage, fire, collision, grounding, pollution or security event",
    "steps": [
      [
        "MASTER",
        "Report incident (initial report)",
        "2h Serious / 24h"
      ],
      [
        "FSO",
        "Verify & classify severity",
        "4h"
      ],
      [
        "SM",
        "Confirm class, appoint investigator",
        "24h"
      ],
      [
        "INVESTIGATOR",
        "Investigate — RCA, witnesses, evidence",
        "14d (Serious 30d)"
      ],
      [
        "SM",
        "Approve investigation report",
        "5d"
      ],
      [
        "OWNER",
        "Implement CAPA on board",
        "per CAPA due"
      ],
      [
        "FSO",
        "Verify CAPA evidence",
        "7d"
      ],
      [
        "SM",
        "Close incident, issue lessons learned",
        "3d"
      ]
    ],
    "note": "Severity 4–5: the DPA is notified automatically at Step 1 and may take over as investigator. Step 4 goes to the investigator the Safety Manager appoints at Step 3 (Safety Superintendent, Fleet Safety Officer or the Safety Manager)."
  },
  'WF-NM': {
    "short": "Near Miss",
    "icon": "fa-eye",
    "name": "Near Miss Reporting",
    "form": "f-nm",
    "trigger": "Any unplanned event that could have caused harm but did not",
    "steps": [
      [
        "CREW",
        "Report near miss (anonymous allowed)",
        "24h"
      ],
      [
        "MASTER",
        "Review & immediate action",
        "48h"
      ],
      [
        "FSO",
        "Classify potential & trend",
        "48h"
      ],
      [
        "SM",
        "Decide: investigate or close",
        "48h"
      ],
      [
        "FSO",
        "Draft lessons learned",
        "5d"
      ],
      [
        "SM",
        "Approve & issue bulletin",
        "2d"
      ],
      [
        "MASTER",
        "Acknowledge on board",
        "7d"
      ]
    ],
    "note": "High-potential near misses (potential severity 4–5) are treated like incidents and enter WF-INC at Step 3."
  },
  'WF-RA': {
    "short": "Risk Assessment",
    "icon": "fa-scale-balanced",
    "name": "Risk Assessment & JSA Approval",
    "form": "f-ra",
    "trigger": "New or non-routine task, or annual review of an existing RA",
    "steps": [
      [
        "VSO",
        "Prepare RA / JSA",
        "before task"
      ],
      [
        "MASTER",
        "Review & sign",
        "24h"
      ],
      [
        "FSO",
        "Completeness check",
        "24h"
      ],
      [
        "SUPT",
        "Technical review & recommend",
        "48h"
      ],
      [
        "SM",
        "Approve (score ≥ 12)",
        "48h"
      ],
      [
        "DPA",
        "Sign-off (score ≥ 20)",
        "48h"
      ],
      [
        "FSO",
        "Publish to fleet risk register",
        "24h"
      ]
    ],
    "note": "Score < 12 is approved at Step 4 by the Superintendent and skips Steps 5–6. Score ≥ 20: work may not start until the DPA signs off.",
    skip: (r, i) =>
      (i === 4 && RALVL(r.data?.score || '') < 3) ||
      (i === 5 && RALVL(r.data?.score || '') < 4),
  },
  'WF-INSP': {
    "short": "Inspection",
    "icon": "fa-magnifying-glass",
    "name": "Shore Safety Inspection",
    "form": "m-inspection",
    "trigger": "Quarterly plan, pre-PSC, post-incident or DPA request",
    "steps": [
      [
        "SM",
        "Plan & assign inspector",
        "30d before"
      ],
      [
        "INSPECTOR",
        "Conduct on-board inspection",
        "on date"
      ],
      [
        "INSPECTOR",
        "Submit report & findings",
        "7d"
      ],
      [
        "MASTER",
        "Respond to findings",
        "14d"
      ],
      [
        "SM",
        "Approve inspection report",
        "5d"
      ],
      [
        "FSO",
        "Raise CAPA for each finding",
        "2d"
      ]
    ],
    "note": "The Fleet Safety Officer can be the inspector at Steps 2–3 for Quarterly Safety and Enclosed Space inspections."
  },
  'WF-CAPA': {
    "short": "CAPA",
    "icon": "fa-rotate",
    "name": "Corrective & Preventive Action",
    "form": "m-capa",
    "trigger": "Incident, near miss, inspection finding, audit or PSC deficiency",
    "steps": [
      [
        "FSO",
        "Create CAPA & assign owner",
        "2d"
      ],
      [
        "OWNER",
        "Carry out action",
        "by due date"
      ],
      [
        "OWNER",
        "Upload evidence",
        "by due date"
      ],
      [
        "FSO",
        "Verify evidence",
        "7d"
      ],
      [
        "SM",
        "Close CAPA",
        "3d"
      ],
      [
        "QM",
        "Effectiveness review (Major only)",
        "90d"
      ]
    ],
    "note": "Major CAPAs go to the QHSE Manager for an effectiveness review 90 days after closure.",
    skip: (r, i) => i === 5 && !/Major/.test(r.data?.severity || ''),
  },
  'WF-PTW': {
    "short": "Permit to Work",
    "icon": "fa-file-signature",
    "name": "High-Risk Permit to Work",
    "form": "f-ptw-audit",
    "trigger": "Hot work, enclosed space entry, work aloft/overside, electrical isolation",
    "steps": [
      [
        "MASTER",
        "Issue permit on board",
        "before work"
      ],
      [
        "SYS",
        "Notify shore (FSO)",
        "immediate"
      ],
      [
        "VSO",
        "Upload gas log / isolation record",
        "before entry"
      ],
      [
        "MASTER",
        "Close permit on completion",
        "same day"
      ],
      [
        "FSO",
        "Audit permit",
        "72h"
      ],
      [
        "SM",
        "Weekly non-compliance review",
        "7d"
      ]
    ]
  },
  'WF-DRILL': {
    "short": "Drill",
    "icon": "fa-person-running",
    "name": "Drill — Schedule, Conduct & Evaluate",
    "form": "f-drill-sched",
    "trigger": "Office drill plan (SOLAS III/19 and company plan), Safety Manager directive, repeat after a Fair / Poor rating, or crew change > 25%",
    "steps": [
      [
        "SCHED",
        "Schedule drill & issue to vessel (office)",
        "30d before"
      ],
      [
        "SYS",
        "Issue to vessel; notify Master, Fleet Safety Officer, Safety Superintendent & Safety Manager",
        "immediate",
        [
          "MASTER",
          "FSO",
          "SUPT",
          "SM"
        ]
      ],
      [
        "MASTER",
        "Acknowledge drill schedule",
        "48h"
      ],
      [
        "MASTER",
        "Conduct drill & submit report — photos, brief notes, observations, lessons learned",
        "48h after drill"
      ],
      [
        "FSO",
        "Evaluate drill report",
        "5d"
      ],
      [
        "SM",
        "Order repeat drill (Fair / Poor only)",
        "3d"
      ],
      [
        "SA",
        "Update drill register & next due date",
        "2d"
      ]
    ],
    "note": "Office schedules, vessel performs. Steps 3–4 are on board (Master or the person he appoints). A report without photos, notes, observations and lessons learned is returned to the Master. When the vessel emails the report instead of using the vessel app, the Safety Assistant enters it on the Master's behalf (Data Entry). Unscheduled drills (e.g. after a crew change) start at step 5.",
    skip: (r, i) => i === 5 && !/Fair|Poor/.test(r.data?.shore_rating || ''),
  },
  'WF-TBT': {
    "short": "Toolbox Talk",
    "icon": "fa-chalkboard-user",
    "name": "Toolbox Talk & Onboard Training — Schedule, Conduct & Review",
    "form": "f-tbt-sched",
    "trigger": "Office safety campaign, lessons learned, CAPA, new procedure, or a vessel-initiated toolbox talk",
    "steps": [
      [
        "SCHED",
        "Schedule topic & issue material to vessel (office)",
        "14d before"
      ],
      [
        "SYS",
        "Issue to vessel; notify Master, Fleet Safety Officer, Safety Superintendent & Safety Manager",
        "immediate",
        [
          "MASTER",
          "FSO",
          "SUPT",
          "SM"
        ]
      ],
      [
        "MASTER",
        "Acknowledge schedule",
        "48h"
      ],
      [
        "MASTER",
        "Conduct & submit report — attendance, photos, brief notes, observations, lessons learned",
        "48h after session"
      ],
      [
        "FSO",
        "Review report",
        "5d"
      ],
      [
        "SA",
        "Update crew training records",
        "2d"
      ]
    ],
    "note": "Toolbox talks the vessel holds on its own (before a job) are reported straight in and start at step 5. Attendance updates each crew member's training history."
  },
  'WF-MTG': {
    "short": "Safety Meeting",
    "icon": "fa-people-group",
    "name": "Shipboard Safety Committee Meeting",
    "form": "f-mtg-report",
    "trigger": "Monthly shipboard safety committee meeting (SMS requirement)",
    "steps": [
      [
        "MASTER",
        "Hold meeting & submit minutes — attendance, photos, actions, crew concerns",
        "3d after meeting"
      ],
      [
        "FSO",
        "Review minutes; raise CAPA for safety actions",
        "5d"
      ],
      [
        "SA",
        "File minutes & track actions",
        "2d"
      ]
    ],
    "note": "Vessel-initiated. Emailed minutes are entered by the Safety Assistant on the Master's behalf and start at step 2."
  },
  'WF-EQ': {
    "short": "Equipment Defect",
    "icon": "fa-fire-extinguisher",
    "name": "LSA / FFA Defect",
    "form": "f-eq",
    "trigger": "Defective, expired or missing life-saving or fire-fighting equipment",
    "steps": [
      [
        "MASTER",
        "Report defect",
        "24h"
      ],
      [
        "FSO",
        "Log & assess detainability",
        "24h"
      ],
      [
        "TECH",
        "Raise work order / order spares",
        "48h"
      ],
      [
        "TECH",
        "Repair or replace",
        "before next port"
      ],
      [
        "FSO",
        "Verify & close",
        "3d"
      ]
    ],
    "note": "If the defect is PSC-detainable, Step 2 notifies the PSC Coordinator and Safety Manager immediately."
  },
  'WF-BUD': {
    "short": "Spend",
    "icon": "fa-sack-dollar",
    "name": "Spend Request — Approve, Commit, Receive & Pay",
    "form": "f-bud-req",
    "live": 1,
    "trigger": "Any safety or QHSE purchase — equipment, PPE, training, services, certification, travel",
    "steps": [
      [
        "REQUESTER",
        "Raise spend request against a budget line (quotes, justification)",
        "—"
      ],
      [
        "SUPT",
        "Approve ≤ $5,000 (Safety Division lines)",
        "2d"
      ],
      [
        "HOLDER",
        "Approve ≤ $15,000 (budget holder)",
        "2d"
      ],
      [
        "DPA",
        "Approve ≤ $50,000",
        "3d"
      ],
      [
        "MD",
        "Approve > $50,000",
        "5d"
      ],
      [
        "FIN",
        "Release purchase order (amount already committed at approval)",
        "3d"
      ],
      [
        "REQUESTER",
        "Confirm receipt, upload invoice & prepare payment voucher",
        "on delivery"
      ],
      [
        "APPROVER",
        "Authorise payment voucher (same person who approved the spend)",
        "2d"
      ],
      [
        "DPA",
        "Co-sign payment voucher > $15,000",
        "2d"
      ],
      [
        "FIN",
        "Pay against the authorised voucher — funds spent",
        "by terms"
      ]
    ],
    "note": "Exactly one approval: the first level above the requester whose limit covers the amount (nobody approves their own request; Safety Superintendent only for Safety Division lines). A request above the line's available balance cannot be raised — the budget holder requests a top-up first. Approval commits the amount; Finance releases the PO. After delivery the requester uploads the bill and prepares the payment voucher (payee, method, account, amount ≤ invoice); the person who approved the spend authorises it, the DPA co-signs above $15,000, and Finance pays only against an authorised voucher."
  },
  'WF-OBS': {
    "short": "Observation",
    "icon": "fa-clipboard-check",
    "name": "Safety Observation (vessel)",
    "form": "f-obs",
    "live": 1,
    "trigger": "Unsafe act / condition or good practice seen on board",
    "steps": [
      [
        "VSO",
        "Report safety observation (unsafe act / condition, or good practice)",
        "same day"
      ],
      [
        "FSO",
        "Review — trend, close, or raise action",
        "3d"
      ]
    ],
    "note": "Submitted from the vessel portal; the Fleet Safety Officer reviews and trends."
  },
  'WF-PPE': {
    "short": "PPE Issue",
    "icon": "fa-helmet-safety",
    "name": "PPE Issue (vessel)",
    "form": "f-ppe",
    "live": 1,
    "trigger": "PPE issued to crew on board",
    "steps": [
      [
        "MASTER",
        "Record PPE issued to crew",
        "on issue"
      ],
      [
        "SA",
        "Update PPE register — stock and re-order",
        "7d"
      ]
    ],
    "note": "Submitted from the vessel portal; the Safety Assistant keeps the PPE register."
  },
  'WF-CLM': {
    "short": "Claim",
    "icon": "fa-receipt",
    "name": "Already Paid — Claim / Settlement (retrospective)",
    "form": "f-claim",
    "live": 1,
    "trigger": "Money already used before approval — Master paid cash in port, company card in an emergency, staff paid personally",
    "steps": [
      [
        "REQUESTER",
        "Submit claim with receipts, reason and payment voucher",
        "within 7d of payment"
      ],
      [
        "SUPT",
        "Approve claim ≤ $5,000 (Safety Division lines)",
        "2d"
      ],
      [
        "HOLDER",
        "Approve claim ≤ $15,000 (budget holder)",
        "2d"
      ],
      [
        "DPA",
        "Approve claim ≤ $50,000",
        "3d"
      ],
      [
        "MD",
        "Approve claim > $50,000",
        "5d"
      ],
      [
        "DPA",
        "Co-sign retrospective claim > $15,000 or over the line balance",
        "2d"
      ],
      [
        "FIN",
        "Settle — reimburse / reconcile card or cash advance",
        "by terms"
      ]
    ],
    "note": "Retrospective approval with evidence. One approver by amount, as for spend; the DPA also co-signs above $15,000 and whenever the claim takes a line below zero. Every claim is flagged in the audit pack."
  },
  'WF-BGT': {
    "short": "Annual Budget",
    "icon": "fa-landmark",
    "name": "Annual QHSE Budget",
    "form": "",
    "trigger": "Once a year (December) — DPA prepares, MD approves",
    "steps": [
      [
        "DPA",
        "Prepare annual QHSE budget by division & line",
        "Nov"
      ],
      [
        "MD",
        "Approve annual budget",
        "Dec"
      ],
      [
        "FIN",
        "Open QHSE cost centre & release schedule",
        "Jan"
      ]
    ]
  },
  'WF-FRL': {
    "short": "Fund Release",
    "icon": "fa-building-columns",
    "name": "Fund Release (Finance → QHSE cost centre)",
    "form": "f-frl-req",
    "live": 1,
    "trigger": "Quarterly tranche, or extra funds when the unallocated pool is too small",
    "steps": [
      [
        "DPA",
        "Request fund release (tranche, amount, purpose)",
        "—"
      ],
      [
        "FIN",
        "Release funds to QHSE cost centre",
        "5d"
      ]
    ],
    "note": "Released funds enter the unallocated pool. Only released funds can be allocated."
  },
  'WF-ALC': {
    "short": "Allocation",
    "icon": "fa-hand-holding-dollar",
    "name": "Budget Allocation (DPA → budget holder)",
    "form": "f-alloc",
    "live": 1,
    "trigger": "DPA allocates released funds to a budget line held by the Safety Manager or QHSE Manager",
    "steps": [
      [
        "DPA",
        "Allocate funds to a budget line",
        "—"
      ],
      [
        "HOLDER",
        "Acknowledge allocation",
        "2d"
      ]
    ],
    "note": "The amount moves from the unallocated pool to the line when the DPA allocates; the holder acknowledges receipt (audit evidence). Allocation above the unallocated pool is refused."
  },
  'WF-BTU': {
    "short": "Top-up / Transfer",
    "icon": "fa-right-left",
    "name": "Budget Top-up or Transfer",
    "form": "f-btu-req",
    "live": 1,
    "trigger": "A budget line will not cover planned spend",
    "steps": [
      [
        "HOLDER",
        "Request top-up from pool, or transfer between own lines (justification)",
        "—"
      ],
      [
        "DPA",
        "Approve or reject (reason required to reject)",
        "3d"
      ]
    ],
    "note": "A top-up comes from the unallocated pool; a transfer moves available money between two lines of the same division. Both need the DPA."
  },
  'WF-BUL': {
    "short": "Bulletin",
    "icon": "fa-bullhorn",
    "name": "Safety Bulletin / Lessons Learned",
    "form": "f-bul-draft",
    "trigger": "Incident or near-miss lessons, DPA directive, campaign",
    "steps": [
      [
        "FSO",
        "Draft bulletin",
        "5d"
      ],
      [
        "SM",
        "Approve & issue",
        "2d"
      ],
      [
        "SYS",
        "Distribute to vessels",
        "immediate"
      ],
      [
        "MASTER",
        "Acknowledge & brief crew",
        "7d"
      ],
      [
        "SA",
        "Chase non-acknowledgement",
        "day 5"
      ],
      [
        "SM",
        "Decide: close, or escalate to DPA (raises an escalation)",
        "day 10"
      ]
    ]
  },
  'WF-TSK': {
    "short": "Task",
    "icon": "fa-list-check",
    "name": "Task Assignment & Close-Out",
    "form": "m-assign",
    "live": 1,
    "trigger": "Any task assigned down the Safety Division (L4 → L3/L2/L1, L3 → L2/L1, L2 → L1)",
    "steps": [
      [
        "ASSIGNER",
        "Assign task with due date",
        "—"
      ],
      [
        "ASSIGNEE",
        "Acknowledge",
        "24h"
      ],
      [
        "ASSIGNEE",
        "Close Out — work done, evidence attached",
        "by due date"
      ],
      [
        "ASSIGNER",
        "Verify Close-Out → Close or Reopen",
        "3d"
      ]
    ],
    "note": "Only the assigner can Close a task. The assignee Closes Out; if the assigner is not satisfied the task is Reopened and returns to the assignee."
  },
  'WF-TRN': {
    "short": "Training Gap",
    "icon": "fa-graduation-cap",
    "name": "Safety Training Gap",
    "form": "f-train-req",
    "trigger": "Expiring certificate, investigation finding, or audit NCR",
    "steps": [
      [
        "FSO",
        "Identify gap",
        "—"
      ],
      [
        "SM",
        "Set training requirement",
        "3d"
      ],
      [
        "CRW",
        "Book course / onboard training",
        "14d"
      ],
      [
        "CREW",
        "Complete training",
        "by due"
      ],
      [
        "FSO",
        "Update training record",
        "3d"
      ]
    ]
  },
  'WF-ESC': {
    "short": "Escalation",
    "icon": "fa-arrow-up-right-from-square",
    "name": "Escalation — Raise, Acknowledge, Resolve & Confirm",
    "form": "m-escalate",
    "live": 1,
    "trigger": "Raised by any role from the top bar, a record or a workflow decision (\"Escalate to DPA\"), or raised automatically when a step's SLA is breached",
    "steps": [
      [
        "RAISER",
        "Raise escalation",
        "—"
      ],
      [
        "ESCTO",
        "Acknowledge escalation",
        "Critical 1h · High 4h · Normal 24h"
      ],
      [
        "ESCTO",
        "Resolve — decision & action taken",
        "Critical 24h · other 3d"
      ],
      [
        "RAISER",
        "Confirm resolution",
        "2d"
      ]
    ],
    "note": "Every Return, Escalate further, Reopen and Withdraw needs a reason, kept in the audit trail. The related record gets an audit entry when the escalation is raised and when it is resolved. Auto-escalations (SLA breach) are raised by DexCentral against the role that missed the SLA; Return asks that role for an explanation, and step 4 is skipped.",
    skip: (r, i) => i === 3 && !!r.data?.auto,
  },
  'WF-NCRR': {
    "short": "NCR Request",
    "icon": "fa-circle-question",
    "name": "NCR Request",
    "form": "f-ncr-req",
    "trigger": "A Safety or QHSE role finds a possible non-conformity (PTW audit, drill evaluation, inspection, repeated near miss, record book review)",
    "steps": [
      [
        "FSO",
        "Request NCR with objective evidence",
        "—"
      ],
      [
        "QM",
        "Decide: Raise NCR / Record as observation / Reject",
        "3d"
      ]
    ],
    "note": "Raise NCR closes the request and opens a new NCR (WF-NCR) at step 2 with the same evidence. Requests can also come from the PSC Coordinator, Vetting Coordinator and Env. Compliance Officer."
  },
  'WF-NCR': {
    "short": "NCR",
    "icon": "fa-file-circle-exclamation",
    "name": "Non-Conformity (NCR)",
    "form": "f-ncr",
    "trigger": "Internal or external audit, PSC, vetting, incident investigation, management review or an accepted NCR request",
    "steps": [
      [
        "QM",
        "Raise NCR, grade & assign owner",
        "2d"
      ],
      [
        "NCROWNER",
        "Root cause & corrective action plan",
        "14d"
      ],
      [
        "QM",
        "Accept corrective action plan",
        "5d"
      ],
      [
        "NCROWNER",
        "Implement & upload evidence",
        "by due date"
      ],
      [
        "QM",
        "Verify implementation & close NCR",
        "7d"
      ],
      [
        "QM",
        "Effectiveness review (Major NCR)",
        "90d"
      ]
    ],
    "note": "Major NCRs are copied to the DPA at step 1 and need the effectiveness review at step 6. The QHSE Manager owns the NCR register; Safety Division CAPAs (WF-CAPA) are separate.",
    skip: (r, i) => i === 5 && !/Major/.test(r.data?.ncr_sev || ''),
  },
  'WF-AUD': {
    "short": "Internal Audit",
    "icon": "fa-clipboard-list",
    "name": "Internal ISM / ISO Audit",
    "form": "f-aud-plan",
    "trigger": "Annual audit programme — every vessel and the office at least once every 12 months (ISM Code §12)",
    "steps": [
      [
        "QM",
        "Plan audit & appoint lead auditor",
        "30d before"
      ],
      [
        "MASTER",
        "Acknowledge audit notice",
        "7d"
      ],
      [
        "QM",
        "Conduct audit & submit report with findings",
        "7d after audit"
      ],
      [
        "MASTER",
        "Respond to findings (root cause, action)",
        "14d"
      ],
      [
        "QM",
        "Review responses, raise NCRs, close audit",
        "7d"
      ],
      [
        "DPA",
        "Note audit closure for management review",
        "7d"
      ]
    ]
  },
  'WF-DOC': {
    "short": "Document Change",
    "icon": "fa-file-pen",
    "name": "SMS Document Change",
    "form": "f-doc-cr",
    "trigger": "Anyone proposes a change to an SMS policy, procedure, form or checklist",
    "steps": [
      [
        "REQUESTER",
        "Submit change request",
        "—"
      ],
      [
        "QM",
        "Review & draft revision",
        "10d"
      ],
      [
        "DPA",
        "Approve revision",
        "5d"
      ],
      [
        "QM",
        "Publish & distribute to fleet",
        "2d"
      ],
      [
        "MASTER",
        "Acknowledge & brief crew",
        "14d"
      ]
    ]
  },
  'WF-MR': {
    "short": "Mgmt Review",
    "icon": "fa-users-rectangle",
    "name": "Management Review (ISM §12)",
    "form": "f-mr-plan",
    "trigger": "Quarterly, or after a major incident or detention",
    "steps": [
      [
        "QM",
        "Schedule review & request inputs",
        "30d before"
      ],
      [
        "QM",
        "Compile review pack (KPIs, audits, NCRs, PSC, vetting, environment)",
        "5d before"
      ],
      [
        "DPA",
        "Chair review & approve minutes",
        "on date"
      ],
      [
        "QM",
        "Issue actions as tasks",
        "3d"
      ]
    ]
  },
  'WF-VET': {
    "short": "Vetting",
    "icon": "fa-ship",
    "name": "Vetting Inspection (SIRE 2.0 / CDI / Oil Major)",
    "form": "f-vet-req",
    "trigger": "Charterer or oil major requests an inspection, or an oil major approval is due to expire",
    "steps": [
      [
        "VC",
        "Schedule inspection & notify vessel",
        "—"
      ],
      [
        "MASTER",
        "Pre-vetting self-assessment (VIQ)",
        "14d before"
      ],
      [
        "VC",
        "Review self-assessment, close gaps",
        "5d"
      ],
      [
        "VINSP",
        "Inspection by accredited inspector",
        "on date"
      ],
      [
        "VC",
        "Record report & observations",
        "2d"
      ],
      [
        "MASTER",
        "Root cause & operator comments per observation",
        "7d"
      ],
      [
        "VC",
        "Submit operator responses to OCIMF / oil major",
        "14d from report"
      ],
      [
        "QM",
        "Review result & close",
        "5d"
      ]
    ],
    "note": "Responses not submitted within 14 days of the report escalate to the QHSE Manager. Hardware or process observations should also get a CAPA or NCR."
  },
  'WF-PSC': {
    "short": "PSC",
    "icon": "fa-anchor",
    "name": "Port State Control",
    "form": "f-psc-pre",
    "trigger": "Vessel due in a port where a PSC inspection is likely (ship risk profile and inspection window)",
    "steps": [
      [
        "PSC",
        "Pre-arrival assessment (risk profile, window, focus areas)",
        "5d before ETA"
      ],
      [
        "MASTER",
        "Complete readiness checklist",
        "2d before ETA"
      ],
      [
        "PSC",
        "Confirm readiness or escalate gaps",
        "1d before ETA"
      ],
      [
        "MASTER",
        "Report PSC inspection result",
        "12h after"
      ],
      [
        "PSC",
        "Record deficiencies & action codes",
        "24h"
      ],
      [
        "MASTER",
        "Rectify deficiencies & upload evidence",
        "per action code"
      ],
      [
        "PSC",
        "Verify rectification",
        "3d"
      ],
      [
        "QM",
        "Review (detention or ≥ 3 deficiencies)",
        "5d"
      ]
    ],
    "note": "No deficiencies → closes at step 5. Detention → DPA, QHSE Manager and Safety Manager alerted at step 5 (Escalation Matrix). QHSE Manager review only for a detention or 3+ deficiencies."
  },
  'WF-EMR': {
    "short": "Emissions",
    "icon": "fa-smog",
    "name": "Monthly Emissions & Regulatory Reporting (IMO DCS / CII / EU MRV & ETS)",
    "form": "f-emr-data",
    "trigger": "Monthly — Chief Engineer submits fuel and voyage data by the 5th",
    "steps": [
      [
        "CE",
        "Submit monthly fuel & voyage data (BDN, ROB, distance, hours)",
        "5th of month"
      ],
      [
        "ENV",
        "Validate data, update CII & ETS projection",
        "5d"
      ],
      [
        "QM",
        "Review flagged vessel (CII D/E or ETS over budget)",
        "5d"
      ],
      [
        "ENV",
        "Submit to verifier / IMO DCS / EU MRV",
        "by deadline"
      ]
    ],
    "note": "Step 3 only runs when the Env. Compliance Officer flags the vessel.",
    skip: (r, i) => i === 2 && !/^Yes/.test(r.data?.flag || ''),
  },
  'WF-MRB': {
    "short": "Record Books",
    "icon": "fa-book-open",
    "name": "MARPOL Record Book Review",
    "form": "",
    "trigger": "Monthly — vessel uploads Oil Record Book I/II, Garbage Record Book, Ballast Water Record Book and ODS log",
    "steps": [
      [
        "MASTER",
        "Upload record book scans",
        "monthly"
      ],
      [
        "ENV",
        "Review entries",
        "5d"
      ],
      [
        "MASTER",
        "Correct entries / explain",
        "7d"
      ],
      [
        "ENV",
        "Close review (repeat finding → NCR request)",
        "3d"
      ]
    ],
    "note": "No findings → closed at step 2."
  },
};

export const STEPFORM = {
  "WF-INC": [
    "f-inc",
    "f-inc-classify",
    "m-investigate",
    "f-invrep-sub",
    "f-invrep",
    null,
    "f-capa-verify",
    "f-act"
  ],
  "WF-NM": [
    "f-nm",
    null,
    "f-nm-classify",
    "f-nm-decide",
    "f-bul-draft",
    "f-bul-approve",
    null
  ],
  "WF-RA": [
    "f-ra",
    null,
    "f-ra-check",
    "f-ra-review",
    "m-risk",
    null,
    "f-act"
  ],
  "WF-INSP": [
    "m-inspection",
    "f-insp",
    "f-insp",
    null,
    "f-insp-signoff",
    "m-capa"
  ],
  "WF-CAPA": [
    "m-capa",
    null,
    null,
    "f-capa-verify",
    "f-capa-close",
    "f-capa-eff"
  ],
  "WF-PTW": [
    null,
    null,
    null,
    null,
    "f-ptw-audit",
    "f-ptw-review"
  ],
  "WF-DRILL": [
    "f-drill-sched",
    null,
    null,
    "f-drill-report",
    "f-drill-eval",
    "f-drill-repeat",
    "f-reg-update"
  ],
  "WF-TBT": [
    "f-tbt-sched",
    null,
    null,
    "f-tbt-report",
    "f-tbt-review",
    "f-tbt-reg"
  ],
  "WF-MTG": [
    "f-mtg-report",
    "f-mtg-review",
    "f-mtg-file"
  ],
  "WF-EQ": [
    null,
    "f-act",
    null,
    null,
    "f-act"
  ],
  "WF-BUD": [
    "f-bud-req",
    "f-bud",
    "f-bud",
    "f-bud",
    null,
    null,
    "f-bud-receipt",
    "f-pv-auth",
    "f-pv-auth",
    null
  ],
  "WF-OBS": [
    "f-obs",
    null
  ],
  "WF-PPE": [
    "f-ppe",
    null
  ],
  "WF-CLM": [
    "f-claim",
    "f-clm",
    "f-clm",
    "f-clm",
    null,
    "f-pv-auth",
    null
  ],
  "WF-ALC": [
    "f-alloc",
    "f-alloc-ack"
  ],
  "WF-BTU": [
    "f-btu-req",
    "f-btu-decide"
  ],
  "WF-FRL": [
    "f-frl-req",
    null
  ],
  "WF-BGT": [
    null,
    null,
    null
  ],
  "WF-BUL": [
    "f-bul-draft",
    "f-bul-approve",
    null,
    null,
    "f-ack-chase",
    "f-bul-esc"
  ],
  "WF-ESC": [
    "f-esc-resubmit",
    "f-esc-ack",
    "f-esc-resolve",
    "f-esc-confirm"
  ],
  "WF-TRN": [
    null,
    "f-train-req",
    null,
    null,
    "f-act"
  ],
  "WF-TSK": [
    "m-assign",
    "f-task-ack",
    "f-task-close",
    "f-task-verify"
  ],
  "WF-NCRR": [
    "f-ncr-req",
    "f-ncrr-decide"
  ],
  "WF-NCR": [
    "f-ncr",
    null,
    "f-ncr-cap",
    null,
    "f-ncr-verify",
    "f-ncr-eff"
  ],
  "WF-AUD": [
    "f-aud-plan",
    null,
    "f-aud-report",
    null,
    "f-aud-close",
    null
  ],
  "WF-DOC": [
    "f-doc-cr",
    "f-doc-review",
    null,
    "f-doc-publish",
    null
  ],
  "WF-MR": [
    "f-mr-plan",
    "f-mr-pack",
    null,
    "f-mr-actions"
  ],
  "WF-VET": [
    "f-vet-req",
    null,
    "f-vet-prereview",
    null,
    "f-vet-report",
    null,
    "f-vet-submit",
    "f-vet-close"
  ],
  "WF-PSC": [
    "f-psc-pre",
    null,
    "f-psc-confirm",
    null,
    "f-psc-result",
    null,
    "f-psc-verify",
    "f-psc-review"
  ],
  "WF-EMR": [
    "f-emr-data",
    "f-emr-validate",
    "f-emr-review",
    "f-emr-submit"
  ],
  "WF-MRB": [
    null,
    "f-mrb-review",
    null,
    "f-mrb-close"
  ]
};

export const BLINES = [
  ['S-LSA', 'S', 'SM', 'LSA / FFA equipment & servicing', 150000],
  ['S-PPE', 'S', 'SM', 'PPE & consumables', 70000],
  ['S-TRN', 'S', 'SM', 'Safety training & drills', 90000],
  ['S-INS', 'S', 'SM', 'Inspections & audit travel', 50000],
  ['S-EMG', 'S', 'SM', 'Emergency response & contingency', 50000],
  ['Q-AUD', 'Q', 'QM', 'Audits & certification', 80000],
  ['Q-VET', 'Q', 'QM', 'Vetting & inspections', 70000],
  ['Q-PSC', 'Q', 'QM', 'PSC readiness', 40000],
  ['Q-ENV', 'Q', 'QM', 'Environmental compliance & verification', 90000],
  ['Q-SYS', 'Q', 'QM', 'QMS & document control', 40000],
];

export const BUDGET_TOTAL = 850000;
export const FY = '2026';
export const DEMO_TODAY = '2026-04-28';
