export const workflows = [
  {
    id: "WF-OBS",
    name: "Safety Observation",
    steps: [
      { role: "Vessel Safety Officer", action: "Report safety observation (unsafe act / condition, or good practice)", sla: "same day" },
      { role: "Fleet Safety Officer", action: "Review — trend, close, or raise action", sla: "3d" },
    ],
  },
  {
    id: "WF-PPE",
    name: "PPE Issue",
    steps: [
      { role: "Master", action: "Record PPE issued to crew", sla: "on issue" },
      { role: "Safety Assistant", action: "Update PPE register — stock and re-order", sla: "7d" },
    ],
  },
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
        action: "Appointed investigator investigates — RCA, witnesses, evidence",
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
        action: "Effectiveness review (Major CAPA only)",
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
    name: "Drill Record & Evaluation",
    steps: [
      {
        role: "Safety Superintendent",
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
      {
        role: "Master",
        action: "Conduct drill & submit report — photos, brief notes, observations, lessons learned",
        sla: "48h after drill",
      },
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
        action: "Update drill register",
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
        role: "Requester",
        action: "Raise spend request against a budget line (quotes, justification)",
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
        action: "Release purchase order (amount already committed at approval)",
        sla: "3d",
      },
      { role: "Requester", action: "Confirm receipt, upload invoice & prepare payment voucher", sla: "on delivery" },
      { role: "Approver", action: "Authorise payment voucher (same person who approved spend)", sla: "2d" },
      { role: "DPA", action: "Co-sign payment voucher above $15,000", sla: "2d" },
      { role: "Finance", action: "Pay against authorised voucher — funds spent", sla: "by terms" },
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
        action: "Decide: close, or escalate to DPA (raises an escalation)",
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
    name: "Toolbox Talk & Onboard Training",
    steps: [
      {
        role: "Safety Superintendent",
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
      {
        role: "Master",
        action: "Conduct & submit report — attendance, photos, brief notes, observations, lessons learned",
        sla: "48h after session",
      },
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
        role: "Requester",
        action: "Submit claim with receipts, reason and payment voucher",
        sla: "within 7d of payment",
      },
      {
        role: "Safety Superintendent",
        action: "Approve claim up to $5,000 on Safety Division lines",
        sla: "2d",
      },
      {
        role: "Budget Holder",
        action: "Approve claim up to $15,000",
        sla: "2d",
      },
      { role: "DPA", action: "Approve claim up to $50,000", sla: "3d" },
      { role: "MD Director", action: "Approve claim above $50,000", sla: "5d" },
      { role: "DPA", action: "Co-sign retrospective claim above $15,000 or over line balance", sla: "2d" },
      { role: "Finance", action: "Settle — reimburse / reconcile card or cash advance", sla: "by terms" },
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
  {
    id: "WF-NCRR",
    name: "NCR Request",
    steps: [
      { role: "Fleet Safety Officer", action: "Request NCR with objective evidence", sla: "—" },
      { role: "QHSE Manager", action: "Decide: Raise NCR / Record as observation / Reject", sla: "3d" },
    ],
  },
  {
    id: "WF-NCR",
    name: "Non-Conformity (NCR)",
    steps: [
      { role: "QHSE Manager", action: "Raise NCR, grade & assign owner", sla: "2d" },
      { role: "NCR Owner", action: "Root cause & corrective action plan", sla: "14d" },
      { role: "QHSE Manager", action: "Accept corrective action plan", sla: "5d" },
      { role: "NCR Owner", action: "Implement & upload evidence", sla: "by due date" },
      { role: "QHSE Manager", action: "Verify implementation & close NCR", sla: "7d" },
      { role: "QHSE Manager", action: "Effectiveness review (Major NCR)", sla: "90d" },
    ],
  },
  {
    id: "WF-AUD",
    name: "Internal ISM / ISO Audit",
    steps: [
      { role: "QHSE Manager", action: "Plan audit & appoint lead auditor", sla: "30d before" },
      { role: "Master", action: "Acknowledge audit notice", sla: "7d" },
      { role: "QHSE Manager", action: "Conduct audit & submit report with findings", sla: "7d after audit" },
      { role: "Master", action: "Respond to findings (root cause, action)", sla: "14d" },
      { role: "QHSE Manager", action: "Review responses, raise NCRs, close audit", sla: "7d" },
      { role: "DPA", action: "Note audit closure for management review", sla: "7d" },
    ],
  },
  {
    id: "WF-DOC",
    name: "SMS Document Change",
    steps: [
      { role: "Requester", action: "Submit change request", sla: "—" },
      { role: "QHSE Manager", action: "Review & draft revision", sla: "10d" },
      { role: "DPA", action: "Approve revision", sla: "5d" },
      { role: "QHSE Manager", action: "Publish & distribute to fleet", sla: "2d" },
      { role: "Master", action: "Acknowledge & brief crew", sla: "14d" },
    ],
  },
  {
    id: "WF-MR",
    name: "Management Review (ISM §12)",
    steps: [
      { role: "QHSE Manager", action: "Schedule review & request inputs", sla: "30d before" },
      { role: "QHSE Manager", action: "Compile review pack (KPIs, audits, NCRs, PSC, vetting, environment)", sla: "5d before" },
      { role: "DPA", action: "Chair review & approve minutes", sla: "on date" },
      { role: "QHSE Manager", action: "Issue actions as tasks", sla: "3d" },
    ],
  },
  {
    id: "WF-VET",
    name: "Vetting Inspection (SIRE 2.0 / CDI / Oil Major)",
    steps: [
      { role: "Vetting Coordinator", action: "Schedule inspection & notify vessel", sla: "—" },
      { role: "Master", action: "Pre-vetting self-assessment (VIQ)", sla: "14d before" },
      { role: "Vetting Coordinator", action: "Review self-assessment, close gaps", sla: "5d" },
      { role: "Vetting Inspector", action: "Inspection by accredited inspector", sla: "on date" },
      { role: "Vetting Coordinator", action: "Record report & observations", sla: "2d" },
      { role: "Master", action: "Root cause & operator comments per observation", sla: "7d" },
      { role: "Vetting Coordinator", action: "Submit operator responses to OCIMF / oil major", sla: "14d from report" },
      { role: "QHSE Manager", action: "Review result & close", sla: "5d" },
    ],
  },
  {
    id: "WF-PSC",
    name: "Port State Control",
    steps: [
      { role: "PSC Coordinator", action: "Pre-arrival assessment (risk profile, window, focus areas)", sla: "5d before ETA" },
      { role: "Master", action: "Complete readiness checklist", sla: "2d before ETA" },
      { role: "PSC Coordinator", action: "Confirm readiness or escalate gaps", sla: "1d before ETA" },
      { role: "Master", action: "Report PSC inspection result", sla: "12h after" },
      { role: "PSC Coordinator", action: "Record deficiencies & action codes", sla: "24h" },
      { role: "Master", action: "Rectify deficiencies & upload evidence", sla: "per action code" },
      { role: "PSC Coordinator", action: "Verify rectification", sla: "3d" },
      { role: "QHSE Manager", action: "Review (detention or ≥ 3 deficiencies)", sla: "5d" },
    ],
  },
  {
    id: "WF-EMR",
    name: "Monthly Emissions & Regulatory Reporting (IMO DCS / CII / EU MRV & ETS)",
    steps: [
      { role: "Chief Engineer", action: "Submit monthly fuel & voyage data (BDN, ROB, distance, hours)", sla: "5th of month" },
      { role: "Environmental Compliance Officer", action: "Validate data, update CII & ETS projection", sla: "5d" },
      { role: "QHSE Manager", action: "Review flagged vessel (CII D/E or ETS over budget)", sla: "5d" },
      { role: "Environmental Compliance Officer", action: "Submit to verifier / IMO DCS / EU MRV", sla: "by deadline" },
    ],
  },
  {
    id: "WF-MRB",
    name: "MARPOL Record Book Review",
    steps: [
      { role: "Master", action: "Upload record book scans", sla: "monthly" },
      { role: "Environmental Compliance Officer", action: "Review entries", sla: "5d" },
      { role: "Master", action: "Correct entries / explain", sla: "7d" },
      { role: "Environmental Compliance Officer", action: "Close review (repeat finding → NCR request)", sla: "3d" },
    ],
  },
];

// Workflow guidance and form routing from the Safety Superintendent portal reference.
export const workflowMeta = {
  "WF-INC": { formId:"f-inc", vesselEntry:true, trigger:"Any injury, damage, fire, collision, grounding, pollution or security event.", note:"Severity 4–5: the DPA is notified automatically at Step 1 and may take over as investigator. The Safety Manager appoints the investigator at Step 3; Step 4 goes to that appointee." },
  "WF-NM": { formId:"f-nm", vesselEntry:true, trigger:"Any unplanned event that could have caused harm but did not.", note:"High-potential near misses (potential severity 4–5) are treated like incidents and enter WF-INC at Step 3." },
  "WF-RA": { formId:"f-ra", vesselEntry:true, trigger:"A new or non-routine task, or annual review of an existing risk assessment.", note:"Score below 12 is approved at Step 4 by the Superintendent and skips Steps 5–6. Work covered by a score of 20 or higher must not start until the DPA signs off." },
  "WF-INSP": { formId:"m-inspection", trigger:"Quarterly plan, pre-PSC, post-incident or DPA request.", note:"The Fleet Safety Officer can be the inspector at Steps 2–3 for Quarterly Safety and Enclosed Space inspections." },
  "WF-CAPA": { formId:"m-capa", trigger:"Incident, near miss, inspection finding, audit or PSC deficiency.", note:"The owner is notified. A reminder is sent 3 days before the due date; overdue actions escalate to the Safety Manager at due + 7 days. Major CAPAs receive a QHSE Manager effectiveness review 90 days after closure." },
  "WF-PTW": { formId:"f-ptw-audit", trigger:"Hot work, enclosed space entry, work aloft / overside, or electrical isolation.", note:"The Master issues and closes the permit on board. DexCentral notifies shore; the Fleet Safety Officer audits it within 72 hours." },
  "WF-DRILL": { formId:"f-drill-sched", trigger:"Office drill plan (SOLAS III/19 and company plan), Safety Manager directive, repeat after a Fair / Poor rating, or crew change above 25%.", note:"The office schedules; the vessel conducts the drill. A report without photos, notes, observations and lessons learned is returned to the Master. Unscheduled drills start at the vessel report step." },
  "WF-TBT": { formId:"f-tbt-sched", trigger:"Office safety campaign, lessons learned, CAPA, new procedure, or vessel-initiated toolbox talk.", note:"The office issues the topic and material. Vessel-initiated toolbox talks start at the vessel report step; attendance updates each crew member’s training history." },
  "WF-MTG": { formId:"f-mtg-report", vesselEntry:true, trigger:"Monthly shipboard safety committee meeting (SMS requirement).", note:"Vessel-initiated. Emailed minutes are entered by the Safety Assistant on the Master’s behalf and start at Step 2." },
  "WF-EQ": { formId:"f-eq", vesselEntry:true, trigger:"Defective, expired or missing life-saving or fire-fighting equipment.", note:"If the defect is PSC-detainable, Step 2 notifies the PSC Coordinator and Safety Manager immediately." },
  "WF-BUD": { formId:"f-bud-req", trigger:"Any safety or QHSE purchase — equipment, PPE, training, services, certification or travel.", note:"One approver is selected by amount; nobody approves their own request. A request above the line’s available balance needs a top-up first. Approval commits the amount, Finance releases the PO, and payment follows receipt, invoice and voucher authorisation. The DPA co-signs vouchers above $15,000." },
  "WF-OBS": { formId:"f-obs", vesselEntry:true, trigger:"An unsafe act, unsafe condition or good practice seen on board.", note:"Submitted from the vessel portal. The Fleet Safety Officer reviews and trends observations; unsafe items with stop-work are copied to the Safety Manager." },
  "WF-PPE": { formId:"f-ppe", vesselEntry:true, trigger:"PPE issued to crew on board.", note:"Submitted from the vessel portal. The Safety Assistant maintains the PPE register, stock level and reorder requirements." },
  "WF-CLM": { formId:"f-claim", trigger:"Money already used before approval — for example, cash in port, emergency company card use or a personal payment.", note:"Retrospective approval requires evidence. One approver is chosen by amount; the DPA also co-signs claims above $15,000 or claims that take the line below zero." },
  "WF-BGT": { trigger:"Annual QHSE budget cycle — prepared by the DPA and approved by the MD Director." },
  "WF-FRL": { formId:"f-frl-req", trigger:"Quarterly tranche or extra funds when the unallocated pool is too small.", note:"Released funds enter the unallocated pool. Only released funds can be allocated to a budget line." },
  "WF-ALC": { formId:"f-alloc", trigger:"The DPA allocates released funds to a budget line held by the Safety Manager or QHSE Manager.", note:"Funds move from the unallocated pool to the selected line when allocated. Allocation above the pool balance is refused; the holder acknowledges receipt for the audit trail." },
  "WF-BTU": { formId:"f-btu-req", trigger:"A budget line will not cover planned spend.", note:"A top-up comes from the unallocated pool. A transfer moves available funds between two lines in the same division. Both require DPA approval." },
  "WF-BUL": { formId:"f-bul-draft", trigger:"Incident or near-miss lessons, DPA directive or safety campaign.", note:"Vessels acknowledge and brief the crew. The Safety Assistant chases acknowledgements from day 5; at day 10 the Safety Manager closes the bulletin or raises an escalation to the DPA." },
  "WF-TSK": { formId:"m-assign", trigger:"A task assigned down the Safety Division (L4 → L3/L2/L1, L3 → L2/L1, L2 → L1).", note:"The assignee acknowledges within 24 hours, closes out with evidence, and the assigner verifies. Only the assigner can close; an unsatisfactory close-out is reopened to the assignee." },
  "WF-TRN": { formId:"f-train-req", trigger:"Expiring certificate, investigation finding or audit NCR.", note:"The Fleet Safety Officer updates the training record after the crew member completes the course or onboard training." },
  "WF-ESC": { formId:"m-escalate", trigger:"Raised by a role from a record or workflow decision, or automatically when a step’s SLA is breached.", note:"Return, Escalate further, Reopen and Withdraw require a reason kept in the audit trail. Related records are updated when an escalation is raised and resolved. Auto-escalations go to the role above the one that missed the SLA." },
  "WF-NCRR": { formId:"f-ncr-req", trigger:"A Safety or QHSE role finds a possible non-conformity during an audit, drill evaluation, inspection, repeated near miss or record book review.", note:"Raising the NCR closes the request and opens a new WF-NCR at Step 2 with the same evidence. PSC, Vetting and Environmental Compliance roles can also request an NCR." },
  "WF-NCR": { formId:"f-ncr", trigger:"Internal or external audit, PSC, vetting, incident investigation, management review or an accepted NCR request.", note:"Major NCRs are copied to the DPA at Step 1 and require the effectiveness review at Step 6. The QHSE Manager owns the NCR register; Safety Division CAPAs are separate." },
  "WF-AUD": { formId:"f-aud-plan", trigger:"Annual audit programme — every vessel and the office at least once every 12 months (ISM Code §12).", note:"Findings go to the Master for root cause and corrective action. QHSE reviews responses, raises NCRs where required, and closes the audit." },
  "WF-DOC": { formId:"f-doc-cr", trigger:"Anyone proposes a change to an SMS policy, procedure, form or checklist.", note:"After DPA approval, the QHSE Manager publishes and distributes the revision; the Master acknowledges and briefs the crew." },
  "WF-MR": { formId:"f-mr-plan", trigger:"Quarterly, or after a major incident or detention.", note:"The review pack includes KPIs, audits, NCRs, PSC, vetting and environmental performance. Actions are issued as tasks after the DPA chairs the review." },
  "WF-VET": { formId:"f-vet-req", trigger:"Charterer or oil major requests an inspection, or an oil major approval is due to expire.", note:"Operator responses are due within 14 days of the report; late responses escalate to the QHSE Manager. Hardware or process observations should also receive a CAPA or NCR." },
  "WF-PSC": { formId:"f-psc-pre", trigger:"Vessel is due in a port where PSC inspection is likely, based on the ship risk profile and inspection window.", note:"No deficiencies closes the flow at Step 5. Detention alerts the DPA, QHSE Manager and Safety Manager; QHSE Manager review is required for detention or 3+ deficiencies." },
  "WF-EMR": { formId:"f-emr-data", vesselEntry:true, trigger:"Monthly — Chief Engineer submits fuel and voyage data by the 5th.", note:"The QHSE Manager review step runs only when the Environmental Compliance Officer flags the vessel." },
  "WF-MRB": { vesselEntry:true, trigger:"Monthly vessel upload of Oil Record Book I/II, Garbage Record Book, Ballast Water Record Book and ODS log.", note:"No findings closes the review at Step 2. Repeated findings can raise an NCR request." },
};

/**
 * Steps this portal's role acts on ("Where I act" filter, "your steps are highlighted").
 * Task and escalation steps are generic roles that the Superintendent also holds (Doc 02 §3).
 */
const MY_STEP_ROLES = new Set([
  "Safety Superintendent",
  "Assigner",
  "Assignee",
  "Raiser",
]);
export const isMyStep = (step) => MY_STEP_ROLES.has(step.role);
