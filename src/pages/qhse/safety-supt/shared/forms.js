export const forms = {
  "f-inc": {
    title: "Incident Report",
    sections: [
      {
        heading: "1. Event details",
        fields: [
          {
            l: "Vessel",
            k: "vessel",
            t: "select",
            o: [],
            req: 1,
          },
          {
            l: "Date & time (UTC)",
            k: "dt",
            t: "datetime-local",
            req: 1,
          },
          {
            l: "Location on board",
            k: "loc",
            t: "select",
            o: [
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
              "Alongside / quay",
            ],
            req: 1,
          },
          {
            l: "Voyage phase",
            t: "select",
            o: [
              "At sea",
              "Port — alongside",
              "Port — anchorage",
              "Manoeuvring / pilotage",
              "Dry dock",
              "Cargo operations",
              "Bunkering",
            ],
          },
          {
            l: "Port / position",
          },
          {
            l: "Reported by (rank)",
            k: "rep",
            t: "select",
            o: [
              "Master",
              "Chief Officer",
              "Chief Engineer",
              "Vessel Safety Officer",
              "2nd Officer",
              "2nd Engineer",
              "Bosun",
              "Other",
            ],
            req: 1,
          },
        ],
      },
      {
        heading: "2. Classification",
        fields: [
          {
            l: "Incident type",
            k: "type",
            t: "select",
            o: [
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
              "Medical",
            ],
            req: 1,
          },
          {
            l: "Actual severity",
            k: "sev",
            t: "select",
            o: [
              "1 Negligible",
              "2 Minor",
              "3 Moderate",
              "4 Major",
              "5 Catastrophic",
            ],
            req: 1,
          },
          {
            l: "Potential severity",
            t: "select",
            o: [
              "1 Negligible",
              "2 Minor",
              "3 Moderate",
              "4 Major",
              "5 Catastrophic",
            ],
          },
          {
            l: "Days lost (if injury)",
            t: "number",
          },
          {
            l: "Reportable to Flag State?",
            t: "select",
            o: ["No", "Yes", "Unsure"],
          },
          {
            l: "P&I Club notified?",
            t: "select",
            o: ["No", "Yes", "Not required"],
          },
        ],
      },
      {
        heading: "3. Persons involved",
        fields: [
          {
            l: "Persons involved",
            k: "persons",
            t: "rows",
            cols: [
              {
                l: "Name",
              },
              {
                l: "Rank",
              },
              {
                l: "Injury type",
                t: "select",
                o: [
                  "None",
                  "Cut / laceration",
                  "Fracture",
                  "Burn",
                  "Sprain",
                  "Crush",
                  "Head injury",
                  "Other",
                ],
              },
              {
                l: "Body part",
              },
              {
                l: "Treatment",
                t: "select",
                o: [
                  "None",
                  "First aid on board",
                  "Medical ashore",
                  "Hospitalised",
                  "MEDEVAC",
                ],
              },
            ],
          },
        ],
      },
      {
        heading: "4. Description",
        fields: [
          {
            l: "What happened?",
            k: "desc",
            t: "textarea",
            req: 1,
          },
          {
            l: "Immediate actions taken",
            t: "textarea",
            req: 1,
          },
          {
            l: "Immediate causes (initial view)",
            t: "check",
            o: [
              "PPE not worn",
              "Procedure not followed",
              "Equipment failure",
              "Poor housekeeping",
              "Fatigue",
              "Communication",
              "Weather",
              "Inadequate supervision",
              "Unknown yet",
            ],
          },
          {
            l: "Photos / statements",
            t: "file",
          },
        ],
      },
    ],
  },
  "f-nm": {
    title: "Near Miss Report",
    sections: [
      {
        heading: "Near miss",
        fields: [
          {
            l: "Vessel",
            k: "vessel",
            t: "select",
            o: [],
            req: 1,
          },
          {
            l: "Date",
            t: "date",
            req: 1,
          },
          {
            l: "Category",
            k: "cat",
            t: "select",
            o: [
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
              "Other",
            ],
            req: 1,
          },
          {
            l: "Potential severity",
            k: "pot",
            t: "select",
            o: [
              "1 Negligible",
              "2 Minor",
              "3 Moderate",
              "4 Major",
              "5 Catastrophic",
            ],
            req: 1,
          },
          {
            l: "Location on board",
          },
          {
            l: "Reported by",
            k: "rep",
            t: "select",
            o: [
              "Anonymous",
              "AB Seaman",
              "Bosun",
              "Oiler",
              "3rd Officer",
              "2nd Officer",
              "Chief Officer",
              "Cadet",
              "Other",
            ],
          },
          {
            l: "What happened?",
            k: "desc",
            t: "textarea",
            req: 1,
          },
          {
            l: "What could have happened?",
            t: "textarea",
          },
          {
            l: "Immediate action taken",
            t: "textarea",
          },
          {
            l: "Photo",
            t: "file",
          },
        ],
      },
    ],
  },
  "f-obs": {
    title: "Safety Observation",
    sections: [
      {
        heading: "Observation",
        fields: [
          {
            l: "Vessel",
            k: "vessel",
            t: "select",
            o: [],
            req: 1,
          },
          {
            l: "Date",
            t: "date",
            req: 1,
          },
          {
            l: "Category",
            k: "cat",
            t: "select",
            o: [
              "PPE",
              "Housekeeping",
              "Lifting",
              "Working at height",
              "Navigation",
              "Enclosed space",
              "Hot work",
              "Tools & equipment",
              "Mooring",
              "Behaviour",
            ],
            req: 1,
          },
          {
            l: "Type",
            k: "type",
            t: "select",
            o: ["Safe act", "Unsafe act", "Unsafe condition"],
            req: 1,
          },
          {
            l: "Observer (rank)",
            k: "obs",
            t: "select",
            o: [
              "Vessel Safety Officer",
              "Master",
              "Chief Officer",
              "Chief Engineer",
              "Bosun",
              "Fleet Safety Officer (visit)",
            ],
          },
          {
            l: "Stop-work applied?",
            t: "select",
            o: ["No", "Yes"],
          },
          {
            l: "Description",
            k: "desc",
            t: "textarea",
            req: 1,
          },
          {
            l: "Intervention / action taken",
            k: "act",
            t: "textarea",
            req: 1,
          },
        ],
      },
    ],
  },
  "f-ra": {
    title: "Risk Assessment",
    sections: [
      {
        heading: "1. Task",
        fields: [
          {
            l: "Vessel",
            k: "vessel",
            t: "select",
            o: [],
            req: 1,
          },
          {
            l: "Task / activity",
            k: "task",
            req: 1,
          },
          {
            l: "Location",
          },
          {
            l: "Frequency",
            t: "select",
            o: ["Routine", "Non-routine", "One-off", "Emergency"],
          },
          {
            l: "Team size",
            t: "number",
          },
          {
            l: "Planned date",
            t: "date",
          },
        ],
      },
      {
        heading: "2. Hazards & controls (5 × 5 matrix)",
        fields: [
          {
            l: "Hazard lines",
            k: "haz",
            t: "rows",
            cols: [
              {
                l: "Hazard",
                w: 140,
              },
              {
                l: "Consequence",
                w: 120,
              },
              {
                l: "L",
                t: "select",
                o: ["1", "2", "3", "4", "5"],
              },
              {
                l: "S",
                t: "select",
                o: ["1", "2", "3", "4", "5"],
              },
              {
                l: "Initial risk",
                t: "calc",
              },
              {
                l: "Controls",
                w: 160,
              },
              {
                l: "Res. L",
                t: "select",
                o: ["1", "2", "3", "4", "5"],
              },
              {
                l: "Res. S",
                t: "select",
                o: ["1", "2", "3", "4", "5"],
              },
              {
                l: "Residual",
                t: "calc",
              },
            ],
          },
        ],
      },
      {
        heading: "3. Requirements",
        fields: [
          {
            l: "Permits required",
            t: "check",
            o: [
              "Hot work",
              "Enclosed space",
              "Work aloft",
              "Overside",
              "Electrical isolation",
              "None",
            ],
          },
          {
            l: "PPE required",
            t: "check",
            o: [
              "Helmet",
              "Safety shoes",
              "Gloves",
              "Goggles",
              "Harness",
              "SCBA",
              "Gas detector",
              "Coverall",
              "Ear protection",
            ],
          },
          {
            l: "Highest initial risk",
            k: "score",
            t: "select",
            o: ["Low (1–5)", "Medium (6–11)", "High (12–19)", "Extreme (≥ 20)"],
            req: 1,
          },
          {
            l: "Review date",
            t: "date",
          },
        ],
      },
    ],
  },
  "m-capa": {
    title: "Create CAPA",
    icon: "fa-rotate",
    route: "Owner is notified. Reminder 3 days before due; escalates to Safety Manager at due + 7 days.",
    sections: [
      {
        heading: "Corrective / preventive action",
        fields: [
          {
            l: "Source reference",
            k: "src",
            p: "INC-, NM-, INSP-, NCR-",
            req: 1,
          },
          {
            l: "Type",
            k: "type",
            t: "select",
            o: ["Corrective", "Preventive", "Both"],
          },
          {
            l: "Vessel",
            k: "vessel",
            t: "select",
            o: ["MV Pacific Voyager", "MV Oceanic Pride", "MT Pacific Star", "MV Crystal Bay", "MT Global Horizon", "MV Sea Venture"],
            req: 1,
          },
          {
            l: "Owner",
            k: "owner",
            t: "select",
            o: [
              "Master",
              "Chief Officer",
              "Chief Engineer",
              "Vessel Safety Officer",
              "Safety Superintendent",
              "Fleet Safety Officer",
              "Technical Superintendent",
            ],
            req: 1,
          },
          {
            l: "Due date",
            k: "due",
            t: "date",
            req: 1,
          },
          {
            l: "Severity",
            k: "severity",
            t: "select",
            o: ["Minor", "Major"],
          },
          {
            l: "Root cause",
            k: "rc",
            t: "textarea",
            req: 1,
          },
          {
            l: "Action required",
            k: "act",
            t: "textarea",
            req: 1,
          },
          {
            l: "Verification method",
            k: "verification_method",
            t: "select",
            o: [
              "Document review",
              "Photo / video evidence",
              "Next inspection",
              "Remote interview",
            ],
          },
        ],
      },
    ],
  },
  "f-eq": {
    title: "Equipment Record / Defect Report",
    sections: [
      {
        heading: "Equipment",
        fields: [
          {
            l: "Vessel",
            k: "vessel",
            t: "select",
            o: [],
            req: 1,
          },
          {
            l: "Equipment type",
            k: "etype",
            t: "select",
            o: ["LSA", "FFA", "Comms", "Navigation safety", "PPE"],
            req: 1,
          },
          {
            l: "Item",
            k: "item",
            req: 1,
          },
          {
            l: "Serial / tag no.",
          },
          {
            l: "Location on board",
          },
          {
            l: "Quantity",
            k: "qty",
            t: "number",
          },
          {
            l: "Last service",
            t: "date",
          },
          {
            l: "Next service due",
            t: "date",
          },
        ],
      },
      {
        heading: "Condition",
        fields: [
          {
            l: "Condition",
            k: "cond",
            t: "select",
            o: [
              "Serviceable",
              "Defective",
              "Expired / overdue service",
              "Missing",
              "Condemned",
            ],
            req: 1,
          },
          {
            l: "PSC detainable?",
            k: "det",
            t: "select",
            o: ["No", "Yes", "Possible"],
          },
          {
            l: "Defect description",
            t: "textarea",
          },
          {
            l: "Action required",
            t: "select",
            o: [
              "None",
              "Service at next port",
              "Replace before sailing",
              "Order spares",
              "Shore service",
              "Notify Class",
            ],
          },
          {
            l: "Evidence",
            t: "file",
          },
        ],
      },
    ],
  },
  "m-escalate": {
    title: "Raise Escalation",
    icon: "fa-arrow-up-right-from-square",
    route: "The person you escalate to must acknowledge, then resolve, return it with a reason, or escalate further. You confirm the resolution.",
    sections: [
      {
        heading: "Escalation",
        fields: [
          {
            l: "Escalate to",
            k: "to",
            t: "select",
            o: [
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
              "MD Director",
            ],
            req: 1,
          },
          {
            l: "Reason",
            k: "why",
            t: "select",
            o: [
              "Serious incident",
              "Detention risk",
              "Budget above my limit",
              "Equipment defect not actioned",
              "Crew competency gap",
              "SLA breached — no response",
              "Safety concern",
              "Decision above my authority",
              "Regulatory / vetting risk",
            ],
            req: 1,
          },
          {
            l: "Priority",
            k: "pri",
            t: "select",
            o: ["Normal", "High", "Critical"],
            req: 1,
          },
          {
            l: "Related record",
            k: "rel",
            p: "INC-, EQ-, RA-, DRL-…",
          },
          {
            l: "Vessel",
            k: "vessel",
            t: "select",
            o: ["All", "MV Pacific Voyager", "MV Oceanic Pride", "MT Pacific Star", "MV Crystal Bay", "MT Global Horizon", "MV Sea Venture"],
          },
          { l: "Decision needed by", k: "need_by", t: "date" },
          {
            l: "Subject",
            k: "subj",
            req: 1,
          },
          {
            l: "Details & decision needed",
            k: "details",
            t: "textarea",
            req: 1,
            p: "What happened, what you tried, and what you need the other person to decide",
          },
          {
            l: "Attachments",
            k: "attachments",
            t: "file",
          },
        ],
      },
    ],
  },
  "m-report": {
    title: "Generate Report",
    icon: "fa-file-lines",
    route: "Report is generated and saved to Reports.",
    submitLabel: "Generate",
    sections: [
      {
        heading: "",
        fields: [
          {
            l: "Report",
            k: "rep",
            t: "select",
            o: [
              "Monthly Fleet Safety Report",
              "Incident Investigation Pack",
              "Management Review Input",
              "Drill Compliance",
              "CAPA Status",
              "PTW Compliance",
              "Near Miss Trend",
              "My Records Summary",
            ],
            req: 1,
          },
          {
            l: "Period",
            t: "select",
            o: ["April 2026", "Q1 2026", "YTD 2026"],
          },
          {
            l: "Vessels",
            t: "select",
            o: ["All Vessels", "MV Pacific Voyager", "MV Oceanic Pride", "MT Pacific Star", "MV Crystal Bay", "MT Global Horizon", "MV Sea Venture"],
          },
          {
            l: "Format",
            t: "select",
            o: ["PDF", "Excel", "Word"],
          },
          {
            l: "Send to",
            t: "select",
            o: ["Download only", "Safety Manager", "DPA", "DPA + QHSE Manager"],
          },
        ],
      },
    ],
  },
  "f-jsa": {
    title: "Job Safety Analysis (JSA)",
    sections: [
      {
        heading: "Job",
        fields: [
          {
            l: "Vessel",
            k: "vessel",
            t: "select",
            o: [],
            req: 1,
          },
          {
            l: "Job title",
            k: "task",
            req: 1,
          },
          {
            l: "Related RA",
          },
          {
            l: "Supervisor (rank)",
            t: "select",
            o: [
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
              "Cadet",
            ],
          },
          {
            l: "Date",
            t: "date",
          },
          {
            l: "Permits",
            t: "check",
            o: [
              "Hot work",
              "Enclosed space",
              "Work aloft",
              "Overside",
              "Electrical isolation",
              "None",
            ],
          },
        ],
      },
      {
        heading: "Job steps",
        fields: [
          {
            l: "Steps",
            k: "steps",
            t: "rows",
            cols: [
              {
                l: "#",
                w: 30,
              },
              {
                l: "Job step",
                w: 160,
              },
              {
                l: "Hazard",
                w: 140,
              },
              {
                l: "Control measure",
                w: 180,
              },
              {
                l: "Responsible",
                t: "select",
                o: [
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
                  "Cadet",
                ],
              },
            ],
          },
        ],
      },
      {
        heading: "Sign-off",
        fields: [
          {
            l: "Highest initial risk",
            k: "score",
            t: "select",
            o: ["Low (1–5)", "Medium (6–11)", "High (12–19)", "Extreme (≥ 20)"],
            req: 1,
          },
          {
            l: "Toolbox talk held?",
            t: "select",
            o: ["Yes", "No — before start"],
          },
          {
            l: "Crew briefed",
            t: "number",
          },
        ],
      },
    ],
  },
  "f-drill": {
    title: "Drill Record",
    sections: [
      {
        heading: "Drill",
        fields: [
          {
            l: "Vessel",
            k: "vessel",
            t: "select",
            o: [],
            req: 1,
          },
          {
            l: "Drill type",
            k: "drill",
            t: "select",
            o: [
              "Fire",
              "Abandon Ship",
              "Man Overboard",
              "Enclosed Space Rescue",
              "SOPEP / Oil Spill",
              "Security (ISPS)",
              "Steering Gear Failure",
              "Medical Emergency",
              "Combined",
            ],
            req: 1,
          },
          {
            l: "Date",
            k: "date",
            t: "date",
            req: 1,
          },
          {
            l: "Start – finish",
          },
          {
            l: "Duration (min)",
            k: "dur",
            t: "number",
          },
          {
            l: "Position / port",
          },
        ],
      },
      {
        heading: "Participation",
        fields: [
          {
            l: "Crew on board",
            k: "pob",
            t: "number",
            req: 1,
          },
          {
            l: "Crew participated",
            k: "part",
            t: "number",
            req: 1,
          },
          {
            l: "Absent (names / reason)",
            t: "textarea",
          },
        ],
      },
      {
        heading: "Scenario & equipment",
        fields: [
          {
            l: "Scenario",
            t: "textarea",
            req: 1,
          },
          {
            l: "Equipment used",
            t: "check",
            o: [
              "Lifeboat lowered",
              "Rescue boat launched",
              "Fire pumps",
              "Hoses / nozzles",
              "SCBA",
              "Fire suits",
              "Immersion suits",
              "EEBD",
              "Stretcher",
              "Gas detector",
              "Tripod / rescue harness",
              "GMDSS / VHF",
            ],
          },
          {
            l: "Deficiencies",
            k: "def",
            t: "rows",
            cols: [
              {
                l: "Deficiency",
                w: 220,
              },
              {
                l: "Action",
                w: 200,
              },
              {
                l: "Responsible",
                t: "select",
                o: [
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
                  "Cadet",
                ],
              },
            ],
          },
          {
            l: "Vessel self-rating",
            k: "rating",
            t: "select",
            o: ["Good", "Satisfactory", "Fair", "Poor"],
            req: 1,
          },
          {
            l: "Lessons learned",
            t: "textarea",
          },
          {
            l: "Photos / attendance sheet",
            t: "file",
          },
        ],
      },
    ],
  },
  "f-insp": {
    title: "Vessel Safety Inspection Report",
    sections: [
      {
        heading: "Inspection",
        fields: [
          {
            l: "Vessel",
            k: "vessel",
            t: "select",
            o: [],
            req: 1,
          },
          {
            l: "Type",
            k: "type",
            t: "select",
            o: [
              "Quarterly Safety",
              "Enclosed Space Focus",
              "Pre-PSC Safety Readiness",
              "Post-Incident",
              "Follow-up",
            ],
            req: 1,
          },
          {
            l: "Date",
            k: "date",
            t: "date",
            req: 1,
          },
          {
            l: "Port",
            k: "port",
            req: 1,
          },
          {
            l: "Master",
          },
          {
            l: "Accompanied by",
            t: "select",
            o: [
              "Chief Officer",
              "Vessel Safety Officer",
              "Chief Engineer",
              "Master",
            ],
          },
        ],
      },
      {
        heading: "Fire fighting (FFA)",
        fields: [
          {
            l: "FFA",
            t: "checklist",
            o: [
              "Extinguishers in date and in place",
              "Fire hoses, nozzles, hydrants serviceable",
              "Fixed CO₂ / foam system inspected",
              "Fire doors self-closing",
              "Fireman's outfits complete",
              "Fire control plan posted",
            ],
          },
        ],
      },
      {
        heading: "Life-saving (LSA)",
        fields: [
          {
            l: "LSA",
            t: "checklist",
            o: [
              "Lifeboats & davits operational",
              "Liferafts serviced, HRU in date",
              "Lifejackets & lights complete",
              "Immersion suits in date",
              "EPIRB / SART tested",
              "Muster list up to date",
            ],
          },
        ],
      },
      {
        heading: "Safe working",
        fields: [
          {
            l: "Safe working",
            t: "checklist",
            o: [
              "PTW system in use and filed",
              "Enclosed space entry equipment ready",
              "Gas detectors calibrated",
              "PPE worn correctly",
              "Housekeeping acceptable",
              "Toolbox talks recorded",
            ],
          },
        ],
      },
      {
        heading: "Findings",
        fields: [
          {
            l: "Findings",
            k: "findings",
            t: "rows",
            cols: [
              {
                l: "Finding",
                w: 220,
              },
              {
                l: "Area",
                t: "select",
                o: [
                  "FFA",
                  "LSA",
                  "PTW",
                  "Enclosed space",
                  "PPE",
                  "Housekeeping",
                  "Documentation",
                ],
              },
              {
                l: "Severity",
                t: "select",
                o: ["Observation", "Minor", "Major", "Critical"],
              },
              {
                l: "Rectify by",
                t: "date",
              },
            ],
          },
          {
            l: "Overall rating",
            k: "rating",
            t: "select",
            o: ["Good", "Satisfactory", "Needs improvement", "Poor"],
            req: 1,
          },
          {
            l: "Summary",
            t: "textarea",
          },
          {
            l: "Photos",
            t: "file",
          },
        ],
      },
    ],
  },
  "f-tbt": {
    title: "Toolbox Talk / Training Record",
    sections: [
      {
        heading: "",
        fields: [
          {
            l: "Vessel",
            k: "vessel",
            t: "select",
            o: [],
            req: 1,
          },
          {
            l: "Type",
            k: "type",
            t: "select",
            o: [
              "Toolbox talk",
              "Onboard training",
              "Familiarisation",
              "E-learning",
              "Shore course",
            ],
            req: 1,
          },
          {
            l: "Topic",
            k: "topic",
            req: 1,
          },
          {
            l: "Date",
            k: "date",
            t: "date",
            req: 1,
          },
          {
            l: "Conducted by",
            k: "by",
            t: "select",
            o: [
              "Master",
              "Chief Officer",
              "Vessel Safety Officer",
              "Chief Engineer",
              "Fleet Safety Officer (visit)",
            ],
          },
          {
            l: "Duration (min)",
            t: "number",
          },
          {
            l: "Attendance",
            k: "att",
            t: "rows",
            cols: [
              {
                l: "Name",
                w: 160,
              },
              {
                l: "Rank",
                t: "select",
                o: [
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
                  "Cadet",
                ],
              },
              {
                l: "Signed",
                t: "select",
                o: ["Yes", "No"],
              },
            ],
          },
          {
            l: "Key points covered",
            t: "textarea",
          },
          {
            l: "Material / sign sheet",
            t: "file",
          },
        ],
      },
    ],
  },
  "f-mtg": {
    title: "Safety Committee Meeting",
    sections: [
      {
        heading: "Meeting",
        fields: [
          {
            l: "Vessel",
            k: "vessel",
            t: "select",
            o: [],
            req: 1,
          },
          {
            l: "Date",
            k: "date",
            t: "date",
            req: 1,
          },
          {
            l: "Chaired by",
            k: "chair",
            t: "select",
            o: ["Master", "Chief Officer"],
            req: 1,
          },
          {
            l: "Attendees",
            k: "n",
            t: "number",
            req: 1,
          },
          {
            l: "Crew representative",
          },
          {
            l: "Previous actions reviewed?",
            t: "select",
            o: ["Yes — all closed", "Yes — some open", "No"],
          },
        ],
      },
      {
        heading: "Agenda & actions",
        fields: [
          {
            l: "Items",
            k: "items",
            t: "rows",
            cols: [
              {
                l: "Agenda item",
                w: 170,
              },
              {
                l: "Discussion",
                w: 200,
              },
              {
                l: "Action",
                w: 160,
              },
              {
                l: "Owner",
                t: "select",
                o: [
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
                  "Cadet",
                ],
              },
              {
                l: "Due",
                t: "date",
              },
            ],
          },
        ],
      },
      {
        heading: "Crew concerns",
        fields: [
          {
            l: "Concerns raised by crew",
            t: "textarea",
          },
          {
            l: "Signed minutes",
            t: "file",
          },
        ],
      },
    ],
  },
  "f-ppe": {
    title: "PPE Issue Record",
    sections: [
      {
        heading: "",
        fields: [
          {
            l: "Vessel",
            k: "vessel",
            t: "select",
            o: [],
            req: 1,
          },
          {
            l: "Crew name",
            k: "crew",
            req: 1,
          },
          {
            l: "Rank",
            k: "rank",
            t: "select",
            o: [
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
              "Cadet",
            ],
            req: 1,
          },
          {
            l: "Item",
            k: "item",
            t: "select",
            o: [
              "Safety helmet",
              "Safety shoes",
              "Coverall",
              "Gloves — general",
              "Gloves — chemical",
              "Goggles",
              "Ear defenders",
              "Full-body harness",
              "Chemical suit",
              "Respirator",
            ],
            req: 1,
          },
          {
            l: "Size",
          },
          {
            l: "Quantity",
            k: "qty",
            t: "number",
          },
          {
            l: "Issue date",
            k: "date",
            t: "date",
            req: 1,
          },
          {
            l: "Reason",
            t: "select",
            o: [
              "New joiner",
              "Replacement — worn",
              "Replacement — damaged",
              "Additional",
            ],
          },
          {
            l: "Crew signature",
            t: "file",
          },
        ],
      },
    ],
  },
  "f-invrep-sub": {
    title: "Investigation Report",
    sections: [
      {
        heading: "1. Case",
        fields: [
          {
            l: "Incident",
            k: "inc",
            t: "select",
            o: [],
            req: 1,
          },
          {
            l: "Method",
            k: "m",
            t: "select",
            o: ["5-Why", "RCA", "Bow-Tie", "HFACS"],
            req: 1,
          },
          {
            l: "Investigation team",
            k: "team",
            p: "Names",
          },
          {
            l: "Date of site visit / interview",
            k: "visit",
            t: "date",
          },
        ],
      },
      {
        heading: "2. Sequence of events",
        fields: [
          {
            l: "Timeline",
            k: "tl",
            t: "rows",
            cols: [
              {
                l: "Time",
                w: 70,
              },
              {
                l: "Event",
                w: 320,
              },
            ],
          },
        ],
      },
      {
        heading: "3. Witness statements",
        fields: [
          {
            l: "Witnesses",
            k: "wit",
            t: "rows",
            cols: [
              {
                l: "Name",
                w: 140,
              },
              {
                l: "Rank",
                t: "select",
                o: [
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
                  "Cadet",
                ],
              },
              {
                l: "Summary of statement",
                w: 280,
              },
            ],
          },
        ],
      },
      {
        heading: "4. Analysis",
        fields: [
          {
            l: "5-Why",
            k: "why",
            t: "rows",
            cols: [
              {
                l: "Why?",
                w: 300,
              },
              {
                l: "Because…",
                w: 300,
              },
            ],
          },
          {
            l: "Root cause categories",
            k: "categories",
            t: "check",
            o: [
              "Procedure inadequate",
              "Procedure not followed",
              "Training / competence",
              "Supervision",
              "Equipment design",
              "Maintenance",
              "Communication",
              "Fatigue / workload",
              "Risk not assessed",
              "Management system",
            ],
          },
          {
            l: "Root cause statement",
            k: "rc",
            t: "textarea",
            req: 1,
          },
        ],
      },
      {
        heading: "5. Recommendations",
        fields: [
          {
            l: "Proposed CAPA",
            k: "capa",
            t: "rows",
            cols: [
              {
                l: "Action",
                w: 260,
              },
              {
                l: "Type",
                t: "select",
                o: ["Corrective", "Preventive"],
              },
              {
                l: "Owner",
                t: "select",
                o: [
                  "Master",
                  "Chief Officer",
                  "Chief Engineer",
                  "Technical Supt.",
                  "Safety Supt.",
                  "Fleet Safety Officer",
                ],
              },
              {
                l: "Due",
                t: "date",
              },
            ],
          },
          {
            l: "Lessons learned for fleet",
            k: "lessons",
            t: "textarea",
          },
          {
            l: "Evidence pack",
            k: "evidence",
            t: "file",
          },
        ],
      },
    ],
  },
  "f-bul-draft": {
    title: "Draft Safety Bulletin",
    sections: [
      {
        heading: "",
        fields: [
          {
            l: "Type",
            k: "type",
            t: "select",
            o: [
              "Lessons Learned",
              "Safety Alert",
              "Campaign",
              "Toolbox Talk Pack",
            ],
            req: 1,
          },
          {
            l: "Vessels",
            k: "ves",
            t: "select",
            o: ["All Vessels", "Tankers only", "Dry cargo only"],
          },
          {
            l: "Related record",
          },
          {
            l: "Title",
            k: "title",
            req: 1,
            full: 1,
          },
          {
            l: "What happened",
            t: "textarea",
            req: 1,
          },
          {
            l: "Why it happened",
            t: "textarea",
          },
          {
            l: "What every vessel must do",
            t: "textarea",
            req: 1,
          },
          {
            l: "Images",
            t: "file",
          },
        ],
      },
    ],
  },
  "f-ncr-req": {
    title: "Request NCR",
    sections: [
      {
        heading: "",
        fields: [
          {
            l: "Vessel",
            k: "vessel",
            t: "select",
            o: [],
            req: 1,
          },
          {
            l: "ISM element",
            k: "ism",
            t: "select",
            o: [
              "§5 Master",
              "§6 Resources & personnel",
              "§7 Shipboard operations",
              "§8 Emergency preparedness",
              "§9 Reports & analysis",
              "§10 Maintenance",
              "§11 Documentation",
            ],
            req: 1,
          },
          {
            l: "Source",
            k: "src",
            t: "select",
            o: [
              "Shore inspection",
              "PTW audit",
              "Drill evaluation",
              "Incident investigation",
              "Repeated near miss",
            ],
            req: 1,
          },
          {
            l: "Proposed severity",
            k: "sev",
            t: "select",
            o: ["Observation", "Minor NC", "Major NC"],
            req: 1,
          },
          {
            l: "Objective evidence",
            k: "desc",
            t: "textarea",
            req: 1,
          },
          {
            l: "Requirement not met",
            t: "textarea",
          },
          {
            l: "Evidence",
            t: "file",
          },
        ],
      },
    ],
  },
  "f-bud-req": {
    title: "Safety Spend Request",
    sections: [
      {
        heading: "",
        fields: [
          {
            l: "Vessel",
            k: "vessel",
            t: "select",
            o: [],
            req: 1,
          },
          {
            l: "Item / service",
            k: "item",
            req: 1,
          },
          {
            l: "Category",
            k: "cat",
            t: "select",
            o: [
              "Safety Equipment & LSA",
              "PPE & Consumables",
              "Safety Training & Drills",
              "Service / certification",
            ],
            req: 1,
          },
          {
            l: "Amount (USD)",
            k: "amt",
            t: "number",
            req: 1,
          },
          {
            l: "Needed by",
            t: "date",
          },
          {
            l: "Quotes",
            t: "rows",
            cols: [
              {
                l: "Supplier",
                w: 160,
              },
              {
                l: "Amount (USD)",
                t: "number",
              },
              {
                l: "Lead time",
              },
            ],
          },
          {
            l: "Justification",
            t: "textarea",
            req: 1,
          },
          {
            l: "Quote files",
            t: "file",
          },
        ],
      },
    ],
  },
  "f-ra-review": {
    title: "RA Technical Review",
    icon: "fa-scale-balanced",
    route: "Below 12 your approval is final and the RA is published. 12 or above goes to the Safety Manager.",
    buttons: [["Return to vessel", "return", "gold", "fa-rotate-left"], ["Approve", "approve", "success", "fa-check"]],
    sections: [
      {
        heading: "Risk assessment",
        fields: [
          {
            l: "RA",
            k: "ref",
            t: "ro",
          },
          {
            l: "Task",
            k: "task",
            t: "ro",
          },
          {
            l: "Initial score",
            k: "score",
            t: "ro",
          },
          {
            l: "FSO completeness check",
            k: "fsoCheck",
            t: "ro",
          },
        ],
      },
      {
        heading: "Technical review",
        fields: [
          {
            l: "Review",
            k: "checks",
            t: "checklist",
            o: [
              "Hazards match the actual equipment and location",
              "Isolation / lock-out points correct",
              "Gas-free / ventilation arrangements adequate",
              "Rescue plan realistic for the space",
              "Competence of persons named is verified",
              'Controls are specific (not generic "take care")',
            ],
          },
          {
            l: "Residual risk agreed",
            k: "residual",
            t: "select",
            o: ["Low", "Medium", "High"],
            req: 1,
          },
          {
            l: "Additional technical controls",
            k: "controls",
            t: "textarea",
          },
        ],
      },
      { heading: "Reason (audit)", fields: [{ l: "Reason / note", k: "reason", t: "textarea", reqOn: ["return"] }] },
    ],
  },
  "f-bud": {
    title: "Spend Approval (≤ $5,000)",
    sections: [
      {
        heading: "",
        fields: [
          {
            l: "Request",
            k: "ref",
            t: "ro",
          },
          {
            l: "Item",
            k: "desc",
            t: "ro",
          },
          {
            l: "Vessel",
            k: "vessel",
            t: "ro",
            o: [],
          },
          {
            l: "Amount",
            k: "amt",
            t: "ro",
          },
          {
            l: "Requested by",
            k: "req",
            t: "ro",
          },
          {
            l: "Technically justified?",
            t: "select",
            o: ["Yes", "Yes — cheaper option exists", "No"],
            req: 1,
          },
          {
            l: "Remarks",
            t: "textarea",
          },
        ],
      },
    ],
  },
  "m-assign": {
    title: "Assign Task",
    sections: [
      {
        heading: "",
        fields: [
          {
            l: "Assign to",
            k: "who",
            t: "select",
            o: [],
            req: 1,
          },
          {
            l: "Task",
            k: "task",
            req: 1,
            full: 1,
          },
          {
            l: "Related record",
            k: "rel",
          },
          {
            l: "Vessel",
            k: "vessel",
            t: "select",
            o: [],
          },
          {
            l: "Due date",
            k: "due",
            t: "date",
            req: 1,
          },
          {
            l: "Priority",
            k: "pri",
            t: "select",
            o: ["Normal", "High", "Critical"],
          },
          {
            l: "Instructions",
            k: "instr",
            t: "textarea",
            req: 1,
          },
          {
            l: "Expected close-out evidence",
            k: "evid",
          },
          {
            l: "Attachment",
            t: "file",
          },
        ],
      },
    ],
  },
  "f-pscprep": {
    title: "Pre-PSC Safety Readiness Check",
    icon: "fa-anchor",
    route: "Record detainable risks and actions before arrival for the PSC Coordinator.",
    sections: [
      {
        heading: "Port call",
        fields: [
          {
            l: "Vessel",
            k: "vessel",
            t: "select",
            o: ["MV Pacific Voyager", "MV Oceanic Pride", "MT Pacific Star", "MV Crystal Bay", "MT Global Horizon", "MV Sea Venture"],
            req: 1,
          },
          {
            l: "Port",
            k: "port",
            req: 1,
          },
          {
            l: "MOU",
            k: "mou",
            t: "select",
            o: [
              "Tokyo MOU",
              "Paris MOU",
              "USCG",
              "Indian Ocean MOU",
              "Riyadh MOU",
            ],
          },
          {
            l: "ETA",
            k: "eta",
            t: "date",
            req: 1,
          },
          {
            l: "Ship risk profile",
            k: "profile",
            t: "select",
            o: ["Low Risk Ship", "Standard", "High Risk Ship"],
          },
        ],
      },
      {
        heading: "Safety items PSC checks most",
        fields: [
          {
            l: "Checks",
            k: "checks",
            t: "checklist",
            o: [
              "Fire doors & dampers operate",
              "Extinguishers / SCBA in date",
              "Emergency fire pump starts & delivers",
              "Lifeboat engine starts; on-load release OK",
              "Liferaft & HRU service in date",
              "Drills recorded incl. enclosed space",
              "Emergency lighting & alarms",
              "Oily water separator / ORB (with Env.)",
              "ISM: SMS on board current revision",
            ],
          },
          {
            l: "Detainable risk",
            k: "det",
            t: "select",
            o: ["None", "Possible", "Yes"],
            req: 1,
          },
          {
            l: "Actions before arrival",
            k: "actions",
            t: "textarea",
          },
        ],
      },
    ],
  },
  "f-act": {
    title: "Complete Step",
    sections: [
      {
        heading: "",
        fields: [
          {
            l: "Record",
            k: "ref",
            t: "ro",
          },
          {
            l: "Title",
            k: "title",
            t: "ro",
          },
          {
            l: "Step",
            k: "step",
            t: "ro",
          },
          {
            l: "Previous action",
            k: "prev",
            t: "ro",
          },
          {
            l: "Remarks",
            t: "textarea",
          },
          {
            l: "Attachment",
            t: "file",
          },
        ],
      },
    ],
  },
  "f-task-ack": {
    title: "Acknowledge Task",
    sections: [
      {
        heading: "",
        fields: [
          {
            l: "Task",
            k: "ref",
            t: "ro",
          },
          {
            l: "Title",
            k: "task",
            t: "ro",
          },
          {
            l: "Assigned by",
            k: "req",
            t: "ro",
          },
          {
            l: "Due date",
            k: "due",
            t: "ro",
          },
          {
            l: "Priority",
            k: "pri",
            t: "ro",
          },
          {
            l: "Related record",
            k: "rel",
            t: "ro",
          },
          {
            l: "Instructions",
            k: "instr",
            t: "ro",
            full: 1,
          },
          {
            l: "Planned completion",
            k: "plan",
            t: "date",
          },
          {
            l: "Comment / question to assigner",
            t: "textarea",
          },
        ],
      },
    ],
  },
  "f-task-close": {
    title: "Close Out Task",
    sections: [
      {
        heading: "Task",
        fields: [
          {
            l: "Task",
            k: "ref",
            t: "ro",
          },
          {
            l: "Title",
            k: "task",
            t: "ro",
          },
          {
            l: "Due date",
            k: "due",
            t: "ro",
          },
          {
            l: "Expected evidence",
            k: "evid",
            t: "ro",
          },
          {
            l: "Instructions",
            k: "instr",
            t: "ro",
            full: 1,
          },
        ],
      },
      {
        heading: "Close-out",
        fields: [
          {
            l: "What was done",
            k: "closeout",
            t: "textarea",
            req: 1,
          },
          {
            l: "Records created / updated",
            k: "recs",
          },
          {
            l: "Completed on",
            k: "done",
            t: "date",
            req: 1,
          },
          {
            l: "Hours spent",
            t: "number",
          },
          {
            l: "Open issues left",
            t: "textarea",
          },
          {
            l: "Evidence",
            t: "file",
          },
        ],
      },
    ],
  },
  "f-task-verify": {
    title: "Verify Close-Out",
    sections: [
      {
        heading: "Close-out received",
        fields: [
          {
            l: "Task",
            k: "ref",
            t: "ro",
          },
          {
            l: "Title",
            k: "task",
            t: "ro",
          },
          {
            l: "Assignee",
            k: "assignee",
            t: "ro",
          },
          {
            l: "Due date",
            k: "due",
            t: "ro",
          },
          {
            l: "What was done",
            k: "closeout",
            t: "ro",
            full: 1,
          },
          {
            l: "Records created / updated",
            k: "recs",
            t: "ro",
          },
        ],
      },
      {
        heading: "Verification",
        fields: [
          {
            l: "Checks",
            t: "checklist",
            o: [
              "Task done as instructed",
              "Evidence attached and readable",
              "Related records updated in DexCentral",
              "Completed by due date",
            ],
          },
          {
            l: "Reason (required to Reopen)",
            t: "textarea",
          },
        ],
      },
    ],
  },

  "f-claim": {
    title: "Already Paid — Claim / Settlement",
    sections: [
      {
        heading: "What was paid",
        fields: [
          {
            l: "Vessel",
            k: "vessel",
            t: "select",
            o: [
              "MV Oceanic Pride",
              "MT Pacific Star",
              "MV Crystal Bay",
              "MT Global Horizon",
              "MV Sea Venture",
            ],
            req: 1,
          },
          { l: "Budget line", k: "line", req: 1 },
          { l: "Item / service", k: "item", req: 1 },
          { l: "Amount paid (USD)", k: "amt", t: "number", req: 1 },
          { l: "Paid on", k: "paid_on_claim", t: "date", req: 1 },
          {
            l: "Paid by",
            k: "paid_by",
            t: "select",
            o: [
              "Master — ship's cash",
              "Chief Engineer — ship's cash",
              "Office staff — personally",
              "Company card",
              "Port agent — on account",
            ],
            req: 1,
          },
          { l: "Supplier", k: "supplier", req: 1 },
        ],
      },
      {
        heading: "Why no prior approval",
        fields: [
          {
            l: "Reason",
            k: "why_retro",
            t: "select",
            o: [
              "Emergency — safety of crew / vessel",
              "Port requirement — pay on the spot",
              "Detention risk — service needed before departure",
              "Other (explain)",
            ],
            req: 1,
          },
          { l: "Explanation", k: "just", t: "textarea", req: 1 },
          { l: "Related record", k: "rel" },
          { l: "Receipts / bills", k: "rcpt_files", t: "file", req: 1 },
          {
            l: "Completion evidence (photo / report)",
            k: "report_file",
            t: "file",
          },
        ],
      },
      {
        heading: "Payment voucher — settlement",
        fields: [
          { l: "Pay to (payee)", k: "payee", req: 1 },
          {
            l: "Payment method",
            k: "pay_method",
            t: "select",
            o: [
              "Bank transfer to supplier",
              "Company card — already charged",
              "Cash advance — settle",
              "Reimburse employee",
            ],
            req: 1,
          },
          { l: "Bank name", k: "bank" },
          { l: "Account name", k: "acct_name" },
          { l: "Account no. / IBAN", k: "acct_no" },
          { l: "SWIFT / IFSC", k: "swift" },
          { l: "Amount to pay (USD)", k: "pay_amt", t: "number", req: 1 },
          { l: "Pay by", k: "pay_by", t: "date", req: 1 },
          {
            l: "Declaration",
            k: "pv_decl",
            t: "select",
            o: [
              "I confirm the goods / service were received and this payment is due",
              "Partial payment — balance to follow",
            ],
            req: 1,
          },
        ],
      },
    ],
  },
  "f-clm": {
    title: "Approve Already-Paid Claim",
    sections: [
      {
        heading: "Claim",
        fields: [
          { l: "Claim", k: "ref", t: "ro" },
          { l: "Claimed by", k: "req", t: "ro" },
          { l: "Item / service", k: "item", t: "ro" },
          { l: "Amount paid", k: "amt", t: "ro" },
          { l: "Budget line", k: "line", t: "ro" },
          { l: "Available on line now", k: "avail_now", t: "ro" },
          { l: "Paid by", k: "paid_by", t: "ro" },
          { l: "Paid on", k: "paid_on_claim", t: "ro" },
          { l: "Reason", k: "why_retro", t: "ro" },
          { l: "Explanation", k: "just", t: "rotext", full: 1 },
        ],
      },
      {
        heading: "Payment voucher",
        fields: [
          { l: "Voucher", k: "pv_no", t: "ro" },
          { l: "Pay to", k: "payee", t: "ro" },
          { l: "Method", k: "pay_method", t: "ro" },
          { l: "Account", k: "acct_mask", t: "ro" },
          { l: "Amount to pay", k: "pay_amt_m", t: "ro" },
          { l: "Pay by", k: "pay_by", t: "ro" },
          { l: "Invoice", k: "inv_m", t: "ro" },
          { l: "PO / approved", k: "po_m", t: "ro" },
        ],
      },
      {
        heading: "Approval",
        fields: [
          {
            l: "Checks",
            k: "checks",
            t: "checklist",
            o: [
              "Receipts attached and readable",
              "Emergency / reason is genuine",
              "Amount reasonable for the item",
              "No duplicate claim for the same receipt",
            ],
          },
          { l: "Remarks", k: "remarks", t: "textarea" },
        ],
      },
      {
        heading: "Reason (audit)",
        fields: [{ l: "Reason / note", k: "reason", t: "textarea" }],
      },
    ],
  },
  "f-doc-cr": {
    title: "Propose SMS Document Change",
    sections: [
      {
        fields: [
          {
            l: "Document",
            k: "docno",
            t: "select",
            o: [
              "SMS-001 Safety & Environmental Policy",
              "SMS-010 Emergency Muster & Abandon Ship",
              "SMS-024 Enclosed Space Entry",
              "SMS-035 Hot Work Permit",
              "SMS-042 Navigation in Restricted Waters",
              "FORM-PTW-01 Permit to Work",
              "CHK-028 Bridge Departure Checklist",
              "Other (state below)",
            ],
            req: 1,
          },
          {
            l: "Type of change",
            k: "type_of_change",
            t: "select",
            o: [
              "Correction",
              "Improvement",
              "New requirement (regulation)",
              "Lessons learned (incident / near miss)",
              "Delete document",
            ],
          },
          { l: "Related record", k: "related_record" },
          { l: "Proposed change", k: "title", req: 1 },
          { l: "Reason", k: "desc", t: "textarea", req: 1 },
          { l: "Marked-up draft", k: "marked_up_draft", t: "file" },
        ],
      },
    ],
  },
  "f-drill-sched": {
    title: "Schedule Drill",
    sections: [
      {
        heading: "Drill",
        fields: [
          {
            l: "Vessel",
            k: "vessel",
            t: "select",
            o: [
              "MV Oceanic Pride",
              "MT Pacific Star",
              "MV Crystal Bay",
              "MT Global Horizon",
              "MV Sea Venture",
            ],
            req: 1,
          },
          {
            l: "Drill type",
            k: "drill",
            t: "select",
            o: [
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
              "Combined",
            ],
            req: 1,
          },
          { l: "Planned date", k: "plan_date", t: "date", req: 1 },
          {
            l: "Window",
            k: "window",
            t: "select",
            o: [
              "On the date",
              "Within 3 days",
              "Within 7 days",
              "Within the month",
            ],
          },
          {
            l: "Reason",
            k: "drill_reason",
            t: "select",
            o: [
              "Monthly plan (SOLAS III/19)",
              "Company drill matrix",
              "Safety Manager directive",
              "Repeat — previous drill Fair / Poor",
              "Crew change > 25%",
              "Post-incident",
              "PSC / vetting preparation",
            ],
            req: 1,
          },
        ],
      },
      {
        heading: "Scenario & evidence",
        fields: [
          { l: "Scenario & objectives", k: "scenario", t: "textarea", req: 1 },
          {
            l: "Equipment to be operated",
            k: "equip",
            t: "check",
            o: [
              "Lifeboat lowered",
              "Rescue boat launched",
              "Fire pumps / hydrants",
              "SCBA",
              "EEBD",
              "Emergency generator",
              "Steering gear (local)",
              "Gas detector",
              "Stretcher / rescue tripod",
              "Oil spill kit",
            ],
          },
          {
            l: "Evidence",
            k: "evidence",
            t: "check",
            o: [
              "Photos (minimum 2)",
              "Attendance list",
              "Brief notes",
              "Observations",
              "Lessons learned",
              "Debrief record",
            ],
          },
          {
            l: "Scenario card / attachments",
            k: "scenario_card_attachments",
            t: "file",
          },
        ],
      },
    ],
  },
  "f-esc-ack": {
    title: "Acknowledge Escalation",
    sections: [
      {
        heading: "Escalation",
        fields: [
          { l: "Escalation", k: "ref", t: "ro" },
          { l: "Raised by", k: "raiser", t: "ro" },
          { l: "Priority", k: "pri", t: "ro" },
          { l: "Reason", k: "why", t: "ro" },
          { l: "Related record", k: "rel", t: "ro" },
          { l: "Subject", k: "subj", t: "ro" },
          {
            l: "Details & decision needed",
            k: "details",
            t: "rotext",
            full: 1,
          },
        ],
      },
      {
        heading: "Acknowledgement",
        fields: [
          { l: "Planned decision by", k: "plan_by", t: "date" },
          { l: "Note to raiser", k: "ack_note", t: "textarea" },
        ],
      },
      {
        heading: "Reason (audit)",
        fields: [{ l: "Reason / note", k: "reason", t: "textarea", reqOn: ["return", "escalate"],
          p: "Why you are returning, rejecting or escalating — the other person and the auditor will read this" }],
      },
    ],
  },
  "f-esc-confirm": {
    title: "Confirm Escalation Resolution",
    sections: [
      {
        heading: "Escalation",
        fields: [
          { l: "Escalation", k: "ref", t: "ro" },
          { l: "Raised by", k: "raiser", t: "ro" },
          { l: "Priority", k: "pri", t: "ro" },
          { l: "Reason", k: "why", t: "ro" },
          { l: "Related record", k: "rel", t: "ro" },
          { l: "Subject", k: "subj", t: "ro" },
          {
            l: "Details & decision needed",
            k: "details",
            t: "rotext",
            full: 1,
          },
        ],
      },
      {
        heading: "Resolution received",
        fields: [
          { l: "Escalated to", k: "to", t: "ro" },
          { l: "Decision", k: "decision", t: "ro" },
          { l: "Action taken", k: "resolution", t: "rotext", full: 1 },
          { l: "Follow-up record", k: "follow_ref", t: "ro" },
        ],
      },
      {
        heading: "Reason (audit)",
        fields: [{ l: "Reason / note", k: "reason", t: "textarea" }],
      },
    ],
  },
  "f-esc-resolve": {
    title: "Resolve Escalation",
    sections: [
      {
        heading: "Escalation",
        fields: [
          { l: "Escalation", k: "ref", t: "ro" },
          { l: "Raised by", k: "raiser", t: "ro" },
          { l: "Priority", k: "pri", t: "ro" },
          { l: "Reason", k: "why", t: "ro" },
          { l: "Related record", k: "rel", t: "ro" },
          { l: "Subject", k: "subj", t: "ro" },
          {
            l: "Details & decision needed",
            k: "details",
            t: "rotext",
            full: 1,
          },
        ],
      },
      {
        heading: "Decision",
        fields: [
          {
            l: "Decision",
            k: "decision",
            t: "select",
            o: [
              "Approved as requested",
              "Approved with changes",
              "Action taken directly",
              "Not approved — alternative given",
              "Referred to another department",
            ],
          },
          { l: "Action taken / instructions", k: "resolution", t: "textarea" },
          { l: "Follow-up record created", k: "follow_ref" },
          { l: "Evidence", k: "evidence", t: "file" },
          { l: "Reason / note", k: "reason", t: "textarea" },
        ],
      },
    ],
  },
  "f-esc-resubmit": {
    title: "Returned Escalation",
    sections: [
      {
        heading: "Escalation",
        fields: [
          { l: "Escalation", k: "ref", t: "ro" },
          { l: "Raised by", k: "raiser", t: "ro" },
          { l: "Priority", k: "pri", t: "ro" },
          { l: "Reason", k: "why", t: "ro" },
          { l: "Related record", k: "rel", t: "ro" },
          { l: "Subject", k: "subj", t: "ro" },
          {
            l: "Details & decision needed",
            k: "details",
            t: "rotext",
            full: 1,
          },
        ],
      },
      {
        heading: "Why it was returned",
        fields: [
          { l: "Returned with", k: "last_reason", t: "rotext", full: 1 },
        ],
      },
      {
        heading: "Your answer",
        fields: [
          { l: "Additional information", k: "more", t: "textarea" },
          { l: "Reason / note", k: "reason", t: "textarea" },
        ],
      },
    ],
  },
  "f-tbt-sched": {
    title: "Schedule Toolbox Talk / Training",
    sections: [
      {
        fields: [
          {
            l: "Vessel",
            k: "vessel",
            t: "select",
            o: [
              "MV Oceanic Pride",
              "MT Pacific Star",
              "MV Crystal Bay",
              "MT Global Horizon",
              "MV Sea Venture",
            ],
            req: 1,
          },
          {
            l: "Type",
            k: "type",
            t: "select",
            o: [
              "Toolbox talk",
              "Onboard training",
              "Familiarisation",
              "Campaign briefing",
            ],
            req: 1,
          },
          { l: "Topic", k: "topic", req: 1 },
          { l: "Related record", k: "rel" },
          { l: "Planned date", k: "plan_date", t: "date", req: 1 },
          {
            l: "Target group",
            k: "group",
            t: "check",
            o: ["All crew", "Deck", "Engine", "Catering", "Officers"],
          },
          { l: "Key points to cover", k: "points", t: "textarea", req: 1 },
          { l: "Training material", k: "training_material", t: "file" },
        ],
      },
    ],
  },
};
