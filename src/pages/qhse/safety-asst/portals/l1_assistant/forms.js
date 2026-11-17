/**
 * forms.js — L1 Safety Assistant form definitions.
 * Generated from the DexCentral V3 reference portal (FORMS table) so that every
 * form — fields, field order, buttons, route text and audit "Reason" rules —
 * matches the reference exactly. Vessel list comes from shared/constants/data (VS).
 *
 * Field types supported by FormModal: text, select, textarea, date, number, file,
 * photo, check, checklist, rows, ro, rotext, chips, table-ro, info,
 * datetime-local, month. `reqOn: [actions]` = required only for those actions.
 */

import { VS } from '../../shared/constants/data';

export const L1_FORMS = {
  "f-inc": {
    "title": "Incident Report",
    "icon": "fa-triangle-exclamation",
    "wide": 1,
    "prefix": "INC",
    "wf": "WF-INC",
    "step": 1,
    "next": "Fleet Safety Officer — verify & classify (4h)",
    "route": "Goes to Fleet Safety Officer → Safety Manager. Severity 4–5 also alerts DPA immediately.",
    "sections": [
      {
        "h": "1. Event details",
        "f": [
          {
            "l": "Vessel",
            "k": "vessel",
            "t": "select",
            "o": VS,
            "req": 1
          },
          {
            "l": "Date & time (UTC)",
            "k": "dt",
            "t": "datetime-local",
            "req": 1
          },
          {
            "l": "Location on board",
            "k": "loc",
            "t": "select",
            "o": [
              "Main deck",
              "Forecastle",
              "Poop deck / mooring station",
              "Cargo hold / tank",
              "Engine room",
              "Pump room",
              "Accommodation",
              "Galley",
              "Bridge",
              "Gangway / ladder",
              "Alongside / quay"
            ],
            "req": 1
          },
          {
            "l": "Voyage phase",
            "k": "voyage_phase",
            "t": "select",
            "o": [
              "At sea",
              "Port — alongside",
              "Port — anchorage",
              "Manoeuvring / pilotage",
              "Dry dock",
              "Cargo operations",
              "Bunkering"
            ]
          },
          {
            "l": "Port / position",
            "k": "port_position",
            "p": "e.g. Singapore / 01°16′N 103°50′E"
          },
          {
            "l": "Reported by (rank)",
            "k": "rep",
            "t": "select",
            "o": [
              "Master",
              "Chief Officer",
              "Chief Engineer",
              "Vessel Safety Officer",
              "2nd Officer",
              "2nd Engineer",
              "Bosun",
              "Other"
            ],
            "req": 1
          }
        ]
      },
      {
        "h": "2. Classification",
        "f": [
          {
            "l": "Incident type",
            "k": "type",
            "t": "select",
            "o": [
              "Injury",
              "LTI",
              "Navigation",
              "Collision",
              "Grounding",
              "Fire",
              "Environmental",
              "Equipment",
              "Cargo",
              "Security",
              "Medical"
            ],
            "req": 1
          },
          {
            "l": "Actual severity",
            "k": "sev",
            "t": "select",
            "o": [
              "1 Negligible",
              "2 Minor",
              "3 Moderate",
              "4 Major",
              "5 Catastrophic"
            ],
            "req": 1
          },
          {
            "l": "Potential severity",
            "k": "potential_severity",
            "t": "select",
            "o": [
              "1 Negligible",
              "2 Minor",
              "3 Moderate",
              "4 Major",
              "5 Catastrophic"
            ]
          },
          {
            "l": "Days lost (if injury)",
            "k": "days_lost_if_injury",
            "t": "number",
            "p": "0"
          },
          {
            "l": "Reportable to Flag State?",
            "k": "reportable_to_flag_state",
            "t": "select",
            "o": [
              "No",
              "Yes",
              "Unsure"
            ]
          },
          {
            "l": "P&I Club notified?",
            "k": "p_i_club_notified",
            "t": "select",
            "o": [
              "No",
              "Yes",
              "Not required"
            ]
          }
        ]
      },
      {
        "h": "3. Persons involved",
        "f": [
          {
            "l": "Persons involved",
            "k": "persons",
            "t": "rows",
            "cols": [
              {
                "l": "Name"
              },
              {
                "l": "Rank"
              },
              {
                "l": "Injury type",
                "t": "select",
                "o": [
                  "None",
                  "Cut / laceration",
                  "Fracture",
                  "Burn",
                  "Sprain",
                  "Crush",
                  "Head injury",
                  "Other"
                ]
              },
              {
                "l": "Body part"
              },
              {
                "l": "Treatment",
                "t": "select",
                "o": [
                  "None",
                  "First aid on board",
                  "Medical ashore",
                  "Hospitalised",
                  "MEDEVAC"
                ]
              }
            ]
          }
        ]
      },
      {
        "h": "4. Description",
        "f": [
          {
            "l": "What happened?",
            "k": "desc",
            "t": "textarea",
            "req": 1,
            "p": "Sequence of events, in plain words"
          },
          {
            "l": "Immediate actions taken",
            "k": "immediate_actions_taken",
            "t": "textarea",
            "req": 1
          },
          {
            "l": "Immediate causes (initial view)",
            "k": "immediate_causes_initial_view",
            "t": "check",
            "o": [
              "PPE not worn",
              "Procedure not followed",
              "Equipment failure",
              "Poor housekeeping",
              "Fatigue",
              "Communication",
              "Weather",
              "Inadequate supervision",
              "Unknown yet"
            ]
          },
          {
            "l": "Photos / statements",
            "k": "photos_statements",
            "t": "file"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-nm": {
    "title": "Near Miss Report",
    "icon": "fa-eye",
    "prefix": "NM",
    "wf": "WF-NM",
    "step": 1,
    "next": "Master review (48h) → Fleet Safety Officer",
    "route": "Master reviews, then Fleet Safety Officer classifies. High potential (4–5) goes to Safety Manager.",
    "sections": [
      {
        "h": "Near miss",
        "f": [
          {
            "l": "Vessel",
            "k": "vessel",
            "t": "select",
            "o": VS,
            "req": 1
          },
          {
            "l": "Date",
            "k": "date",
            "t": "date",
            "req": 1
          },
          {
            "l": "Category",
            "k": "cat",
            "t": "select",
            "o": [
              "Fall from height",
              "Enclosed space",
              "Lifting ops",
              "Mooring",
              "Slip / trip",
              "Fire risk",
              "Navigation",
              "Electrical",
              "Hot work",
              "Pilot transfer",
              "Other"
            ],
            "req": 1
          },
          {
            "l": "Potential severity",
            "k": "pot",
            "t": "select",
            "o": [
              "1 Negligible",
              "2 Minor",
              "3 Moderate",
              "4 Major",
              "5 Catastrophic"
            ],
            "req": 1
          },
          {
            "l": "Location on board",
            "k": "location_on_board"
          },
          {
            "l": "Reported by",
            "k": "rep",
            "t": "select",
            "o": [
              "Anonymous",
              "AB Seaman",
              "Bosun",
              "Oiler",
              "3rd Officer",
              "2nd Officer",
              "Chief Officer",
              "Cadet",
              "Other"
            ]
          },
          {
            "l": "What happened?",
            "k": "desc",
            "t": "textarea",
            "req": 1
          },
          {
            "l": "What could have happened?",
            "k": "what_could_have_happened",
            "t": "textarea"
          },
          {
            "l": "Immediate action taken",
            "k": "immediate_action_taken",
            "t": "textarea"
          },
          {
            "l": "Photo",
            "k": "photo",
            "t": "file"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-obs": {
    "title": "Safety Observation",
    "icon": "fa-clipboard-check",
    "prefix": "OBS",
    "wf": "WF-OBS",
    "next": "Logged — trended monthly",
    "route": "Recorded in the observation register. Unsafe items with stop-work are copied to the Safety Manager.",
    "sections": [
      {
        "h": "Observation",
        "f": [
          {
            "l": "Vessel",
            "k": "vessel",
            "t": "select",
            "o": VS,
            "req": 1
          },
          {
            "l": "Date",
            "k": "date",
            "t": "date",
            "req": 1
          },
          {
            "l": "Category",
            "k": "cat",
            "t": "select",
            "o": [
              "PPE",
              "Housekeeping",
              "Lifting",
              "Working at height",
              "Navigation",
              "Enclosed space",
              "Hot work",
              "Tools & equipment",
              "Mooring",
              "Behaviour"
            ],
            "req": 1
          },
          {
            "l": "Type",
            "k": "type",
            "t": "select",
            "o": [
              "Safe act",
              "Unsafe act",
              "Unsafe condition"
            ],
            "req": 1
          },
          {
            "l": "Observer (rank)",
            "k": "obs",
            "t": "select",
            "o": [
              "Vessel Safety Officer",
              "Master",
              "Chief Officer",
              "Chief Engineer",
              "Bosun",
              "Fleet Safety Officer (visit)"
            ]
          },
          {
            "l": "Stop-work applied?",
            "k": "stop_work_applied",
            "t": "select",
            "o": [
              "No",
              "Yes"
            ]
          },
          {
            "l": "Description",
            "k": "desc",
            "t": "textarea",
            "req": 1
          },
          {
            "l": "Intervention / action taken",
            "k": "act",
            "t": "textarea",
            "req": 1
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-ra": {
    "title": "Risk Assessment",
    "icon": "fa-scale-balanced",
    "wide": 1,
    "prefix": "RA",
    "wf": "WF-RA",
    "step": 1,
    "next": "Master sign → FSO completeness check",
    "route": "Master signs → Fleet Safety Officer → Superintendent → Safety Manager (≥12) → DPA (≥20).",
    "sections": [
      {
        "h": "1. Task",
        "f": [
          {
            "l": "Vessel",
            "k": "vessel",
            "t": "select",
            "o": VS,
            "req": 1
          },
          {
            "l": "Task / activity",
            "k": "task",
            "req": 1,
            "p": "e.g. Cargo tank entry for inspection"
          },
          {
            "l": "Location",
            "k": "location"
          },
          {
            "l": "Frequency",
            "k": "frequency",
            "t": "select",
            "o": [
              "Routine",
              "Non-routine",
              "One-off",
              "Emergency"
            ]
          },
          {
            "l": "Team size",
            "k": "team_size",
            "t": "number"
          },
          {
            "l": "Planned date",
            "k": "planned_date",
            "t": "date"
          }
        ]
      },
      {
        "h": "2. Hazards & controls (5 × 5 matrix)",
        "f": [
          {
            "l": "Hazard lines",
            "k": "haz",
            "t": "rows",
            "n": 2,
            "calc": [
              [
                2,
                3,
                4
              ],
              [
                6,
                7,
                8
              ]
            ],
            "cols": [
              {
                "l": "Hazard",
                "w": 140
              },
              {
                "l": "Consequence",
                "w": 120
              },
              {
                "l": "L",
                "t": "select",
                "o": [
                  "1",
                  "2",
                  "3",
                  "4",
                  "5"
                ]
              },
              {
                "l": "S",
                "t": "select",
                "o": [
                  "1",
                  "2",
                  "3",
                  "4",
                  "5"
                ]
              },
              {
                "l": "Initial risk",
                "t": "calc"
              },
              {
                "l": "Controls",
                "w": 160
              },
              {
                "l": "Res. L",
                "t": "select",
                "o": [
                  "1",
                  "2",
                  "3",
                  "4",
                  "5"
                ]
              },
              {
                "l": "Res. S",
                "t": "select",
                "o": [
                  "1",
                  "2",
                  "3",
                  "4",
                  "5"
                ]
              },
              {
                "l": "Residual",
                "t": "calc"
              }
            ]
          }
        ]
      },
      {
        "h": "3. Requirements",
        "f": [
          {
            "l": "Permits required",
            "k": "permits_required",
            "t": "check",
            "o": [
              "Hot work",
              "Enclosed space",
              "Work aloft",
              "Overside",
              "Electrical isolation",
              "None"
            ]
          },
          {
            "l": "PPE required",
            "k": "ppe_required",
            "t": "check",
            "o": [
              "Helmet",
              "Safety shoes",
              "Gloves",
              "Goggles",
              "Harness",
              "SCBA",
              "Gas detector",
              "Coverall",
              "Ear protection"
            ]
          },
          {
            "l": "Highest initial risk",
            "k": "score",
            "t": "select",
            "o": [
              "Low (1–5)",
              "Medium (6–11)",
              "High (12–19)",
              "Extreme (≥ 20)"
            ],
            "req": 1
          },
          {
            "l": "Review date",
            "k": "review_date",
            "t": "date"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "m-capa": {
    "title": "Create CAPA",
    "icon": "fa-rotate",
    "prefix": "CAPA",
    "wf": "WF-CAPA",
    "step": 1,
    "next": "Owner action → evidence → FSO verification",
    "route": "Owner is notified. Reminder 3 days before due; escalates to Safety Manager at due + 7 days.",
    "sections": [
      {
        "h": "Corrective / preventive action",
        "f": [
          {
            "l": "Source reference",
            "k": "src",
            "req": 1,
            "p": "INC-, NM-, INSP-, NCR-"
          },
          {
            "l": "Type",
            "k": "type",
            "t": "select",
            "o": [
              "Corrective",
              "Preventive",
              "Both"
            ]
          },
          {
            "l": "Vessel",
            "k": "vessel",
            "t": "select",
            "o": VS,
            "req": 1
          },
          {
            "l": "Owner",
            "k": "owner",
            "t": "select",
            "o": [
              "Master",
              "Chief Officer",
              "Chief Engineer",
              "Vessel Safety Officer",
              "Safety Superintendent",
              "Fleet Safety Officer",
              "Technical Superintendent"
            ],
            "req": 1
          },
          {
            "l": "Due date",
            "k": "due",
            "t": "date",
            "req": 1
          },
          {
            "l": "Severity",
            "k": "severity",
            "t": "select",
            "o": [
              "Minor",
              "Major"
            ]
          },
          {
            "l": "Root cause",
            "k": "rc",
            "t": "textarea",
            "req": 1
          },
          {
            "l": "Action required",
            "k": "act",
            "t": "textarea",
            "req": 1
          },
          {
            "l": "Verification method",
            "k": "verification_method",
            "t": "select",
            "o": [
              "Document review",
              "Photo / video evidence",
              "Next inspection",
              "Remote interview"
            ]
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-eq": {
    "title": "Equipment Record / Defect Report",
    "icon": "fa-fire-extinguisher",
    "prefix": "EQ",
    "wf": "WF-EQ",
    "step": 2,
    "next": "Technical Superintendent — work order (48h)",
    "route": "Defects go to Technical. Detainable items also alert the PSC Coordinator and Safety Manager at once.",
    "sections": [
      {
        "h": "Equipment",
        "f": [
          {
            "l": "Vessel",
            "k": "vessel",
            "t": "select",
            "o": VS,
            "req": 1
          },
          {
            "l": "Equipment type",
            "k": "etype",
            "t": "select",
            "o": [
              "LSA",
              "FFA",
              "Comms",
              "Navigation safety",
              "PPE"
            ],
            "req": 1
          },
          {
            "l": "Item",
            "k": "item",
            "req": 1,
            "p": "e.g. Liferaft 25p (Stbd)"
          },
          {
            "l": "Serial / tag no.",
            "k": "serial_tag_no"
          },
          {
            "l": "Location on board",
            "k": "location_on_board"
          },
          {
            "l": "Quantity",
            "k": "qty",
            "t": "number",
            "v": "1"
          },
          {
            "l": "Last service",
            "k": "last_service",
            "t": "date"
          },
          {
            "l": "Next service due",
            "k": "next_service_due",
            "t": "date"
          }
        ]
      },
      {
        "h": "Condition",
        "f": [
          {
            "l": "Condition",
            "k": "cond",
            "t": "select",
            "o": [
              "Serviceable",
              "Defective",
              "Expired / overdue service",
              "Missing",
              "Condemned"
            ],
            "req": 1
          },
          {
            "l": "PSC detainable?",
            "k": "det",
            "t": "select",
            "o": [
              "No",
              "Yes",
              "Possible"
            ]
          },
          {
            "l": "Defect description",
            "k": "defect_description",
            "t": "textarea"
          },
          {
            "l": "Action required",
            "k": "action_required",
            "t": "select",
            "o": [
              "None",
              "Service at next port",
              "Replace before sailing",
              "Order spares",
              "Shore service",
              "Notify Class"
            ]
          },
          {
            "l": "Evidence",
            "k": "evidence",
            "t": "file"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "m-report": {
    "title": "Generate Report",
    "icon": "fa-file-lines",
    "prefix": "RPT",
    "mine": false,
    "btns": [
      {
        "l": "Generate",
        "a": "submit",
        "c": "pri",
        "i": "fa-file-export"
      }
    ],
    "route": "Report is generated and saved to Reports.",
    "sections": [
      {
        "f": [
          {
            "l": "Report",
            "k": "rep",
            "t": "select",
            "o": [
              "Monthly Fleet Safety Report",
              "Incident Investigation Pack",
              "Management Review Input",
              "Drill Compliance",
              "CAPA Status",
              "PTW Compliance",
              "Near Miss Trend",
              "My Records Summary"
            ],
            "req": 1
          },
          {
            "l": "Period",
            "k": "period",
            "t": "select",
            "o": [
              "April 2026",
              "Q1 2026",
              "YTD 2026"
            ]
          },
          {
            "l": "Vessels",
            "k": "vessels",
            "t": "select",
            "o": [
              "All Vessels",
              "MV Pacific Voyager",
              "MV Oceanic Pride",
              "MT Pacific Star",
              "MV Crystal Bay",
              "MT Global Horizon",
              "MV Sea Venture"
            ]
          },
          {
            "l": "Format",
            "k": "format",
            "t": "select",
            "o": [
              "PDF",
              "Excel",
              "Word"
            ]
          },
          {
            "l": "Send to",
            "k": "send_to",
            "t": "select",
            "o": [
              "Download only",
              "Safety Manager",
              "DPA",
              "DPA + QHSE Manager"
            ]
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-doc-cr": {
    "title": "Propose SMS Document Change",
    "icon": "fa-file-pen",
    "prefix": "DOC",
    "wf": "WF-DOC",
    "step": 1,
    "next": "QHSE Manager review (10d)",
    "route": "The QHSE Manager reviews and drafts the revision; the DPA approves before it is published.",
    "sections": [
      {
        "f": [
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
            "k": "type_of_change",
            "t": "select",
            "o": [
              "Correction",
              "Improvement",
              "New requirement (regulation)",
              "Lessons learned (incident / near miss)",
              "Delete document"
            ]
          },
          {
            "l": "Related record",
            "k": "related_record",
            "p": "INC-, NM-, NCR-, AUD-"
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
            "k": "marked_up_draft",
            "t": "file"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-drill-sched": {
    "title": "Schedule Drill",
    "icon": "fa-calendar-plus",
    "prefix": "DRL",
    "wf": "WF-DRILL",
    "step": 1,
    "mine": false,
    "next": "Issued to vessel — Master acknowledges (48h)",
    "route": "Issuing sends the drill to the Master and notifies the Fleet Safety Officer, Safety Superintendent and Safety Manager. The vessel reports back with photos, notes, observations and lessons learned.",
    "btns": [
      {
        "l": "Save Draft",
        "a": "draft"
      },
      {
        "l": "Issue to vessel",
        "a": "issue",
        "c": "pri",
        "i": "fa-paper-plane"
      }
    ],
    "sections": [
      {
        "h": "Drill",
        "f": [
          {
            "l": "Vessel",
            "k": "vessel",
            "t": "select",
            "o": VS,
            "req": 1
          },
          {
            "l": "Drill type",
            "k": "drill",
            "t": "select",
            "o": [
              "Fire",
              "Abandon Ship",
              "Fire & Abandon Ship",
              "Man Overboard",
              "Enclosed Space Rescue",
              "SOPEP / Oil Spill",
              "Security (ISPS)",
              "Steering Gear Failure",
              "Medical Emergency",
              "Collision / Flooding",
              "Combined"
            ],
            "req": 1
          },
          {
            "l": "Planned date",
            "k": "plan_date",
            "t": "date",
            "req": 1
          },
          {
            "l": "Window",
            "k": "window",
            "t": "select",
            "o": [
              "On the date",
              "Within 3 days",
              "Within 7 days",
              "Within the month"
            ]
          },
          {
            "l": "Reason",
            "k": "drill_reason",
            "t": "select",
            "o": [
              "Monthly plan (SOLAS III/19)",
              "Company drill matrix",
              "Safety Manager directive",
              "Repeat — previous drill Fair / Poor",
              "Crew change > 25%",
              "Post-incident",
              "PSC / vetting preparation"
            ],
            "req": 1
          }
        ]
      },
      {
        "h": "Scenario & evidence",
        "f": [
          {
            "l": "Scenario & objectives",
            "k": "scenario",
            "t": "textarea",
            "req": 1,
            "p": "e.g. Fire in engine-room purifier room; muster, boundary cooling, SCBA team entry"
          },
          {
            "l": "Equipment to be operated",
            "k": "equip",
            "t": "check",
            "o": [
              "Lifeboat lowered",
              "Rescue boat launched",
              "Fire pumps / hydrants",
              "SCBA",
              "EEBD",
              "Emergency generator",
              "Steering gear (local)",
              "Gas detector",
              "Stretcher / rescue tripod",
              "Oil spill kit"
            ]
          },
          {
            "l": "Vessel must send",
            "t": "info"
          },
          {
            "l": "Evidence",
            "k": "evidence",
            "t": "check",
            "o": [
              "Photos (minimum 2)",
              "Attendance list",
              "Brief notes",
              "Observations",
              "Lessons learned",
              "Debrief record"
            ]
          },
          {
            "l": "Scenario card / attachments",
            "k": "scenario_card_attachments",
            "t": "file"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-drill-report": {
    "title": "Drill Report",
    "icon": "fa-person-running",
    "wide": 1,
    "prefix": "DRL",
    "wf": "WF-DRILL",
    "step": 4,
    "mine": false,
    "next": "Fleet Safety Officer evaluates (5d)",
    "route": "Submitted from the vessel. A report without photos, notes, observations or lessons learned will be returned.",
    "btns": [
      {
        "l": "Save Draft",
        "a": "draft"
      },
      {
        "l": "Submit report",
        "a": "submit",
        "c": "pri",
        "i": "fa-paper-plane"
      }
    ],
    "sections": [
      {
        "h": "Drill",
        "f": [
          {
            "l": "Answers schedule",
            "k": "link",
            "t": "select",
            "o": [],
            "req": 1,
            "h": "Pick the drill the office scheduled, or Unscheduled for a drill the vessel held on its own"
          },
          {
            "l": "Vessel",
            "k": "vessel",
            "t": "select",
            "o": VS,
            "req": 1
          },
          {
            "l": "Drill type",
            "k": "drill",
            "t": "select",
            "o": [
              "Fire",
              "Abandon Ship",
              "Fire & Abandon Ship",
              "Man Overboard",
              "Enclosed Space Rescue",
              "SOPEP / Oil Spill",
              "Security (ISPS)",
              "Steering Gear Failure",
              "Medical Emergency",
              "Collision / Flooding",
              "Combined"
            ],
            "req": 1
          },
          {
            "l": "Date conducted",
            "k": "date_done",
            "t": "date",
            "req": 1
          },
          {
            "l": "Start – finish",
            "k": "time",
            "p": "10:00 – 10:45"
          },
          {
            "l": "Duration (min)",
            "k": "dur",
            "t": "number",
            "req": 1
          },
          {
            "l": "Conducted by",
            "k": "cond_by",
            "t": "select",
            "o": [
              "Master",
              "Chief Officer",
              "2nd Officer",
              "3rd Officer",
              "Chief Engineer",
              "2nd Engineer",
              "Vessel Safety Officer",
              "Bosun"
            ],
            "req": 1
          },
          {
            "l": "Position / port",
            "k": "pos"
          }
        ]
      },
      {
        "h": "Participation",
        "f": [
          {
            "l": "Crew on board",
            "k": "crew_total",
            "t": "number",
            "req": 1
          },
          {
            "l": "Crew participated",
            "k": "crew_part",
            "t": "number",
            "req": 1
          },
          {
            "l": "Absentees & reason",
            "k": "absent",
            "t": "textarea"
          }
        ]
      },
      {
        "h": "Evidence",
        "f": [
          {
            "l": "Photos",
            "k": "photos",
            "t": "photo",
            "req": 1,
            "h": "At least 2 — muster, equipment in use, debrief"
          },
          {
            "l": "Attendance sheet",
            "k": "att_sheet",
            "t": "file"
          }
        ]
      },
      {
        "h": "Notes, observations & lessons learned",
        "f": [
          {
            "l": "Brief notes",
            "k": "notes",
            "t": "textarea",
            "req": 1,
            "p": "What was done, times, how the crew performed"
          },
          {
            "l": "Observations",
            "k": "obs",
            "t": "rows",
            "n": 2,
            "cols": [
              {
                "l": "Observation",
                "w": 230
              },
              {
                "l": "Area",
                "t": "select",
                "o": [
                  "Muster",
                  "Communication",
                  "Equipment",
                  "PPE",
                  "Leadership",
                  "Procedure"
                ]
              },
              {
                "l": "Type",
                "t": "select",
                "o": [
                  "Good practice",
                  "Deficiency",
                  "Equipment defect",
                  "Training need"
                ]
              },
              {
                "l": "Action on board",
                "w": 150
              }
            ]
          },
          {
            "l": "Lessons learned",
            "k": "lessons",
            "t": "textarea",
            "req": 1
          },
          {
            "l": "Master's self-rating",
            "k": "rating",
            "t": "select",
            "o": [
              "Good",
              "Satisfactory",
              "Fair",
              "Poor"
            ],
            "req": 1
          },
          {
            "l": "Debrief held",
            "k": "debrief",
            "t": "select",
            "o": [
              "Yes",
              "No"
            ]
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-drill-eval": {
    "title": "Evaluate Drill Report",
    "icon": "fa-person-running",
    "wide": 1,
    "wf": "WF-DRILL",
    "step": 5,
    "next": "Safety Manager if Fair / Poor, otherwise drill register",
    "route": "Return sends the report back to the Master (e.g. no photos or no lessons learned). Fair or Poor goes to the Safety Manager to order a repeat drill.",
    "btns": [
      {
        "l": "Return to Master",
        "a": "return",
        "c": "gold",
        "i": "fa-rotate-left"
      },
      {
        "l": "Submit evaluation",
        "a": "eval",
        "c": "pri",
        "i": "fa-paper-plane"
      }
    ],
    "sections": [
      {
        "h": "Report received from the vessel",
        "f": [
          {
            "l": "Drill record",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Drill",
            "k": "drill",
            "t": "ro"
          },
          {
            "l": "Date conducted",
            "k": "date_done",
            "t": "ro"
          },
          {
            "l": "Duration (min)",
            "k": "dur",
            "t": "ro"
          },
          {
            "l": "Crew participated",
            "k": "crew_part",
            "t": "ro"
          },
          {
            "l": "Master's self-rating",
            "k": "rating",
            "t": "ro"
          },
          {
            "l": "Photos",
            "k": "photos",
            "t": "chips"
          },
          {
            "l": "Brief notes",
            "k": "notes",
            "t": "rotext"
          },
          {
            "l": "Observations",
            "k": "obs",
            "t": "table-ro",
            "cols": [
              "Observation",
              "Area",
              "Type",
              "Action on board"
            ]
          },
          {
            "l": "Lessons learned",
            "k": "lessons",
            "t": "rotext"
          }
        ]
      },
      {
        "h": "Evaluation",
        "f": [
          {
            "l": "Criteria",
            "k": "criteria",
            "t": "checklist",
            "o": [
              "Photos show the drill actually performed",
              "Alarm raised correctly and promptly",
              "All crew mustered within target time",
              "Correct PPE / immersion suits worn",
              "Equipment operated as scheduled",
              "Communications effective",
              "Observations and lessons learned are meaningful",
              "Debrief held and recorded"
            ]
          },
          {
            "l": "Shore rating",
            "k": "shore_rating",
            "t": "select",
            "o": [
              "Good",
              "Satisfactory",
              "Fair",
              "Poor"
            ],
            "req": 1
          },
          {
            "l": "Share lessons fleet-wide?",
            "k": "share",
            "t": "select",
            "o": [
              "No",
              "Yes — I will draft a bulletin"
            ]
          },
          {
            "l": "Feedback to Master",
            "k": "feedback",
            "t": "textarea",
            "req": 1
          }
        ]
      },
      {
        "h": "Reason (audit)",
        "f": [
          {
            "l": "Reason / note",
            "k": "reason",
            "t": "textarea",
            "reqOn": [
              "return"
            ],
            "p": "Why you are returning, rejecting or escalating — the other person and the auditor will read this"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-drill-repeat": {
    "title": "Decide Repeat Drill",
    "icon": "fa-rotate",
    "wf": "WF-DRILL",
    "step": 6,
    "next": "Drill register (and a new scheduled drill if ordered)",
    "route": "Order repeat drill issues a new drill to the same vessel, notifying the Master and office.",
    "btns": [
      {
        "l": "No repeat — accept",
        "a": "approve",
        "c": "",
        "i": "fa-check"
      },
      {
        "l": "Order repeat drill",
        "a": "escalate",
        "c": "pri",
        "i": "fa-rotate"
      }
    ],
    "sections": [
      {
        "f": [
          {
            "l": "Drill record",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Drill",
            "k": "drill",
            "t": "ro"
          },
          {
            "l": "Shore rating",
            "k": "shore_rating",
            "t": "ro"
          },
          {
            "l": "FSO feedback",
            "k": "feedback",
            "t": "rotext"
          },
          {
            "l": "Repeat within",
            "k": "repeat_in",
            "t": "select",
            "o": [
              "7 days",
              "14 days",
              "30 days"
            ]
          },
          {
            "l": "Instructions to Master",
            "k": "scenario",
            "t": "textarea"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-reg-update": {
    "title": "Update Drill Register",
    "icon": "fa-book",
    "wf": "WF-DRILL",
    "step": 7,
    "next": "Drill register updated — record closed",
    "route": "Closes the drill and updates SOLAS III/19 compliance figures.",
    "btns": [
      {
        "l": "Return to FSO",
        "a": "return",
        "c": "gold",
        "i": "fa-rotate-left"
      },
      {
        "l": "Close",
        "a": "approve",
        "c": "success",
        "i": "fa-check"
      }
    ],
    "sections": [
      {
        "f": [
          {
            "l": "Drill record",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Drill",
            "k": "drill",
            "t": "ro"
          },
          {
            "l": "Date conducted",
            "k": "date_done",
            "t": "ro"
          },
          {
            "l": "Shore rating",
            "k": "shore_rating",
            "t": "ro"
          },
          {
            "l": "Photos on file",
            "k": "photos",
            "t": "chips"
          },
          {
            "l": "Next due date",
            "k": "next_due",
            "t": "date",
            "req": 1
          },
          {
            "l": "Attendance sheet filed",
            "k": "attendance_sheet_filed",
            "t": "select",
            "o": [
              "Yes",
              "Missing — requested from vessel"
            ]
          }
        ]
      },
      {
        "h": "Reason (audit)",
        "f": [
          {
            "l": "Reason / note",
            "k": "reason",
            "t": "textarea",
            "reqOn": [
              "return"
            ],
            "p": "Why you are returning, rejecting or escalating — the other person and the auditor will read this"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-tbt-sched": {
    "title": "Schedule Toolbox Talk / Training",
    "icon": "fa-calendar-plus",
    "prefix": "TBT",
    "wf": "WF-TBT",
    "step": 1,
    "mine": false,
    "next": "Issued to vessel — Master acknowledges (48h)",
    "route": "Issuing sends the topic and material to the Master and notifies the Fleet Safety Officer, Safety Superintendent and Safety Manager.",
    "btns": [
      {
        "l": "Save Draft",
        "a": "draft"
      },
      {
        "l": "Issue to vessel",
        "a": "issue",
        "c": "pri",
        "i": "fa-paper-plane"
      }
    ],
    "sections": [
      {
        "f": [
          {
            "l": "Vessel",
            "k": "vessel",
            "t": "select",
            "o": VS,
            "req": 1
          },
          {
            "l": "Type",
            "k": "type",
            "t": "select",
            "o": [
              "Toolbox talk",
              "Onboard training",
              "Familiarisation",
              "Campaign briefing"
            ],
            "req": 1
          },
          {
            "l": "Topic",
            "k": "topic",
            "req": 1,
            "p": "e.g. Enclosed space — atmosphere testing"
          },
          {
            "l": "Related record",
            "k": "rel",
            "p": "SB-, CAPA-, INC-"
          },
          {
            "l": "Planned date",
            "k": "plan_date",
            "t": "date",
            "req": 1
          },
          {
            "l": "Target group",
            "k": "group",
            "t": "check",
            "o": [
              "All crew",
              "Deck",
              "Engine",
              "Catering",
              "Officers"
            ]
          },
          {
            "l": "Key points to cover",
            "k": "points",
            "t": "textarea",
            "req": 1
          },
          {
            "l": "Training material",
            "k": "training_material",
            "t": "file"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-tbt-report": {
    "title": "Toolbox Talk / Training Report",
    "icon": "fa-chalkboard-user",
    "wide": 1,
    "prefix": "TBT",
    "wf": "WF-TBT",
    "step": 4,
    "mine": false,
    "next": "Fleet Safety Officer reviews (5d)",
    "route": "Submitted from the vessel. Attendance updates each crew member's training history after review.",
    "btns": [
      {
        "l": "Save Draft",
        "a": "draft"
      },
      {
        "l": "Submit report",
        "a": "submit",
        "c": "pri",
        "i": "fa-paper-plane"
      }
    ],
    "sections": [
      {
        "h": "Session",
        "f": [
          {
            "l": "Answers schedule",
            "k": "link",
            "t": "select",
            "o": [],
            "req": 1
          },
          {
            "l": "Vessel",
            "k": "vessel",
            "t": "select",
            "o": VS,
            "req": 1
          },
          {
            "l": "Type",
            "k": "type",
            "t": "select",
            "o": [
              "Toolbox talk",
              "Onboard training",
              "Familiarisation",
              "Campaign briefing"
            ],
            "req": 1
          },
          {
            "l": "Topic",
            "k": "topic",
            "req": 1
          },
          {
            "l": "Date held",
            "k": "date_done",
            "t": "date",
            "req": 1
          },
          {
            "l": "Conducted by",
            "k": "cond_by",
            "t": "select",
            "o": [
              "Master",
              "Chief Officer",
              "2nd Officer",
              "3rd Officer",
              "Chief Engineer",
              "2nd Engineer",
              "Vessel Safety Officer",
              "Bosun"
            ],
            "req": 1
          },
          {
            "l": "Duration (min)",
            "k": "dur",
            "t": "number"
          }
        ]
      },
      {
        "h": "Attendance & evidence",
        "f": [
          {
            "l": "Attendance",
            "k": "att",
            "t": "rows",
            "n": 3,
            "cols": [
              {
                "l": "Name",
                "w": 160
              },
              {
                "l": "Rank",
                "t": "select",
                "o": [
                  "Master",
                  "Chief Officer",
                  "2nd Officer",
                  "3rd Officer",
                  "Chief Engineer",
                  "2nd Engineer",
                  "3rd Engineer",
                  "Bosun",
                  "AB",
                  "OS",
                  "Oiler",
                  "Fitter",
                  "Pumpman",
                  "Cook",
                  "Cadet"
                ]
              },
              {
                "l": "Signed",
                "t": "select",
                "o": [
                  "Yes",
                  "No"
                ]
              }
            ]
          },
          {
            "l": "Photos",
            "k": "photos",
            "t": "photo",
            "req": 1,
            "h": "Session in progress and the signed sheet"
          }
        ]
      },
      {
        "h": "Notes, observations & lessons learned",
        "f": [
          {
            "l": "Brief notes",
            "k": "notes",
            "t": "textarea",
            "req": 1
          },
          {
            "l": "Observations / crew questions",
            "k": "obs",
            "t": "rows",
            "n": 1,
            "cols": [
              {
                "l": "Observation",
                "w": 260
              },
              {
                "l": "Type",
                "t": "select",
                "o": [
                  "Question",
                  "Concern",
                  "Suggestion",
                  "Good practice"
                ]
              }
            ]
          },
          {
            "l": "Lessons learned",
            "k": "lessons",
            "t": "textarea",
            "req": 1
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-tbt-review": {
    "title": "Review Toolbox Talk / Training Report",
    "icon": "fa-clipboard-check",
    "wide": 1,
    "wf": "WF-TBT",
    "step": 5,
    "next": "Safety Assistant updates training records",
    "route": "Return sends the report back to the Master if evidence is missing.",
    "btns": [
      {
        "l": "Return to Master",
        "a": "return",
        "c": "gold",
        "i": "fa-rotate-left"
      },
      {
        "l": "Approve",
        "a": "approve",
        "c": "success",
        "i": "fa-check"
      }
    ],
    "sections": [
      {
        "h": "Report received from the vessel",
        "f": [
          {
            "l": "Record",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Topic",
            "k": "topic",
            "t": "ro"
          },
          {
            "l": "Date held",
            "k": "date_done",
            "t": "ro"
          },
          {
            "l": "Conducted by",
            "k": "cond_by",
            "t": "ro"
          },
          {
            "l": "Attendance",
            "k": "att",
            "t": "table-ro",
            "cols": [
              "Name",
              "Rank",
              "Signed"
            ]
          },
          {
            "l": "Photos",
            "k": "photos",
            "t": "chips"
          },
          {
            "l": "Brief notes",
            "k": "notes",
            "t": "rotext"
          },
          {
            "l": "Observations / crew questions",
            "k": "obs",
            "t": "table-ro",
            "cols": [
              "Observation",
              "Type"
            ]
          },
          {
            "l": "Lessons learned",
            "k": "lessons",
            "t": "rotext"
          }
        ]
      },
      {
        "h": "Review",
        "f": [
          {
            "l": "Checks",
            "k": "checks",
            "t": "checklist",
            "o": [
              "Key points covered",
              "Attendance complete and signed",
              "Photos show the session",
              "Crew questions answered"
            ]
          },
          {
            "l": "Follow-up",
            "k": "follow",
            "t": "select",
            "o": [
              "None",
              "CAPA needed",
              "Share fleet-wide in a bulletin"
            ],
            "req": 1
          },
          {
            "l": "Feedback to Master",
            "k": "feedback",
            "t": "textarea"
          }
        ]
      },
      {
        "h": "Reason (audit)",
        "f": [
          {
            "l": "Reason / note",
            "k": "reason",
            "t": "textarea",
            "reqOn": [
              "return"
            ],
            "p": "Why you are returning, rejecting or escalating — the other person and the auditor will read this"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-tbt-reg": {
    "title": "Update Crew Training Records",
    "icon": "fa-book",
    "wf": "WF-TBT",
    "step": 6,
    "next": "Training records updated — record closed",
    "route": "Attendance is copied to each crew member's training history.",
    "btns": [
      {
        "l": "Return to FSO",
        "a": "return",
        "c": "gold",
        "i": "fa-rotate-left"
      },
      {
        "l": "Close",
        "a": "approve",
        "c": "success",
        "i": "fa-check"
      }
    ],
    "sections": [
      {
        "f": [
          {
            "l": "Record",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Topic",
            "k": "topic",
            "t": "ro"
          },
          {
            "l": "Attendance",
            "k": "att",
            "t": "table-ro",
            "cols": [
              "Name",
              "Rank",
              "Signed"
            ]
          },
          {
            "l": "Crew records updated",
            "k": "crew_records_updated",
            "t": "select",
            "o": [
              "Yes — all attendees",
              "Partly — names not matched"
            ],
            "req": 1
          },
          {
            "l": "Sign sheet filed",
            "k": "sign_sheet_filed",
            "t": "select",
            "o": [
              "Yes",
              "Missing — requested from vessel"
            ]
          }
        ]
      },
      {
        "h": "Reason (audit)",
        "f": [
          {
            "l": "Reason / note",
            "k": "reason",
            "t": "textarea",
            "reqOn": [
              "return"
            ],
            "p": "Why you are returning, rejecting or escalating — the other person and the auditor will read this"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-mtg-report": {
    "title": "Safety Meeting Minutes",
    "icon": "fa-people-group",
    "wide": 1,
    "prefix": "MTG",
    "wf": "WF-MTG",
    "step": 1,
    "mine": false,
    "next": "Fleet Safety Officer reviews (5d)",
    "route": "Submitted from the vessel. Safety actions can become CAPA at review.",
    "btns": [
      {
        "l": "Save Draft",
        "a": "draft"
      },
      {
        "l": "Submit minutes",
        "a": "submit",
        "c": "pri",
        "i": "fa-paper-plane"
      }
    ],
    "sections": [
      {
        "h": "Meeting",
        "f": [
          {
            "l": "Vessel",
            "k": "vessel",
            "t": "select",
            "o": VS,
            "req": 1
          },
          {
            "l": "Date held",
            "k": "date_done",
            "t": "date",
            "req": 1
          },
          {
            "l": "Chaired by",
            "k": "chair",
            "t": "select",
            "o": [
              "Master",
              "Chief Officer"
            ],
            "req": 1
          },
          {
            "l": "Attendees",
            "k": "n",
            "t": "number",
            "req": 1
          },
          {
            "l": "Crew representative",
            "k": "crew_rep"
          },
          {
            "l": "Previous actions reviewed?",
            "k": "previous_actions_reviewed",
            "t": "select",
            "o": [
              "Yes — all closed",
              "Yes — some open",
              "No"
            ]
          }
        ]
      },
      {
        "h": "Agenda & actions",
        "f": [
          {
            "l": "Items",
            "k": "items",
            "t": "rows",
            "n": 2,
            "cols": [
              {
                "l": "Agenda item",
                "w": 170
              },
              {
                "l": "Discussion",
                "w": 200
              },
              {
                "l": "Action",
                "w": 160
              },
              {
                "l": "Owner",
                "t": "select",
                "o": [
                  "Master",
                  "Chief Officer",
                  "2nd Officer",
                  "3rd Officer",
                  "Chief Engineer",
                  "2nd Engineer",
                  "3rd Engineer",
                  "Bosun",
                  "AB",
                  "OS",
                  "Oiler",
                  "Fitter",
                  "Pumpman",
                  "Cook",
                  "Cadet"
                ]
              },
              {
                "l": "Due",
                "t": "date"
              }
            ]
          }
        ]
      },
      {
        "h": "Evidence & notes",
        "f": [
          {
            "l": "Photos",
            "k": "photos",
            "t": "photo",
            "h": "Meeting in progress / signed minutes"
          },
          {
            "l": "Brief notes",
            "k": "notes",
            "t": "textarea",
            "req": 1
          },
          {
            "l": "Crew concerns",
            "k": "concerns",
            "t": "textarea"
          },
          {
            "l": "Lessons learned",
            "k": "lessons",
            "t": "textarea"
          },
          {
            "l": "Signed minutes",
            "k": "signed_minutes",
            "t": "file"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-mtg-review": {
    "title": "Review Safety Meeting Minutes",
    "icon": "fa-clipboard-check",
    "wide": 1,
    "wf": "WF-MTG",
    "step": 2,
    "next": "Safety Assistant files minutes and tracks actions",
    "route": "Raise a CAPA (Create Record → CAPA) for any safety action that needs office follow-up.",
    "btns": [
      {
        "l": "Return to Master",
        "a": "return",
        "c": "gold",
        "i": "fa-rotate-left"
      },
      {
        "l": "Approve",
        "a": "approve",
        "c": "success",
        "i": "fa-check"
      }
    ],
    "sections": [
      {
        "h": "Minutes received",
        "f": [
          {
            "l": "Record",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Date held",
            "k": "date_done",
            "t": "ro"
          },
          {
            "l": "Chaired by",
            "k": "chair",
            "t": "ro"
          },
          {
            "l": "Attendees",
            "k": "n",
            "t": "ro"
          },
          {
            "l": "Agenda & actions",
            "k": "items",
            "t": "table-ro",
            "cols": [
              "Agenda item",
              "Discussion",
              "Action",
              "Owner",
              "Due"
            ]
          },
          {
            "l": "Photos",
            "k": "photos",
            "t": "chips"
          },
          {
            "l": "Brief notes",
            "k": "notes",
            "t": "rotext"
          },
          {
            "l": "Crew concerns",
            "k": "concerns",
            "t": "rotext"
          }
        ]
      },
      {
        "h": "Review",
        "f": [
          {
            "l": "Actions needing office follow-up",
            "k": "capa_need",
            "t": "select",
            "o": [
              "None",
              "Yes — CAPA raised",
              "Yes — passed to Technical / Crewing"
            ],
            "req": 1
          },
          {
            "l": "Feedback to Master",
            "k": "feedback",
            "t": "textarea"
          }
        ]
      },
      {
        "h": "Reason (audit)",
        "f": [
          {
            "l": "Reason / note",
            "k": "reason",
            "t": "textarea",
            "reqOn": [
              "return"
            ],
            "p": "Why you are returning, rejecting or escalating — the other person and the auditor will read this"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-mtg-file": {
    "title": "File Minutes & Track Actions",
    "icon": "fa-book",
    "wf": "WF-MTG",
    "step": 3,
    "next": "Minutes filed — record closed",
    "route": "Open actions stay on the vessel's action list until the next meeting reviews them.",
    "btns": [
      {
        "l": "Return to FSO",
        "a": "return",
        "c": "gold",
        "i": "fa-rotate-left"
      },
      {
        "l": "Close",
        "a": "approve",
        "c": "success",
        "i": "fa-check"
      }
    ],
    "sections": [
      {
        "f": [
          {
            "l": "Record",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Agenda & actions",
            "k": "items",
            "t": "table-ro",
            "cols": [
              "Agenda item",
              "Discussion",
              "Action",
              "Owner",
              "Due"
            ]
          },
          {
            "l": "Minutes filed",
            "k": "minutes_filed",
            "t": "select",
            "o": [
              "Yes",
              "Signed copy missing — requested"
            ],
            "req": 1
          }
        ]
      },
      {
        "h": "Reason (audit)",
        "f": [
          {
            "l": "Reason / note",
            "k": "reason",
            "t": "textarea",
            "reqOn": [
              "return"
            ],
            "p": "Why you are returning, rejecting or escalating — the other person and the auditor will read this"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "m-escalate": {
    "title": "Raise Escalation",
    "icon": "fa-arrow-up-right-from-square",
    "prefix": "ESC",
    "wf": "WF-ESC",
    "step": 1,
    "mine": false,
    "next": "Waiting for the person escalated to to acknowledge",
    "route": "The person you escalate to must Acknowledge, then Resolve, Return it to you with a reason, or Escalate further. You confirm the resolution.",
    "btns": [
      {
        "l": "Save Draft",
        "a": "draft"
      },
      {
        "l": "Escalate",
        "a": "send",
        "c": "orange",
        "i": "fa-arrow-up"
      }
    ],
    "sections": [
      {
        "h": "Escalation",
        "f": [
          {
            "l": "Escalate to",
            "k": "to",
            "t": "select",
            "o": [
              "Safety Superintendent",
              "Safety Manager",
              "DPA",
              "QHSE Manager",
              "PSC Coordinator",
              "Env. Compliance Officer",
              "Vetting Coordinator",
              "Fleet Safety Officer",
              "Technical Superintendent",
              "Crewing Superintendent",
              "MD Director"
            ],
            "req": 1,
            "h": "Normally the next level up — see the Escalation Matrix"
          },
          {
            "l": "Reason",
            "k": "why",
            "t": "select",
            "o": [
              "Serious incident",
              "Detention risk",
              "Budget above my limit",
              "Equipment defect not actioned",
              "Crew competency gap",
              "SLA breached — no response",
              "Safety concern",
              "Decision above my authority",
              "Regulatory / vetting risk"
            ],
            "req": 1
          },
          {
            "l": "Priority",
            "k": "pri",
            "t": "select",
            "o": [
              "Normal",
              "High",
              "Critical"
            ],
            "req": 1
          },
          {
            "l": "Related record",
            "k": "rel",
            "p": "INC-, EQ-, RA-, DRL-…"
          },
          {
            "l": "Vessel",
            "k": "vessel",
            "t": "select",
            "o": ['All', ...VS]
          },
          {
            "l": "Decision needed by",
            "k": "need_by",
            "t": "date"
          },
          {
            "l": "Subject",
            "k": "subj",
            "req": 1
          },
          {
            "l": "Details & decision needed",
            "k": "details",
            "t": "textarea",
            "req": 1,
            "p": "What happened, what you tried, and what you need the other person to decide"
          },
          {
            "l": "Attachments",
            "k": "attachments",
            "t": "file"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-esc-resubmit": {
    "title": "Returned Escalation",
    "icon": "fa-rotate-left",
    "wf": "WF-ESC",
    "step": 1,
    "next": "Back with the person escalated to",
    "route": "Add the information asked for and resubmit, or withdraw the escalation. Both need a note.",
    "btns": [
      {
        "l": "Withdraw",
        "a": "reject",
        "c": "danger",
        "i": "fa-xmark"
      },
      {
        "l": "Resubmit",
        "a": "send",
        "c": "orange",
        "i": "fa-arrow-up"
      }
    ],
    "sections": [
      {
        "h": "Escalation",
        "f": [
          {
            "l": "Escalation",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Raised by",
            "k": "raiser",
            "t": "ro"
          },
          {
            "l": "Priority",
            "k": "pri",
            "t": "ro"
          },
          {
            "l": "Reason",
            "k": "why",
            "t": "ro"
          },
          {
            "l": "Related record",
            "k": "rel",
            "t": "ro"
          },
          {
            "l": "Subject",
            "k": "subj",
            "t": "ro"
          },
          {
            "l": "Details & decision needed",
            "k": "details",
            "t": "rotext"
          }
        ]
      },
      {
        "h": "Why it was returned",
        "f": [
          {
            "l": "Returned with",
            "k": "last_reason",
            "t": "rotext"
          }
        ]
      },
      {
        "h": "Your answer",
        "f": [
          {
            "l": "Additional information",
            "k": "more",
            "t": "textarea",
            "reqOn": [
              "send"
            ],
            "p": "Required to resubmit"
          }
        ]
      },
      {
        "h": "Reason (audit)",
        "f": [
          {
            "l": "Reason / note",
            "k": "reason",
            "t": "textarea",
            "reqOn": [
              "reject"
            ],
            "p": "Why you are returning, rejecting or escalating — the other person and the auditor will read this"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-esc-ack": {
    "title": "Acknowledge Escalation",
    "icon": "fa-handshake",
    "wf": "WF-ESC",
    "step": 2,
    "next": "Acknowledged — resolve within the SLA",
    "route": "Acknowledge to accept it. Return it to the raiser if it is not an escalation matter or information is missing (reason required).",
    "btns": [
      {
        "l": "Return to raiser",
        "a": "return",
        "c": "gold",
        "i": "fa-rotate-left"
      },
      {
        "l": "Escalate further",
        "a": "escalate",
        "c": "orange",
        "i": "fa-arrow-up"
      },
      {
        "l": "Acknowledge",
        "a": "acknowledge",
        "c": "pri",
        "i": "fa-check"
      }
    ],
    "sections": [
      {
        "h": "Escalation",
        "f": [
          {
            "l": "Escalation",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Raised by",
            "k": "raiser",
            "t": "ro"
          },
          {
            "l": "Priority",
            "k": "pri",
            "t": "ro"
          },
          {
            "l": "Reason",
            "k": "why",
            "t": "ro"
          },
          {
            "l": "Related record",
            "k": "rel",
            "t": "ro"
          },
          {
            "l": "Subject",
            "k": "subj",
            "t": "ro"
          },
          {
            "l": "Details & decision needed",
            "k": "details",
            "t": "rotext"
          }
        ]
      },
      {
        "h": "Acknowledgement",
        "f": [
          {
            "l": "Planned decision by",
            "k": "plan_by",
            "t": "date"
          },
          {
            "l": "Note to raiser",
            "k": "ack_note",
            "t": "textarea"
          }
        ]
      },
      {
        "h": "Reason (audit)",
        "f": [
          {
            "l": "Reason / note",
            "k": "reason",
            "t": "textarea",
            "reqOn": [
              "return",
              "escalate"
            ],
            "p": "Why you are returning, rejecting or escalating — the other person and the auditor will read this"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-esc-resolve": {
    "title": "Resolve Escalation",
    "icon": "fa-gavel",
    "wide": 1,
    "wf": "WF-ESC",
    "step": 3,
    "next": "Raiser confirms the resolution",
    "route": "Record the decision and the action taken. The raiser then confirms or reopens. Escalate further sends it one level up (reason required).",
    "btns": [
      {
        "l": "Return to raiser",
        "a": "return",
        "c": "gold",
        "i": "fa-rotate-left"
      },
      {
        "l": "Escalate further",
        "a": "escalate",
        "c": "orange",
        "i": "fa-arrow-up"
      },
      {
        "l": "Resolve",
        "a": "approve",
        "c": "success",
        "i": "fa-gavel"
      }
    ],
    "sections": [
      {
        "h": "Escalation",
        "f": [
          {
            "l": "Escalation",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Raised by",
            "k": "raiser",
            "t": "ro"
          },
          {
            "l": "Priority",
            "k": "pri",
            "t": "ro"
          },
          {
            "l": "Reason",
            "k": "why",
            "t": "ro"
          },
          {
            "l": "Related record",
            "k": "rel",
            "t": "ro"
          },
          {
            "l": "Subject",
            "k": "subj",
            "t": "ro"
          },
          {
            "l": "Details & decision needed",
            "k": "details",
            "t": "rotext"
          }
        ]
      },
      {
        "h": "Decision",
        "f": [
          {
            "l": "Decision",
            "k": "decision",
            "t": "select",
            "o": [
              "Approved as requested",
              "Approved with changes",
              "Action taken directly",
              "Not approved — alternative given",
              "Referred to another department"
            ],
            "reqOn": [
              "approve"
            ]
          },
          {
            "l": "Action taken / instructions",
            "k": "resolution",
            "t": "textarea",
            "reqOn": [
              "approve"
            ]
          },
          {
            "l": "Follow-up record created",
            "k": "follow_ref",
            "p": "TSK-, CAPA-, BUD-, DRL-…"
          },
          {
            "l": "Evidence",
            "k": "evidence",
            "t": "file"
          }
        ]
      },
      {
        "h": "Reason (audit)",
        "f": [
          {
            "l": "Reason / note",
            "k": "reason",
            "t": "textarea",
            "reqOn": [
              "return",
              "escalate"
            ],
            "p": "Why you are returning, rejecting or escalating — the other person and the auditor will read this"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-esc-confirm": {
    "title": "Confirm Escalation Resolution",
    "icon": "fa-flag-checkered",
    "wf": "WF-ESC",
    "step": 4,
    "next": "Closed",
    "route": "Close if the resolution answers your escalation. Reopen sends it back with your reason.",
    "btns": [
      {
        "l": "Reopen",
        "a": "return",
        "c": "gold",
        "i": "fa-rotate-left"
      },
      {
        "l": "Close",
        "a": "close",
        "c": "success",
        "i": "fa-check"
      }
    ],
    "sections": [
      {
        "h": "Escalation",
        "f": [
          {
            "l": "Escalation",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Raised by",
            "k": "raiser",
            "t": "ro"
          },
          {
            "l": "Priority",
            "k": "pri",
            "t": "ro"
          },
          {
            "l": "Reason",
            "k": "why",
            "t": "ro"
          },
          {
            "l": "Related record",
            "k": "rel",
            "t": "ro"
          },
          {
            "l": "Subject",
            "k": "subj",
            "t": "ro"
          },
          {
            "l": "Details & decision needed",
            "k": "details",
            "t": "rotext"
          }
        ]
      },
      {
        "h": "Resolution received",
        "f": [
          {
            "l": "Escalated to",
            "k": "to",
            "t": "ro"
          },
          {
            "l": "Decision",
            "k": "decision",
            "t": "ro"
          },
          {
            "l": "Action taken",
            "k": "resolution",
            "t": "rotext"
          },
          {
            "l": "Follow-up record",
            "k": "follow_ref",
            "t": "ro"
          }
        ]
      },
      {
        "h": "Reason (audit)",
        "f": [
          {
            "l": "Reason / note",
            "k": "reason",
            "t": "textarea",
            "reqOn": [
              "return"
            ],
            "p": "Why you are returning, rejecting or escalating — the other person and the auditor will read this"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-bul-esc": {
    "title": "Bulletin Not Acknowledged — Decide",
    "icon": "fa-bullhorn",
    "wf": "WF-BUL",
    "step": 6,
    "next": "Closed, or escalation raised to the DPA",
    "route": "Escalate to DPA raises an escalation record the DPA must act on; the bulletin closes with the escalation reference.",
    "btns": [
      {
        "l": "Escalate to DPA",
        "a": "escalate",
        "c": "orange",
        "i": "fa-arrow-up"
      },
      {
        "l": "Close — acknowledged after chase",
        "a": "close",
        "c": "success",
        "i": "fa-check"
      }
    ],
    "sections": [
      {
        "f": [
          {
            "l": "Bulletin",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Title",
            "k": "title",
            "t": "ro"
          },
          {
            "l": "Vessels still not acknowledged",
            "k": "missing",
            "t": "check",
            "o": VS
          }
        ]
      },
      {
        "h": "Reason (audit)",
        "f": [
          {
            "l": "Reason / note",
            "k": "reason",
            "t": "textarea",
            "reqOn": [
              "escalate"
            ],
            "p": "Why you are returning, rejecting or escalating — the other person and the auditor will read this"
          }
        ]
      }
    ],
    "endOn": [
      "close"
    ],
    "role": "SA"
  },
  "f-bud-req": {
    "title": "Spend Request",
    "icon": "fa-sack-dollar",
    "prefix": "BUD",
    "wf": "WF-BUD",
    "step": 1,
    "next": "One approver by amount → Finance PO",
    "route": "Charged to the budget line you pick. One approval by amount (never your own): Superintendent ≤ $5K (Safety lines), budget holder ≤ $15K, DPA ≤ $50K, MD above. Approval commits the money; payment spends it.",
    "sections": [
      {
        "h": "Request",
        "f": [
          {
            "l": "Vessel",
            "k": "vessel",
            "t": "select",
            "o": VS,
            "req": 1
          },
          {
            "l": "Budget line",
            "k": "line",
            "t": "select",
            "o": [],
            "req": 1,
            "h": "Only lines of your division; the available balance is shown"
          },
          {
            "l": "Item / service",
            "k": "item",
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
            "l": "Supplier (preferred)",
            "k": "supplier"
          }
        ]
      },
      {
        "h": "Quotes & justification",
        "f": [
          {
            "l": "Quotes",
            "k": "quotes",
            "t": "rows",
            "n": 2,
            "cols": [
              {
                "l": "Supplier",
                "w": 160
              },
              {
                "l": "Amount (USD)",
                "t": "number"
              },
              {
                "l": "Lead time"
              }
            ]
          },
          {
            "l": "Justification",
            "k": "just",
            "t": "textarea",
            "req": 1
          },
          {
            "l": "Related record",
            "k": "rel",
            "p": "CAPA-, EQ-, INSP-, NCR-"
          },
          {
            "l": "Quotation files",
            "k": "quote_files",
            "t": "file",
            "h": "PDF or photo of each quotation — viewable in the request row"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-bud": {
    "title": "Approve Spend Request",
    "icon": "fa-sack-dollar",
    "wide": 1,
    "wf": "WF-BUD",
    "next": "Amount committed now — Finance releases the PO",
    "route": "You are the one approver for this amount. Approving commits the money on the budget line at once (it can no longer be spent twice); Finance then releases the PO.",
    "btns": [
      {
        "l": "Reject",
        "a": "reject",
        "c": "danger",
        "i": "fa-xmark"
      },
      {
        "l": "Return to requester",
        "a": "return",
        "c": "gold",
        "i": "fa-rotate-left"
      },
      {
        "l": "Approve",
        "a": "approve",
        "c": "success",
        "i": "fa-check"
      }
    ],
    "sections": [
      {
        "h": "Request",
        "f": [
          {
            "l": "Request",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Requested by",
            "k": "req",
            "t": "ro"
          },
          {
            "l": "Item / service",
            "k": "item",
            "t": "ro"
          },
          {
            "l": "Amount",
            "k": "amt",
            "t": "ro"
          },
          {
            "l": "Budget line",
            "k": "line",
            "t": "ro"
          },
          {
            "l": "Available on line now",
            "k": "avail_now",
            "t": "ro"
          },
          {
            "l": "Quotes",
            "k": "quotes",
            "t": "table-ro",
            "cols": [
              "Supplier",
              "Amount (USD)",
              "Lead time"
            ]
          },
          {
            "l": "Justification",
            "k": "just",
            "t": "rotext"
          }
        ]
      },
      {
        "h": "Approval",
        "f": [
          {
            "l": "Checks",
            "k": "checks",
            "t": "checklist",
            "o": [
              "Within the line's available balance",
              "Quotes compared / single source justified",
              "Needed for safety / compliance",
              "Supplier approved"
            ]
          },
          {
            "l": "Conditions / remarks",
            "k": "remarks",
            "t": "textarea"
          }
        ]
      },
      {
        "h": "Reason (audit)",
        "f": [
          {
            "l": "Reason / note",
            "k": "reason",
            "t": "textarea",
            "reqOn": [
              "reject",
              "return"
            ],
            "p": "Why you are returning, rejecting or escalating — the other person and the auditor will read this"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-bud-receipt": {
    "title": "Confirm Receipt, Invoice & Payment Voucher",
    "icon": "fa-receipt",
    "wf": "WF-BUD",
    "step": 7,
    "next": "The spend approver authorises the payment voucher",
    "wide": 1,
    "route": "Confirm delivery, attach the bill and prepare the payment voucher. The person who approved the spend authorises it (DPA co-signs above $15,000); Finance pays only against the authorised voucher.",
    "sections": [
      {
        "h": "Purchase order",
        "f": [
          {
            "l": "Request",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Item / service",
            "k": "item",
            "t": "ro"
          },
          {
            "l": "Approved amount",
            "k": "amt",
            "t": "ro"
          },
          {
            "l": "PO number",
            "k": "po",
            "t": "ro"
          },
          {
            "l": "Budget line",
            "k": "line",
            "t": "ro"
          }
        ]
      },
      {
        "h": "Receipt",
        "f": [
          {
            "l": "Received on",
            "k": "recv_on",
            "t": "date",
            "req": 1
          },
          {
            "l": "Delivered as ordered?",
            "k": "recv_ok",
            "t": "select",
            "o": [
              "Yes — complete",
              "Partly — balance to follow",
              "Service completed"
            ],
            "req": 1
          },
          {
            "l": "Invoice number",
            "k": "inv_no",
            "req": 1
          },
          {
            "l": "Invoice amount (USD)",
            "k": "inv_amt",
            "t": "number",
            "req": 1
          },
          {
            "l": "Invoice / bill copy",
            "k": "inv_file",
            "t": "file",
            "req": 1
          },
          {
            "l": "Delivery note / completion report",
            "k": "report_file",
            "t": "file",
            "req": 1,
            "h": "Signed delivery note, service report or training completion report"
          },
          {
            "l": "Work done / remarks",
            "k": "recv_notes",
            "t": "textarea"
          }
        ]
      },
      {
        "h": "Payment voucher (debit note) — how this will be paid",
        "f": [
          {
            "l": "Pay to (payee)",
            "k": "payee",
            "req": 1,
            "h": "Supplier on the invoice, or the person / card being reimbursed"
          },
          {
            "l": "Payment method",
            "k": "pay_method",
            "t": "select",
            "o": [
              "Bank transfer to supplier",
              "Company card — already charged",
              "Cash advance — settle",
              "Reimburse employee"
            ],
            "req": 1
          },
          {
            "l": "Bank name",
            "k": "bank"
          },
          {
            "l": "Account name",
            "k": "acct_name"
          },
          {
            "l": "Account no. / IBAN",
            "k": "acct_no",
            "h": "Shown masked on screens; full number only on the voucher for Finance"
          },
          {
            "l": "SWIFT / IFSC",
            "k": "swift"
          },
          {
            "l": "Amount to pay (USD)",
            "k": "pay_amt",
            "t": "number",
            "req": 1
          },
          {
            "l": "Pay by",
            "k": "pay_by",
            "t": "date",
            "req": 1
          },
          {
            "l": "Declaration",
            "k": "pv_decl",
            "t": "select",
            "o": [
              "I confirm the goods / service were received and this payment is due",
              "Partial payment — balance to follow"
            ],
            "req": 1
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-pv-auth": {
    "title": "Authorise Payment Voucher",
    "icon": "fa-file-signature",
    "wide": 1,
    "next": "Finance pays against the authorised voucher",
    "route": "Three-way check — PO / approval, invoice, voucher. Authorise only if payee, account and amount match. Return sends it back to the requester with your reason.",
    "btns": [
      {
        "l": "Return to requester",
        "a": "return",
        "c": "gold",
        "i": "fa-rotate-left"
      },
      {
        "l": "Authorise payment",
        "a": "approve",
        "c": "success",
        "i": "fa-file-signature"
      }
    ],
    "sections": [
      {
        "h": "Payment voucher",
        "f": [
          {
            "l": "Voucher",
            "k": "pv_no",
            "t": "ro"
          },
          {
            "l": "Pay to",
            "k": "payee",
            "t": "ro"
          },
          {
            "l": "Method",
            "k": "pay_method",
            "t": "ro"
          },
          {
            "l": "Account",
            "k": "acct_mask",
            "t": "ro"
          },
          {
            "l": "Amount to pay",
            "k": "pay_amt_m",
            "t": "ro"
          },
          {
            "l": "Pay by",
            "k": "pay_by",
            "t": "ro"
          },
          {
            "l": "Invoice",
            "k": "inv_m",
            "t": "ro"
          },
          {
            "l": "PO / approved",
            "k": "po_m",
            "t": "ro"
          }
        ]
      },
      {
        "h": "Evidence",
        "f": [
          {
            "l": "Request",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Item / service",
            "k": "item",
            "t": "ro"
          },
          {
            "l": "Delivered",
            "k": "recv_ok",
            "t": "ro"
          },
          {
            "l": "Work done / remarks",
            "k": "recv_notes",
            "t": "rotext"
          }
        ]
      },
      {
        "h": "Authorisation",
        "f": [
          {
            "l": "Checks",
            "k": "checks",
            "t": "checklist",
            "o": [
              "Payee matches the invoice / claimant",
              "Account details verified (call-back or known supplier)",
              "Amount ≤ invoice and within approval",
              "Bill and delivery / completion report attached"
            ]
          },
          {
            "l": "Remarks",
            "k": "pv_remarks",
            "t": "textarea"
          }
        ]
      },
      {
        "h": "Reason (audit)",
        "f": [
          {
            "l": "Reason / note",
            "k": "reason",
            "t": "textarea",
            "reqOn": [
              "return"
            ],
            "p": "Why you are returning, rejecting or escalating — the other person and the auditor will read this"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-claim": {
    "title": "Already Paid — Claim / Settlement",
    "icon": "fa-receipt",
    "prefix": "CLM",
    "wf": "WF-CLM",
    "step": 1,
    "wide": 1,
    "next": "One approver by amount; DPA co-signs > $15,000 or over balance",
    "route": "Use only when money was already used before approval (emergency, cash in port, company card). Attach every receipt. The claim is approved retrospectively and flagged in the audit pack.",
    "sections": [
      {
        "h": "What was paid",
        "f": [
          {
            "l": "Vessel",
            "k": "vessel",
            "t": "select",
            "o": VS,
            "req": 1
          },
          {
            "l": "Budget line",
            "k": "line",
            "t": "select",
            "o": [],
            "req": 1
          },
          {
            "l": "Item / service",
            "k": "item",
            "req": 1
          },
          {
            "l": "Amount paid (USD)",
            "k": "amt",
            "t": "number",
            "req": 1
          },
          {
            "l": "Paid on",
            "k": "paid_on_claim",
            "t": "date",
            "req": 1
          },
          {
            "l": "Paid by",
            "k": "paid_by",
            "t": "select",
            "o": [
              "Master — ship's cash",
              "Chief Engineer — ship's cash",
              "Office staff — personally",
              "Company card",
              "Port agent — on account"
            ],
            "req": 1
          },
          {
            "l": "Supplier",
            "k": "supplier",
            "req": 1
          }
        ]
      },
      {
        "h": "Why no prior approval",
        "f": [
          {
            "l": "Reason",
            "k": "why_retro",
            "t": "select",
            "o": [
              "Emergency — safety of crew / vessel",
              "Port requirement — pay on the spot",
              "Detention risk — service needed before departure",
              "Other (explain)"
            ],
            "req": 1
          },
          {
            "l": "Explanation",
            "k": "just",
            "t": "textarea",
            "req": 1
          },
          {
            "l": "Related record",
            "k": "rel",
            "p": "ESC-, PSC-, INC-, EQ-"
          },
          {
            "l": "Receipts / bills",
            "k": "rcpt_files",
            "t": "file",
            "req": 1
          },
          {
            "l": "Completion evidence (photo / report)",
            "k": "report_file",
            "t": "file"
          }
        ]
      },
      {
        "h": "Payment voucher — settlement",
        "f": [
          {
            "l": "Pay to (payee)",
            "k": "payee",
            "req": 1,
            "h": "Supplier on the invoice, or the person / card being reimbursed"
          },
          {
            "l": "Payment method",
            "k": "pay_method",
            "t": "select",
            "o": [
              "Bank transfer to supplier",
              "Company card — already charged",
              "Cash advance — settle",
              "Reimburse employee"
            ],
            "req": 1
          },
          {
            "l": "Bank name",
            "k": "bank"
          },
          {
            "l": "Account name",
            "k": "acct_name"
          },
          {
            "l": "Account no. / IBAN",
            "k": "acct_no",
            "h": "Shown masked on screens; full number only on the voucher for Finance"
          },
          {
            "l": "SWIFT / IFSC",
            "k": "swift"
          },
          {
            "l": "Amount to pay (USD)",
            "k": "pay_amt",
            "t": "number",
            "req": 1
          },
          {
            "l": "Pay by",
            "k": "pay_by",
            "t": "date",
            "req": 1
          },
          {
            "l": "Declaration",
            "k": "pv_decl",
            "t": "select",
            "o": [
              "I confirm the goods / service were received and this payment is due",
              "Partial payment — balance to follow"
            ],
            "req": 1
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-clm": {
    "title": "Approve Already-Paid Claim",
    "icon": "fa-receipt",
    "wide": 1,
    "wf": "WF-CLM",
    "next": "Finance settles the claim",
    "route": "Retrospective approval: check the receipts and the reason. Approving commits the amount on the line; Finance settles against the voucher.",
    "btns": [
      {
        "l": "Reject",
        "a": "reject",
        "c": "danger",
        "i": "fa-xmark"
      },
      {
        "l": "Return to claimant",
        "a": "return",
        "c": "gold",
        "i": "fa-rotate-left"
      },
      {
        "l": "Approve claim",
        "a": "approve",
        "c": "success",
        "i": "fa-check"
      }
    ],
    "sections": [
      {
        "h": "Claim",
        "f": [
          {
            "l": "Claim",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Claimed by",
            "k": "req",
            "t": "ro"
          },
          {
            "l": "Item / service",
            "k": "item",
            "t": "ro"
          },
          {
            "l": "Amount paid",
            "k": "amt",
            "t": "ro"
          },
          {
            "l": "Budget line",
            "k": "line",
            "t": "ro"
          },
          {
            "l": "Available on line now",
            "k": "avail_now",
            "t": "ro"
          },
          {
            "l": "Paid by",
            "k": "paid_by",
            "t": "ro"
          },
          {
            "l": "Paid on",
            "k": "paid_on_claim",
            "t": "ro"
          },
          {
            "l": "Reason",
            "k": "why_retro",
            "t": "ro"
          },
          {
            "l": "Explanation",
            "k": "just",
            "t": "rotext"
          }
        ]
      },
      {
        "h": "Payment voucher",
        "f": [
          {
            "l": "Voucher",
            "k": "pv_no",
            "t": "ro"
          },
          {
            "l": "Pay to",
            "k": "payee",
            "t": "ro"
          },
          {
            "l": "Method",
            "k": "pay_method",
            "t": "ro"
          },
          {
            "l": "Account",
            "k": "acct_mask",
            "t": "ro"
          },
          {
            "l": "Amount to pay",
            "k": "pay_amt_m",
            "t": "ro"
          },
          {
            "l": "Pay by",
            "k": "pay_by",
            "t": "ro"
          },
          {
            "l": "Invoice",
            "k": "inv_m",
            "t": "ro"
          },
          {
            "l": "PO / approved",
            "k": "po_m",
            "t": "ro"
          }
        ]
      },
      {
        "h": "Approval",
        "f": [
          {
            "l": "Checks",
            "k": "checks",
            "t": "checklist",
            "o": [
              "Receipts attached and readable",
              "Emergency / reason is genuine",
              "Amount reasonable for the item",
              "No duplicate claim for the same receipt"
            ]
          },
          {
            "l": "Remarks",
            "k": "remarks",
            "t": "textarea"
          }
        ]
      },
      {
        "h": "Reason (audit)",
        "f": [
          {
            "l": "Reason / note",
            "k": "reason",
            "t": "textarea",
            "reqOn": [
              "reject",
              "return"
            ],
            "p": "Why you are returning, rejecting or escalating — the other person and the auditor will read this"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-alloc": {
    "title": "Allocate Funds",
    "icon": "fa-hand-holding-dollar",
    "prefix": "ALC",
    "wf": "WF-ALC",
    "step": 1,
    "mine": false,
    "next": "Budget holder acknowledges",
    "route": "Moves money from the unallocated pool to the budget line now; the budget holder is notified and acknowledges.",
    "btns": [
      {
        "l": "Allocate",
        "a": "issue",
        "c": "pri",
        "i": "fa-hand-holding-dollar"
      }
    ],
    "sections": [
      {
        "h": "Allocation",
        "f": [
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
    "role": "SA"
  },
  "f-alloc-ack": {
    "title": "Acknowledge Allocation",
    "icon": "fa-handshake",
    "wf": "WF-ALC",
    "step": 2,
    "next": "Closed",
    "route": "Confirms you received the allocation. Return it with a reason if the amount or line is wrong.",
    "btns": [
      {
        "l": "Return to DPA",
        "a": "return",
        "c": "gold",
        "i": "fa-rotate-left"
      },
      {
        "l": "Acknowledge",
        "a": "acknowledge",
        "c": "pri",
        "i": "fa-check"
      }
    ],
    "sections": [
      {
        "f": [
          {
            "l": "Allocation",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Budget line",
            "k": "line",
            "t": "ro"
          },
          {
            "l": "Amount",
            "k": "amt",
            "t": "ro"
          },
          {
            "l": "Period",
            "k": "period",
            "t": "ro"
          },
          {
            "l": "Purpose / conditions",
            "k": "purpose",
            "t": "rotext"
          }
        ]
      },
      {
        "h": "Reason (audit)",
        "f": [
          {
            "l": "Reason / note",
            "k": "reason",
            "t": "textarea",
            "reqOn": [
              "return"
            ],
            "p": "Why you are returning, rejecting or escalating — the other person and the auditor will read this"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-btu-req": {
    "title": "Request Budget Top-up / Transfer",
    "icon": "fa-right-left",
    "prefix": "BTU",
    "wf": "WF-BTU",
    "step": 1,
    "mine": false,
    "next": "DPA decides",
    "route": "Top-up comes from the DPA's unallocated pool. A transfer moves available money between two of your own lines. Both need DPA approval.",
    "sections": [
      {
        "f": [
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
    ],
    "role": "SA"
  },
  "f-btu-decide": {
    "title": "Decide Top-up / Transfer",
    "icon": "fa-scale-balanced",
    "wf": "WF-BTU",
    "step": 2,
    "next": "Closed — ledger updated",
    "route": "Approving moves the money now (pool → line, or line → line). Reject needs a reason.",
    "btns": [
      {
        "l": "Reject",
        "a": "reject",
        "c": "danger",
        "i": "fa-xmark"
      },
      {
        "l": "Approve",
        "a": "approve",
        "c": "success",
        "i": "fa-check"
      }
    ],
    "sections": [
      {
        "f": [
          {
            "l": "Request",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Requested by",
            "k": "req",
            "t": "ro"
          },
          {
            "l": "Type",
            "k": "kind",
            "t": "ro"
          },
          {
            "l": "To line",
            "k": "line",
            "t": "ro"
          },
          {
            "l": "From line",
            "k": "from_line",
            "t": "ro"
          },
          {
            "l": "Amount",
            "k": "amt",
            "t": "ro"
          },
          {
            "l": "Unallocated pool now",
            "k": "pool_now",
            "t": "ro"
          },
          {
            "l": "Justification",
            "k": "just",
            "t": "rotext"
          },
          {
            "l": "Conditions",
            "k": "conditions",
            "t": "textarea"
          }
        ]
      },
      {
        "h": "Reason (audit)",
        "f": [
          {
            "l": "Reason / note",
            "k": "reason",
            "t": "textarea",
            "reqOn": [
              "reject"
            ],
            "p": "Why you are returning, rejecting or escalating — the other person and the auditor will read this"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-frl-req": {
    "title": "Request Fund Release",
    "icon": "fa-building-columns",
    "prefix": "FRL",
    "wf": "WF-FRL",
    "step": 1,
    "mine": false,
    "next": "Finance releases funds",
    "route": "Finance releases the tranche to the QHSE cost centre; it then appears in your unallocated pool.",
    "sections": [
      {
        "f": [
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
    ],
    "role": "SA"
  },
  "f-emr-data": {
    "title": "Monthly Fuel & Voyage Data",
    "icon": "fa-gas-pump",
    "wide": 1,
    "prefix": "EMR",
    "wf": "WF-EMR",
    "step": 1,
    "next": "Your validation (5d)",
    "route": "Submitted by the Chief Engineer from the vessel; the Env. Compliance Officer validates.",
    "sections": [
      {
        "h": "Period",
        "f": [
          {
            "l": "Vessel",
            "k": "vessel",
            "t": "select",
            "o": VS,
            "req": 1
          },
          {
            "l": "Month",
            "k": "month",
            "t": "month",
            "req": 1
          },
          {
            "l": "Distance sailed (nm)",
            "k": "distance_sailed_nm",
            "t": "number",
            "req": 1
          },
          {
            "l": "Hours under way",
            "k": "hours_under_way",
            "t": "number",
            "req": 1
          },
          {
            "l": "Cargo carried (t)",
            "k": "cargo_carried_t",
            "t": "number"
          },
          {
            "l": "EU / UK voyage share (%)",
            "k": "eu_uk_voyage_share",
            "t": "number",
            "h": "For EU MRV / ETS scope"
          }
        ]
      },
      {
        "h": "Fuel consumed",
        "f": [
          {
            "l": "Fuel",
            "k": "fuel",
            "t": "rows",
            "n": 2,
            "cols": [
              {
                "l": "Fuel type",
                "t": "select",
                "o": [
                  "VLSFO",
                  "HFO",
                  "MGO / MDO",
                  "LNG",
                  "Methanol",
                  "Biofuel blend"
                ]
              },
              {
                "l": "Consumed (t)",
                "t": "number"
              },
              {
                "l": "BDN reference"
              }
            ]
          },
          {
            "l": "BDNs and noon reports",
            "k": "bdns_and_noon_reports",
            "t": "file"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-jsa": {
    "title": "Job Safety Analysis (JSA)",
    "icon": "fa-list-ol",
    "wide": 1,
    "prefix": "JSA",
    "wf": "WF-RA",
    "step": 1,
    "next": "Master sign → completeness check",
    "route": "Attached to the related RA and follows the RA approval workflow.",
    "sections": [
      {
        "h": "Job",
        "f": [
          {
            "l": "Vessel",
            "k": "vessel",
            "t": "select",
            "o": VS,
            "req": 1
          },
          {
            "l": "Job title",
            "k": "task",
            "req": 1
          },
          {
            "l": "Related RA",
            "k": "related_ra",
            "p": "RA-..."
          },
          {
            "l": "Supervisor (rank)",
            "k": "supervisor_rank",
            "t": "select",
            "o": [
              "Master",
              "Chief Officer",
              "2nd Officer",
              "3rd Officer",
              "Chief Engineer",
              "2nd Engineer",
              "3rd Engineer",
              "Bosun",
              "AB",
              "OS",
              "Oiler",
              "Fitter",
              "Pumpman",
              "Cook",
              "Cadet"
            ]
          },
          {
            "l": "Date",
            "k": "date",
            "t": "date"
          },
          {
            "l": "Permits",
            "k": "permits",
            "t": "check",
            "o": [
              "Hot work",
              "Enclosed space",
              "Work aloft",
              "Overside",
              "Electrical isolation",
              "None"
            ]
          }
        ]
      },
      {
        "h": "Job steps",
        "f": [
          {
            "l": "Steps",
            "k": "steps",
            "t": "rows",
            "n": 3,
            "cols": [
              {
                "l": "#",
                "w": 30
              },
              {
                "l": "Job step",
                "w": 160
              },
              {
                "l": "Hazard",
                "w": 140
              },
              {
                "l": "Control measure",
                "w": 180
              },
              {
                "l": "Responsible",
                "t": "select",
                "o": [
                  "Master",
                  "Chief Officer",
                  "2nd Officer",
                  "3rd Officer",
                  "Chief Engineer",
                  "2nd Engineer",
                  "3rd Engineer",
                  "Bosun",
                  "AB",
                  "OS",
                  "Oiler",
                  "Fitter",
                  "Pumpman",
                  "Cook",
                  "Cadet"
                ]
              }
            ]
          }
        ]
      },
      {
        "h": "Sign-off",
        "f": [
          {
            "l": "Highest initial risk",
            "k": "score",
            "t": "select",
            "o": [
              "Low (1–5)",
              "Medium (6–11)",
              "High (12–19)",
              "Extreme (≥ 20)"
            ],
            "req": 1
          },
          {
            "l": "Toolbox talk held?",
            "k": "toolbox_talk_held",
            "t": "select",
            "o": [
              "Yes",
              "No — before start"
            ]
          },
          {
            "l": "Crew briefed",
            "k": "crew_briefed",
            "t": "number"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-insp": {
    "title": "Vessel Safety Inspection Report",
    "icon": "fa-magnifying-glass",
    "wide": 1,
    "prefix": "INSP",
    "wf": "WF-INSP",
    "step": 3,
    "next": "Master responds to findings (14d) → Safety Manager sign-off",
    "route": "The Master is sent the findings to respond to; then the Safety Manager signs off.",
    "sections": [
      {
        "h": "Inspection",
        "f": [
          {
            "l": "Vessel",
            "k": "vessel",
            "t": "select",
            "o": VS,
            "req": 1
          },
          {
            "l": "Type",
            "k": "type",
            "t": "select",
            "o": [
              "Quarterly Safety",
              "Enclosed Space Focus",
              "Pre-PSC Safety Readiness",
              "Post-Incident",
              "Follow-up"
            ],
            "req": 1
          },
          {
            "l": "Date",
            "k": "date",
            "t": "date",
            "req": 1
          },
          {
            "l": "Port",
            "k": "port",
            "req": 1
          },
          {
            "l": "Master",
            "k": "master"
          },
          {
            "l": "Accompanied by",
            "k": "accompanied_by",
            "t": "select",
            "o": [
              "Chief Officer",
              "Vessel Safety Officer",
              "Chief Engineer",
              "Master"
            ]
          }
        ]
      },
      {
        "h": "Fire fighting (FFA)",
        "f": [
          {
            "l": "FFA",
            "k": "ffa",
            "t": "checklist",
            "o": [
              "Extinguishers in date and in place",
              "Fire hoses, nozzles, hydrants serviceable",
              "Fixed CO₂ / foam system inspected",
              "Fire doors self-closing",
              "Fireman's outfits complete",
              "Fire control plan posted"
            ]
          }
        ]
      },
      {
        "h": "Life-saving (LSA)",
        "f": [
          {
            "l": "LSA",
            "k": "lsa",
            "t": "checklist",
            "o": [
              "Lifeboats & davits operational",
              "Liferafts serviced, HRU in date",
              "Lifejackets & lights complete",
              "Immersion suits in date",
              "EPIRB / SART tested",
              "Muster list up to date"
            ]
          }
        ]
      },
      {
        "h": "Safe working",
        "f": [
          {
            "l": "Safe working",
            "k": "safe_working",
            "t": "checklist",
            "o": [
              "PTW system in use and filed",
              "Enclosed space entry equipment ready",
              "Gas detectors calibrated",
              "PPE worn correctly",
              "Housekeeping acceptable",
              "Toolbox talks recorded"
            ]
          }
        ]
      },
      {
        "h": "Findings",
        "f": [
          {
            "l": "Findings",
            "k": "findings",
            "t": "rows",
            "n": 2,
            "cols": [
              {
                "l": "Finding",
                "w": 220
              },
              {
                "l": "Area",
                "t": "select",
                "o": [
                  "FFA",
                  "LSA",
                  "PTW",
                  "Enclosed space",
                  "PPE",
                  "Housekeeping",
                  "Documentation"
                ]
              },
              {
                "l": "Severity",
                "t": "select",
                "o": [
                  "Observation",
                  "Minor",
                  "Major",
                  "Critical"
                ]
              },
              {
                "l": "Rectify by",
                "t": "date"
              }
            ]
          },
          {
            "l": "Overall rating",
            "k": "rating",
            "t": "select",
            "o": [
              "Good",
              "Satisfactory",
              "Needs improvement",
              "Poor"
            ],
            "req": 1
          },
          {
            "l": "Summary",
            "k": "summary",
            "t": "textarea"
          },
          {
            "l": "Photos",
            "k": "photos",
            "t": "file"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-ppe": {
    "title": "PPE Issue Record",
    "icon": "fa-helmet-safety",
    "prefix": "PPE",
    "wf": "WF-PPE",
    "next": "PPE register updated",
    "route": "Stock below minimum automatically raises a spend request.",
    "sections": [
      {
        "f": [
          {
            "l": "Vessel",
            "k": "vessel",
            "t": "select",
            "o": VS,
            "req": 1
          },
          {
            "l": "Crew name",
            "k": "crew",
            "req": 1
          },
          {
            "l": "Rank",
            "k": "rank",
            "t": "select",
            "o": [
              "Master",
              "Chief Officer",
              "2nd Officer",
              "3rd Officer",
              "Chief Engineer",
              "2nd Engineer",
              "3rd Engineer",
              "Bosun",
              "AB",
              "OS",
              "Oiler",
              "Fitter",
              "Pumpman",
              "Cook",
              "Cadet"
            ],
            "req": 1
          },
          {
            "l": "Item",
            "k": "item",
            "t": "select",
            "o": [
              "Safety helmet",
              "Safety shoes",
              "Coverall",
              "Gloves — general",
              "Gloves — chemical",
              "Goggles",
              "Ear defenders",
              "Full-body harness",
              "Chemical suit",
              "Respirator"
            ],
            "req": 1
          },
          {
            "l": "Size",
            "k": "size"
          },
          {
            "l": "Quantity",
            "k": "qty",
            "t": "number",
            "v": "1"
          },
          {
            "l": "Issue date",
            "k": "date",
            "t": "date",
            "req": 1
          },
          {
            "l": "Reason",
            "k": "reason",
            "t": "select",
            "o": [
              "New joiner",
              "Replacement — worn",
              "Replacement — damaged",
              "Additional"
            ]
          },
          {
            "l": "Crew signature",
            "k": "crew_signature",
            "t": "file"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-invrep-sub": {
    "title": "Investigation Report",
    "icon": "fa-file-circle-check",
    "wide": 1,
    "prefix": "INV",
    "wf": "WF-INC",
    "step": 4,
    "next": "Safety Manager approval (5d)",
    "route": "Goes to the Safety Manager for approval; approved CAPAs are sent to their owners.",
    "sections": [
      {
        "h": "1. Case",
        "f": [
          {
            "l": "Incident",
            "k": "inc",
            "t": "select",
            "o": [
              "INC-2026-036 — Mooring snap-back, MV Sea Venture",
              "INC-2026-039 — Davit winch motor, MT Global Horizon"
            ],
            "req": 1
          },
          {
            "l": "Method",
            "k": "m",
            "t": "select",
            "o": [
              "5-Why",
              "RCA",
              "Bow-Tie",
              "HFACS"
            ],
            "req": 1
          },
          {
            "l": "Investigation team",
            "k": "investigation_team",
            "p": "Names"
          },
          {
            "l": "Date of site visit / interview",
            "k": "date_of_site_visit_interview",
            "t": "date"
          }
        ]
      },
      {
        "h": "2. Sequence of events",
        "f": [
          {
            "l": "Timeline",
            "k": "tl",
            "t": "rows",
            "n": 3,
            "cols": [
              {
                "l": "Time",
                "w": 70
              },
              {
                "l": "Event",
                "w": 320
              }
            ]
          }
        ]
      },
      {
        "h": "3. Witness statements",
        "f": [
          {
            "l": "Witnesses",
            "k": "wit",
            "t": "rows",
            "n": 2,
            "cols": [
              {
                "l": "Name",
                "w": 140
              },
              {
                "l": "Rank",
                "t": "select",
                "o": [
                  "Master",
                  "Chief Officer",
                  "2nd Officer",
                  "3rd Officer",
                  "Chief Engineer",
                  "2nd Engineer",
                  "3rd Engineer",
                  "Bosun",
                  "AB",
                  "OS",
                  "Oiler",
                  "Fitter",
                  "Pumpman",
                  "Cook",
                  "Cadet"
                ]
              },
              {
                "l": "Summary of statement",
                "w": 280
              }
            ]
          }
        ]
      },
      {
        "h": "4. Analysis",
        "f": [
          {
            "l": "5-Why",
            "k": "why",
            "t": "rows",
            "n": 3,
            "cols": [
              {
                "l": "Why?",
                "w": 300
              },
              {
                "l": "Because…",
                "w": 300
              }
            ]
          },
          {
            "l": "Root cause categories",
            "k": "root_cause_categories",
            "t": "check",
            "o": [
              "Procedure inadequate",
              "Procedure not followed",
              "Training / competence",
              "Supervision",
              "Equipment design",
              "Maintenance",
              "Communication",
              "Fatigue / workload",
              "Risk not assessed",
              "Management system"
            ]
          },
          {
            "l": "Root cause statement",
            "k": "rc",
            "t": "textarea",
            "req": 1
          }
        ]
      },
      {
        "h": "5. Recommendations",
        "f": [
          {
            "l": "Proposed CAPA",
            "k": "capa",
            "t": "rows",
            "n": 2,
            "cols": [
              {
                "l": "Action",
                "w": 260
              },
              {
                "l": "Type",
                "t": "select",
                "o": [
                  "Corrective",
                  "Preventive"
                ]
              },
              {
                "l": "Owner",
                "t": "select",
                "o": [
                  "Master",
                  "Chief Officer",
                  "Chief Engineer",
                  "Technical Supt.",
                  "Safety Supt.",
                  "Fleet Safety Officer"
                ]
              },
              {
                "l": "Due",
                "t": "date"
              }
            ]
          },
          {
            "l": "Lessons learned for fleet",
            "k": "lessons_learned_for_fleet",
            "t": "textarea"
          },
          {
            "l": "Evidence pack",
            "k": "evidence_pack",
            "t": "file"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-bul-draft": {
    "title": "Draft Safety Bulletin",
    "icon": "fa-bullhorn",
    "prefix": "SB",
    "wf": "WF-BUL",
    "step": 1,
    "next": "Safety Manager approval (2d)",
    "route": "The Safety Manager approves and issues; you cannot issue to the fleet directly.",
    "sections": [
      {
        "f": [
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
            "k": "related_record",
            "p": "INC-, NM-"
          },
          {
            "l": "Title",
            "k": "title",
            "req": 1,
            "full": 1
          },
          {
            "l": "What happened",
            "k": "what_happened",
            "t": "textarea",
            "req": 1
          },
          {
            "l": "Why it happened",
            "k": "why_it_happened",
            "t": "textarea"
          },
          {
            "l": "What every vessel must do",
            "k": "what_every_vessel_must_do",
            "t": "textarea",
            "req": 1
          },
          {
            "l": "Images",
            "k": "images",
            "t": "file"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-ncr-req": {
    "title": "Request NCR",
    "icon": "fa-circle-exclamation",
    "prefix": "NCRR",
    "wf": "WF-NCRR",
    "step": 1,
    "next": "QHSE Manager decides and raises NCR (3d)",
    "route": "NCRs are raised by the QHSE Manager, who owns the NCR register.",
    "sections": [
      {
        "f": [
          {
            "l": "Vessel",
            "k": "vessel",
            "t": "select",
            "o": VS,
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
            "k": "requirement_not_met",
            "t": "textarea",
            "p": "SMS procedure / regulation reference"
          },
          {
            "l": "Evidence",
            "k": "evidence",
            "t": "file"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-ack-chase": {
    "title": "Chase Bulletin Acknowledgement",
    "icon": "fa-envelope-circle-check",
    "wf": "WF-BUL",
    "step": 5,
    "next": "Safety Manager (escalate at day 10)",
    "route": "If vessels still have not acknowledged, sending passes it to the Safety Manager.",
    "btns": [
      {
        "l": "Escalate to Safety Manager",
        "a": "send",
        "c": "orange",
        "i": "fa-arrow-up"
      },
      {
        "l": "Close — all acknowledged",
        "a": "close",
        "c": "success",
        "i": "fa-check"
      }
    ],
    "sections": [
      {
        "f": [
          {
            "l": "Bulletin",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Title",
            "k": "title",
            "t": "ro"
          },
          {
            "l": "Acknowledgements",
            "k": "acknowledgements",
            "t": "checklist",
            "o": VS
          },
          {
            "l": "Reminder sent to",
            "k": "reminder_sent_to",
            "t": "check",
            "o": [
              "Master by email",
              "Master by DexCentral message",
              "Vessel Safety Officer"
            ]
          },
          {
            "l": "Notes",
            "k": "notes",
            "t": "textarea"
          }
        ]
      }
    ],
    "endOn": [
      "close"
    ],
    "role": "SA"
  },
  "f-cert": {
    "title": "Safety Certificate / Service Entry",
    "icon": "fa-certificate",
    "prefix": "CERT",
    "next": "Certificate tracker updated",
    "route": "Alerts are sent automatically 60 / 30 / 7 days before expiry.",
    "sections": [
      {
        "f": [
          {
            "l": "Vessel",
            "k": "vessel",
            "t": "select",
            "o": VS,
            "req": 1
          },
          {
            "l": "Certificate / service",
            "k": "cert",
            "t": "select",
            "o": [
              "Liferaft service",
              "HRU",
              "Fire extinguisher service",
              "SCBA hydrostatic test",
              "Fixed CO₂ system",
              "EPIRB shore-based maintenance",
              "Lifeboat on-load release",
              "Immersion suit test",
              "Gas detector calibration"
            ],
            "req": 1
          },
          {
            "l": "Item / serial",
            "k": "item"
          },
          {
            "l": "Service provider",
            "k": "service_provider"
          },
          {
            "l": "Done on",
            "k": "done",
            "t": "date",
            "req": 1
          },
          {
            "l": "Expires",
            "k": "exp",
            "t": "date",
            "req": 1
          },
          {
            "l": "Certificate scan",
            "k": "certificate_scan",
            "t": "file"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-act": {
    "title": "Complete Step",
    "icon": "fa-circle-check",
    "sections": [
      {
        "f": [
          {
            "l": "Record",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Title",
            "k": "title",
            "t": "ro"
          },
          {
            "l": "Step",
            "k": "step",
            "t": "ro"
          },
          {
            "l": "Previous action",
            "k": "prev",
            "t": "ro"
          },
          {
            "l": "Remarks",
            "k": "remarks",
            "t": "textarea"
          },
          {
            "l": "Attachment",
            "k": "attachment",
            "t": "file"
          }
        ]
      },
      {
        "h": "Reason (audit)",
        "f": [
          {
            "l": "Reason / note",
            "k": "reason",
            "t": "textarea",
            "reqOn": [
              "return"
            ],
            "p": "Why you are returning, rejecting or escalating — the other person and the auditor will read this"
          }
        ]
      }
    ],
    "btns": [
      {
        "l": "Return",
        "a": "return",
        "c": "gold",
        "i": "fa-rotate-left"
      },
      {
        "l": "Submit",
        "a": "approve",
        "c": "pri",
        "i": "fa-check"
      }
    ],
    "next": "Next step in workflow",
    "mine": false,
    "role": "SA"
  },
  "f-task-ack": {
    "title": "Acknowledge Task",
    "icon": "fa-handshake",
    "wf": "WF-TSK",
    "step": 2,
    "next": "Acknowledged — Close Out by due date",
    "route": "Acknowledging tells the assigner you accept the task and due date. Use Request Clarification if something is unclear.",
    "btns": [
      {
        "l": "Request Clarification",
        "a": "return",
        "c": "gold",
        "i": "fa-circle-question"
      },
      {
        "l": "Acknowledge",
        "a": "acknowledge",
        "c": "pri",
        "i": "fa-check"
      }
    ],
    "sections": [
      {
        "f": [
          {
            "l": "Task",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Title",
            "k": "task",
            "t": "ro"
          },
          {
            "l": "Assigned by",
            "k": "req",
            "t": "ro"
          },
          {
            "l": "Due date",
            "k": "due",
            "t": "ro"
          },
          {
            "l": "Priority",
            "k": "pri",
            "t": "ro"
          },
          {
            "l": "Related record",
            "k": "rel",
            "t": "ro"
          },
          {
            "l": "Instructions",
            "k": "instr",
            "t": "ro",
            "full": 1
          },
          {
            "l": "Planned completion",
            "k": "plan",
            "t": "date"
          },
          {
            "l": "Comment / question to assigner",
            "k": "comment_question_to_assigner",
            "t": "textarea"
          }
        ]
      },
      {
        "h": "Reason (audit)",
        "f": [
          {
            "l": "Reason / note",
            "k": "reason",
            "t": "textarea",
            "reqOn": [
              "return"
            ],
            "p": "Why you are returning, rejecting or escalating — the other person and the auditor will read this"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-task-close": {
    "title": "Close Out Task",
    "icon": "fa-flag-checkered",
    "wf": "WF-TSK",
    "step": 3,
    "next": "Closed Out — assigner to Verify & Close",
    "route": "Close Out sends your work and evidence to the assigner. Only the assigner can Close the task.",
    "btns": [
      {
        "l": "Save Progress",
        "a": "draft"
      },
      {
        "l": "Close Out",
        "a": "closeout",
        "c": "pri",
        "i": "fa-flag-checkered"
      }
    ],
    "sections": [
      {
        "h": "Task",
        "f": [
          {
            "l": "Task",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Title",
            "k": "task",
            "t": "ro"
          },
          {
            "l": "Due date",
            "k": "due",
            "t": "ro"
          },
          {
            "l": "Expected evidence",
            "k": "evid",
            "t": "ro"
          },
          {
            "l": "Instructions",
            "k": "instr",
            "t": "ro",
            "full": 1
          }
        ]
      },
      {
        "h": "Close-out",
        "f": [
          {
            "l": "What was done",
            "k": "closeout",
            "t": "textarea",
            "req": 1
          },
          {
            "l": "Records created / updated",
            "k": "recs",
            "p": "e.g. INSP-2026-093, DRL register"
          },
          {
            "l": "Completed on",
            "k": "done",
            "t": "date",
            "req": 1
          },
          {
            "l": "Hours spent",
            "k": "hours_spent",
            "t": "number"
          },
          {
            "l": "Open issues left",
            "k": "open_issues_left",
            "t": "textarea",
            "p": "Anything the assigner should know"
          },
          {
            "l": "Evidence",
            "k": "evidence",
            "t": "file"
          }
        ]
      }
    ],
    "role": "SA"
  },
  "f-task-verify": {
    "title": "Verify Close-Out",
    "icon": "fa-clipboard-check",
    "wf": "WF-TSK",
    "step": 4,
    "next": "Closed",
    "route": "Verify & Close ends the task. Reopen sends it back to the assignee with your reason.",
    "btns": [
      {
        "l": "Reopen",
        "a": "return",
        "c": "gold",
        "i": "fa-rotate-left"
      },
      {
        "l": "Verify & Close",
        "a": "close",
        "c": "success",
        "i": "fa-check"
      }
    ],
    "sections": [
      {
        "h": "Close-out received",
        "f": [
          {
            "l": "Task",
            "k": "ref",
            "t": "ro"
          },
          {
            "l": "Title",
            "k": "task",
            "t": "ro"
          },
          {
            "l": "Assignee",
            "k": "assignee",
            "t": "ro"
          },
          {
            "l": "Due date",
            "k": "due",
            "t": "ro"
          },
          {
            "l": "What was done",
            "k": "closeout",
            "t": "ro",
            "full": 1
          },
          {
            "l": "Records created / updated",
            "k": "recs",
            "t": "ro"
          }
        ]
      },
      {
        "h": "Verification",
        "f": [
          {
            "l": "Checks",
            "k": "checks",
            "t": "checklist",
            "o": [
              "Task done as instructed",
              "Evidence attached and readable",
              "Related records updated in DexCentral",
              "Completed by due date"
            ]
          },
          {
            "l": "Reason",
            "k": "reason",
            "t": "textarea",
            "reqOn": [
              "return"
            ]
          }
        ]
      }
    ],
    "role": "SA"
  }
}
;

/* Forms the vessel starts (reference VFORMS) — the office sees "Started by the vessel", not a Start button. */
export const VESSEL_STARTED_FORMS = [
  'f-inc', 'f-nm', 'f-obs', 'f-ra', 'f-jsa', 'f-eq', 'f-ppe',
  'f-drill-report', 'f-tbt-report', 'f-mtg-report', 'f-emr-data',
];

Object.entries(L1_FORMS).forEach(([id, f]) => {
  f.id = id;
  if (VESSEL_STARTED_FORMS.includes(id)) f.blocked = true;
});

/* Legacy aliases used in earlier drafts */
L1_FORMS['f-drill'] = L1_FORMS['f-drill-report'];
L1_FORMS['f-tbt'] = L1_FORMS['f-tbt-report'];
L1_FORMS['f-mtg'] = L1_FORMS['f-mtg-report'];
