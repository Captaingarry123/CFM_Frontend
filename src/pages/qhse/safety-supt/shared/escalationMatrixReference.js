// Safety Superintendent HTML portal demo data for the Escalation Matrix.
export const escalationEvents = [
  ["Fatality / person missing","Sev 5","Master → DPA + Safety Manager by phone, immediately","DPA activates shore ERT within 1h; MD informed","MD Director within 1h; P&I Club","Flag State, Class, P&I, next of kin (via Crewing) within 24h"],
  ["Fire, explosion, collision, grounding","Sev 4–5","Master → DPA immediately; Safety Manager copied","Safety Manager convenes ERT within 1h","MD Director within 2h","Flag State, Class, coastal state within 24h"],
  ["Serious injury / LTI","Sev 4","Master → Fleet Safety Officer + Safety Manager within 2h","DPA within 4h","MD Director if > 3 days lost (24h)","P&I Club and Flag State if reportable (24h)"],
  ["Oil spill / pollution","Sev 3–5","Master → Env. Compliance Officer + DPA immediately; SOPEP contacts","Safety Manager within 2h","MD Director within 4h","Coastal state (Master, immediately) and Flag within 24h"],
  ["PSC detention / detainable deficiency","Sev 4","PSC Coordinator → Safety Manager + DPA within 1h","QHSE Manager within 4h","MD Director within 24h","Flag State and Class within 24h"],
  ["High-potential near miss","Sev 3","Fleet Safety Officer → Safety Manager within 24h","DPA if not investigated in 48h","—","—"],
  ["Risk assessment score ≥ 20","Sev 3","Safety Superintendent → Safety Manager within 24h","DPA within 48h — work held","—","—"],
  ["LSA / FFA defect","Sev 2–4","Fleet Safety Officer → Technical Superintendent within 24h","Safety Manager if no work order in 72h","DPA after 7 days","PSC Coordinator if detainable"],
  ["CAPA overdue","Sev 2","Reminder to owner 3 days before due; Fleet Safety Officer on due date","Safety Manager at due + 7 days","DPA at due + 30 days","—"],
  ["Drill overdue","Sev 2","Fleet Safety Officer → Master on due date","Safety Manager at + 7 days","DPA at + 30 days","—"],
  ["Bulletin not acknowledged","Sev 1","Safety Assistant → Master at day 5","Safety Manager at day 10","DPA at day 14","—"],
  ["Security threat / piracy","Sev 5","Master → CSO / DPA immediately","ERT activated; MD Director","—","UKMTO / MSCHOA, Flag State"],
  ["Medical emergency on board","Sev 3–4","Master → Radio Medical Advice + Fleet Safety Officer","Safety Manager and Crewing Superintendent (relief, repatriation)","DPA if MEDEVAC","P&I Club"]
];

export const severityLevels = [
  ["1 Negligible","First aid only","Contained on deck, no discharge","< $5,000","Internal only","Monthly report","green"],
  ["2 Minor","Medical treatment, no lost time","Minor discharge, contained on board","$5K – $50K","Local, no media","24h","blue"],
  ["3 Moderate","Restricted work / 1–3 days lost","Discharge < 1 m³ overboard","$50K – $250K","Charterer / PSC interest","12h","gold"],
  ["4 Major","LTI > 3 days, permanent injury","Discharge 1–10 m³","$250K – $1M","Flag / national media","2h","red"],
  ["5 Catastrophic","Fatality or multiple serious injuries","Discharge > 10 m³","> $1M or loss of vessel","International media, detention","Immediately","red"]
];

