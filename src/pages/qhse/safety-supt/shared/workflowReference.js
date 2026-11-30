// Safety Superintendent HTML portal workflow cards and reference register rows.
export const workflowReference = {
  "WF-INC": {
    name: "Incident Reporting & Investigation",
    icon: "fa-triangle-exclamation",
    trigger: "Any injury, damage, fire, collision, grounding, pollution or security event",
    form: "f-inc",
    vesselOnly: true,
    note: "Severity 4–5: the DPA is notified automatically at Step 1 and may take over as investigator. Step 4 goes to the investigator the Safety Manager appoints at Step 3 (Safety Superintendent, Fleet Safety Officer or the Safety Manager).",
    instances: [
      ["INC-2026-042","MV Crystal Bay","Near collision in port",3,"26d"],
      ["INC-2026-041","MV Oceanic Pride","Hand injury during mooring",2,"-4h"],
      ["INC-2026-039","MT Global Horizon","Davit winch motor failure",1,"2h"],
      ["INC-2026-036","MV Sea Venture","Mooring snap-back",4,"3d"],
      ["INC-2026-033","MT Pacific Star","Engine room flooding (minor)",6,"5d"]
    ],
  },
  "WF-NM": {
    name: "Near Miss Reporting",
    icon: "fa-eye",
    trigger: "Any unplanned event that could have caused harm but did not",
    form: "f-nm",
    vesselOnly: true,
    note: "High-potential near misses (potential severity 4–5) are treated like incidents and enter WF-INC at Step 3.",
    instances: [
      ["NM-2026-089","MV Oceanic Pride","Unsecured scaffolding",3,"1d"],
      ["NM-2026-088","MT Pacific Star","Enclosed space entry without gas test",3,"-6h"],
      ["NM-2026-090","MV Sea Venture","Pilot ladder securing",2,"1d"]
    ],
  },
  "WF-RA": {
    name: "Risk Assessment & JSA Approval",
    icon: "fa-scale-balanced",
    trigger: "New or non-routine task, or annual review of an existing RA",
    form: "f-ra",
    vesselOnly: true,
    note: "Score < 12 is approved at Step 4 by the Superintendent and skips Steps 5–6. Score ≥ 20: work may not start until the DPA signs off.",
    instances: [
      ["RA-006","MV Crystal Bay","Working at height — painting",4,"1d"],
      ["RA-007","MT Pacific Star","Cargo tank entry",4,"2d"],
      ["RA-010","MV Sea Venture","Anchor windlass overhaul",2,"-2h"],
      ["RA-008","MT Global Horizon","Hot work — pump room",4,"2d"]
    ],
  },
  "WF-INSP": {
    name: "Shore Safety Inspection",
    icon: "fa-magnifying-glass",
    trigger: "Quarterly plan, pre-PSC, post-incident or DPA request",
    form: "m-inspection",
    note: "The Fleet Safety Officer can be the inspector at Steps 2–3 for Quarterly Safety and Enclosed Space inspections.",
    instances: [
      ["INSP-091","MV Crystal Bay","Pre-PSC safety readiness",1,"3d"],
      ["INSP-086","MT Global Horizon","Quarterly safety",4,"-8d"],
      ["INSP-088","MV Oceanic Pride","DPA visit (joint)",3,"6d"]
    ],
  },
  "WF-CAPA": {
    name: "Corrective & Preventive Action",
    icon: "fa-rotate",
    trigger: "Incident, near miss, inspection finding, audit or PSC deficiency",
    form: "m-capa",
    note: "Major CAPAs go to the QHSE Manager for an effectiveness review 90 days after closure.",
    instances: [
      ["CAPA-2026-021","MV Crystal Bay","Bridge fatigue — rest hours",1,"22d"],
      ["CAPA-2026-020","MV Crystal Bay","Monthly equipment checklist",2,"-0d"],
      ["CAPA-2026-019","MV Sea Venture","Snap-back zone marking",3,"5d"],
      ["CAPA-2026-017","MT Pacific Star","Gas detector calibration",4,"2d"]
    ],
  },
  "WF-PTW": {
    name: "High-Risk Permit to Work",
    icon: "fa-file-signature",
    trigger: "Hot work, enclosed space entry, work aloft/overside, electrical isolation",
    form: "f-ptw-audit",
    instances: [
      ["PTW-CB-0412","MV Crystal Bay","Enclosed space — No.3 DB tank",2,"-1h"],
      ["PTW-OP-0341","MV Oceanic Pride","Work aloft — foremast",3,"-4h"],
      ["PTW-GH-0197","MT Global Horizon","Hot work — pump room",4,"2d"]
    ],
  },
  "WF-DRILL": {
    name: "Drill — Schedule, Conduct & Evaluate",
    icon: "fa-person-running",
    trigger: "Office drill plan (SOLAS III/19 and company plan), Safety Manager directive, repeat after a Fair / Poor rating, or crew change > 25%",
    form: "f-drill-sched",
    note: "Office schedules, vessel performs. Steps 3–4 are on board (Master or the person he appoints). A report without photos, notes, observations and lessons learned is returned to the Master. When the vessel emails the report instead of using the vessel app, the Safety Assistant enters it on the Master's behalf (Data Entry). Unscheduled drills (e.g. after a crew change) start at step 5.",
    instances: [],
  },
  "WF-TBT": {
    name: "Toolbox Talk & Onboard Training — Schedule, Conduct & Review",
    icon: "fa-chalkboard-user",
    trigger: "Office safety campaign, lessons learned, CAPA, new procedure, or a vessel-initiated toolbox talk",
    form: "f-tbt-sched",
    note: "Toolbox talks the vessel holds on its own (before a job) are reported straight in and start at step 5. Attendance updates each crew member's training history.",
    instances: [],
  },
  "WF-MTG": {
    name: "Shipboard Safety Committee Meeting",
    icon: "fa-people-group",
    trigger: "Monthly shipboard safety committee meeting (SMS requirement)",
    form: "f-mtg-report",
    vesselOnly: true,
    note: "Vessel-initiated. Emailed minutes are entered by the Safety Assistant on the Master's behalf and start at step 2.",
    instances: [],
  },
  "WF-EQ": {
    name: "LSA / FFA Defect",
    icon: "fa-fire-extinguisher",
    trigger: "Defective, expired or missing life-saving or fire-fighting equipment",
    form: "f-eq",
    vesselOnly: true,
    note: "If the defect is PSC-detainable, Step 2 notifies the PSC Coordinator and Safety Manager immediately.",
    instances: [
      ["EQ-2026-057","MV Crystal Bay","Galley extinguishers expired",3,"-1d"],
      ["EQ-2026-056","MT Global Horizon","Davit winch motor",2,"1d"],
      ["EQ-2026-055","MV Crystal Bay","Liferaft condemned (stbd)",2,"budget with DPA"]
    ],
  },
  "WF-BUD": {
    name: "Spend Request — Approve, Commit, Receive & Pay",
    icon: "fa-sack-dollar",
    trigger: "Any safety or QHSE purchase — equipment, PPE, training, services, certification, travel",
    form: "f-bud-req",
    live: true,
    note: "Exactly one approval: the first level above the requester whose limit covers the amount (nobody approves their own request; Safety Superintendent only for Safety Division lines). A request above the line's available balance cannot be raised — the budget holder requests a top-up first. Approval commits the amount; Finance releases the PO. After delivery the requester uploads the bill and prepares the payment voucher (payee, method, account, amount ≤ invoice); the person who approved the spend authorises it, the DPA co-signs above $15,000, and Finance pays only against an authorised voucher.",
  },
  "WF-OBS": {
    name: "Safety Observation (vessel)",
    icon: "fa-clipboard-check",
    trigger: "Unsafe act / condition or good practice seen on board",
    form: "f-obs",
    vesselOnly: true,
    live: true,
    note: "Submitted from the vessel portal; the Fleet Safety Officer reviews and trends.",
  },
  "WF-PPE": {
    name: "PPE Issue (vessel)",
    icon: "fa-helmet-safety",
    trigger: "PPE issued to crew on board",
    form: "f-ppe",
    vesselOnly: true,
    live: true,
    note: "Submitted from the vessel portal; the Safety Assistant keeps the PPE register.",
  },
  "WF-CLM": {
    name: "Already Paid — Claim / Settlement (retrospective)",
    icon: "fa-receipt",
    trigger: "Money already used before approval — Master paid cash in port, company card in an emergency, staff paid personally",
    form: "f-claim",
    live: true,
    note: "Retrospective approval with evidence. One approver by amount, as for spend; the DPA also co-signs above $15,000 and whenever the claim takes a line below zero. Every claim is flagged in the audit pack.",
  },
  "WF-BGT": {
    name: "Annual QHSE Budget",
    icon: "fa-landmark",
    trigger: "Once a year (December) — DPA prepares, MD approves",
    instances: [],
  },
  "WF-FRL": {
    name: "Fund Release (Finance → QHSE cost centre)",
    icon: "fa-building-columns",
    trigger: "Quarterly tranche, or extra funds when the unallocated pool is too small",
    form: "f-frl-req",
    live: true,
    note: "Released funds enter the unallocated pool. Only released funds can be allocated.",
  },
  "WF-ALC": {
    name: "Budget Allocation (DPA → budget holder)",
    icon: "fa-hand-holding-dollar",
    trigger: "DPA allocates released funds to a budget line held by the Safety Manager or QHSE Manager",
    form: "f-alloc",
    live: true,
    note: "The amount moves from the unallocated pool to the line when the DPA allocates; the holder acknowledges receipt (audit evidence). Allocation above the unallocated pool is refused.",
  },
  "WF-BTU": {
    name: "Budget Top-up or Transfer",
    icon: "fa-right-left",
    trigger: "A budget line will not cover planned spend",
    form: "f-btu-req",
    live: true,
    note: "A top-up comes from the unallocated pool; a transfer moves available money between two lines of the same division. Both need the DPA.",
  },
  "WF-BUL": {
    name: "Safety Bulletin / Lessons Learned",
    icon: "fa-bullhorn",
    trigger: "Incident or near-miss lessons, DPA directive, campaign",
    form: "f-bul-draft",
    instances: [
      ["SB-2026-015","All","Pilot ladder securing",1,"2d"],
      ["SB-2026-014","All","Enclosed space atmosphere testing",3,"6d"]
    ],
  },
  "WF-TSK": {
    name: "Task Assignment & Close-Out",
    icon: "fa-list-check",
    trigger: "Any task assigned down the Safety Division (L4 → L3/L2/L1, L3 → L2/L1, L2 → L1)",
    form: "m-assign",
    live: true,
    note: "Only the assigner can Close a task. The assignee Closes Out; if the assigner is not satisfied the task is Reopened and returns to the assignee.",
  },
  "WF-TRN": {
    name: "Safety Training Gap",
    icon: "fa-graduation-cap",
    trigger: "Expiring certificate, investigation finding, or audit NCR",
    form: "f-train-req",
    instances: [
      ["TRQ-2026-008","MV Oceanic Pride","Enclosed space refresher — 8 crew",1,"1d"],
      ["TRQ-2026-007","MV Oceanic Pride","C/O BST renewal",2,"10d"]
    ],
  },
  "WF-ESC": {
    name: "Escalation — Raise, Acknowledge, Resolve & Confirm",
    icon: "fa-arrow-up-right-from-square",
    trigger: "Raised by any role from the top bar, a record or a workflow decision (\"Escalate to DPA\"), or raised automatically when a step's SLA is breached",
    form: "m-escalate",
    live: true,
    note: "Every Return, Escalate further, Reopen and Withdraw needs a reason, kept in the audit trail. The related record gets an audit entry when the escalation is raised and when it is resolved. Auto-escalations (SLA breach) are raised by DexCentral against the role that missed the SLA; Return asks that role for an explanation, and step 4 is skipped.",
  },
  "WF-NCRR": {
    name: "NCR Request",
    icon: "fa-circle-question",
    trigger: "A Safety or QHSE role finds a possible non-conformity (PTW audit, drill evaluation, inspection, repeated near miss, record book review)",
    form: "f-ncr-req",
    note: "Raise NCR closes the request and opens a new NCR (WF-NCR) at step 2 with the same evidence. Requests can also come from the PSC Coordinator, Vetting Coordinator and Env. Compliance Officer.",
    instances: [],
  },
  "WF-NCR": {
    name: "Non-Conformity (NCR)",
    icon: "fa-file-circle-exclamation",
    trigger: "Internal or external audit, PSC, vetting, incident investigation, management review or an accepted NCR request",
    form: "f-ncr",
    note: "Major NCRs are copied to the DPA at step 1 and need the effectiveness review at step 6. The QHSE Manager owns the NCR register; Safety Division CAPAs (WF-CAPA) are separate.",
    instances: [],
  },
  "WF-AUD": {
    name: "Internal ISM / ISO Audit",
    icon: "fa-clipboard-list",
    trigger: "Annual audit programme — every vessel and the office at least once every 12 months (ISM Code §12)",
    form: "f-aud-plan",
    instances: [],
  },
  "WF-DOC": {
    name: "SMS Document Change",
    icon: "fa-file-pen",
    trigger: "Anyone proposes a change to an SMS policy, procedure, form or checklist",
    form: "f-doc-cr",
    instances: [],
  },
  "WF-MR": {
    name: "Management Review (ISM §12)",
    icon: "fa-users-rectangle",
    trigger: "Quarterly, or after a major incident or detention",
    form: "f-mr-plan",
    instances: [],
  },
  "WF-VET": {
    name: "Vetting Inspection (SIRE 2.0 / CDI / Oil Major)",
    icon: "fa-ship",
    trigger: "Charterer or oil major requests an inspection, or an oil major approval is due to expire",
    form: "f-vet-req",
    note: "Responses not submitted within 14 days of the report escalate to the QHSE Manager. Hardware or process observations should also get a CAPA or NCR.",
    instances: [],
  },
  "WF-PSC": {
    name: "Port State Control",
    icon: "fa-anchor",
    trigger: "Vessel due in a port where a PSC inspection is likely (ship risk profile and inspection window)",
    form: "f-psc-pre",
    note: "No deficiencies → closes at step 5. Detention → DPA, QHSE Manager and Safety Manager alerted at step 5 (Escalation Matrix). QHSE Manager review only for a detention or 3+ deficiencies.",
    instances: [],
  },
  "WF-EMR": {
    name: "Monthly Emissions & Regulatory Reporting (IMO DCS / CII / EU MRV & ETS)",
    icon: "fa-smog",
    trigger: "Monthly — Chief Engineer submits fuel and voyage data by the 5th",
    form: "f-emr-data",
    vesselOnly: true,
    note: "Step 3 only runs when the Env. Compliance Officer flags the vessel.",
    instances: [],
  },
  "WF-MRB": {
    name: "MARPOL Record Book Review",
    icon: "fa-book-open",
    trigger: "Monthly — vessel uploads Oil Record Book I/II, Garbage Record Book, Ballast Water Record Book and ODS log",
    note: "No findings → closed at step 2.",
    instances: [],
  },
};

