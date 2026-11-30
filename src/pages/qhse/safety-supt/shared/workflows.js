export const workflows = [
  {
    id: "WF-INC",
    name: "Incident Reporting & Investigation",
    steps: [
      {
        role: "Master",
        action: "Report incident (initial report)",
        sla: "2h Serious / 24h",
      },
      {
        role: "Fleet Safety Officer",
        action: "Verify & classify severity",
        sla: "4h",
      },
      {
        role: "Safety Manager",
        action: "Confirm class, appoint investigator",
        sla: "24h",
      },
      {
        role: "Safety Superintendent",
        action: "Investigate — RCA, witnesses, evidence",
        sla: "14d (Serious 30d)",
      },
      {
        role: "Safety Manager",
        action: "Approve investigation report",
        sla: "5d",
      },
      {
        role: "CAPA Owner",
        action: "Implement CAPA on board",
        sla: "per CAPA due",
      },
      {
        role: "Fleet Safety Officer",
        action: "Verify CAPA evidence",
        sla: "7d",
      },
      {
        role: "Safety Manager",
        action: "Close incident, issue lessons learned",
        sla: "3d",
      },
    ],
  },
  {
    id: "WF-NM",
    name: "Near Miss Reporting",
    steps: [
      {
        role: "Crew Member",
        action: "Report near miss (anonymous allowed)",
        sla: "24h",
      },
      {
        role: "Master",
        action: "Review & immediate action",
        sla: "48h",
      },
      {
        role: "Fleet Safety Officer",
        action: "Classify potential & trend",
        sla: "48h",
      },
      {
        role: "Safety Manager",
        action: "Decide: investigate or close",
        sla: "48h",
      },
      {
        role: "Fleet Safety Officer",
        action: "Draft lessons learned",
        sla: "5d",
      },
      {
        role: "Safety Manager",
        action: "Approve & issue bulletin",
        sla: "2d",
      },
      {
        role: "Master",
        action: "Acknowledge on board",
        sla: "7d",
      },
    ],
  },
  {
    id: "WF-RA",
    name: "Risk Assessment & JSA Approval",
    steps: [
      {
        role: "Vessel Safety Officer",
        action: "Prepare RA / JSA",
        sla: "before task",
      },
      {
        role: "Master",
        action: "Review & sign",
        sla: "24h",
      },
      {
        role: "Fleet Safety Officer",
        action: "Completeness check",
        sla: "24h",
      },
      {
        role: "Safety Superintendent",
        action: "Technical review & recommend",
        sla: "48h",
      },
      {
        role: "Safety Manager",
        action: "Approve (score ≥ 12)",
        sla: "48h",
      },
      {
        role: "DPA",
        action: "Sign-off (score ≥ 20)",
        sla: "48h",
      },
      {
        role: "Fleet Safety Officer",
        action: "Publish to fleet risk register",
        sla: "24h",
      },
    ],
  },
  {
    id: "WF-INSP",
    name: "Shore Safety Inspection",
    steps: [
      {
        role: "Safety Manager",
        action: "Plan & assign inspector",
        sla: "30d before",
      },
      {
        role: "Safety Superintendent",
        action: "Conduct on-board inspection",
        sla: "on date",
      },
      {
        role: "Safety Superintendent",
        action: "Submit report & findings",
        sla: "7d",
      },
      {
        role: "Master",
        action: "Respond to findings",
        sla: "14d",
      },
      {
        role: "Safety Manager",
        action: "Approve inspection report",
        sla: "5d",
      },
      {
        role: "Fleet Safety Officer",
        action: "Raise CAPA for each finding",
        sla: "2d",
      },
    ],
  },
  {
    id: "WF-CAPA",
    name: "Corrective & Preventive Action",
    steps: [
      {
        role: "Fleet Safety Officer",
        action: "Create CAPA & assign owner",
        sla: "2d",
      },
      {
        role: "CAPA Owner",
        action: "Carry out action",
        sla: "by due date",
      },
      {
        role: "CAPA Owner",
        action: "Upload evidence",
        sla: "by due date",
      },
      {
        role: "Fleet Safety Officer",
        action: "Verify evidence",
        sla: "7d",
      },
      {
        role: "Safety Manager",
        action: "Close CAPA",
        sla: "3d",
      },
      {
        role: "QHSE Manager",
        action: "Effectiveness review (Major only)",
        sla: "90d",
      },
    ],
  },
  {
    id: "WF-PTW",
    name: "High-Risk Permit to Work",
    steps: [
      {
        role: "Master",
        action: "Issue permit on board",
        sla: "before work",
      },
      {
        role: "DexCentral (auto)",
        action: "Notify shore (FSO)",
        sla: "immediate",
      },
      {
        role: "Vessel Safety Officer",
        action: "Upload gas log / isolation record",
        sla: "before entry",
      },
      {
        role: "Master",
        action: "Close permit on completion",
        sla: "same day",
      },
      {
        role: "Fleet Safety Officer",
        action: "Audit permit",
        sla: "72h",
      },
      {
        role: "Safety Manager",
        action: "Weekly non-compliance review",
        sla: "7d",
      },
    ],
  },
  {
    id: "WF-DRILL",
    name: "Drill — Schedule, Conduct & Evaluate",
    steps: [
      {
        role: "Scheduler",
        action: "Schedule drill & issue to vessel (office)",
        sla: "30d before",
      },
      {
        role: "DexCentral (auto)",
        action: "Issue to vessel; notify Master, Fleet Safety Officer, Safety Superintendent & Safety Manager",
        sla: "immediate",
      },
      {
        role: "Master",
        action: "Acknowledge drill schedule",
        sla: "48h",
      },
      { role: "Master", action: "Conduct drill & submit report — photos, brief notes, observations, lessons learned", sla: "48h after drill" },
      {
        role: "Fleet Safety Officer",
        action: "Evaluate drill report",
        sla: "5d",
      },
      {
        role: "Safety Manager",
        action: "Order repeat drill (Fair / Poor only)",
        sla: "3d",
      },
      {
        role: "Safety Assistant",
        action: "Update drill register & next due date",
        sla: "2d",
      },
    ],
  },
  {
    id: "WF-EQ",
    name: "LSA / FFA Defect",
    steps: [
      {
        role: "Master",
        action: "Report defect",
        sla: "24h",
      },
      {
        role: "Fleet Safety Officer",
        action: "Log & assess detainability",
        sla: "24h",
      },
      {
        role: "Technical Superintendent",
        action: "Raise work order / order spares",
        sla: "48h",
      },
      {
        role: "Technical Superintendent",
        action: "Repair or replace",
        sla: "before next port",
      },
      {
        role: "Fleet Safety Officer",
        action: "Verify & close",
        sla: "3d",
      },
    ],
  },
  {
    id: "WF-BUD",
    name: "Safety Spend Approval",
    steps: [
      {
        role: "Fleet Safety Officer",
        action: "Raise request with quotes",
        sla: "—",
      },
      {
        role: "Safety Superintendent",
        action: "Approve ≤ $5,000",
        sla: "2d",
      },
      {
        role: "Safety Manager",
        action: "Approve ≤ $15,000",
        sla: "2d",
      },
      {
        role: "DPA",
        action: "Approve ≤ $50,000",
        sla: "3d",
      },
      {
        role: "MD Director",
        action: "Approve > $50,000",
        sla: "5d",
      },
      {
        role: "Finance",
        action: "Release PO",
        sla: "3d",
      },
    ],
  },
  {
    id: "WF-BUL",
    name: "Safety Bulletin / Lessons Learned",
    steps: [
      {
        role: "Fleet Safety Officer",
        action: "Draft bulletin",
        sla: "5d",
      },
      {
        role: "Safety Manager",
        action: "Approve & issue",
        sla: "2d",
      },
      {
        role: "DexCentral (auto)",
        action: "Distribute to vessels",
        sla: "immediate",
      },
      {
        role: "Master",
        action: "Acknowledge & brief crew",
        sla: "7d",
      },
      {
        role: "Safety Assistant",
        action: "Chase non-acknowledgement",
        sla: "day 5",
      },
      {
        role: "Safety Manager",
        action: "Escalate to DPA",
        sla: "day 10",
      },
    ],
  },
  {
    id: "WF-TSK",
    name: "Task Assignment & Close-Out",
    steps: [
      {
        role: "Assigner",
        action: "Assign task with due date",
        sla: "—",
      },
      {
        role: "Assignee",
        action: "Acknowledge",
        sla: "24h",
      },
      {
        role: "Assignee",
        action: "Close Out — work done, evidence attached",
        sla: "by due date",
      },
      {
        role: "Assigner",
        action: "Verify Close-Out → Close or Reopen",
        sla: "3d",
      },
    ],
  },
  {
    id: "WF-TRN",
    name: "Safety Training Gap",
    steps: [
      {
        role: "Fleet Safety Officer",
        action: "Identify gap",
        sla: "—",
      },
      {
        role: "Safety Manager",
        action: "Set training requirement",
        sla: "3d",
      },
      {
        role: "Crewing Superintendent",
        action: "Book course / onboard training",
        sla: "14d",
      },
      {
        role: "Crew Member",
        action: "Complete training",
        sla: "by due",
      },
      {
        role: "Fleet Safety Officer",
        action: "Update training record",
        sla: "3d",
      },
    ],
  },

  {
    id: "WF-TBT",
    name: "Toolbox Talk & Onboard Training — Schedule, Conduct & Review",
    steps: [
      {
        role: "Scheduler",
        action: "Schedule topic & issue material to vessel (office)",
        sla: "14d before",
      },
      {
        role: "DexCentral (auto)",
        action: "Issue to vessel; notify Master, Fleet Safety Officer, Safety Superintendent & Safety Manager",
        sla: "immediate",
      },
      {
        role: "Master",
        action: "Acknowledge schedule",
        sla: "48h",
      },
      { role: "Master", action: "Conduct & submit report — attendance, photos, brief notes, observations, lessons learned", sla: "48h after session" },
      {
        role: "Fleet Safety Officer",
        action: "Review report",
        sla: "5d",
      },
      { role: "Safety Assistant", action: "Update crew training records", sla: "2d" },
    ],
  },
  {
    id: "WF-CLM",
    name: "Already Paid Claim / Settlement",
    steps: [
      {
        role: "Claimant",
        action: "Submit retrospective claim with receipts and payment voucher",
        sla: "—",
      },
      {
        role: "Safety Superintendent",
        action:
          "Check reason, receipts, amount and budget line; approve or return",
        sla: "2d",
      },
      {
        role: "Finance",
        action: "Settle against payment voucher",
        sla: "per payment terms",
      },
    ],
  },
  {
    id: "WF-ESC",
    name: "Escalation — Raise, Acknowledge, Resolve & Confirm",
    steps: [
      { role: "Raiser", action: "Raise or resubmit escalation", sla: "—" },
      {
        role: "Safety Superintendent",
        action: "Acknowledge or return to raiser",
        sla: "Critical 1h · High 4h · Normal 24h",
      },
      {
        role: "Safety Superintendent",
        action: "Record decision and action taken or escalate further",
        sla: "Critical 24h · other 3d",
      },
      {
        role: "Raiser",
        action: "Confirm resolution or reopen with reason",
        sla: "2d",
      },
    ],
  },

  {
    id: "WF-MTG",
    name: "Shipboard Safety Committee Meeting",
    steps: [
      {
        role: "Master",
        action:
          "Hold meeting & submit minutes — attendance, photos, actions, crew concerns",
        sla: "3d after meeting",
      },
      {
        role: "Fleet Safety Officer",
        action: "Review minutes; raise CAPA for safety actions",
        sla: "5d",
      },
      {
        role: "Safety Assistant",
        action: "File minutes & track actions",
        sla: "2d",
      },
    ],
  },
  {
    id: "WF-BGT",
    name: "Annual QHSE Budget",
    steps: [
      {
        role: "DPA",
        action: "Prepare annual QHSE budget by division & line",
        sla: "Nov",
      },
      {
        role: "MD Director",
        action: "Approve annual budget",
        sla: "Dec",
      },
      {
        role: "Finance",
        action: "Open QHSE cost centre & release schedule",
        sla: "Jan",
      },
    ],
  },
  {
    id: "WF-FRL",
    name: "Fund Release (Finance → QHSE cost centre)",
    steps: [
      {
        role: "DPA",
        action: "Request fund release (tranche, amount, purpose)",
        sla: "—",
      },
      {
        role: "Finance",
        action: "Release funds to QHSE cost centre",
        sla: "5d",
      },
    ],
  },
  {
    id: "WF-ALC",
    name: "Budget Allocation (DPA → budget holder)",
    steps: [
      {
        role: "DPA",
        action: "Allocate funds to a budget line",
        sla: "—",
      },
      {
        role: "Budget holder (SM / QM)",
        action: "Acknowledge allocation",
        sla: "2d",
      },
    ],
  },
  {
    id: "WF-BTU",
    name: "Budget Top-up or Transfer",
    steps: [
      {
        role: "Budget holder (SM / QM)",
        action:
          "Request top-up from pool, or transfer between own lines (justification)",
        sla: "—",
      },
      {
        role: "DPA",
        action: "Approve or reject (reason required to reject)",
        sla: "3d",
      },
    ],
  },
];

/**
 * Steps this portal's role acts on ("Where I act" filter, "your steps are highlighted").
 * Task and escalation steps are generic roles that the Superintendent also holds (Doc 02 §3).
 */
const MY_STEP_ROLES = new Set([
  "Safety Superintendent",
  "Assigner",
  "Assignee",
  "Raiser",
  "Scheduler",
]);
export const isMyStep = (step) => MY_STEP_ROLES.has(step.role);