export const approvalAuthority = [
  ["Spend per item (one approver, never own request)","Request","Request","≤ $5,000 (Safety lines)","≤ $15,000 (budget holder)","≤ $50,000","> $50,000"],
  ["Budget allocation & top-ups","—","—","—","Request top-up / transfer","Allocate; approve top-ups & transfers","Approve annual budget"],
  ["Payment voucher (before any payment)","Prepare","Prepare","Authorise if you approved the spend","Authorise if you approved the spend","Authorise / co-sign > $15,000","Authorise if you approved the spend"],
  ["Already-paid claim (retrospective)","Submit","Submit","≤ $5,000 (Safety lines)","≤ $15,000","≤ $50,000; co-sign > $15,000 or over balance","> $50,000"],
  ["Risk assessment approval","—","Completeness check","Score < 12","Score 12–19","Score ≥ 20","—"],
  ["Incident investigation report","—","Sev 1–2 (vessel report)","Recommend","Sev 1–3 approve","Sev 4–5 approve","Sev 5 informed"],
  ["CAPA closure","—","Verify evidence","Verify (Major)","Close","Close (DPA-raised)","—"],
  ["Inspection report approval","—","Prepare","Prepare","Approve","Joint visits","—"],
  ["Safety bulletin issue","Chase acks","Draft","Draft","Approve & issue","Fleet directives","—"],
  ["SMS procedure change","—","Propose","Propose","Recommend","Approve","Policy only"],
  ["Stop-work / hold vessel","—","Recommend","Recommend","Order stop-work","Hold vessel","Informed"],
  ["User & role admin","—","—","—","—","Full","—"]
];

export const terms = {
  status: [
    ["Draft","gray","Saved but not sent. Only the creator can see it."],
    ["Submitted","blue","Sent into its workflow; the first reviewer has it."],
    ["In Progress","blue","Moving through workflow steps."],
    ["Returned","gold","Sent back one step for correction or more information."],
    ["Approved","green","A decision step was passed."],
    ["Rejected","red","Stopped at a decision step — the record ends."],
    ["Escalated","purple","Sent up a level under the Escalation Matrix."],
    ["Issued","green","A bulletin released to vessels."],
    ["Verified","green","Evidence checked and accepted."],
    ["Closed","green","Workflow complete. No further action."]
  ],
  esc: [
    ["Escalated","purple","Raised and sent to the person above; waiting for them to acknowledge."],
    ["Acknowledged","teal","The person escalated to has accepted it and is working on a decision."],
    ["Returned","gold","Sent back to the raiser with a reason — more information needed or not an escalation matter."],
    ["Resolved · Pending Confirmation","purple","Decision and action recorded; waiting for the raiser to confirm."],
    ["Reopened","gold","The raiser did not accept the resolution (reason required); back with the person escalated to."],
    ["Closed","green","Raiser confirmed the resolution (or an auto-escalation was resolved)."],
    ["Withdrawn","gray","The raiser withdrew a returned escalation (reason required)."]
  ],
  task: [
    ["Assigned","blue","Task created and sent; waiting for the assignee to acknowledge (24h)."],
    ["Acknowledged","teal","Assignee has accepted the task and is working on it."],
    ["Clarification Requested","gold","Assignee returned it to the assigner with a question."],
    ["Closed Out · Pending Verification","purple","Assignee finished the work and attached evidence."],
    ["Reopened","gold","Assigner did not accept the close-out; back with the assignee."],
    ["Closed","green","Assigner verified the close-out."]
  ],
  actions: [
    ["Submit","Send a new record into its workflow."],
    ["Acknowledge","Accept a task assigned to you."],
    ["Return","Send back one step with a reason."],
    ["Approve","Pass a decision step."],
    ["Reject","Stop the record at a decision step."],
    ["Escalate","Send up a level (see Escalation Matrix)."],
    ["Verify","Check evidence / close-out and accept it."],
    ["Close Out","Done by the person who did the work: finished, evidence attached."],
    ["Verify & Close","Done by the assigner: accepts the close-out and closes the task."],
    ["Reopen","Assigner rejects the close-out; task goes back to the assignee."],
    ["Close","Final step of a record, by its owner."]
  ]
};