export const workflowEntryForms = {
  "f-doc-cr": {
    "title": "Propose SMS Document Change",
    "icon": "fa-file-pen",
    "prefix": "DOC",
    "wf": "WF-DOC",
    "route": "The QHSE Manager reviews and drafts the revision; the DPA approves before it is published.",
    "sections": [
      {
        "fields": [
          {
            "l": "Document",
            "k": "docno",
            "t": "select",
            "o": [
              "SMS-001 Safety & Environmental Policy",
              "SMS-010 Emergency Muster & Abandon Ship",
              "SMS-024 Enclosed Space Entry",
              "SMS-035 Hot Work Permit",
              "SMS-042 Navigation in Restricted Waters",
              "FORM-PTW-01 Permit to Work",
              "CHK-028 Bridge Departure Checklist",
              "Other (state below)"
            ],
            "req": 1
          },
          {
            "l": "Type of change",
            "t": "select",
            "o": [
              "Correction",
              "Improvement",
              "New requirement (regulation)",
              "Lessons learned (incident / near miss)",
              "Delete document"
            ],
            "k": "type_of_change"
          },
          {
            "l": "Related record",
            "p": "INC-, NM-, NCR-, AUD-",
            "k": "related_record"
          },
          {
            "l": "Proposed change",
            "k": "title",
            "req": 1,
            "full": 1
          },
          {
            "l": "Reason",
            "k": "desc",
            "t": "textarea",
            "req": 1
          },
          {
            "l": "Marked-up draft",
            "t": "file",
            "k": "marked_up_draft"
          }
        ]
      }
    ]
  },
  "f-bul-draft": {
    "title": "Draft Safety Bulletin",
    "icon": "fa-bullhorn",
    "prefix": "SB",
    "wf": "WF-BUL",
    "route": "The Safety Manager approves and issues; you cannot issue to the fleet directly.",
    "sections": [
      {
        "fields": [
          {
            "l": "Type",
            "k": "type",
            "t": "select",
            "o": [
              "Lessons Learned",
              "Safety Alert",
              "Campaign",
              "Toolbox Talk Pack"
            ],
            "req": 1
          },
          {
            "l": "Vessels",
            "k": "ves",
            "t": "select",
            "o": [
              "All Vessels",
              "Tankers only",
              "Dry cargo only"
            ]
          },
          {
            "l": "Related record",
            "p": "INC-, NM-",
            "k": "related_record"
          },
          {
            "l": "Title",
            "k": "title",
            "req": 1,
            "full": 1
          },
          {
            "l": "What happened",
            "t": "textarea",
            "req": 1,
            "k": "what_happened"
          },
          {
            "l": "Why it happened",
            "t": "textarea",
            "k": "why_it_happened"
          },
          {
            "l": "What every vessel must do",
            "t": "textarea",
            "req": 1,
            "k": "what_every_vessel_must_do"
          },
          {
            "l": "Images",
            "t": "file",
            "k": "images"
          }
        ]
      }
    ]
  },
  "f-ncr-req": {
    "title": "Request NCR",
    "icon": "fa-circle-exclamation",
    "prefix": "NCRR",
    "wf": "WF-NCRR",
    "route": "NCRs are raised by the QHSE Manager, who owns the NCR register.",
    "sections": [
      {
        "fields": [
          {
            "l": "Vessel",
            "k": "vessel",
            "t": "select",
            "o": [
              "MV Pacific Voyager",
              "MV Oceanic Pride",
              "MT Pacific Star",
              "MV Crystal Bay",
              "MT Global Horizon",
              "MV Sea Venture"
            ],
            "req": 1
          },
          {
            "l": "ISM element",
            "k": "ism",
            "t": "select",
            "o": [
              "§5 Master",
              "§6 Resources & personnel",
              "§7 Shipboard operations",
              "§8 Emergency preparedness",
              "§9 Reports & analysis",
              "§10 Maintenance",
              "§11 Documentation"
            ],
            "req": 1
          },
          {
            "l": "Source",
            "k": "src",
            "t": "select",
            "o": [
              "Shore inspection",
              "PTW audit",
              "Drill evaluation",
              "Incident investigation",
              "Repeated near miss"
            ],
            "req": 1
          },
          {
            "l": "Proposed severity",
            "k": "sev",
            "t": "select",
            "o": [
              "Observation",
              "Minor NC",
              "Major NC"
            ],
            "req": 1
          },
          {
            "l": "Objective evidence",
            "k": "desc",
            "t": "textarea",
            "req": 1
          },
          {
            "l": "Requirement not met",
            "t": "textarea",
            "p": "SMS procedure / regulation reference",
            "k": "requirement_not_met"
          },
          {
            "l": "Evidence",
            "t": "file",
            "k": "evidence"
          }
        ]
      }
    ]
  },
  "f-alloc": {
    "title": "Allocate Funds",
    "icon": "fa-hand-holding-dollar",
    "prefix": "ALC",
    "wf": "WF-ALC",
    "route": "Moves money from the unallocated pool to the budget line now; the budget holder is notified and acknowledges.",
    "sections": [
      {
        "heading": "Allocation",
        "fields": [
          {
            "l": "Budget line",
            "k": "line",
            "t": "select",
            "o": [],
            "req": 1
          },
          {
            "l": "Amount (USD)",
            "k": "amt",
            "t": "number",
            "req": 1
          },
          {
            "l": "Unallocated pool now",
            "k": "pool_now",
            "t": "ro"
          },
          {
            "l": "Period",
            "k": "period",
            "t": "select",
            "o": [
              "Q1",
              "Q2",
              "Q3",
              "Q4",
              "H1",
              "H2",
              "Full year"
            ],
            "req": 1
          },
          {
            "l": "Purpose / conditions",
            "k": "purpose",
            "t": "textarea",
            "req": 1
          }
        ]
      }
    ],
    "buttons": [
      [
        "Allocate",
        "issue",
        "pri",
        "fa-hand-holding-dollar"
      ]
    ]
  },
  "f-btu-req": {
    "title": "Request Budget Top-up / Transfer",
    "icon": "fa-right-left",
    "prefix": "BTU",
    "wf": "WF-BTU",
    "route": "Top-up comes from the DPA's unallocated pool. A transfer moves available money between two of your own lines. Both need DPA approval.",
    "sections": [
      {
        "fields": [
          {
            "l": "Type",
            "k": "kind",
            "t": "select",
            "o": [
              "Top-up from unallocated pool",
              "Transfer between my lines"
            ],
            "req": 1
          },
          {
            "l": "To line",
            "k": "line",
            "t": "select",
            "o": [],
            "req": 1
          },
          {
            "l": "From line (transfer only)",
            "k": "from_line",
            "t": "select",
            "o": []
          },
          {
            "l": "Amount (USD)",
            "k": "amt",
            "t": "number",
            "req": 1
          },
          {
            "l": "Justification",
            "k": "just",
            "t": "textarea",
            "req": 1,
            "p": "What will be bought, why the line is short, what happens if not approved"
          },
          {
            "l": "Related spend request",
            "k": "rel",
            "p": "BUD-…"
          }
        ]
      }
    ]
  },
  "f-frl-req": {
    "title": "Request Fund Release",
    "icon": "fa-building-columns",
    "prefix": "FRL",
    "wf": "WF-FRL",
    "route": "Finance releases the tranche to the QHSE cost centre; it then appears in your unallocated pool.",
    "sections": [
      {
        "fields": [
          {
            "l": "Tranche",
            "k": "tranche",
            "t": "select",
            "o": [
              "Q1 tranche",
              "Q2 tranche",
              "Q3 tranche",
              "Q4 tranche",
              "Extra release (contingency)"
            ],
            "req": 1
          },
          {
            "l": "Amount (USD)",
            "k": "amt",
            "t": "number",
            "req": 1
          },
          {
            "l": "Needed by",
            "k": "need_by",
            "t": "date"
          },
          {
            "l": "Purpose",
            "k": "purpose",
            "t": "textarea",
            "req": 1
          }
        ]
      }
    ]
  }
};

