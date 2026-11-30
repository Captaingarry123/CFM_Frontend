export const escalationSeed = [
  {
    "id": "ESC-2026-016",
    "wf": "WF-ESC",
    "idx": 4,
    "vessel": "MV Oceanic Pride",
    "title": "Relief AB for MV Oceanic Pride (INC-041 injury)",
    "status": "Closed",
    "created": "28 Apr",
    "by": "SM",
    "data": {
      "subj": "Relief AB for MV Oceanic Pride (INC-041 injury)",
      "esc_to_role": "CRW",
      "raiser_role": "SM",
      "why": "Crew competency gap",
      "pri": "High",
      "rel": "INC-2026-041",
      "details": "Injured AB signed off in Shanghai; deck crew one short for mooring ops.",
      "auto": false,
      "decision": "Action taken directly",
      "resolution": "Relief AB joins at Shanghai 30 Apr.",
      "follow_ref": "CRW-2026-212"
    },
    "hist": [
      [
        "SM",
        "Raise escalation — reason: Injured AB signed off; deck crew one short",
        "26 Apr, 09:10"
      ],
      [
        "CRW",
        "Acknowledge escalation",
        "26 Apr, 10:02"
      ],
      [
        "CRW",
        "Resolve — Action taken directly — Relief AB joins at Shanghai 30 Apr",
        "26 Apr, 16:40"
      ],
      [
        "SM",
        "Confirm resolution — Close",
        "27 Apr, 08:15"
      ],
      [
        "SYS",
        "Workflow complete — record closed",
        "27 Apr, 08:15"
      ]
    ]
  },
  {
    "id": "ESC-2026-017",
    "wf": "WF-ESC",
    "idx": 1,
    "vessel": "All",
    "title": "Fleet-wide enclosed space campaign — plan by May 10",
    "status": "In Progress",
    "created": "28 Apr",
    "by": "DPA",
    "data": {
      "subj": "Fleet-wide enclosed space campaign — plan by May 10",
      "esc_to_role": "SM",
      "raiser_role": "DPA",
      "why": "Safety concern",
      "pri": "High",
      "rel": "SB-2026-014",
      "details": "Two enclosed-space near misses in 30 days. Prepare a fleet campaign plan (toolbox talks, drills, PTW audit focus) by 10 May.",
      "auto": false
    },
    "hist": [
      [
        "DPA",
        "Raise escalation — reason: Two enclosed-space near misses in 30 days",
        "27 Apr, 11:20"
      ]
    ]
  },
  {
    "id": "ESC-2026-018",
    "wf": "WF-ESC",
    "idx": 1,
    "vessel": "MV Crystal Bay",
    "title": "PSC detention risk — MV Crystal Bay fire extinguishers",
    "status": "In Progress",
    "created": "28 Apr",
    "by": "SM",
    "data": {
      "subj": "PSC detention risk — MV Crystal Bay fire extinguishers",
      "esc_to_role": "DPA",
      "raiser_role": "SM",
      "why": "Detention risk",
      "pri": "Critical",
      "rel": "PSC-2026-057",
      "details": "Galley extinguishers past service date; vessel is a High Risk Ship arriving Singapore 01 May. Approve emergency service by shore contractor ($2,400) and notify charterer.",
      "auto": false
    },
    "hist": [
      [
        "SM",
        "Raise escalation — reason: Detainable deficiency before High Risk Ship arrival",
        "26 Apr, 14:05"
      ]
    ]
  },
  {
    "id": "ESC-2026-019",
    "wf": "WF-ESC",
    "idx": 2,
    "vessel": "MV Crystal Bay",
    "title": "MV Crystal Bay Singapore arrival — galley extinguisher detainable",
    "status": "In Progress",
    "created": "28 Apr",
    "by": "PSC",
    "data": {
      "subj": "MV Crystal Bay Singapore arrival — galley extinguisher detainable",
      "esc_to_role": "SM",
      "raiser_role": "PSC",
      "why": "Detention risk",
      "pri": "Critical",
      "rel": "PSC-2026-057",
      "details": "Readiness check found two expired extinguishers (NCR-2026-046 overdue). Need Safety Manager decision on service before ETA 01 May.",
      "auto": false,
      "plan_by": "2026-04-29",
      "ack_note": "Arranging service in Singapore anchorage."
    },
    "hist": [
      [
        "PSC",
        "Raise escalation — reason: Detainable deficiency found in readiness check",
        "26 Apr, 09:40"
      ],
      [
        "SM",
        "Acknowledge escalation",
        "26 Apr, 10:15"
      ]
    ]
  },
  {
    "id": "ESC-2026-020",
    "wf": "WF-ESC",
    "idx": 1,
    "vessel": "MT Global Horizon",
    "title": "Davit winch motor — no work order after 48h",
    "status": "In Progress",
    "created": "28 Apr",
    "by": "FSO",
    "data": {
      "subj": "Davit winch motor — no work order after 48h",
      "esc_to_role": "TECH",
      "raiser_role": "FSO",
      "why": "Equipment defect not actioned",
      "pri": "High",
      "rel": "INC-2026-039",
      "details": "Lifeboat davit winch motor failed (INC-2026-039). No work order raised after 48h; LSA is detainable.",
      "auto": false
    },
    "hist": [
      [
        "FSO",
        "Raise escalation — reason: No work order 48h after LSA defect",
        "26 Apr, 08:30"
      ]
    ]
  },
  {
    "id": "ESC-2026-021",
    "wf": "WF-ESC",
    "idx": 1,
    "vessel": "MV Crystal Bay",
    "title": "Workload — support for Crystal Bay inspection",
    "status": "In Progress",
    "created": "28 Apr",
    "by": "SUPT",
    "data": {
      "subj": "Workload — support for Crystal Bay inspection",
      "esc_to_role": "SM",
      "raiser_role": "SUPT",
      "why": "Decision above my authority",
      "pri": "Normal",
      "rel": "INSP-091",
      "details": "Pre-PSC inspection 01 May clashes with INC-2026-039 investigation deadline. Request: second inspector or new report date.",
      "auto": false
    },
    "hist": [
      [
        "SUPT",
        "Raise escalation — reason: Two deadlines on the same day",
        "25 Apr, 17:20"
      ]
    ]
  },
  {
    "id": "ESC-2026-022",
    "wf": "WF-ESC",
    "idx": 1,
    "vessel": "MV Sea Venture",
    "title": "SLA breached — RA-010: Completeness check (24h)",
    "status": "In Progress",
    "created": "28 Apr",
    "by": "SYS",
    "data": {
      "subj": "SLA breached — RA-010: Completeness check (24h)",
      "esc_to_role": "SUPT",
      "raiser_role": "FSO",
      "why": "SLA breached — no response",
      "pri": "High",
      "rel": "RA-010",
      "details": "Fleet Safety Officer has not completed \"Completeness check\" within 24h.",
      "auto": true
    },
    "hist": [
      [
        "SYS",
        "SLA breached — raised automatically — reason: FSO completeness check over 24h",
        "28 Apr, 06:00"
      ]
    ]
  },
  {
    "id": "ESC-2026-023",
    "wf": "WF-ESC",
    "idx": 1,
    "vessel": "MT Global Horizon",
    "title": "SLA breached — DRL-2026-115: drill not reported (due 22 Feb)",
    "status": "In Progress",
    "created": "28 Apr",
    "by": "SYS",
    "data": {
      "subj": "SLA breached — DRL-2026-115: drill not reported (due 22 Feb)",
      "esc_to_role": "SUPT",
      "raiser_role": "MASTER",
      "why": "SLA breached — no response",
      "pri": "High",
      "rel": "DRL-2026-115",
      "details": "Master has not reported the Enclosed Space Rescue drill due 2026-02-22.",
      "auto": true
    },
    "hist": [
      [
        "SYS",
        "SLA breached — raised automatically — reason: vessel report overdue since 22 Feb",
        "28 Apr, 06:00"
      ]
    ]
  },
  {
    "id": "ESC-2026-024",
    "wf": "WF-ESC",
    "idx": 1,
    "vessel": "MT Pacific Star",
    "title": "BP responses at risk — Master root causes late",
    "status": "In Progress",
    "created": "28 Apr",
    "by": "VC",
    "data": {
      "subj": "BP responses at risk — Master root causes late",
      "esc_to_role": "QM",
      "raiser_role": "VC",
      "why": "Regulatory / vetting risk",
      "pri": "High",
      "rel": "VET-2026-027",
      "details": "2 of 5 observations still without root cause; responses due 02 May. Need QHSE Manager to push the Master / Technical.",
      "auto": false
    },
    "hist": [
      [
        "VC",
        "Raise escalation — reason: Operator responses due in 4 days",
        "28 Apr, 08:45"
      ]
    ]
  },
  {
    "id": "RA-010",
    "wf": "WF-RA",
    "idx": 2,
    "vessel": "MV Sea Venture",
    "title": "Anchor windlass overhaul",
    "by": "VSO",
    "data": {
      "task": "Anchor windlass overhaul",
      "score": "High (12?19)",
      "esc_idx": 2
    },
    "status": "In Progress",
    "created": "28 Apr",
    "hist": [
      [
        "VSO",
        "Created & submitted",
        "28 Apr, 08:10"
      ]
    ]
  },
  {
    "id": "INSP-091",
    "wf": "WF-INSP",
    "idx": 1,
    "vessel": "MV Crystal Bay",
    "title": "Pre-PSC safety readiness — Singapore May 01",
    "by": "SM",
    "data": {
      "type": "Pre-PSC Safety Readiness",
      "inspector_role": "SUPT"
    },
    "status": "In Progress",
    "created": "28 Apr",
    "hist": [
      [
        "SM",
        "Created & submitted",
        "28 Apr, 08:10"
      ]
    ]
  },
  {
    "id": "DRL-2026-115",
    "wf": "WF-DRILL",
    "idx": 3,
    "vessel": "MT Global Horizon",
    "title": "Enclosed Space Rescue drill",
    "by": "SUPT",
    "data": {
      "drill": "Enclosed Space Rescue",
      "plan_date": "2026-02-22",
      "drill_reason": "Company drill matrix",
      "esc_idx": 3
    },
    "status": "In Progress",
    "created": "28 Apr",
    "hist": [
      [
        "SUPT",
        "Created & submitted",
        "28 Apr, 08:10"
      ]
    ]
  }
];