export const roleLabels = {
  "CREW": "Crew Member",
  "XVESSEL": "Another vessel",
  "VSO": "Vessel Safety Officer",
  "MASTER": "Master",
  "CO": "Chief Officer",
  "2O": "2nd Officer",
  "3O": "3rd Officer (Safety Officer)",
  "BSN": "Bosun",
  "ABOS": "AB / OS",
  "CE": "Chief Engineer",
  "2E": "2nd Engineer",
  "3E": "3rd Engineer",
  "ETO": "Electro-Technical Officer",
  "OW": "Oiler / Wiper",
  "CCK": "Chief Cook",
  "SA": "Safety Assistant",
  "FSO": "Fleet Safety Officer",
  "SUPT": "Safety Superintendent",
  "SM": "Safety Manager",
  "QM": "QHSE Manager",
  "PSC": "PSC Coordinator",
  "ENV": "Env. Compliance Officer",
  "TECH": "Technical Superintendent",
  "CRW": "Crewing Superintendent",
  "DPA": "DPA",
  "MD": "MD Director",
  "FIN": "Finance",
  "SYS": "DexCentral (auto)",
  "OWNER": "CAPA Owner",
  "ASSIGNER": "Assigner",
  "ASSIGNEE": "Assignee",
  "SCHED": "Office scheduler (FSO / Supt. / Safety Mgr)",
  "INVESTIGATOR": "Lead investigator (appointed)",
  "INSPECTOR": "Inspector (appointed)",
  "ESCTO": "Escalated to",
  "RAISER": "Raised by",
  "HOLDER": "Budget holder (SM / QM)",
  "APPROVER": "Spend approver (who approved the spend)",
  "TECH2": "Technical Superintendent",
  "HR": "HR Director"
};

export const escalatesTo = {
  "CREW": "MASTER",
  "VSO": "MASTER",
  "MASTER": "SUPT",
  "CO": "MASTER",
  "2O": "MASTER",
  "3O": "MASTER",
  "BSN": "CO",
  "ABOS": "BSN",
  "CE": "MASTER",
  "2E": "CE",
  "3E": "2E",
  "ETO": "CE",
  "OW": "2E",
  "CCK": "MASTER",
  "SA": "FSO",
  "FSO": "SUPT",
  "SUPT": "SM",
  "SM": "DPA",
  "QM": "DPA",
  "PSC": "QM",
  "ENV": "QM",
  "TECH": "SM",
  "CRW": "SM",
  "OWNER": "FSO",
  "DPA": "MD",
  "ASSIGNEE": "ASSIGNER",
  "INVESTIGATOR": "SM",
  "INSPECTOR": "SM"
};