export const workflowOpenRecords = [
  {
    "id": "FRL-2026-003",
    "wf": "WF-FRL",
    "idx": 1,
    "vessel": "All",
    "title": "Q3 tranche — $212,500",
    "data": {
      "tranche": "Q3 tranche",
      "amt": "212500",
      "purpose": "Quarterly operating funds",
      "need_by": "2026-07-01"
    },
    "by": "DPA",
    "hist": [
      [
        "DPA",
        "Request fund release — Q3 tranche",
        "25 Apr, 16:00"
      ]
    ],
    "status": "In Progress"
  },
  {
    "id": "ALC-2026-011",
    "wf": "WF-ALC",
    "idx": 1,
    "vessel": "All",
    "title": "Allocate $5,000 to Q-PSC",
    "data": {
      "line_id": "Q-PSC",
      "holder_role": "QM",
      "div": "Q",
      "amt": "5000",
      "period": "Q2",
      "purpose": "MV Crystal Bay pre-PSC readiness (High Risk Ship, Singapore 01 May)",
      "allocated": 5000
    },
    "by": "DPA",
    "hist": [
      [
        "DPA",
        "Allocate funds to a budget line — $5,000",
        "27 Apr, 17:05"
      ]
    ],
    "status": "In Progress"
  },
  {
    "id": "BTU-2026-004",
    "wf": "WF-BTU",
    "idx": 1,
    "vessel": "All",
    "title": "Top-up $10,000 → S-PPE",
    "data": {
      "kind": "Top-up from unallocated pool",
      "line_id": "S-PPE",
      "holder_role": "SM",
      "amt": "10000",
      "just": "Fleet-wide coverall and chemical-glove replacement after the April PPE audit; S-PPE has $7,000 left and BUD-2026-060 ($6,800) is pending.",
      "rel": "BUD-2026-060"
    },
    "by": "SM",
    "hist": [
      [
        "SM",
        "Request top-up from pool — $10,000",
        "27 Apr, 12:30"
      ]
    ],
    "status": "In Progress"
  },
  {
    "id": "BUD-2026-056",
    "wf": "WF-BUD",
    "idx": 6,
    "vessel": "MV Crystal Bay",
    "title": "Internal audit travel — Singapore",
    "by": "QM",
    "data": {
      "po": "PO-2026-456",
      "supplier": "Corporate travel desk",
      "just": "AUD-2026-024 on board MV Crystal Bay.",
      "line_id": "Q-AUD",
      "amt": 5000,
      "holder_role": "QM",
      "div": "Q"
    },
    "hist": [
      [
        "QM",
        "Raise spend request — $5,000",
        "20 Apr, 10:00"
      ],
      [
        "DPA",
        "Approve ≤ $50,000 — Approve",
        "20 Apr, 17:45"
      ],
      [
        "FIN",
        "Release purchase order — PO-2026-456",
        "21 Apr, 09:00"
      ]
    ],
    "status": "In Progress"
  },
  {
    "id": "BUD-2026-054",
    "wf": "WF-BUD",
    "idx": 6,
    "vessel": "All",
    "title": "EU MRV / IMO DCS verification fee — accredited verifier",
    "by": "ENV",
    "data": {
      "po": "PO-2026-454",
      "supplier": "Accredited emissions verifier (demo)",
      "just": "Annual verification of 2025 emissions reports.",
      "line_id": "Q-ENV",
      "amt": 8000,
      "holder_role": "QM",
      "div": "Q"
    },
    "hist": [
      [
        "ENV",
        "Raise spend request — $8,000",
        "10 Apr, 09:00"
      ],
      [
        "QM",
        "Approve ≤ $15,000 (budget holder) — Approve",
        "11 Apr, 10:30"
      ],
      [
        "FIN",
        "Release purchase order — PO-2026-454",
        "12 Apr, 09:00"
      ]
    ],
    "status": "In Progress"
  },
  {
    "id": "OBS-2026-314",
    "wf": "WF-OBS",
    "idx": 0,
    "vessel": "MV Pacific Voyager",
    "title": "Gangway safety net missing — port side",
    "data": {
      "type": "Unsafe condition",
      "loc": "Main deck, port gangway",
      "desc": "Safety net not rigged under the port gangway after shifting berth."
    },
    "by": "BSN",
    "status": "In Progress"
  }
];
