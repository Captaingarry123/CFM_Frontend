// Demo records taken from the rendered Fleet Safety Officer UI reference
// (DexCentral_Fleet_Safety_Officer_Portal) after seedStore() runs.
// Cell values are strings, or a list of parts: {text, badge?, muted?, action?, color?}
// or a progress mark {bar, tone}.
export const demoData = {
 "kpis": {
  "s-dash": [
   {
    "label": "My Action Queue",
    "value": "12",
    "note": "2 past SLA"
   },
   {
    "label": "To Classify",
    "value": "4",
    "note": "2 incidents · 2 near misses"
   },
   {
    "label": "PTW Audits Due",
    "value": "2",
    "note": "1 gas log missing"
   },
   {
    "label": "CAPA to Verify",
    "value": "2",
    "note": "SLA 7 days"
   },
   {
    "label": "My Drafts",
    "value": "2",
    "note": "Not yet submitted"
   },
   {
    "label": "Returned to Me",
    "value": "1",
    "note": "INSP-086 query"
   }
  ],
  "s-myrec": [],
  "s-inbox": [
   {
    "label": "Waiting on me",
    "value": "12",
    "note": "Fleet Safety Officer"
   },
   {
    "label": "With other QHSE portals",
    "value": "56",
    "note": "Safety & QHSE Division roles"
   },
   {
    "label": "No portal (simulated)",
    "value": "8",
    "note": "DPA, Master, Chief Engineer, external"
   },
   {
    "label": "Closed by flow",
    "value": "16",
    "note": "All portals"
   }
  ],
  "s-tasks": [
   {
    "label": "To Acknowledge",
    "value": "1",
    "note": "Within 24h"
   },
   {
    "label": "To Close Out",
    "value": "0",
    "note": "Acknowledged / Reopened"
   },
   {
    "label": "To Verify & Close",
    "value": "0",
    "note": "Closed Out by my team"
   },
   {
    "label": "Assigned by me — open",
    "value": "1",
    "note": "Safety Assistant"
   }
  ],
  "s-incidents": [],
  "s-near-miss": [],
  "s-risk": [],
  "s-ptw": [],
  "s-drills": [
   {
    "label": "With vessel",
    "value": "3",
    "note": "Acknowledge / conduct & report"
   },
   {
    "label": "Waiting on me",
    "value": "1",
    "note": "Fleet Safety Officer"
   },
   {
    "label": "In office review",
    "value": "2",
    "note": "Evaluate / repeat / register"
   },
   {
    "label": "Closed",
    "value": "0",
    "note": "This period"
   }
  ],
  "s-capa": [],
  "s-inspections": [],
  "s-investigations": [],
  "s-observations": [],
  "s-equipment": [],
  "s-training": [
   {
    "label": "With vessel",
    "value": "1",
    "note": "Acknowledge / conduct & report"
   },
   {
    "label": "Waiting on me",
    "value": "1",
    "note": "Fleet Safety Officer"
   },
   {
    "label": "In office review",
    "value": "1",
    "note": "Evaluate / repeat / register"
   },
   {
    "label": "Closed",
    "value": "0",
    "note": "This period"
   }
  ],
  "s-meetings": [
   {
    "label": "With vessel",
    "value": "0",
    "note": "Acknowledge / conduct & report"
   },
   {
    "label": "Waiting on me",
    "value": "1",
    "note": "Fleet Safety Officer"
   },
   {
    "label": "In office review",
    "value": "1",
    "note": "Evaluate / repeat / register"
   },
   {
    "label": "Closed",
    "value": "0",
    "note": "This period"
   }
  ],
  "s-ppe": [],
  "s-bulletins": [],
  "s-ncr": [],
  "s-spend": [
   {
    "label": "Annual plan FY2026",
    "value": "$410,000",
    "note": "Safety Division — holder Safety Manager"
   },
   {
    "label": "Allocated by DPA",
    "value": "$235,000",
    "note": "From released funds"
   },
   {
    "label": "Committed (approved, unpaid)",
    "value": "$47,000",
    "note": "Approved, not yet paid"
   },
   {
    "label": "Spent (paid)",
    "value": "$159,620",
    "note": "Invoices paid by Finance"
   },
   {
    "label": "Available",
    "value": "$28,380",
    "note": "88% of allocation used"
   }
  ],
  "s-escalation": [
   {
    "label": "To acknowledge",
    "value": "0",
    "note": "Escalated to me"
   },
   {
    "label": "To resolve",
    "value": "0",
    "note": "Acknowledged / Reopened"
   },
   {
    "label": "Raised by me — open",
    "value": "2",
    "note": "0 need my answer"
   },
   {
    "label": "Auto-escalations (SLA)",
    "value": "0",
    "note": "Open, to me"
   }
  ]
 },
 "tables": {
  "s-dash": [
   [
    {
     "record": "PTW-CB-0412",
     "action": "Audit enclosed space permit",
     "vessel": "MV Crystal Bay",
     "sla": [
      {
       "text": "1h overdue",
       "badge": "red"
      }
     ],
     "open": [
      {
       "text": "Open",
       "action": true
      }
     ],
     "id": "PTW-CB-0412"
    },
    {
     "record": "RA-010",
     "action": "Completeness check",
     "vessel": "MV Sea Venture",
     "sla": [
      {
       "text": "2h overdue",
       "badge": "red"
      }
     ],
     "open": [
      {
       "text": "Open",
       "action": true
      }
     ],
     "id": "RA-010"
    },
    {
     "record": "INC-2026-039",
     "action": "Verify & classify",
     "vessel": "MT Global Horizon",
     "sla": [
      {
       "text": "2h left",
       "badge": "gold"
      }
     ],
     "open": [
      {
       "text": "Open",
       "action": true
      }
     ],
     "id": "INC-2026-039"
    },
    {
     "record": "NM-2026-090",
     "action": "Classify near miss",
     "vessel": "MV Sea Venture",
     "sla": [
      {
       "text": "1d left",
       "badge": "green"
      }
     ],
     "open": [
      {
       "text": "Open",
       "action": true
      }
     ],
     "id": "NM-2026-090"
    },
    {
     "record": "CAPA-2026-019",
     "action": "Verify evidence",
     "vessel": "MV Sea Venture",
     "sla": [
      {
       "text": "5d left",
       "badge": "green"
      }
     ],
     "open": [
      {
       "text": "Open",
       "action": true
      }
     ],
     "id": "CAPA-2026-019"
    },
    {
     "record": "DRL-2026-116",
     "action": "Evaluate drill",
     "vessel": "MT Pacific Star",
     "sla": [
      {
       "text": "4d left",
       "badge": "green"
      }
     ],
     "open": [
      {
       "text": "Open",
       "action": true
      }
     ],
     "id": "DRL-2026-116"
    }
   ]
  ],
  "s-myrec": [
   [
    {
     "ref": "CAPA-2026-019",
     "record": "Paint snap-back zones, mooring toolbox talk",
     "vessel": "MV Sea Venture",
     "created": "28 Apr",
     "status": [
      {
       "text": "Step 4/6",
       "badge": "blue"
      },
      {
       "text": "Verify evidence · Fleet Safety Officer",
       "muted": true
      }
     ],
     "with": "Fleet Safety Officer",
     "action": [
      {
       "text": "Act",
       "action": true
      }
     ],
     "id": "CAPA-2026-019"
    },
    {
     "ref": "CAPA-2026-017",
     "record": "Gas detector calibration routine",
     "vessel": "MT Pacific Star",
     "created": "28 Apr",
     "status": [
      {
       "text": "Step 5/6",
       "badge": "blue"
      },
      {
       "text": "Close CAPA · Safety Manager",
       "muted": true
      }
     ],
     "with": "Safety Manager",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "CAPA-2026-017"
    },
    {
     "ref": "DRL-2026-119",
     "record": "Man Overboard drill",
     "vessel": "MV Crystal Bay",
     "created": "28 Apr",
     "status": [
      {
       "text": "Step 3/7",
       "badge": "blue"
      },
      {
       "text": "Acknowledge drill schedule · Master",
       "muted": true
      }
     ],
     "with": "Master",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "DRL-2026-119"
    },
    {
     "ref": "DRL-2026-118",
     "record": "Fire drill",
     "vessel": "MV Oceanic Pride",
     "created": "28 Apr",
     "status": [
      {
       "text": "Step 4/7",
       "badge": "blue"
      },
      {
       "text": "Conduct drill & submit report · Master",
       "muted": true
      }
     ],
     "with": "Master",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "DRL-2026-118"
    },
    {
     "ref": "DRL-2026-116",
     "record": "Fire & Abandon Ship drill",
     "vessel": "MT Pacific Star",
     "created": "2026-04-25",
     "status": [
      {
       "text": "Step 5/7",
       "badge": "blue"
      },
      {
       "text": "Evaluate drill report · Fleet Safety Officer",
       "muted": true
      }
     ],
     "with": "Fleet Safety Officer",
     "action": [
      {
       "text": "Act",
       "action": true
      }
     ],
     "id": "DRL-2026-116"
    },
    {
     "ref": "DRL-2026-117",
     "record": "Man Overboard drill — rated Fair",
     "vessel": "MV Oceanic Pride",
     "created": "2026-04-22",
     "status": [
      {
       "text": "Step 6/7",
       "badge": "blue"
      },
      {
       "text": "Order repeat drill (Fair / Poor o… · Safety Manager",
       "muted": true
      }
     ],
     "with": "Safety Manager",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "DRL-2026-117"
    },
    {
     "ref": "DRL-2026-113",
     "record": "Fire & Abandon Ship drill",
     "vessel": "MV Sea Venture",
     "created": "2026-04-24",
     "status": [
      {
       "text": "Step 7/7",
       "badge": "blue"
      },
      {
       "text": "Update drill register & next due … · Safety Assistant",
       "muted": true
      }
     ],
     "with": "Safety Assistant",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "DRL-2026-113"
    },
    {
     "ref": "TBT-2026-065",
     "record": "Enclosed space — atmosphere testing",
     "vessel": "MT Global Horizon",
     "created": "28 Apr",
     "status": [
      {
       "text": "Step 3/6",
       "badge": "blue"
      },
      {
       "text": "Acknowledge schedule · Master",
       "muted": true
      }
     ],
     "with": "Master",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "TBT-2026-065"
    },
    {
     "ref": "TBT-2026-063",
     "record": "Mooring snap-back zones",
     "vessel": "MV Sea Venture",
     "created": "2026-04-22",
     "status": [
      {
       "text": "Step 6/6",
       "badge": "blue"
      },
      {
       "text": "Update crew training records · Safety Assistant",
       "muted": true
      }
     ],
     "with": "Safety Assistant",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "TBT-2026-063"
    },
    {
     "ref": "TSK-2026-088",
     "record": "File April PPE issue logs from MT Pacific Star",
     "vessel": "MT Pacific Star",
     "created": "28 Apr",
     "status": [
      {
       "text": "Step 2/4",
       "badge": "blue"
      },
      {
       "text": "Acknowledge · Safety Assistant",
       "muted": true
      }
     ],
     "with": "Safety Assistant",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "TSK-2026-088"
    },
    {
     "ref": "NCRR-2026-008",
     "record": "Enclosed space entry with no gas log — 2nd time in 30 days",
     "vessel": "MV Crystal Bay",
     "created": "28 Apr",
     "status": [
      {
       "text": "Step 2/2",
       "badge": "blue"
      },
      {
       "text": "Decide: Raise NCR / Record as obs… · QHSE Manager",
       "muted": true
      }
     ],
     "with": "QHSE Manager",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "NCRR-2026-008"
    },
    {
     "ref": "ESC-2026-020",
     "record": "Davit winch motor — no work order after 48h",
     "vessel": "MT Global Horizon",
     "created": "28 Apr",
     "status": [
      {
       "text": "Step 2/4",
       "badge": "blue"
      },
      {
       "text": "Acknowledge escalation · Technical Superintendent",
       "muted": true
      }
     ],
     "with": "Technical Superintendent",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "ESC-2026-020"
    },
    {
     "ref": "BUD-2026-055",
     "record": "Liferaft 25p × 2 — replacement",
     "vessel": "MV Crystal Bay",
     "created": "28 Apr",
     "status": [
      {
       "text": "Step 7/10",
       "badge": "blue"
      },
      {
       "text": "Confirm receipt, upload invoice &… · Fleet Safety Officer",
       "muted": true
      }
     ],
     "with": "Fleet Safety Officer",
     "action": [
      {
       "text": "Act",
       "action": true
      }
     ],
     "id": "BUD-2026-055"
    },
    {
     "ref": "BUD-2026-057",
     "record": "Fire extinguisher annual service — fleet",
     "vessel": "All",
     "created": "28 Apr",
     "status": [
      {
       "text": "Step 7/10",
       "badge": "blue"
      },
      {
       "text": "Confirm receipt, upload invoice &… · Fleet Safety Officer",
       "muted": true
      }
     ],
     "with": "Fleet Safety Officer",
     "action": [
      {
       "text": "Act",
       "action": true
      }
     ],
     "id": "BUD-2026-057"
    },
    {
     "ref": "BUD-2026-058",
     "record": "Coveralls & chemical gloves",
     "vessel": "MT Pacific Star",
     "created": "28 Apr",
     "status": [
      {
       "text": "Step 7/10",
       "badge": "blue"
      },
      {
       "text": "Confirm receipt, upload invoice &… · Fleet Safety Officer",
       "muted": true
      }
     ],
     "with": "Fleet Safety Officer",
     "action": [
      {
       "text": "Act",
       "action": true
      }
     ],
     "id": "BUD-2026-058"
    },
    {
     "ref": "BUD-2026-061",
     "record": "Portable gas detectors × 3",
     "vessel": "MV Oceanic Pride",
     "created": "28 Apr",
     "status": [
      {
       "text": "Step 2/10",
       "badge": "blue"
      },
      {
       "text": "Approve ≤ $5,000 (Safety Division… · Safety Superintendent",
       "muted": true
      }
     ],
     "with": "Safety Superintendent",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "BUD-2026-061"
    },
    {
     "ref": "BUD-2026-060",
     "record": "PPE replenishment — fleet",
     "vessel": "MV Sea Venture",
     "created": "28 Apr",
     "status": [
      {
       "text": "Step 3/10",
       "badge": "blue"
      },
      {
       "text": "Approve ≤ $15,000 (budget holder) · Safety Manager",
       "muted": true
      }
     ],
     "with": "Safety Manager",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "BUD-2026-060"
    },
    {
     "ref": "CLM-2026-012",
     "record": "Galley fire extinguishers — emergency service by shore cont…",
     "vessel": "MV Crystal Bay",
     "created": "28 Apr",
     "status": [
      {
       "text": "Step 2/7",
       "badge": "blue"
      },
      {
       "text": "Approve claim ≤ $5,000 (Safety Di… · Safety Superintendent",
       "muted": true
      }
     ],
     "with": "Safety Superintendent",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "CLM-2026-012"
    },
    {
     "ref": "INSP-086",
     "record": "Safety Inspection Report",
     "vessel": "MT Global Horizon",
     "created": "Mar 30",
     "status": [
      {
       "text": "Step 5/6",
       "badge": "blue"
      },
      {
       "text": "Approve inspection report · Safety Manager",
       "muted": true
      }
     ],
     "with": "Safety Manager — approve report",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "INSP-086"
    },
    {
     "ref": "SB-2026-015",
     "record": "Bulletin Draft",
     "vessel": "All",
     "created": "Apr 27",
     "status": [
      {
       "text": "Step 2/6",
       "badge": "blue"
      },
      {
       "text": "Approve & issue · Safety Manager",
       "muted": true
      }
     ],
     "with": "Safety Manager — approve (2d)",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "SB-2026-015"
    },
    {
     "ref": "INV-2026-012",
     "record": "Investigation Report",
     "vessel": "MV Sea Venture",
     "created": "Apr 25",
     "status": [
      {
       "text": "Submitted",
       "badge": "blue"
      }
     ],
     "with": "Safety Manager — approve (3d left)",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "INV-2026-012"
    },
    {
     "ref": "Draft",
     "record": "Toolbox Talk schedule",
     "vessel": "MT Pacific Star",
     "created": "Apr 24",
     "status": [
      {
       "text": "Draft",
       "badge": "gray"
      }
     ],
     "with": "Not issued",
     "action": [
      {
       "text": "Continue",
       "action": true
      }
     ],
     "id": "Draft"
    },
    {
     "ref": "PPE-2026-141",
     "record": "PPE Issue",
     "vessel": "MV Sea Venture",
     "created": "Apr 23",
     "status": [
      {
       "text": "Draft",
       "badge": "gray"
      }
     ],
     "with": "Not sent",
     "action": [
      {
       "text": "Continue",
       "action": true
      }
     ],
     "id": "PPE-2026-141"
    },
    {
     "ref": "CAPA-2026-018",
     "record": "CAPA",
     "vessel": "MV Sea Venture",
     "created": "Apr 02",
     "status": [
      {
       "text": "Approved",
       "badge": "green"
      }
     ],
     "with": "Closed by Safety Manager",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "CAPA-2026-018"
    }
   ]
  ],
  "s-inbox": [
   [
    {
     "ref": "INC-2026-043",
     "record": "Finger caught in hatch cover cleat",
     "vessel": "MV Sea Venture",
     "workflow": "Incident",
     "step": [
      {
       "text": "Verify & classify severity",
       "badge": "brand"
      }
     ],
     "from": [
      {
       "text": "Master"
      },
      {
       "text": "28 Apr, 08:10",
       "muted": true
      }
     ],
     "sla": [
      {
       "text": "4h",
       "badge": "gray"
      }
     ],
     "action": [
      {
       "text": "Act",
       "action": true
      }
     ],
     "id": "INC-2026-043"
    },
    {
     "ref": "NM-2026-090",
     "record": "Pilot ladder secured to stanchion only",
     "vessel": "MV Sea Venture",
     "workflow": "Near Miss",
     "step": [
      {
       "text": "Classify potential & trend",
       "badge": "brand"
      }
     ],
     "from": [
      {
       "text": "Crew Member"
      },
      {
       "text": "28 Apr, 08:10",
       "muted": true
      }
     ],
     "sla": [
      {
       "text": "48h",
       "badge": "gray"
      }
     ],
     "action": [
      {
       "text": "Act",
       "action": true
      }
     ],
     "id": "NM-2026-090"
    },
    {
     "ref": "RA-010",
     "record": "Anchor windlass overhaul",
     "vessel": "MV Sea Venture",
     "workflow": "Risk Assessment",
     "step": [
      {
       "text": "Completeness check",
       "badge": "brand"
      }
     ],
     "from": [
      {
       "text": "Vessel Safety Officer"
      },
      {
       "text": "28 Apr, 08:10",
       "muted": true
      }
     ],
     "sla": [
      {
       "text": "24h",
       "badge": "gray"
      }
     ],
     "action": [
      {
       "text": "Act",
       "action": true
      }
     ],
     "id": "RA-010"
    },
    {
     "ref": "INSP-090",
     "record": "Enclosed space focus inspection — Jebel Ali",
     "vessel": "MT Global Horizon",
     "workflow": "Inspection",
     "step": [
      {
       "text": "Conduct on-board inspection",
       "badge": "brand"
      }
     ],
     "from": [
      {
       "text": "Safety Manager"
      },
      {
       "text": "28 Apr, 08:10",
       "muted": true
      }
     ],
     "sla": [
      {
       "text": "on date",
       "badge": "gray"
      }
     ],
     "action": [
      {
       "text": "Act",
       "action": true
      }
     ],
     "id": "INSP-090"
    },
    {
     "ref": "CAPA-2026-019",
     "record": "Paint snap-back zones, mooring toolbox talk",
     "vessel": "MV Sea Venture",
     "workflow": "CAPA",
     "step": [
      {
       "text": "Verify evidence",
       "badge": "brand"
      }
     ],
     "from": [
      {
       "text": "Fleet Safety Officer"
      },
      {
       "text": "28 Apr, 08:10",
       "muted": true
      }
     ],
     "sla": [
      {
       "text": "7d",
       "badge": "gray"
      }
     ],
     "action": [
      {
       "text": "Act",
       "action": true
      }
     ],
     "id": "CAPA-2026-019"
    },
    {
     "ref": "DRL-2026-116",
     "record": "Fire & Abandon Ship drill",
     "vessel": "MT Pacific Star",
     "workflow": "Drill",
     "step": [
      {
       "text": "Evaluate drill report",
       "badge": "brand"
      }
     ],
     "from": [
      {
       "text": "Master"
      },
      {
       "text": "24 Apr, 09:00",
       "muted": true
      }
     ],
     "sla": [
      {
       "text": "5d",
       "badge": "gray"
      }
     ],
     "action": [
      {
       "text": "Act",
       "action": true
      }
     ],
     "id": "DRL-2026-116"
    },
    {
     "ref": "TBT-2026-064",
     "record": "Galley fire extinguishers — use & checks",
     "vessel": "MV Crystal Bay",
     "workflow": "Toolbox Talk",
     "step": [
      {
       "text": "Review report",
       "badge": "brand"
      }
     ],
     "from": [
      {
       "text": "Master"
      },
      {
       "text": "24 Apr, 09:00",
       "muted": true
      }
     ],
     "sla": [
      {
       "text": "5d",
       "badge": "gray"
      }
     ],
     "action": [
      {
       "text": "Act",
       "action": true
      }
     ],
     "id": "TBT-2026-064"
    },
    {
     "ref": "MTG-2026-020",
     "record": "Safety committee — April",
     "vessel": "MV Crystal Bay",
     "workflow": "Safety Meeting",
     "step": [
      {
       "text": "Review minutes; raise CAPA for safety actions",
       "badge": "brand"
      }
     ],
     "from": [
      {
       "text": "Master"
      },
      {
       "text": "21 Apr, 09:00",
       "muted": true
      }
     ],
     "sla": [
      {
       "text": "5d",
       "badge": "gray"
      }
     ],
     "action": [
      {
       "text": "Act",
       "action": true
      }
     ],
     "id": "MTG-2026-020"
    },
    {
     "ref": "TSK-2026-085",
     "record": "Enclosed space focus inspection — MT Global Horizon",
     "vessel": "MT Global Horizon",
     "workflow": "Task",
     "step": [
      {
       "text": "Acknowledge",
       "badge": "brand"
      }
     ],
     "from": [
      {
       "text": "Safety Superintendent"
      },
      {
       "text": "28 Apr, 08:30",
       "muted": true
      }
     ],
     "sla": [
      {
       "text": "24h",
       "badge": "gray"
      }
     ],
     "action": [
      {
       "text": "Act",
       "action": true
      }
     ],
     "id": "TSK-2026-085"
    },
    {
     "ref": "BUD-2026-055",
     "record": "Liferaft 25p × 2 — replacement",
     "vessel": "MV Crystal Bay",
     "workflow": "Spend",
     "step": [
      {
       "text": "Confirm receipt, upload invoice & prepare payment voucher",
       "badge": "brand"
      }
     ],
     "from": [
      {
       "text": "Finance"
      },
      {
       "text": "09 Apr, 10:00",
       "muted": true
      }
     ],
     "sla": [
      {
       "text": "on delivery",
       "badge": "gray"
      }
     ],
     "action": [
      {
       "text": "Act",
       "action": true
      }
     ],
     "id": "BUD-2026-055"
    },
    {
     "ref": "BUD-2026-057",
     "record": "Fire extinguisher annual service — fleet",
     "vessel": "All",
     "workflow": "Spend",
     "step": [
      {
       "text": "Confirm receipt, upload invoice & prepare payment voucher",
       "badge": "brand"
      }
     ],
     "from": [
      {
       "text": "Finance"
      },
      {
       "text": "16 Apr, 11:00",
       "muted": true
      }
     ],
     "sla": [
      {
       "text": "on delivery",
       "badge": "gray"
      }
     ],
     "action": [
      {
       "text": "Act",
       "action": true
      }
     ],
     "id": "BUD-2026-057"
    },
    {
     "ref": "BUD-2026-058",
     "record": "Coveralls & chemical gloves",
     "vessel": "MT Pacific Star",
     "workflow": "Spend",
     "step": [
      {
       "text": "Confirm receipt, upload invoice & prepare payment voucher",
       "badge": "brand"
      }
     ],
     "from": [
      {
       "text": "Finance"
      },
      {
       "text": "19 Apr, 10:00",
       "muted": true
      }
     ],
     "sla": [
      {
       "text": "on delivery",
       "badge": "gray"
      }
     ],
     "action": [
      {
       "text": "Act",
       "action": true
      }
     ],
     "id": "BUD-2026-058"
    }
   ],
   [
    {
     "ref": "CAPA-2026-017",
     "record": "Gas detector calibration routine",
     "vessel": "MT Pacific Star",
     "workflow": "CAPA",
     "last": [
      {
       "text": "Created & submitted"
      },
      {
       "text": "28 Apr, 08:10",
       "muted": true
      }
     ],
     "now": [
      {
       "text": "Step 5/6",
       "badge": "blue"
      },
      {
       "text": "Close CAPA · Safety Manager",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "CAPA-2026-017"
    },
    {
     "ref": "DRL-2026-119",
     "record": "Man Overboard drill",
     "vessel": "MV Crystal Bay",
     "workflow": "Drill",
     "last": [
      {
       "text": "Schedule drill & issue to vessel (office)"
      },
      {
       "text": "21 Apr, 09:00",
       "muted": true
      }
     ],
     "now": [
      {
       "text": "Step 3/7",
       "badge": "blue"
      },
      {
       "text": "Acknowledge drill schedule · Master",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "DRL-2026-119"
    },
    {
     "ref": "DRL-2026-118",
     "record": "Fire drill",
     "vessel": "MV Oceanic Pride",
     "workflow": "Drill",
     "last": [
      {
       "text": "Schedule drill & issue to vessel (office)"
      },
      {
       "text": "21 Apr, 09:00",
       "muted": true
      }
     ],
     "now": [
      {
       "text": "Step 4/7",
       "badge": "blue"
      },
      {
       "text": "Conduct drill & submit report · Master",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "DRL-2026-118"
    },
    {
     "ref": "DRL-2026-117",
     "record": "Man Overboard drill — rated Fair",
     "vessel": "MV Oceanic Pride",
     "workflow": "Drill",
     "last": [
      {
       "text": "Evaluate drill report"
      },
      {
       "text": "25 Apr, 09:00",
       "muted": true
      }
     ],
     "now": [
      {
       "text": "Step 6/7",
       "badge": "blue"
      },
      {
       "text": "Order repeat drill (Fair / Poor o… · Safety Manager",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "DRL-2026-117"
    },
    {
     "ref": "DRL-2026-113",
     "record": "Fire & Abandon Ship drill",
     "vessel": "MV Sea Venture",
     "workflow": "Drill",
     "last": [
      {
       "text": "Evaluate drill report"
      },
      {
       "text": "25 Apr, 09:00",
       "muted": true
      }
     ],
     "now": [
      {
       "text": "Step 7/7",
       "badge": "blue"
      },
      {
       "text": "Update drill register & next due … · Safety Assistant",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "DRL-2026-113"
    },
    {
     "ref": "TBT-2026-065",
     "record": "Enclosed space — atmosphere testing",
     "vessel": "MT Global Horizon",
     "workflow": "Toolbox Talk",
     "last": [
      {
       "text": "Schedule topic & issue material to vessel (office)"
      },
      {
       "text": "21 Apr, 09:00",
       "muted": true
      }
     ],
     "now": [
      {
       "text": "Step 3/6",
       "badge": "blue"
      },
      {
       "text": "Acknowledge schedule · Master",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "TBT-2026-065"
    },
    {
     "ref": "TBT-2026-063",
     "record": "Mooring snap-back zones",
     "vessel": "MV Sea Venture",
     "workflow": "Toolbox Talk",
     "last": [
      {
       "text": "Review report"
      },
      {
       "text": "25 Apr, 09:00",
       "muted": true
      }
     ],
     "now": [
      {
       "text": "Step 6/6",
       "badge": "blue"
      },
      {
       "text": "Update crew training records · Safety Assistant",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "TBT-2026-063"
    },
    {
     "ref": "MTG-2026-019",
     "record": "Safety committee — April",
     "vessel": "MV Oceanic Pride",
     "workflow": "Safety Meeting",
     "last": [
      {
       "text": "Review minutes; raise CAPA for safety actions"
      },
      {
       "text": "22 Apr, 09:00",
       "muted": true
      }
     ],
     "now": [
      {
       "text": "Step 3/3",
       "badge": "blue"
      },
      {
       "text": "File minutes & track actions · Safety Assistant",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "MTG-2026-019"
    },
    {
     "ref": "SB-2026-015",
     "record": "Pilot ladder securing — lessons learned",
     "vessel": "All",
     "workflow": "Bulletin",
     "last": [
      {
       "text": "Created & submitted"
      },
      {
       "text": "28 Apr, 08:10",
       "muted": true
      }
     ],
     "now": [
      {
       "text": "Step 2/6",
       "badge": "blue"
      },
      {
       "text": "Approve & issue · Safety Manager",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "SB-2026-015"
    },
    {
     "ref": "TSK-2026-088",
     "record": "File April PPE issue logs from MT Pacific Star",
     "vessel": "MT Pacific Star",
     "workflow": "Task",
     "last": [
      {
       "text": "Assign task with due date — Assigned"
      },
      {
       "text": "28 Apr, 08:30",
       "muted": true
      }
     ],
     "now": [
      {
       "text": "Step 2/4",
       "badge": "blue"
      },
      {
       "text": "Acknowledge · Safety Assistant",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "TSK-2026-088"
    },
    {
     "ref": "NCRR-2026-008",
     "record": "Enclosed space entry with no gas log — 2nd ti…",
     "vessel": "MV Crystal Bay",
     "workflow": "NCR Request",
     "last": [
      {
       "text": "Created & submitted"
      },
      {
       "text": "28 Apr, 08:10",
       "muted": true
      }
     ],
     "now": [
      {
       "text": "Step 2/2",
       "badge": "blue"
      },
      {
       "text": "Decide: Raise NCR / Record as obs… · QHSE Manager",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "NCRR-2026-008"
    },
    {
     "ref": "ESC-2026-020",
     "record": "Davit winch motor — no work order after 48h",
     "vessel": "MT Global Horizon",
     "workflow": "Escalation",
     "last": [
      {
       "text": "Raise escalation — reason: No work order 48h after …"
      },
      {
       "text": "26 Apr, 08:30",
       "muted": true
      }
     ],
     "now": [
      {
       "text": "Step 2/4",
       "badge": "blue"
      },
      {
       "text": "Acknowledge escalation · Technical Superintendent",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "ESC-2026-020"
    },
    {
     "ref": "BUD-2026-061",
     "record": "Portable gas detectors × 3",
     "vessel": "MV Oceanic Pride",
     "workflow": "Spend",
     "last": [
      {
       "text": "Raise spend request — $3,900"
      },
      {
       "text": "27 Apr, 10:00",
       "muted": true
      }
     ],
     "now": [
      {
       "text": "Step 2/10",
       "badge": "blue"
      },
      {
       "text": "Approve ≤ $5,000 (Safety Division… · Safety Superintendent",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "BUD-2026-061"
    },
    {
     "ref": "BUD-2026-060",
     "record": "PPE replenishment — fleet",
     "vessel": "MV Sea Venture",
     "workflow": "Spend",
     "last": [
      {
       "text": "Raise spend request — $6,800"
      },
      {
       "text": "26 Apr, 15:00",
       "muted": true
      }
     ],
     "now": [
      {
       "text": "Step 3/10",
       "badge": "blue"
      },
      {
       "text": "Approve ≤ $15,000 (budget holder) · Safety Manager",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "BUD-2026-060"
    },
    {
     "ref": "CLM-2026-012",
     "record": "Galley fire extinguishers — emergency service…",
     "vessel": "MV Crystal Bay",
     "workflow": "Claim",
     "last": [
      {
       "text": "Submit claim with receipts, reason and payment vouc…"
      },
      {
       "text": "28 Apr, 09:40",
       "muted": true
      }
     ],
     "now": [
      {
       "text": "Step 2/7",
       "badge": "blue"
      },
      {
       "text": "Approve claim ≤ $5,000 (Safety Di… · Safety Superintendent",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "CLM-2026-012"
    }
   ],
   [
    {
     "ref": "INC-2026-039",
     "record": "Lifeboat davit winch motor failure",
     "with": [
      {
       "text": "Safety Superintendent",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 4/8",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "INC-2026-039"
    },
    {
     "ref": "NM-2026-089",
     "record": "Unsecured scaffolding during pain…",
     "with": [
      {
       "text": "Safety Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 4/7",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "NM-2026-089"
    },
    {
     "ref": "RA-008",
     "record": "Hot work — cargo pump room",
     "with": [
      {
       "text": "Safety Superintendent",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 4/7",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "RA-008"
    },
    {
     "ref": "RA-006",
     "record": "Working at height — painting",
     "with": [
      {
       "text": "Safety Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 5/7",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "RA-006"
    },
    {
     "ref": "INSP-091",
     "record": "Pre-PSC safety readiness — Singap…",
     "with": [
      {
       "text": "Safety Superintendent",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 2/6",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "INSP-091"
    },
    {
     "ref": "INSP-086",
     "record": "Quarterly safety inspection — Fuj…",
     "with": [
      {
       "text": "Safety Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 5/6",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "INSP-086"
    },
    {
     "ref": "CAPA-2026-017",
     "record": "Gas detector calibration routine",
     "with": [
      {
       "text": "Safety Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 5/6",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "CAPA-2026-017"
    },
    {
     "ref": "DRL-2026-117",
     "record": "Man Overboard drill — rated Fair",
     "with": [
      {
       "text": "Safety Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 6/7",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "DRL-2026-117"
    },
    {
     "ref": "DRL-2026-113",
     "record": "Fire & Abandon Ship drill",
     "with": [
      {
       "text": "Safety Assistant",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 7/7",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "DRL-2026-113"
    },
    {
     "ref": "TBT-2026-063",
     "record": "Mooring snap-back zones",
     "with": [
      {
       "text": "Safety Assistant",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 6/6",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "TBT-2026-063"
    },
    {
     "ref": "MTG-2026-019",
     "record": "Safety committee — April",
     "with": [
      {
       "text": "Safety Assistant",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 3/3",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "MTG-2026-019"
    },
    {
     "ref": "SB-2026-015",
     "record": "Pilot ladder securing — lessons l…",
     "with": [
      {
       "text": "Safety Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 2/6",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "SB-2026-015"
    },
    {
     "ref": "SB-2026-014",
     "record": "Enclosed space — atmosphere testi…",
     "with": [
      {
       "text": "Safety Assistant",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 5/6",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "SB-2026-014"
    },
    {
     "ref": "TSK-2026-084",
     "record": "Pre-PSC safety inspection — MV Cr…",
     "with": [
      {
       "text": "Safety Superintendent",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 3/4",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "TSK-2026-084"
    },
    {
     "ref": "TSK-2026-086",
     "record": "Chase SB-2026-014 acknowledgement…",
     "with": [
      {
       "text": "Safety Assistant",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 3/4",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "TSK-2026-086"
    },
    {
     "ref": "TSK-2026-087",
     "record": "Upload April drill records to reg…",
     "with": [
      {
       "text": "Safety Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 4/4",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "TSK-2026-087"
    },
    {
     "ref": "TSK-2026-088",
     "record": "File April PPE issue logs from MT…",
     "with": [
      {
       "text": "Safety Assistant",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 2/4",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "TSK-2026-088"
    },
    {
     "ref": "NCRR-2026-008",
     "record": "Enclosed space entry with no gas …",
     "with": [
      {
       "text": "QHSE Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 2/2",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "NCRR-2026-008"
    },
    {
     "ref": "NCR-2026-047",
     "record": "Safety training records incomplet…",
     "with": [
      {
       "text": "QHSE Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 3/6",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "NCR-2026-047"
    },
    {
     "ref": "NCR-2026-044",
     "record": "SMS document revision out of date…",
     "with": [
      {
       "text": "QHSE Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 5/6",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "NCR-2026-044"
    },
    {
     "ref": "NCR-2026-039",
     "record": "Bridge watch-keeping — fatigue (r…",
     "with": [
      {
       "text": "QHSE Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 6/6",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "NCR-2026-039"
    },
    {
     "ref": "AUD-2026-024",
     "record": "Full ISM internal audit — Singapo…",
     "with": [
      {
       "text": "QHSE Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 3/6",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "AUD-2026-024"
    },
    {
     "ref": "DOC-2026-043",
     "record": "SMS-035 Hot Work Procedure — add …",
     "with": [
      {
       "text": "QHSE Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 2/5",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "DOC-2026-043"
    },
    {
     "ref": "MR-2026-004",
     "record": "Management Review Q2 2026 — 20 May",
     "with": [
      {
       "text": "QHSE Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 2/4",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "MR-2026-004"
    },
    {
     "ref": "VET-2026-031",
     "record": "SIRE 2.0 — Shell, Singapore 06 May",
     "with": [
      {
       "text": "Vetting Coordinator",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 3/8",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "VET-2026-031"
    },
    {
     "ref": "VET-2026-029",
     "record": "CDI inspection — Jebel Ali",
     "with": [
      {
       "text": "Vetting Coordinator",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 5/8",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "VET-2026-029"
    },
    {
     "ref": "VET-2026-027",
     "record": "BP vetting — 5 observations, resp…",
     "with": [
      {
       "text": "Vetting Coordinator",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 7/8",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "VET-2026-027"
    },
    {
     "ref": "VET-2026-025",
     "record": "SIRE 2.0 ExxonMobil — 3 observati…",
     "with": [
      {
       "text": "QHSE Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 8/8",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "VET-2026-025"
    },
    {
     "ref": "PSC-2026-057",
     "record": "Singapore arrival 01 May — High R…",
     "with": [
      {
       "text": "PSC Coordinator",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 3/8",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "PSC-2026-057"
    },
    {
     "ref": "PSC-2026-056",
     "record": "Shanghai — inspected 02 May",
     "with": [
      {
       "text": "PSC Coordinator",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 5/8",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "PSC-2026-056"
    },
    {
     "ref": "PSC-2026-054",
     "record": "Singapore 18 Apr — 3 deficiencies",
     "with": [
      {
       "text": "PSC Coordinator",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 7/8",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "PSC-2026-054"
    },
    {
     "ref": "PSC-2026-050",
     "record": "Mumbai 02 Mar — 3 deficiencies (I…",
     "with": [
      {
       "text": "QHSE Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 8/8",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "PSC-2026-050"
    },
    {
     "ref": "EMR-2026-121",
     "record": "April 2026 fuel & voyage data",
     "with": [
      {
       "text": "Env. Compliance Officer",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 2/4",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "EMR-2026-121"
    },
    {
     "ref": "EMR-2026-122",
     "record": "April 2026 fuel & voyage data",
     "with": [
      {
       "text": "Env. Compliance Officer",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 2/4",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "EMR-2026-122"
    },
    {
     "ref": "EMR-2026-118",
     "record": "March 2026 — CII projected D",
     "with": [
      {
       "text": "QHSE Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 3/4",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "EMR-2026-118"
    },
    {
     "ref": "EMR-2026-115",
     "record": "Q1 2026 — EU MRV submission",
     "with": [
      {
       "text": "Env. Compliance Officer",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 4/4",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "EMR-2026-115"
    },
    {
     "ref": "MRB-2026-064",
     "record": "April ORB Part I & Garbage Record…",
     "with": [
      {
       "text": "Env. Compliance Officer",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 2/4",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "MRB-2026-064"
    },
    {
     "ref": "MRB-2026-061",
     "record": "March ORB Part I — corrections re…",
     "with": [
      {
       "text": "Env. Compliance Officer",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 4/4",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "MRB-2026-061"
    },
    {
     "ref": "TSK-2026-080",
     "record": "Update Shell & BP approval status…",
     "with": [
      {
       "text": "Vetting Coordinator",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 2/4",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "TSK-2026-080"
    },
    {
     "ref": "TSK-2026-081",
     "record": "Fire-safety focus briefing pack f…",
     "with": [
      {
       "text": "PSC Coordinator",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 3/4",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "TSK-2026-081"
    },
    {
     "ref": "TSK-2026-082",
     "record": "SEEMP Part III corrective plan — …",
     "with": [
      {
       "text": "QHSE Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 4/4",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "TSK-2026-082"
    },
    {
     "ref": "ESC-2026-017",
     "record": "Fleet-wide enclosed space campaig…",
     "with": [
      {
       "text": "Safety Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 2/4",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "ESC-2026-017"
    },
    {
     "ref": "ESC-2026-018",
     "record": "PSC detention risk — MV Crystal B…",
     "with": [
      {
       "text": "DPA",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 2/4",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "ESC-2026-018"
    },
    {
     "ref": "ESC-2026-019",
     "record": "MV Crystal Bay Singapore arrival …",
     "with": [
      {
       "text": "Safety Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 3/4",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "ESC-2026-019"
    },
    {
     "ref": "ESC-2026-021",
     "record": "Workload — support for Crystal Ba…",
     "with": [
      {
       "text": "Safety Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 2/4",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "ESC-2026-021"
    },
    {
     "ref": "ESC-2026-022",
     "record": "SLA breached — RA-010: Completene…",
     "with": [
      {
       "text": "Safety Superintendent",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 2/4",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "ESC-2026-022"
    },
    {
     "ref": "ESC-2026-023",
     "record": "SLA breached — DRL-2026-115: dril…",
     "with": [
      {
       "text": "Safety Superintendent",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 2/4",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "ESC-2026-023"
    },
    {
     "ref": "ESC-2026-024",
     "record": "BP responses at risk — Master roo…",
     "with": [
      {
       "text": "QHSE Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 2/4",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "ESC-2026-024"
    },
    {
     "ref": "ALC-2026-011",
     "record": "Allocate $5,000 to Q-PSC",
     "with": [
      {
       "text": "QHSE Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 2/2",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "ALC-2026-011"
    },
    {
     "ref": "BTU-2026-004",
     "record": "Top-up $10,000 → S-PPE",
     "with": [
      {
       "text": "DPA",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 2/2",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "BTU-2026-004"
    },
    {
     "ref": "BUD-2026-059",
     "record": "Enclosed space rescue training — …",
     "with": [
      {
       "text": "Safety Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 8/10",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "BUD-2026-059"
    },
    {
     "ref": "BUD-2026-056",
     "record": "Internal audit travel — Singapore",
     "with": [
      {
       "text": "QHSE Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 7/10",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "BUD-2026-056"
    },
    {
     "ref": "BUD-2026-054",
     "record": "EU MRV / IMO DCS verification fee…",
     "with": [
      {
       "text": "Env. Compliance Officer",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 7/10",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "BUD-2026-054"
    },
    {
     "ref": "BUD-2026-061",
     "record": "Portable gas detectors × 3",
     "with": [
      {
       "text": "Safety Superintendent",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 2/10",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "BUD-2026-061"
    },
    {
     "ref": "BUD-2026-060",
     "record": "PPE replenishment — fleet",
     "with": [
      {
       "text": "Safety Manager",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 3/10",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "BUD-2026-060"
    },
    {
     "ref": "CLM-2026-012",
     "record": "Galley fire extinguishers — emerg…",
     "with": [
      {
       "text": "Safety Superintendent",
       "badge": "purple"
      }
     ],
     "status": [
      {
       "text": "Step 2/7",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "CLM-2026-012"
    }
   ],
   [
    {
     "ref": "DRL-2026-119",
     "record": "Man Overboard drill",
     "waiting": [
      {
       "text": "Master",
       "badge": "gray"
      },
      {
       "text": "Acknowledge drill schedule",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "Simulate",
       "action": true
      },
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "DRL-2026-119"
    },
    {
     "ref": "DRL-2026-118",
     "record": "Fire drill",
     "waiting": [
      {
       "text": "Master",
       "badge": "gray"
      },
      {
       "text": "Conduct drill & submit report — photos, brief notes, observations, lessons learned",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "Simulate",
       "action": true
      },
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "DRL-2026-118"
    },
    {
     "ref": "DRL-2026-115",
     "record": "Enclosed Space Rescue drill",
     "waiting": [
      {
       "text": "Master",
       "badge": "gray"
      },
      {
       "text": "Conduct drill & submit report — photos, brief notes, observations, lessons learned",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "Simulate",
       "action": true
      },
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "DRL-2026-115"
    },
    {
     "ref": "TBT-2026-065",
     "record": "Enclosed space — atmosphere t…",
     "waiting": [
      {
       "text": "Master",
       "badge": "gray"
      },
      {
       "text": "Acknowledge schedule",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "Simulate",
       "action": true
      },
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "TBT-2026-065"
    },
    {
     "ref": "NCR-2026-048",
     "record": "PMS overdue items > 30 days o…",
     "waiting": [
      {
       "text": "NCR Owner",
       "badge": "gray"
      },
      {
       "text": "Root cause & corrective action plan",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "Simulate",
       "action": true
      },
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "NCR-2026-048"
    },
    {
     "ref": "AUD-2026-025",
     "record": "ISM + ISPS + MLC internal aud…",
     "waiting": [
      {
       "text": "Master",
       "badge": "gray"
      },
      {
       "text": "Acknowledge audit notice",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "Simulate",
       "action": true
      },
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "AUD-2026-025"
    },
    {
     "ref": "ESC-2026-020",
     "record": "Davit winch motor — no work o…",
     "waiting": [
      {
       "text": "Technical Superintendent",
       "badge": "gray"
      },
      {
       "text": "Acknowledge escalation",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "Simulate",
       "action": true
      },
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "ESC-2026-020"
    },
    {
     "ref": "FRL-2026-003",
     "record": "Q3 tranche — $212,500",
     "waiting": [
      {
       "text": "Finance",
       "badge": "gray"
      },
      {
       "text": "Release funds to QHSE cost centre",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "Simulate",
       "action": true
      },
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "FRL-2026-003"
    }
   ],
   []
  ],
  "s-tasks": [
   [
    {
     "task": "TSK-2026-085",
     "title": "Enclosed space focus inspection — MT Global Horizon",
     "related": "INSP-090",
     "by": "Safety Superintendent",
     "due": "28 May",
     "priority": [
      {
       "text": "High",
       "badge": "gold"
      }
     ],
     "status": [
      {
       "text": "Assigned",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "Acknowledge",
       "action": true
      }
     ],
     "id": "TSK-2026-085"
    }
   ],
   [
    {
     "task": "TSK-2026-088",
     "title": "File April PPE issue logs from MT Pacific Star",
     "to": "Safety Assistant",
     "due": "05 May",
     "priority": [
      {
       "text": "Normal",
       "badge": "blue"
      }
     ],
     "status": [
      {
       "text": "Assigned",
       "badge": "blue"
      }
     ],
     "action": "—",
     "id": "TSK-2026-088"
    }
   ]
  ],
  "s-incidents": [
   [
    {
     "id": "INC-2026-043",
     "date": "Apr 28",
     "vessel": "MV Sea Venture",
     "type": [
      {
       "text": "Injury",
       "badge": "gold"
      }
     ],
     "severity": [
      {
       "text": "Low",
       "badge": "blue"
      }
     ],
     "reportedBy": "Bosun",
     "description": "Finger caught in hatch cover cleat",
     "status": [
      {
       "text": "Step 2/8",
       "badge": "blue"
      },
      {
       "text": "Verify & classify severity · Fleet Safety Officer",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "Classify",
       "action": true
      }
     ]
    },
    {
     "id": "INC-2026-039",
     "date": "Apr 23",
     "vessel": "MT Global Horizon",
     "type": [
      {
       "text": "Equipment",
       "badge": "purple"
      }
     ],
     "severity": [
      {
       "text": "Low",
       "badge": "blue"
      }
     ],
     "reportedBy": "2nd Engineer",
     "description": "Lifeboat davit winch motor failure",
     "status": [
      {
       "text": "Step 4/8",
       "badge": "blue"
      },
      {
       "text": "Investigate · Safety Superintendent",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "Classify",
       "action": true
      }
     ]
    },
    {
     "id": "INC-2026-042",
     "date": "Apr 27",
     "vessel": "MV Crystal Bay",
     "type": [
      {
       "text": "Navigation",
       "badge": "red"
      }
     ],
     "severity": [
      {
       "text": "Serious",
       "badge": "red"
      }
     ],
     "reportedBy": "Master",
     "description": "Near collision during maneuvering in port",
     "status": [
      {
       "text": "Investigation (DPA)",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "Classified",
       "badge": "green"
      },
      {
       "text": "View",
       "action": true
      }
     ]
    },
    {
     "id": "INC-2026-041",
     "date": "Apr 26",
     "vessel": "MV Oceanic Pride",
     "type": [
      {
       "text": "Injury",
       "badge": "gold"
      }
     ],
     "severity": [
      {
       "text": "Medium",
       "badge": "gold"
      }
     ],
     "reportedBy": "C. Officer",
     "description": "Hand injury during mooring",
     "status": [
      {
       "text": "With Safety Manager",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "Classified",
       "badge": "green"
      },
      {
       "text": "View",
       "action": true
      }
     ]
    }
   ]
  ],
  "s-near-miss": [
   [
    {
     "id": "NM-2026-090",
     "date": "Apr 27",
     "vessel": "MV Sea Venture",
     "category": "Pilot transfer",
     "potential": [
      {
       "text": "Medium",
       "badge": "gold"
      }
     ],
     "reportedBy": "2nd Officer",
     "description": "Pilot ladder secured to stanchion only",
     "status": [
      {
       "text": "Step 3/7",
       "badge": "blue"
      },
      {
       "text": "Classify potential & trend · Fleet Safety Officer",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "Classify",
       "action": true
      }
     ]
    },
    {
     "id": "NM-2026-087",
     "date": "Apr 25",
     "vessel": "MV Crystal Bay",
     "category": "Lifting ops",
     "potential": [
      {
       "text": "Medium",
       "badge": "gold"
      }
     ],
     "reportedBy": "Bosun",
     "description": "Crane wire showing wear — near snap",
     "status": [
      {
       "text": "To classify",
       "badge": "gold"
      }
     ],
     "action": [
      {
       "text": "Classify",
       "action": true
      }
     ]
    },
    {
     "id": "NM-2026-089",
     "date": "Apr 27",
     "vessel": "MV Oceanic Pride",
     "category": "Fall from height",
     "potential": [
      {
       "text": "High",
       "badge": "red"
      }
     ],
     "reportedBy": "AB Seaman",
     "description": "Unsecured scaffolding during painting",
     "status": [
      {
       "text": "Step 4/7",
       "badge": "blue"
      },
      {
       "text": "Decide: investigate or close · Safety Manager",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "Classified",
       "badge": "green"
      },
      {
       "text": "View",
       "action": true
      }
     ]
    }
   ]
  ],
  "s-risk": [
   [
    {
     "id": [
      {
       "text": "RA-010"
      },
      {
       "text": "Step 3/7",
       "badge": "blue"
      },
      {
       "text": "Completeness check · Fleet Safety Officer",
       "muted": true
      }
     ],
     "vessel": "MV Sea Venture",
     "task": "Anchor windlass overhaul",
     "ls": "3 × 4",
     "score": [
      {
       "text": "High 12",
       "badge": "red"
      }
     ],
     "stage": [
      {
       "text": "Check overdue 2h",
       "badge": "red"
      }
     ],
     "action": [
      {
       "text": "Check",
       "action": true
      }
     ]
    },
    {
     "id": [
      {
       "text": "RA-006"
      },
      {
       "text": "Step 5/7",
       "badge": "blue"
      },
      {
       "text": "Approve (score ≥ 12) · Safety Manager",
       "muted": true
      }
     ],
     "vessel": "MV Crystal Bay",
     "task": "Working at height — painting",
     "ls": "3 × 4",
     "score": [
      {
       "text": "High 12",
       "badge": "red"
      }
     ],
     "stage": [
      {
       "text": "With Safety Manager",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "Passed",
       "badge": "green"
      },
      {
       "text": "View",
       "action": true
      }
     ]
    },
    {
     "id": "RA-007",
     "vessel": "MT Pacific Star",
     "task": "Cargo tank entry",
     "ls": "3 × 5",
     "score": [
      {
       "text": "High 15",
       "badge": "red"
      }
     ],
     "stage": [
      {
       "text": "With Safety Manager",
       "badge": "blue"
      }
     ],
     "action": [
      {
       "text": "Passed",
       "badge": "green"
      },
      {
       "text": "View",
       "action": true
      }
     ]
    }
   ]
  ],
  "s-ptw": [
   [
    {
     "permit": "PTW-CB-0412",
     "vessel": "MV Crystal Bay",
     "type": "Enclosed Space",
     "location": "No. 3 DB tank",
     "issuedBy": "C. Officer",
     "validUntil": "Apr 28 18:00",
     "gasLog": [
      {
       "text": "Missing",
       "badge": "red"
      }
     ],
     "status": [
      {
       "text": "Active",
       "badge": "brand"
      }
     ],
     "action": [
      {
       "text": "Audit",
       "action": true
      }
     ],
     "id": "PTW-CB-0412"
    },
    {
     "permit": "PTW-OP-0341",
     "vessel": "MV Oceanic Pride",
     "type": "Working Aloft",
     "location": "Foremast",
     "issuedBy": "C. Officer",
     "validUntil": "Apr 28 12:00",
     "gasLog": "N/A",
     "status": [
      {
       "text": "Overdue closure",
       "badge": "gold"
      }
     ],
     "action": [
      {
       "text": "Audit",
       "action": true
      }
     ],
     "id": "PTW-OP-0341"
    },
    {
     "permit": "PTW-GH-0197",
     "vessel": "MT Global Horizon",
     "type": "Hot Work",
     "location": "Pump room",
     "issuedBy": "C. Engineer",
     "validUntil": "Apr 28 17:00",
     "gasLog": [
      {
       "text": "Uploaded",
       "badge": "green"
      }
     ],
     "status": [
      {
       "text": "Active",
       "badge": "brand"
      }
     ],
     "action": [
      {
       "text": "Audit",
       "action": true
      }
     ],
     "id": "PTW-GH-0197"
    },
    {
     "permit": "PTW-PS-0288",
     "vessel": "MT Pacific Star",
     "type": "Enclosed Space",
     "location": "Cargo tank 2P",
     "issuedBy": "C. Officer",
     "validUntil": "Apr 27 16:00",
     "gasLog": [
      {
       "text": "Uploaded",
       "badge": "green"
      }
     ],
     "status": [
      {
       "text": "Closed",
       "badge": "green"
      }
     ],
     "action": [
      {
       "text": "Submitted",
       "badge": "blue"
      },
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "PTW-PS-0288"
    }
   ]
  ],
  "s-drills": [
   [
    {
     "ref": "DRL-2026-119",
     "type": "Drill",
     "vessel": "MV Crystal Bay",
     "activity": "Man Overboard drill",
     "planned": "2026-04-30",
     "by": "Fleet Safety Officer",
     "step": [
      {
       "text": "Acknowledge drill schedule",
       "badge": "gold"
      }
     ],
     "with": "Master",
     "photos": "—",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "DRL-2026-119"
    },
    {
     "ref": "DRL-2026-118",
     "type": "Drill",
     "vessel": "MV Oceanic Pride",
     "activity": "Fire drill",
     "planned": "2026-04-29",
     "by": "Fleet Safety Officer",
     "step": [
      {
       "text": "Conduct drill & submit report",
       "badge": "gold"
      }
     ],
     "with": "Master",
     "photos": "—",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "DRL-2026-118"
    },
    {
     "ref": "DRL-2026-115",
     "type": "Drill",
     "vessel": "MT Global Horizon",
     "activity": "Enclosed Space Rescue drill",
     "planned": "2026-02-22",
     "by": "Safety Superintendent",
     "step": [
      {
       "text": "Conduct drill & submit report",
       "badge": "gold"
      },
      {
       "text": "Overdue",
       "badge": "red"
      }
     ],
     "with": "Master",
     "photos": "—",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "DRL-2026-115"
    },
    {
     "ref": "DRL-2026-116",
     "type": "Drill",
     "vessel": "MT Pacific Star",
     "activity": "Fire & Abandon Ship drill",
     "planned": "2026-04-25",
     "by": "Fleet Safety Officer",
     "step": [
      {
       "text": "Evaluate drill report",
       "badge": "brand"
      }
     ],
     "with": "Fleet Safety Officer",
     "photos": "4",
     "action": [
      {
       "text": "Act",
       "action": true
      }
     ],
     "id": "DRL-2026-116"
    },
    {
     "ref": "DRL-2026-117",
     "type": "Drill",
     "vessel": "MV Oceanic Pride",
     "activity": "Man Overboard drill",
     "planned": "2026-04-22",
     "by": "Fleet Safety Officer",
     "step": [
      {
       "text": "Order repeat drill",
       "badge": "blue"
      }
     ],
     "with": "Safety Manager",
     "photos": "2",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "DRL-2026-117"
    },
    {
     "ref": "DRL-2026-113",
     "type": "Drill",
     "vessel": "MV Sea Venture",
     "activity": "Fire & Abandon Ship drill",
     "planned": "2026-04-24",
     "by": "Fleet Safety Officer",
     "step": [
      {
       "text": "Update drill register & next due date",
       "badge": "blue"
      }
     ],
     "with": "Safety Assistant",
     "photos": "3",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "DRL-2026-113"
    }
   ]
  ],
  "s-capa": [
   [
    {
     "capa": "CAPA-2026-017",
     "source": "undefined",
     "vessel": "MT Pacific Star",
     "rootCause": "",
     "action": "Monthly gas detector calibration ch…",
     "owner": "Chief Officer",
     "due": "—",
     "status": [
      {
       "text": "Step 5/6",
       "badge": "blue"
      },
      {
       "text": "Close CAPA · Safety Manager",
       "muted": true
      }
     ],
     "id": "CAPA-2026-017"
    },
    {
     "capa": "CAPA-2026-019",
     "source": "INC-036",
     "vessel": "MV Sea Venture",
     "rootCause": "Snap-back zones unmarked",
     "action": "Paint zones, mooring toolbox talk",
     "owner": "Master",
     "due": "Apr 30",
     "status": [
      {
       "text": "Verify evidence",
       "action": true
      }
     ],
     "id": "CAPA-2026-019"
    },
    {
     "capa": "CAPA-2026-022",
     "source": "NCR-048",
     "vessel": "MV Crystal Bay",
     "rootCause": "Resource shortage",
     "action": "Additional engineer for dry-dock prep",
     "owner": "Technical Supt.",
     "due": "May 25",
     "status": [
      {
       "text": "Verify evidence",
       "action": true
      }
     ],
     "id": "CAPA-2026-022"
    },
    {
     "capa": "CAPA-2026-020",
     "source": "NCR-046",
     "vessel": "MV Crystal Bay",
     "rootCause": "Inspection schedule gap",
     "action": "Monthly safety equipment checklist",
     "owner": "C. Officer",
     "due": "Apr 28",
     "status": [
      {
       "text": "Overdue — no evidence",
       "badge": "red"
      }
     ],
     "id": "CAPA-2026-020"
    },
    {
     "capa": "CAPA-2026-021",
     "source": "INC-042",
     "vessel": "MV Crystal Bay",
     "rootCause": "Bridge team fatigue",
     "action": "Rest hour review",
     "owner": "Safety Manager",
     "due": "May 20",
     "status": [
      {
       "text": "In Progress",
       "badge": "teal"
      }
     ],
     "id": "CAPA-2026-021"
    }
   ]
  ],
  "s-inspections": [
   [
    {
     "id": "INSP-090",
     "vessel": "MT Global Horizon",
     "type": "Enclosed Space Focus",
     "inspector": "Ahmad Hassan (you)",
     "date": "May 28",
     "port": "Jebel Ali",
     "findings": "—",
     "major": "—",
     "status": [
      {
       "text": "Step 2/6",
       "badge": "blue"
      },
      {
       "text": "Conduct on-board inspection · Fleet Safety Officer",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "Start report",
       "action": true
      }
     ]
    },
    {
     "id": "INSP-086",
     "vessel": "MT Global Horizon",
     "type": "Quarterly Safety",
     "inspector": "Ahmad Hassan (you)",
     "date": "Mar 30",
     "port": "Fujairah",
     "findings": "2",
     "major": "0",
     "status": [
      {
       "text": "Step 5/6",
       "badge": "blue"
      },
      {
       "text": "Approve inspection report · Safety Manager",
       "muted": true
      }
     ],
     "action": [
      {
       "text": "View",
       "action": true
      }
     ]
    }
   ]
  ],
  "s-investigations": [
   [
    {
     "ref": "INV-2026-012",
     "incident": "INC-2026-036",
     "vessel": "MV Sea Venture",
     "method": "5-Why",
     "rootCause": "Snap-back zone not marked on poop deck",
     "submitted": "Apr 25",
     "status": [
      {
       "text": "With Safety Manager",
       "badge": "gold"
      }
     ],
     "id": "INV-2026-012"
    },
    {
     "ref": "—",
     "incident": "INC-2026-039",
     "vessel": "MT Global Horizon",
     "method": "RCA",
     "rootCause": "—",
     "submitted": "—",
     "status": [
      {
       "text": "Assigned — due May 07",
       "badge": "brand"
      }
     ],
     "id": "—"
    }
   ]
  ],
  "s-observations": [
   [
    {
     "id": "OBS-312",
     "date": "Apr 27",
     "vessel": "MV Oceanic Pride",
     "category": "PPE",
     "type": [
      {
       "text": "Unsafe",
       "badge": "red"
      }
     ],
     "observer": "Vessel Safety Officer",
     "description": "No hard hat in cargo area",
     "actionTaken": "Corrected, toolbox talk"
    },
    {
     "id": "OBS-311",
     "date": "Apr 26",
     "vessel": "MT Pacific Star",
     "category": "Housekeeping",
     "type": [
      {
       "text": "Safe",
       "badge": "green"
      }
     ],
     "observer": "C. Officer",
     "description": "Excellent engine room cleanliness",
     "actionTaken": "Positive feedback"
    }
   ]
  ],
  "s-equipment": [
   [
    {
     "equipment": "Fire Extinguisher (Galley)",
     "type": "FFA",
     "vessel": "MV Crystal Bay",
     "qty": "2",
     "lastService": "Apr 2025",
     "nextService": "Apr 2026",
     "status": [
      {
       "text": "Overdue",
       "badge": "red"
      }
     ],
     "action": [
      {
       "text": "Detainable — with Technical",
       "badge": "red"
      }
     ],
     "id": "Fire Extinguisher (Galley)"
    },
    {
     "equipment": "Lifeboat davit winch",
     "type": "LSA",
     "vessel": "MT Global Horizon",
     "qty": "1",
     "lastService": "Jan 2026",
     "nextService": "Jan 2027",
     "status": [
      {
       "text": "Defect",
       "badge": "gold"
      }
     ],
     "action": [
      {
       "text": "Chase Technical",
       "action": true
      }
     ],
     "id": "Lifeboat davit winch"
    },
    {
     "equipment": "SCBA sets",
     "type": "FFA",
     "vessel": "MT Pacific Star",
     "qty": "6",
     "lastService": "Mar 2026",
     "nextService": "Mar 2027",
     "status": [
      {
       "text": "Serviceable",
       "badge": "green"
      }
     ],
     "action": "—",
     "id": "SCBA sets"
    }
   ]
  ],
  "s-training": [
   [
    {
     "ref": "TBT-2026-065",
     "type": "Toolbox Talk",
     "vessel": "MT Global Horizon",
     "activity": "Enclosed space — atmosphere testing",
     "planned": "2026-04-30",
     "by": "Fleet Safety Officer",
     "step": [
      {
       "text": "Acknowledge schedule",
       "badge": "gold"
      }
     ],
     "with": "Master",
     "photos": "—",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "TBT-2026-065"
    },
    {
     "ref": "TBT-2026-064",
     "type": "Toolbox Talk",
     "vessel": "MV Crystal Bay",
     "activity": "Galley fire extinguishers — use & checks",
     "planned": "2026-04-26",
     "by": "Safety Superintendent",
     "step": [
      {
       "text": "Review report",
       "badge": "brand"
      }
     ],
     "with": "Fleet Safety Officer",
     "photos": "3",
     "action": [
      {
       "text": "Act",
       "action": true
      }
     ],
     "id": "TBT-2026-064"
    },
    {
     "ref": "TBT-2026-063",
     "type": "Toolbox Talk",
     "vessel": "MV Sea Venture",
     "activity": "Mooring snap-back zones",
     "planned": "2026-04-22",
     "by": "Fleet Safety Officer",
     "step": [
      {
       "text": "Update crew training records",
       "badge": "blue"
      }
     ],
     "with": "Safety Assistant",
     "photos": "1",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "TBT-2026-063"
    }
   ],
   [
    {
     "ref": "TBT-2026-065",
     "vessel": "MT Global Horizon",
     "topic": "Enclosed space — atmosphere testing",
     "type": "Campaign briefing",
     "date": "28 Apr",
     "by": "Fleet Safety Officer",
     "attendees": "—",
     "status": [
      {
       "text": "Step 3/6",
       "badge": "blue"
      },
      {
       "text": "Acknowledge schedule · Master",
       "muted": true
      }
     ],
     "id": "TBT-2026-065"
    },
    {
     "ref": "TBT-2026-064",
     "vessel": "MV Crystal Bay",
     "topic": "Galley fire extinguishers — use & checks",
     "type": "Toolbox talk",
     "date": "2026-04-26",
     "by": "Safety Superintendent",
     "attendees": "—",
     "status": [
      {
       "text": "Step 5/6",
       "badge": "blue"
      },
      {
       "text": "Review report · Fleet Safety Officer",
       "muted": true
      }
     ],
     "id": "TBT-2026-064"
    },
    {
     "ref": "TBT-2026-063",
     "vessel": "MV Sea Venture",
     "topic": "Mooring snap-back zones",
     "type": "Toolbox talk",
     "date": "2026-04-22",
     "by": "Fleet Safety Officer",
     "attendees": "—",
     "status": [
      {
       "text": "Step 6/6",
       "badge": "blue"
      },
      {
       "text": "Update crew training records · Safety Assistant",
       "muted": true
      }
     ],
     "id": "TBT-2026-063"
    },
    {
     "ref": "TBT-2026-062",
     "vessel": "MT Pacific Star",
     "topic": "Enclosed space entry",
     "type": "Onboard training",
     "date": "Apr 19",
     "by": "Vessel Safety Officer",
     "attendees": "18",
     "status": [
      {
       "text": "Closed",
       "badge": "green"
      }
     ],
     "id": "TBT-2026-062"
    }
   ]
  ],
  "s-meetings": [
   [
    {
     "ref": "MTG-2026-020",
     "type": "Safety Meeting",
     "vessel": "MV Crystal Bay",
     "activity": "Safety committee — April",
     "planned": "2026-04-25",
     "by": "Vessel-initiated",
     "step": [
      {
       "text": "Review minutes; raise CAPA for safety actions",
       "badge": "brand"
      }
     ],
     "with": "Fleet Safety Officer",
     "photos": "1",
     "action": [
      {
       "text": "Act",
       "action": true
      }
     ],
     "id": "MTG-2026-020"
    },
    {
     "ref": "MTG-2026-019",
     "type": "Safety Meeting",
     "vessel": "MV Oceanic Pride",
     "activity": "Safety committee — April",
     "planned": "2026-04-20",
     "by": "Vessel-initiated",
     "step": [
      {
       "text": "File minutes & track actions",
       "badge": "blue"
      }
     ],
     "with": "Safety Assistant",
     "photos": "1",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "MTG-2026-019"
    }
   ],
   [
    {
     "ref": "MTG-2026-020",
     "vessel": "MV Crystal Bay",
     "date": "2026-04-25",
     "chair": "Master",
     "attendees": "—",
     "actions": "",
     "status": [
      {
       "text": "Step 2/3",
       "badge": "blue"
      },
      {
       "text": "Review minutes; raise CAPA for sa… · Fleet Safety Officer",
       "muted": true
      }
     ],
     "id": "MTG-2026-020"
    },
    {
     "ref": "MTG-2026-019",
     "vessel": "MV Oceanic Pride",
     "date": "2026-04-20",
     "chair": "Master",
     "attendees": "—",
     "actions": "",
     "status": [
      {
       "text": "Step 3/3",
       "badge": "blue"
      },
      {
       "text": "File minutes & track actions · Safety Assistant",
       "muted": true
      }
     ],
     "id": "MTG-2026-019"
    },
    {
     "ref": "MTG-2026-018",
     "vessel": "MT Pacific Star",
     "date": "Apr 18",
     "chair": "Master",
     "attendees": "15",
     "actions": "2",
     "status": [
      {
       "text": "Closed",
       "badge": "green"
      }
     ],
     "id": "MTG-2026-018"
    }
   ]
  ],
  "s-ppe": [
   [
    {
     "ref": "PPE-2026-140",
     "vessel": "MV Sea Venture",
     "crew": "R. Dela Cruz",
     "rank": "AB",
     "item": "Full-body harness",
     "qty": "1",
     "date": "Apr 21",
     "status": [
      {
       "text": "Issued",
       "badge": "green"
      }
     ],
     "id": "PPE-2026-140"
    }
   ]
  ],
  "s-bulletins": [
   [
    {
     "ref": "SB-2026-015",
     "type": [
      {
       "text": "Lessons Learned",
       "badge": "blue"
      }
     ],
     "title": "Pilot ladder securing",
     "issued": "—",
     "vessels": "All",
     "acknowledged": "—",
     "status": [
      {
       "text": "Step 2/6",
       "badge": "blue"
      },
      {
       "text": "Approve & issue · Safety Manager",
       "muted": true
      }
     ],
     "id": "SB-2026-015"
    },
    {
     "ref": "SB-2026-014",
     "type": [
      {
       "text": "Safety Alert",
       "badge": "red"
      }
     ],
     "title": "Enclosed space — atmosphere testing",
     "issued": "Apr 27",
     "vessels": "All",
     "acknowledged": "3 / 5",
     "status": [
      {
       "text": "Step 5/6",
       "badge": "blue"
      },
      {
       "text": "Chase non-acknowledgement · Safety Assistant",
       "muted": true
      }
     ],
     "id": "SB-2026-014"
    }
   ]
  ],
  "s-ncr": [
   [
    {
     "ref": "NCRR-2026-008",
     "vessel": "MV Crystal Bay",
     "ism": "§8 Emergency preparedness",
     "source": "PTW audit",
     "evidence": "Enclosed space entry with no gas log — 2nd time in 30 days",
     "proposed": [
      {
       "text": "Major NC",
       "badge": "red"
      }
     ],
     "status": [
      {
       "text": "Step 2/2",
       "badge": "blue"
      },
      {
       "text": "Decide: Raise NCR / Record as obs… · QHSE Manager",
       "muted": true
      }
     ],
     "id": "NCRR-2026-008"
    }
   ]
  ],
  "s-spend": [
   [
    {
     "line": "S-LSA",
     "description": "LSA / FFA equipment & servicing",
     "holder": "Safety Manager",
     "plan": "$150,000",
     "allocated": "$105,000",
     "committed": "$37,000",
     "spent": "$61,000",
     "available": [
      {
       "text": "$7,000",
       "color": "green"
      }
     ],
     "used": [
      {
       "text": "93%",
       "muted": true
      },
      {
       "bar": 93,
       "tone": "red"
      }
     ],
     "action": [
      {
       "text": "History",
       "action": true
      }
     ],
     "id": "S-LSA"
    },
    {
     "line": "S-PPE",
     "description": "PPE & consumables",
     "holder": "Safety Manager",
     "plan": "$70,000",
     "allocated": "$35,000",
     "committed": "$4,000",
     "spent": "$24,620",
     "available": [
      {
       "text": "$6,380",
       "color": "green"
      }
     ],
     "used": [
      {
       "text": "82%",
       "muted": true
      },
      {
       "bar": 82,
       "tone": "green"
      }
     ],
     "action": [
      {
       "text": "History",
       "action": true
      }
     ],
     "id": "S-PPE"
    },
    {
     "line": "S-TRN",
     "description": "Safety training & drills",
     "holder": "Safety Manager",
     "plan": "$90,000",
     "allocated": "$50,000",
     "committed": "$6,000",
     "spent": "$38,000",
     "available": [
      {
       "text": "$6,000",
       "color": "green"
      }
     ],
     "used": [
      {
       "text": "88%",
       "muted": true
      },
      {
       "bar": 88,
       "tone": "red"
      }
     ],
     "action": [
      {
       "text": "History",
       "action": true
      }
     ],
     "id": "S-TRN"
    },
    {
     "line": "S-INS",
     "description": "Inspections & audit travel",
     "holder": "Safety Manager",
     "plan": "$50,000",
     "allocated": "$25,000",
     "committed": "$0",
     "spent": "$21,000",
     "available": [
      {
       "text": "$4,000",
       "color": "red"
      }
     ],
     "used": [
      {
       "text": "84%",
       "muted": true
      },
      {
       "bar": 84,
       "tone": "green"
      }
     ],
     "action": [
      {
       "text": "History",
       "action": true
      }
     ],
     "id": "S-INS"
    },
    {
     "line": "S-EMG",
     "description": "Emergency response & contingency",
     "holder": "Safety Manager",
     "plan": "$50,000",
     "allocated": "$20,000",
     "committed": "$0",
     "spent": "$15,000",
     "available": [
      {
       "text": "$5,000",
       "color": "green"
      }
     ],
     "used": [
      {
       "text": "75%",
       "muted": true
      },
      {
       "bar": 75,
       "tone": "green"
      }
     ],
     "action": [
      {
       "text": "History",
       "action": true
      }
     ],
     "id": "S-EMG"
    }
   ],
   [
    {
     "ref": "BUD-2026-055",
     "item": "Liferaft 25p × 2 — replacement",
     "line": "S-LSA",
     "vessel": "MV Crystal Bay",
     "amount": "$28,000",
     "by": "Fleet Safety Officer",
     "status": [
      {
       "text": "Confirm receipt, upload invoice & prepare payment voucher",
       "badge": "brand"
      },
      {
       "text": "PO-2026-455"
      }
     ],
     "with": "Fleet Safety Officer",
     "action": [
      {
       "text": "Act",
       "action": true
      },
      {
       "text": "3",
       "action": true
      }
     ],
     "id": "BUD-2026-055"
    },
    {
     "ref": "BUD-2026-057",
     "item": "Fire extinguisher annual service — fl…",
     "line": "S-LSA",
     "vessel": "All",
     "amount": "$9,000",
     "by": "Fleet Safety Officer",
     "status": [
      {
       "text": "Confirm receipt, upload invoice & prepare payment voucher",
       "badge": "brand"
      },
      {
       "text": "PO-2026-457"
      }
     ],
     "with": "Fleet Safety Officer",
     "action": [
      {
       "text": "Act",
       "action": true
      },
      {
       "text": "1",
       "action": true
      }
     ],
     "id": "BUD-2026-057"
    },
    {
     "ref": "BUD-2026-058",
     "item": "Coveralls & chemical gloves",
     "line": "S-PPE",
     "vessel": "MT Pacific Star",
     "amount": "$4,000",
     "by": "Fleet Safety Officer",
     "status": [
      {
       "text": "Confirm receipt, upload invoice & prepare payment voucher",
       "badge": "brand"
      },
      {
       "text": "PO-2026-458"
      }
     ],
     "with": "Fleet Safety Officer",
     "action": [
      {
       "text": "Act",
       "action": true
      },
      {
       "text": "1",
       "action": true
      }
     ],
     "id": "BUD-2026-058"
    },
    {
     "ref": "BUD-2026-061",
     "item": "Portable gas detectors × 3",
     "line": "S-LSA",
     "vessel": "MV Oceanic Pride",
     "amount": "$3,900",
     "by": "Fleet Safety Officer",
     "status": [
      {
       "text": "Approve ≤ $5,000",
       "badge": "blue"
      }
     ],
     "with": "Safety Superintendent",
     "action": [
      {
       "text": "2",
       "action": true
      }
     ],
     "id": "BUD-2026-061"
    },
    {
     "ref": "BUD-2026-060",
     "item": "PPE replenishment — fleet",
     "line": "S-PPE",
     "vessel": "MV Sea Venture",
     "amount": "$6,800",
     "by": "Fleet Safety Officer",
     "status": [
      {
       "text": "Approve ≤ $15,000",
       "badge": "blue"
      }
     ],
     "with": "Safety Manager",
     "action": [
      {
       "text": "1",
       "action": true
      }
     ],
     "id": "BUD-2026-060"
    },
    {
     "ref": "CLM-2026-012",
     "item": [
      {
       "text": "Claim",
       "badge": "gold"
      },
      {
       "text": "Galley fire extinguishers — emergency…"
      }
     ],
     "line": "S-LSA",
     "vessel": "MV Crystal Bay",
     "amount": "$2,400",
     "by": "Fleet Safety Officer",
     "status": [
      {
       "text": "Approve claim ≤ $5,000",
       "badge": "blue"
      },
      {
       "text": "PV-2026-200"
      }
     ],
     "with": "Safety Superintendent",
     "action": [
      {
       "text": "2",
       "action": true
      }
     ],
     "id": "CLM-2026-012"
    }
   ]
  ],
  "s-escalation": [
   [],
   [
    {
     "ref": "ESC-2026-020",
     "to": "Technical Superintendent",
     "subject": "Davit winch motor — no work order after 48h",
     "related": "INC-2026-039",
     "priority": [
      {
       "text": "High",
       "badge": "gold"
      }
     ],
     "status": [
      {
       "text": "Escalated",
       "badge": "purple"
      }
     ],
     "with": "Technical Superintendent",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "ESC-2026-020"
    },
    {
     "ref": "ESC-2026-022",
     "to": "Safety Superintendent",
     "subject": "SLA breached — RA-010: Completeness check (24…",
     "related": "RA-010",
     "priority": [
      {
       "text": "High",
       "badge": "gold"
      }
     ],
     "status": [
      {
       "text": "Escalated",
       "badge": "purple"
      }
     ],
     "with": "Safety Superintendent",
     "action": [
      {
       "text": "View",
       "action": true
      }
     ],
     "id": "ESC-2026-022"
    }
   ]
  ]
 },
 "workflowLive": {
  "WF-INC": [
   {
    "ref": "INC-2026-042",
    "vessel": "MV Crystal Bay",
    "subject": "Near collision in port",
    "step": [
     {
      "text": "Step 4 · Investigate",
      "badge": "blue"
     }
    ],
    "waiting": "Lead investigator (appointed)",
    "sla": [
     {
      "text": "26d left",
      "badge": "green"
     }
    ],
    "progress": [
     {
      "bar": 43,
      "tone": "green"
     }
    ],
    "id": "INC-2026-042"
   },
   {
    "ref": "INC-2026-041",
    "vessel": "MV Oceanic Pride",
    "subject": "Hand injury during mooring",
    "step": [
     {
      "text": "Step 3 · Confirm class",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Manager",
    "sla": [
     {
      "text": "4h overdue",
      "badge": "red"
     }
    ],
    "progress": [
     {
      "bar": 29,
      "tone": "red"
     }
    ],
    "id": "INC-2026-041"
   },
   {
    "ref": "INC-2026-039",
    "vessel": "MT Global Horizon",
    "subject": "Davit winch motor failure",
    "step": [
     {
      "text": "Step 2 · Verify & classify severity",
      "badge": "brand"
     }
    ],
    "waiting": [
     {
      "text": "Fleet Safety Officer"
     },
     {
      "text": "You",
      "badge": "brand"
     }
    ],
    "sla": [
     {
      "text": "2h left",
      "badge": "green"
     }
    ],
    "progress": [
     {
      "bar": 14,
      "tone": "green"
     }
    ],
    "id": "INC-2026-039"
   },
   {
    "ref": "INC-2026-036",
    "vessel": "MV Sea Venture",
    "subject": "Mooring snap-back",
    "step": [
     {
      "text": "Step 5 · Approve investigation report",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Manager",
    "sla": [
     {
      "text": "3d left",
      "badge": "green"
     }
    ],
    "progress": [
     {
      "bar": 57,
      "tone": "green"
     }
    ],
    "id": "INC-2026-036"
   },
   {
    "ref": "INC-2026-033",
    "vessel": "MT Pacific Star",
    "subject": "Engine room flooding (minor)",
    "step": [
     {
      "text": "Step 7 · Verify CAPA evidence",
      "badge": "brand"
     }
    ],
    "waiting": [
     {
      "text": "Fleet Safety Officer"
     },
     {
      "text": "You",
      "badge": "brand"
     }
    ],
    "sla": [
     {
      "text": "5d left",
      "badge": "green"
     }
    ],
    "progress": [
     {
      "bar": 86,
      "tone": "green"
     }
    ],
    "id": "INC-2026-033"
   }
  ],
  "WF-NM": [
   {
    "ref": "NM-2026-089",
    "vessel": "MV Oceanic Pride",
    "subject": "Unsecured scaffolding",
    "step": [
     {
      "text": "Step 4 · Decide: investigate or close",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Manager",
    "sla": [
     {
      "text": "1d left",
      "badge": "green"
     }
    ],
    "progress": [
     {
      "bar": 50,
      "tone": "green"
     }
    ],
    "id": "NM-2026-089"
   },
   {
    "ref": "NM-2026-088",
    "vessel": "MT Pacific Star",
    "subject": "Enclosed space entry without gas test",
    "step": [
     {
      "text": "Step 4 · Decide: investigate or close",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Manager",
    "sla": [
     {
      "text": "6h overdue",
      "badge": "red"
     }
    ],
    "progress": [
     {
      "bar": 50,
      "tone": "red"
     }
    ],
    "id": "NM-2026-088"
   },
   {
    "ref": "NM-2026-090",
    "vessel": "MV Sea Venture",
    "subject": "Pilot ladder securing",
    "step": [
     {
      "text": "Step 3 · Classify potential & trend",
      "badge": "brand"
     }
    ],
    "waiting": [
     {
      "text": "Fleet Safety Officer"
     },
     {
      "text": "You",
      "badge": "brand"
     }
    ],
    "sla": [
     {
      "text": "1d left",
      "badge": "green"
     }
    ],
    "progress": [
     {
      "bar": 33,
      "tone": "green"
     }
    ],
    "id": "NM-2026-090"
   }
  ],
  "WF-RA": [
   {
    "ref": "RA-006",
    "vessel": "MV Crystal Bay",
    "subject": "Working at height — painting",
    "step": [
     {
      "text": "Step 5 · Approve",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Manager",
    "sla": [
     {
      "text": "1d left",
      "badge": "green"
     }
    ],
    "progress": [
     {
      "bar": 67,
      "tone": "green"
     }
    ],
    "id": "RA-006"
   },
   {
    "ref": "RA-007",
    "vessel": "MT Pacific Star",
    "subject": "Cargo tank entry",
    "step": [
     {
      "text": "Step 5 · Approve",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Manager",
    "sla": [
     {
      "text": "2d left",
      "badge": "green"
     }
    ],
    "progress": [
     {
      "bar": 67,
      "tone": "green"
     }
    ],
    "id": "RA-007"
   },
   {
    "ref": "RA-010",
    "vessel": "MV Sea Venture",
    "subject": "Anchor windlass overhaul",
    "step": [
     {
      "text": "Step 3 · Completeness check",
      "badge": "brand"
     }
    ],
    "waiting": [
     {
      "text": "Fleet Safety Officer"
     },
     {
      "text": "You",
      "badge": "brand"
     }
    ],
    "sla": [
     {
      "text": "2h overdue",
      "badge": "red"
     }
    ],
    "progress": [
     {
      "bar": 33,
      "tone": "red"
     }
    ],
    "id": "RA-010"
   },
   {
    "ref": "RA-008",
    "vessel": "MT Global Horizon",
    "subject": "Hot work — pump room",
    "step": [
     {
      "text": "Step 5 · Approve",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Manager",
    "sla": [
     {
      "text": "2d left",
      "badge": "green"
     }
    ],
    "progress": [
     {
      "bar": 67,
      "tone": "green"
     }
    ],
    "id": "RA-008"
   }
  ],
  "WF-INSP": [
   {
    "ref": "INSP-091",
    "vessel": "MV Crystal Bay",
    "subject": "Pre-PSC safety readiness",
    "step": [
     {
      "text": "Step 2 · Conduct on-board inspection",
      "badge": "blue"
     }
    ],
    "waiting": "Inspector (appointed)",
    "sla": [
     {
      "text": "3d left",
      "badge": "green"
     }
    ],
    "progress": [
     {
      "bar": 20,
      "tone": "green"
     }
    ],
    "id": "INSP-091"
   },
   {
    "ref": "INSP-086",
    "vessel": "MT Global Horizon",
    "subject": "Quarterly safety",
    "step": [
     {
      "text": "Step 5 · Approve inspection report",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Manager",
    "sla": [
     {
      "text": "8d overdue",
      "badge": "red"
     }
    ],
    "progress": [
     {
      "bar": 80,
      "tone": "red"
     }
    ],
    "id": "INSP-086"
   },
   {
    "ref": "INSP-088",
    "vessel": "MV Oceanic Pride",
    "subject": "DPA visit (joint)",
    "step": [
     {
      "text": "Step 4 · Respond to findings",
      "badge": "blue"
     }
    ],
    "waiting": "Master",
    "sla": [
     {
      "text": "6d left",
      "badge": "green"
     }
    ],
    "progress": [
     {
      "bar": 60,
      "tone": "green"
     }
    ],
    "id": "INSP-088"
   }
  ],
  "WF-CAPA": [
   {
    "ref": "CAPA-2026-021",
    "vessel": "MV Crystal Bay",
    "subject": "Bridge fatigue — rest hours",
    "step": [
     {
      "text": "Step 2 · Carry out action",
      "badge": "blue"
     }
    ],
    "waiting": "CAPA Owner",
    "sla": [
     {
      "text": "22d left",
      "badge": "green"
     }
    ],
    "progress": [
     {
      "bar": 20,
      "tone": "green"
     }
    ],
    "id": "CAPA-2026-021"
   },
   {
    "ref": "CAPA-2026-020",
    "vessel": "MV Crystal Bay",
    "subject": "Monthly equipment checklist",
    "step": [
     {
      "text": "Step 3 · Upload evidence",
      "badge": "blue"
     }
    ],
    "waiting": "CAPA Owner",
    "sla": [
     {
      "text": "0d overdue",
      "badge": "red"
     }
    ],
    "progress": [
     {
      "bar": 40,
      "tone": "red"
     }
    ],
    "id": "CAPA-2026-020"
   },
   {
    "ref": "CAPA-2026-019",
    "vessel": "MV Sea Venture",
    "subject": "Snap-back zone marking",
    "step": [
     {
      "text": "Step 4 · Verify evidence",
      "badge": "brand"
     }
    ],
    "waiting": [
     {
      "text": "Fleet Safety Officer"
     },
     {
      "text": "You",
      "badge": "brand"
     }
    ],
    "sla": [
     {
      "text": "5d left",
      "badge": "green"
     }
    ],
    "progress": [
     {
      "bar": 60,
      "tone": "green"
     }
    ],
    "id": "CAPA-2026-019"
   },
   {
    "ref": "CAPA-2026-017",
    "vessel": "MT Pacific Star",
    "subject": "Gas detector calibration",
    "step": [
     {
      "text": "Step 5 · Close CAPA",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Manager",
    "sla": [
     {
      "text": "2d left",
      "badge": "green"
     }
    ],
    "progress": [
     {
      "bar": 80,
      "tone": "green"
     }
    ],
    "id": "CAPA-2026-017"
   }
  ],
  "WF-PTW": [
   {
    "ref": "PTW-CB-0412",
    "vessel": "MV Crystal Bay",
    "subject": "Enclosed space — No.3 DB tank",
    "step": [
     {
      "text": "Step 3 · Upload gas log / isolation record",
      "badge": "blue"
     }
    ],
    "waiting": "Vessel Safety Officer",
    "sla": [
     {
      "text": "1h overdue",
      "badge": "red"
     }
    ],
    "progress": [
     {
      "bar": 40,
      "tone": "red"
     }
    ],
    "id": "PTW-CB-0412"
   },
   {
    "ref": "PTW-OP-0341",
    "vessel": "MV Oceanic Pride",
    "subject": "Work aloft — foremast",
    "step": [
     {
      "text": "Step 4 · Close permit on completion",
      "badge": "blue"
     }
    ],
    "waiting": "Master",
    "sla": [
     {
      "text": "4h overdue",
      "badge": "red"
     }
    ],
    "progress": [
     {
      "bar": 60,
      "tone": "red"
     }
    ],
    "id": "PTW-OP-0341"
   },
   {
    "ref": "PTW-GH-0197",
    "vessel": "MT Global Horizon",
    "subject": "Hot work — pump room",
    "step": [
     {
      "text": "Step 5 · Audit permit",
      "badge": "brand"
     }
    ],
    "waiting": [
     {
      "text": "Fleet Safety Officer"
     },
     {
      "text": "You",
      "badge": "brand"
     }
    ],
    "sla": [
     {
      "text": "2d left",
      "badge": "green"
     }
    ],
    "progress": [
     {
      "bar": 80,
      "tone": "green"
     }
    ],
    "id": "PTW-GH-0197"
   }
  ],
  "WF-DRILL": [],
  "WF-TBT": [],
  "WF-MTG": [],
  "WF-EQ": [
   {
    "ref": "EQ-2026-057",
    "vessel": "MV Crystal Bay",
    "subject": "Galley extinguishers expired",
    "step": [
     {
      "text": "Step 4 · Repair or replace",
      "badge": "blue"
     }
    ],
    "waiting": "Technical Superintendent",
    "sla": [
     {
      "text": "1d overdue",
      "badge": "red"
     }
    ],
    "progress": [
     {
      "bar": 75,
      "tone": "red"
     }
    ],
    "id": "EQ-2026-057"
   },
   {
    "ref": "EQ-2026-056",
    "vessel": "MT Global Horizon",
    "subject": "Davit winch motor",
    "step": [
     {
      "text": "Step 3 · Raise work order / order spares",
      "badge": "blue"
     }
    ],
    "waiting": "Technical Superintendent",
    "sla": [
     {
      "text": "1d left",
      "badge": "green"
     }
    ],
    "progress": [
     {
      "bar": 50,
      "tone": "green"
     }
    ],
    "id": "EQ-2026-056"
   },
   {
    "ref": "EQ-2026-055",
    "vessel": "MV Crystal Bay",
    "subject": "Liferaft condemned (stbd)",
    "step": [
     {
      "text": "Step 3 · Raise work order / order spares",
      "badge": "blue"
     }
    ],
    "waiting": "Technical Superintendent",
    "sla": [
     {
      "text": "budget with DPA left",
      "badge": "green"
     }
    ],
    "progress": [
     {
      "bar": 50,
      "tone": "green"
     }
    ],
    "id": "EQ-2026-055"
   }
  ],
  "WF-BUD": [
   {
    "ref": "BUD-2026-055",
    "vessel": "MV Crystal Bay",
    "subject": "Liferaft 25p × 2 — replacement",
    "step": [
     {
      "text": "Step 7 · Confirm receipt",
      "badge": "brand"
     }
    ],
    "waiting": [
     {
      "text": "Fleet Safety Officer"
     },
     {
      "text": "You",
      "badge": "brand"
     }
    ],
    "sla": "—",
    "progress": [
     {
      "bar": 67,
      "tone": "green"
     }
    ],
    "id": "BUD-2026-055"
   },
   {
    "ref": "BUD-2026-057",
    "vessel": "All",
    "subject": "Fire extinguisher annual service — fleet",
    "step": [
     {
      "text": "Step 7 · Confirm receipt",
      "badge": "brand"
     }
    ],
    "waiting": [
     {
      "text": "Fleet Safety Officer"
     },
     {
      "text": "You",
      "badge": "brand"
     }
    ],
    "sla": "—",
    "progress": [
     {
      "bar": 67,
      "tone": "green"
     }
    ],
    "id": "BUD-2026-057"
   },
   {
    "ref": "BUD-2026-058",
    "vessel": "MT Pacific Star",
    "subject": "Coveralls & chemical gloves",
    "step": [
     {
      "text": "Step 7 · Confirm receipt",
      "badge": "brand"
     }
    ],
    "waiting": [
     {
      "text": "Fleet Safety Officer"
     },
     {
      "text": "You",
      "badge": "brand"
     }
    ],
    "sla": "—",
    "progress": [
     {
      "bar": 67,
      "tone": "green"
     }
    ],
    "id": "BUD-2026-058"
   },
   {
    "ref": "BUD-2026-059",
    "vessel": "All",
    "subject": "Enclosed space rescue training — Manila (6 officers)",
    "step": [
     {
      "text": "Step 8 · Authorise payment voucher",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Manager",
    "sla": "—",
    "progress": [
     {
      "bar": 78,
      "tone": "green"
     }
    ],
    "id": "BUD-2026-059"
   },
   {
    "ref": "BUD-2026-056",
    "vessel": "MV Crystal Bay",
    "subject": "Internal audit travel — Singapore",
    "step": [
     {
      "text": "Step 7 · Confirm receipt",
      "badge": "blue"
     }
    ],
    "waiting": "QHSE Manager",
    "sla": "—",
    "progress": [
     {
      "bar": 67,
      "tone": "green"
     }
    ],
    "id": "BUD-2026-056"
   },
   {
    "ref": "BUD-2026-054",
    "vessel": "All",
    "subject": "EU MRV / IMO DCS verification fee — accredited verifier",
    "step": [
     {
      "text": "Step 7 · Confirm receipt",
      "badge": "blue"
     }
    ],
    "waiting": "Env. Compliance Officer",
    "sla": "—",
    "progress": [
     {
      "bar": 67,
      "tone": "green"
     }
    ],
    "id": "BUD-2026-054"
   },
   {
    "ref": "BUD-2026-061",
    "vessel": "MV Oceanic Pride",
    "subject": "Portable gas detectors × 3",
    "step": [
     {
      "text": "Step 2 · Approve ≤ $5",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Superintendent",
    "sla": "—",
    "progress": [
     {
      "bar": 11,
      "tone": "green"
     }
    ],
    "id": "BUD-2026-061"
   },
   {
    "ref": "BUD-2026-060",
    "vessel": "MV Sea Venture",
    "subject": "PPE replenishment — fleet",
    "step": [
     {
      "text": "Step 3 · Approve ≤ $15",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Manager",
    "sla": "—",
    "progress": [
     {
      "bar": 22,
      "tone": "green"
     }
    ],
    "id": "BUD-2026-060"
   }
  ],
  "WF-CLM": [
   {
    "ref": "CLM-2026-012",
    "vessel": "MV Crystal Bay",
    "subject": "Galley fire extinguishers — emergency service by shore contractor (Singapore)",
    "step": [
     {
      "text": "Step 2 · Approve claim ≤ $5",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Superintendent",
    "sla": "—",
    "progress": [
     {
      "bar": 17,
      "tone": "green"
     }
    ],
    "id": "CLM-2026-012"
   }
  ],
  "WF-BGT": [],
  "WF-FRL": [
   {
    "ref": "FRL-2026-003",
    "vessel": "All",
    "subject": "Q3 tranche — $212,500",
    "step": [
     {
      "text": "Step 2 · Release funds to QHSE cost centre",
      "badge": "blue"
     }
    ],
    "waiting": "Finance",
    "sla": "—",
    "progress": [
     {
      "bar": 100,
      "tone": "green"
     }
    ],
    "id": "FRL-2026-003"
   }
  ],
  "WF-ALC": [
   {
    "ref": "ALC-2026-011",
    "vessel": "All",
    "subject": "Allocate $5,000 to Q-PSC",
    "step": [
     {
      "text": "Step 2 · Acknowledge allocation",
      "badge": "blue"
     }
    ],
    "waiting": "QHSE Manager",
    "sla": "—",
    "progress": [
     {
      "bar": 100,
      "tone": "green"
     }
    ],
    "id": "ALC-2026-011"
   }
  ],
  "WF-BTU": [
   {
    "ref": "BTU-2026-004",
    "vessel": "All",
    "subject": "Top-up $10,000 → S-PPE",
    "step": [
     {
      "text": "Step 2 · Approve or reject",
      "badge": "blue"
     }
    ],
    "waiting": "DPA",
    "sla": "—",
    "progress": [
     {
      "bar": 100,
      "tone": "green"
     }
    ],
    "id": "BTU-2026-004"
   }
  ],
  "WF-BUL": [
   {
    "ref": "SB-2026-015",
    "vessel": "All",
    "subject": "Pilot ladder securing",
    "step": [
     {
      "text": "Step 2 · Approve & issue",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Manager",
    "sla": [
     {
      "text": "2d left",
      "badge": "green"
     }
    ],
    "progress": [
     {
      "bar": 20,
      "tone": "green"
     }
    ],
    "id": "SB-2026-015"
   },
   {
    "ref": "SB-2026-014",
    "vessel": "All",
    "subject": "Enclosed space atmosphere testing",
    "step": [
     {
      "text": "Step 4 · Acknowledge & brief crew",
      "badge": "blue"
     }
    ],
    "waiting": "Master",
    "sla": [
     {
      "text": "6d left",
      "badge": "green"
     }
    ],
    "progress": [
     {
      "bar": 60,
      "tone": "green"
     }
    ],
    "id": "SB-2026-014"
   }
  ],
  "WF-TSK": [
   {
    "ref": "TSK-2026-084",
    "vessel": "MV Crystal Bay",
    "subject": "Pre-PSC safety inspection — MV Crystal Bay",
    "step": [
     {
      "text": "Step 3 · Close Out",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Superintendent",
    "sla": "—",
    "progress": [
     {
      "bar": 67,
      "tone": "green"
     }
    ],
    "id": "TSK-2026-084"
   },
   {
    "ref": "TSK-2026-085",
    "vessel": "MT Global Horizon",
    "subject": "Enclosed space focus inspection — MT Global Horizon",
    "step": [
     {
      "text": "Step 2 · Acknowledge",
      "badge": "brand"
     }
    ],
    "waiting": [
     {
      "text": "Fleet Safety Officer"
     },
     {
      "text": "You",
      "badge": "brand"
     }
    ],
    "sla": "—",
    "progress": [
     {
      "bar": 33,
      "tone": "green"
     }
    ],
    "id": "TSK-2026-085"
   },
   {
    "ref": "TSK-2026-086",
    "vessel": "All",
    "subject": "Chase SB-2026-014 acknowledgements (2 vessels)",
    "step": [
     {
      "text": "Step 3 · Close Out",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Assistant",
    "sla": "—",
    "progress": [
     {
      "bar": 67,
      "tone": "green"
     }
    ],
    "id": "TSK-2026-086"
   },
   {
    "ref": "TSK-2026-087",
    "vessel": "All",
    "subject": "Upload April drill records to register",
    "step": [
     {
      "text": "Step 4 · Verify Close-Out → Close or Reopen",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Manager",
    "sla": "—",
    "progress": [
     {
      "bar": 100,
      "tone": "green"
     }
    ],
    "id": "TSK-2026-087"
   },
   {
    "ref": "TSK-2026-088",
    "vessel": "MT Pacific Star",
    "subject": "File April PPE issue logs from MT Pacific Star",
    "step": [
     {
      "text": "Step 2 · Acknowledge",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Assistant",
    "sla": "—",
    "progress": [
     {
      "bar": 33,
      "tone": "green"
     }
    ],
    "id": "TSK-2026-088"
   },
   {
    "ref": "TSK-2026-080",
    "vessel": "All",
    "subject": "Update Shell & BP approval status for all tankers",
    "step": [
     {
      "text": "Step 2 · Acknowledge",
      "badge": "blue"
     }
    ],
    "waiting": "Vetting Coordinator",
    "sla": "—",
    "progress": [
     {
      "bar": 33,
      "tone": "green"
     }
    ],
    "id": "TSK-2026-080"
   },
   {
    "ref": "TSK-2026-081",
    "vessel": "All",
    "subject": "Fire-safety focus briefing pack for Tokyo MOU arrivals",
    "step": [
     {
      "text": "Step 3 · Close Out",
      "badge": "blue"
     }
    ],
    "waiting": "PSC Coordinator",
    "sla": "—",
    "progress": [
     {
      "bar": 67,
      "tone": "green"
     }
    ],
    "id": "TSK-2026-081"
   },
   {
    "ref": "TSK-2026-082",
    "vessel": "MV Crystal Bay",
    "subject": "SEEMP Part III corrective plan — MV Crystal Bay",
    "step": [
     {
      "text": "Step 4 · Verify Close-Out → Close or Reopen",
      "badge": "blue"
     }
    ],
    "waiting": "QHSE Manager",
    "sla": "—",
    "progress": [
     {
      "bar": 100,
      "tone": "green"
     }
    ],
    "id": "TSK-2026-082"
   }
  ],
  "WF-TRN": [
   {
    "ref": "TRQ-2026-008",
    "vessel": "MV Oceanic Pride",
    "subject": "Enclosed space refresher — 8 crew",
    "step": [
     {
      "text": "Step 2 · Set training requirement",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Manager",
    "sla": [
     {
      "text": "1d left",
      "badge": "green"
     }
    ],
    "progress": [
     {
      "bar": 25,
      "tone": "green"
     }
    ],
    "id": "TRQ-2026-008"
   },
   {
    "ref": "TRQ-2026-007",
    "vessel": "MV Oceanic Pride",
    "subject": "C/O BST renewal",
    "step": [
     {
      "text": "Step 3 · Book course / onboard training",
      "badge": "blue"
     }
    ],
    "waiting": "Crewing Superintendent",
    "sla": [
     {
      "text": "10d left",
      "badge": "green"
     }
    ],
    "progress": [
     {
      "bar": 50,
      "tone": "green"
     }
    ],
    "id": "TRQ-2026-007"
   }
  ],
  "WF-ESC": [
   {
    "ref": "ESC-2026-017",
    "vessel": "All",
    "subject": "Fleet-wide enclosed space campaign — plan by May 10",
    "step": [
     {
      "text": "Step 2 · Acknowledge escalation",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Manager",
    "sla": "—",
    "progress": [
     {
      "bar": 33,
      "tone": "green"
     }
    ],
    "id": "ESC-2026-017"
   },
   {
    "ref": "ESC-2026-018",
    "vessel": "MV Crystal Bay",
    "subject": "PSC detention risk — MV Crystal Bay fire extinguishers",
    "step": [
     {
      "text": "Step 2 · Acknowledge escalation",
      "badge": "blue"
     }
    ],
    "waiting": "DPA",
    "sla": "—",
    "progress": [
     {
      "bar": 33,
      "tone": "green"
     }
    ],
    "id": "ESC-2026-018"
   },
   {
    "ref": "ESC-2026-019",
    "vessel": "MV Crystal Bay",
    "subject": "MV Crystal Bay Singapore arrival — galley extinguisher detainable",
    "step": [
     {
      "text": "Step 3 · Resolve",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Manager",
    "sla": "—",
    "progress": [
     {
      "bar": 67,
      "tone": "green"
     }
    ],
    "id": "ESC-2026-019"
   },
   {
    "ref": "ESC-2026-020",
    "vessel": "MT Global Horizon",
    "subject": "Davit winch motor — no work order after 48h",
    "step": [
     {
      "text": "Step 2 · Acknowledge escalation",
      "badge": "blue"
     }
    ],
    "waiting": "Technical Superintendent",
    "sla": "—",
    "progress": [
     {
      "bar": 33,
      "tone": "green"
     }
    ],
    "id": "ESC-2026-020"
   },
   {
    "ref": "ESC-2026-021",
    "vessel": "MV Crystal Bay",
    "subject": "Workload — support for Crystal Bay inspection",
    "step": [
     {
      "text": "Step 2 · Acknowledge escalation",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Manager",
    "sla": "—",
    "progress": [
     {
      "bar": 33,
      "tone": "green"
     }
    ],
    "id": "ESC-2026-021"
   },
   {
    "ref": "ESC-2026-022",
    "vessel": "MV Sea Venture",
    "subject": "SLA breached — RA-010: Completeness check (24h)",
    "step": [
     {
      "text": "Step 2 · Acknowledge escalation",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Superintendent",
    "sla": "—",
    "progress": [
     {
      "bar": 33,
      "tone": "green"
     }
    ],
    "id": "ESC-2026-022"
   },
   {
    "ref": "ESC-2026-023",
    "vessel": "MT Global Horizon",
    "subject": "SLA breached — DRL-2026-115: drill not reported (due 22 Feb)",
    "step": [
     {
      "text": "Step 2 · Acknowledge escalation",
      "badge": "blue"
     }
    ],
    "waiting": "Safety Superintendent",
    "sla": "—",
    "progress": [
     {
      "bar": 33,
      "tone": "green"
     }
    ],
    "id": "ESC-2026-023"
   },
   {
    "ref": "ESC-2026-024",
    "vessel": "MT Pacific Star",
    "subject": "BP responses at risk — Master root causes late",
    "step": [
     {
      "text": "Step 2 · Acknowledge escalation",
      "badge": "blue"
     }
    ],
    "waiting": "QHSE Manager",
    "sla": "—",
    "progress": [
     {
      "bar": 33,
      "tone": "green"
     }
    ],
    "id": "ESC-2026-024"
   }
  ],
  "WF-NCRR": [],
  "WF-NCR": [],
  "WF-AUD": [],
  "WF-DOC": [],
  "WF-MR": [],
  "WF-VET": [],
  "WF-PSC": [],
  "WF-EMR": [],
  "WF-MRB": []
 },
 "notifications": [
  {
   "ref": "TBT-2026-064",
   "text": "Toolbox Talk scheduled for MV Crystal Bay: Galley fire extinguishers — due 2026-04-26",
   "time": "24 Apr, 10:15"
  },
  {
   "ref": "DRL-2026-115",
   "text": "Overdue: MT Global Horizon has not reported the Enclosed Space Rescue drill due 22 Feb",
   "time": "28 Apr, 07:00"
  }
 ],
 "demoUser": {
  "name": "Ahmad Hassan",
  "role": "Fleet Safety Officer · L2",
  "initials": "AH"
 }
}