export const matrixWorkflows = [
  {
    id: "WF-INC",
    short: "Incident",
    steps: [
      ["MASTER","Report incident (initial report)","2h Serious / 24h"],
      ["FSO","Verify & classify severity","4h"],
      ["SM","Confirm class, appoint investigator","24h"],
      ["INVESTIGATOR","Investigate — RCA, witnesses, evidence","14d (Serious 30d)"],
      ["SM","Approve investigation report","5d"],
      ["OWNER","Implement CAPA on board","per CAPA due"],
      ["FSO","Verify CAPA evidence","7d"],
      ["SM","Close incident, issue lessons learned","3d"]
    ],
  },
  {
    id: "WF-NM",
    short: "Near Miss",
    steps: [
      ["CREW","Report near miss (anonymous allowed)","24h"],
      ["MASTER","Review & immediate action","48h"],
      ["FSO","Classify potential & trend","48h"],
      ["SM","Decide: investigate or close","48h"],
      ["FSO","Draft lessons learned","5d"],
      ["SM","Approve & issue bulletin","2d"],
      ["MASTER","Acknowledge on board","7d"]
    ],
  },
  {
    id: "WF-RA",
    short: "Risk Assessment",
    steps: [
      ["VSO","Prepare RA / JSA","before task"],
      ["MASTER","Review & sign","24h"],
      ["FSO","Completeness check","24h"],
      ["SUPT","Technical review & recommend","48h"],
      ["SM","Approve (score ≥ 12)","48h"],
      ["DPA","Sign-off (score ≥ 20)","48h"],
      ["FSO","Publish to fleet risk register","24h"]
    ],
  },
  {
    id: "WF-INSP",
    short: "Inspection",
    steps: [
      ["SM","Plan & assign inspector","30d before"],
      ["INSPECTOR","Conduct on-board inspection","on date"],
      ["INSPECTOR","Submit report & findings","7d"],
      ["MASTER","Respond to findings","14d"],
      ["SM","Approve inspection report","5d"],
      ["FSO","Raise CAPA for each finding","2d"]
    ],
  },
  {
    id: "WF-CAPA",
    short: "CAPA",
    steps: [
      ["FSO","Create CAPA & assign owner","2d"],
      ["OWNER","Carry out action","by due date"],
      ["OWNER","Upload evidence","by due date"],
      ["FSO","Verify evidence","7d"],
      ["SM","Close CAPA","3d"],
      ["QM","Effectiveness review (Major only)","90d"]
    ],
  },
  {
    id: "WF-PTW",
    short: "Permit to Work",
    steps: [
      ["MASTER","Issue permit on board","before work"],
      ["SYS","Notify shore (FSO)","immediate"],
      ["VSO","Upload gas log / isolation record","before entry"],
      ["MASTER","Close permit on completion","same day"],
      ["FSO","Audit permit","72h"],
      ["SM","Weekly non-compliance review","7d"]
    ],
  },
  {
    id: "WF-DRILL",
    short: "Drill",
    steps: [
      ["SCHED","Schedule drill & issue to vessel (office)","30d before"],
      ["SYS","Issue to vessel; notify Master, Fleet Safety Officer, Safety Superintendent & Safety Manager","immediate"],
      ["MASTER","Acknowledge drill schedule","48h"],
      ["MASTER","Conduct drill & submit report — photos, brief notes, observations, lessons learned","48h after drill"],
      ["FSO","Evaluate drill report","5d"],
      ["SM","Order repeat drill (Fair / Poor only)","3d"],
      ["SA","Update drill register & next due date","2d"]
    ],
  },
  {
    id: "WF-TBT",
    short: "Toolbox Talk",
    steps: [
      ["SCHED","Schedule topic & issue material to vessel (office)","14d before"],
      ["SYS","Issue to vessel; notify Master, Fleet Safety Officer, Safety Superintendent & Safety Manager","immediate"],
      ["MASTER","Acknowledge schedule","48h"],
      ["MASTER","Conduct & submit report — attendance, photos, brief notes, observations, lessons learned","48h after session"],
      ["FSO","Review report","5d"],
      ["SA","Update crew training records","2d"]
    ],
  },
  {
    id: "WF-MTG",
    short: "Safety Meeting",
    steps: [
      ["MASTER","Hold meeting & submit minutes — attendance, photos, actions, crew concerns","3d after meeting"],
      ["FSO","Review minutes; raise CAPA for safety actions","5d"],
      ["SA","File minutes & track actions","2d"]
    ],
  },
  {
    id: "WF-EQ",
    short: "Equipment Defect",
    steps: [
      ["MASTER","Report defect","24h"],
      ["FSO","Log & assess detainability","24h"],
      ["TECH","Raise work order / order spares","48h"],
      ["TECH","Repair or replace","before next port"],
      ["FSO","Verify & close","3d"]
    ],
  },
  {
    id: "WF-BUD",
    short: "Spend",
    steps: [
      ["REQUESTER","Raise spend request against a budget line (quotes, justification)","—"],
      ["SUPT","Approve ≤ $5,000 (Safety Division lines)","2d"],
      ["HOLDER","Approve ≤ $15,000 (budget holder)","2d"],
      ["DPA","Approve ≤ $50,000","3d"],
      ["MD","Approve > $50,000","5d"],
      ["FIN","Release purchase order (amount already committed at approval)","3d"],
      ["REQUESTER","Confirm receipt, upload invoice & prepare payment voucher","on delivery"],
      ["APPROVER","Authorise payment voucher (same person who approved the spend)","2d"],
      ["DPA","Co-sign payment voucher > $15,000","2d"],
      ["FIN","Pay against the authorised voucher — funds spent","by terms"]
    ],
  },
  {
    id: "WF-OBS",
    short: "Observation",
    steps: [
      ["VSO","Report safety observation (unsafe act / condition, or good practice)","same day"],
      ["FSO","Review — trend, close, or raise action","3d"]
    ],
  },
  {
    id: "WF-PPE",
    short: "PPE Issue",
    steps: [
      ["MASTER","Record PPE issued to crew","on issue"],
      ["SA","Update PPE register — stock and re-order","7d"]
    ],
  },
  {
    id: "WF-CLM",
    short: "Claim",
    steps: [
      ["REQUESTER","Submit claim with receipts, reason and payment voucher","within 7d of payment"],
      ["SUPT","Approve claim ≤ $5,000 (Safety Division lines)","2d"],
      ["HOLDER","Approve claim ≤ $15,000 (budget holder)","2d"],
      ["DPA","Approve claim ≤ $50,000","3d"],
      ["MD","Approve claim > $50,000","5d"],
      ["DPA","Co-sign retrospective claim > $15,000 or over the line balance","2d"],
      ["FIN","Settle — reimburse / reconcile card or cash advance","by terms"]
    ],
  },
  {
    id: "WF-BGT",
    short: "Annual Budget",
    steps: [
      ["DPA","Prepare annual QHSE budget by division & line","Nov"],
      ["MD","Approve annual budget","Dec"],
      ["FIN","Open QHSE cost centre & release schedule","Jan"]
    ],
  },
  {
    id: "WF-FRL",
    short: "Fund Release",
    steps: [
      ["DPA","Request fund release (tranche, amount, purpose)","—"],
      ["FIN","Release funds to QHSE cost centre","5d"]
    ],
  },
  {
    id: "WF-ALC",
    short: "Allocation",
    steps: [
      ["DPA","Allocate funds to a budget line","—"],
      ["HOLDER","Acknowledge allocation","2d"]
    ],
  },
  {
    id: "WF-BTU",
    short: "Top-up / Transfer",
    steps: [
      ["HOLDER","Request top-up from pool, or transfer between own lines (justification)","—"],
      ["DPA","Approve or reject (reason required to reject)","3d"]
    ],
  },
  {
    id: "WF-BUL",
    short: "Bulletin",
    steps: [
      ["FSO","Draft bulletin","5d"],
      ["SM","Approve & issue","2d"],
      ["SYS","Distribute to vessels","immediate"],
      ["MASTER","Acknowledge & brief crew","7d"],
      ["SA","Chase non-acknowledgement","day 5"],
      ["SM","Decide: close, or escalate to DPA (raises an escalation)","day 10"]
    ],
  },
  {
    id: "WF-TSK",
    short: "Task",
    steps: [
      ["ASSIGNER","Assign task with due date","—"],
      ["ASSIGNEE","Acknowledge","24h"],
      ["ASSIGNEE","Close Out — work done, evidence attached","by due date"],
      ["ASSIGNER","Verify Close-Out → Close or Reopen","3d"]
    ],
  },
  {
    id: "WF-TRN",
    short: "Training Gap",
    steps: [
      ["FSO","Identify gap","—"],
      ["SM","Set training requirement","3d"],
      ["CRW","Book course / onboard training","14d"],
      ["CREW","Complete training","by due"],
      ["FSO","Update training record","3d"]
    ],
  },
  {
    id: "WF-ESC",
    short: "Escalation",
    steps: [
      ["RAISER","Raise escalation","—"],
      ["ESCTO","Acknowledge escalation","Critical 1h · High 4h · Normal 24h"],
      ["ESCTO","Resolve — decision & action taken","Critical 24h · other 3d"],
      ["RAISER","Confirm resolution","2d"]
    ],
  },
  {
    id: "WF-NCRR",
    short: "NCR Request",
    steps: [
      ["FSO","Request NCR with objective evidence","—"],
      ["QM","Decide: Raise NCR / Record as observation / Reject","3d"]
    ],
  },
  {
    id: "WF-NCR",
    short: "NCR",
    steps: [
      ["QM","Raise NCR, grade & assign owner","2d"],
      ["NCROWNER","Root cause & corrective action plan","14d"],
      ["QM","Accept corrective action plan","5d"],
      ["NCROWNER","Implement & upload evidence","by due date"],
      ["QM","Verify implementation & close NCR","7d"],
      ["QM","Effectiveness review (Major NCR)","90d"]
    ],
  },
  {
    id: "WF-AUD",
    short: "Internal Audit",
    steps: [
      ["QM","Plan audit & appoint lead auditor","30d before"],
      ["MASTER","Acknowledge audit notice","7d"],
      ["QM","Conduct audit & submit report with findings","7d after audit"],
      ["MASTER","Respond to findings (root cause, action)","14d"],
      ["QM","Review responses, raise NCRs, close audit","7d"],
      ["DPA","Note audit closure for management review","7d"]
    ],
  },
  {
    id: "WF-DOC",
    short: "Document Change",
    steps: [
      ["REQUESTER","Submit change request","—"],
      ["QM","Review & draft revision","10d"],
      ["DPA","Approve revision","5d"],
      ["QM","Publish & distribute to fleet","2d"],
      ["MASTER","Acknowledge & brief crew","14d"]
    ],
  },
  {
    id: "WF-MR",
    short: "Mgmt Review",
    steps: [
      ["QM","Schedule review & request inputs","30d before"],
      ["QM","Compile review pack (KPIs, audits, NCRs, PSC, vetting, environment)","5d before"],
      ["DPA","Chair review & approve minutes","on date"],
      ["QM","Issue actions as tasks","3d"]
    ],
  },
  {
    id: "WF-VET",
    short: "Vetting",
    steps: [
      ["VC","Schedule inspection & notify vessel","—"],
      ["MASTER","Pre-vetting self-assessment (VIQ)","14d before"],
      ["VC","Review self-assessment, close gaps","5d"],
      ["VINSP","Inspection by accredited inspector","on date"],
      ["VC","Record report & observations","2d"],
      ["MASTER","Root cause & operator comments per observation","7d"],
      ["VC","Submit operator responses to OCIMF / oil major","14d from report"],
      ["QM","Review result & close","5d"]
    ],
  },
  {
    id: "WF-PSC",
    short: "PSC",
    steps: [
      ["PSC","Pre-arrival assessment (risk profile, window, focus areas)","5d before ETA"],
      ["MASTER","Complete readiness checklist","2d before ETA"],
      ["PSC","Confirm readiness or escalate gaps","1d before ETA"],
      ["MASTER","Report PSC inspection result","12h after"],
      ["PSC","Record deficiencies & action codes","24h"],
      ["MASTER","Rectify deficiencies & upload evidence","per action code"],
      ["PSC","Verify rectification","3d"],
      ["QM","Review (detention or ≥ 3 deficiencies)","5d"]
    ],
  },
  {
    id: "WF-EMR",
    short: "Emissions",
    steps: [
      ["CE","Submit monthly fuel & voyage data (BDN, ROB, distance, hours)","5th of month"],
      ["ENV","Validate data, update CII & ETS projection","5d"],
      ["QM","Review flagged vessel (CII D/E or ETS over budget)","5d"],
      ["ENV","Submit to verifier / IMO DCS / EU MRV","by deadline"]
    ],
  },
  {
    id: "WF-MRB",
    short: "Record Books",
    steps: [
      ["MASTER","Upload record book scans","monthly"],
      ["ENV","Review entries","5d"],
      ["MASTER","Correct entries / explain","7d"],
      ["ENV","Close review (repeat finding → NCR request)","3d"]
    ],
  }
];
