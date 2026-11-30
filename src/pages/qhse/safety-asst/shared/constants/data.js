/**
 * data.js - Master Constants & Workflow Engine Definitions
 * Reference: Doc 00 §3, §8.5, §9.4, §11, §12
 * 
 * Contains:
 * - Vessels list (VS)
 * - Roles (RL) and Hierarchy Codes
 * - Workflows (WF) with exact step definitions, SLAs and skip conditions
 * - Escalation Matrix (ESC)
 * - Standard Terminology (TERMS) - Mandatory per Doc 00 Section 12
 */

export const VS = [
  'MV Oceanic Pride',
  'MT Pacific Star',
  'MV Crystal Bay',
  'MT Global Horizon',
  'MV Sea Venture'
];

export const RL = {
  CREW: 'Crew Member',
  VSO: 'Vessel Safety Officer',
  MASTER: 'Master',
  CO: 'Chief Officer',
  '2O': '2nd Officer',
  '3O': '3rd Officer (Safety Officer)',
  BSN: 'Bosun',
  ABOS: 'AB / OS',
  '2E': '2nd Engineer',
  '3E': '3rd Engineer',
  ETO: 'Electro-Technical Officer',
  OW: 'Oiler / Wiper',
  CCK: 'Chief Cook',
  SA: 'Safety Assistant',
  FSO: 'Fleet Safety Officer',
  SUPT: 'Safety Superintendent',
  SM: 'Safety Manager',
  QM: 'QHSE Manager',
  PSC: 'PSC Coordinator',
  ENV: 'Env. Compliance Officer',
  TECH: 'Technical Superintendent',
  CRW: 'Crewing Superintendent',
  DPA: 'DPA',
  MD: 'MD Director',
  FIN: 'Finance',
  SYS: 'DexCentral (auto)',
  OWNER: 'CAPA Owner',
  ASSIGNER: 'Assigner',
  ASSIGNEE: 'Assignee',
  VC: 'Vetting Coordinator',
  CE: 'Chief Engineer',
  VINSP: 'Vetting Inspector (external)',
  NCROWNER: 'NCR Owner',
  REQUESTER: 'Requester',
  HOLDER: 'Budget holder',
  APPROVER: 'Approver',
  RAISER: 'Raiser',
  ESCTO: 'Escalated to',
  SCHED: 'Scheduler',
  INVESTIGATOR: 'Lead investigator (appointed)',
  INSPECTOR: 'Inspector (appointed)'
};

/* Supervisor Escalation Tree (Doc 00 Section 11.2) */
export const SUP = {
  CREW: 'MASTER',
  VSO: 'MASTER',
  MASTER: 'SUPT',
  CO: 'MASTER',
  '2O': 'MASTER',
  '3O': 'MASTER',
  BSN: 'CO',
  ABOS: 'BSN',
  '2E': 'CE',
  '3E': '2E',
  ETO: 'CE',
  OW: '2E',
  CCK: 'MASTER',
  SA: 'FSO',
  FSO: 'SUPT',
  SUPT: 'SM',
  SM: 'DPA',
  QM: 'DPA',
  PSC: 'QM',
  ENV: 'QM',
  TECH: 'SM',
  CRW: 'SM',
  OWNER: 'FSO',
  DPA: 'MD',
  ASSIGNEE: 'ASSIGNER',
  VC: 'QM',
  CE: 'MASTER',
  INVESTIGATOR: 'SM',
  INSPECTOR: 'SM',
  NCROWNER: 'QM'
};

/* Standard Sequence counters */
export const SEQ_INIT = {
  INC: 43, NM: 90, OBS: 313, RA: 10, JSA: 21, PTWA: 31, DRL: 119,
  INSP: 92, EQ: 57, CAPA: 23, TBT: 65, MTG: 20, PPE: 141, SB: 15,
  NCRR: 8, BUD: 62, TSK: 88, ESC: 24, INV: 12, TRQ: 9, ERT: 5, RPT: 40,
  CERT: 412, PSCR: 0, NCR: 48, AUD: 25, DOC: 43, MR: 4, VET: 33,
  PSC: 59, EMR: 122, MRB: 64, ALC: 11, BTU: 4, FRL: 3, BGT: 1, PV: 201, CLM: 12
};

/* Full 29-workflow catalogue (HTML prototype / Doc 00) */
export { WF, STEPFORM, BLINES, BUDGET_TOTAL, FY, DEMO_TODAY } from './workflows.js';

/* Escalation Matrix Data (Doc 00 Section 11) */
export const ESC = {
  events: [
    ["Fatality / person missing", "Sev 5", "Master → DPA + Safety Manager by phone, immediately", "DPA activates shore ERT within 1h; MD informed", "MD Director within 1h; P&I Club", "Flag State, Class, P&I, next of kin (via Crewing) within 24h"],
    ["Fire, explosion, collision, grounding", "Sev 4–5", "Master → DPA immediately; Safety Manager copied", "Safety Manager convenes ERT within 1h", "MD Director within 2h", "Flag State, Class, coastal state within 24h"],
    ["Serious injury / LTI", "Sev 4", "Master → Fleet Safety Officer + Safety Manager within 2h", "DPA within 4h", "MD Director if > 3 days lost (24h)", "P&I Club and Flag State if reportable (24h)"],
    ["Oil spill / pollution", "Sev 3–5", "Master → Env. Compliance Officer + DPA immediately; SOPEP contacts", "Safety Manager within 2h", "MD Director within 4h", "Coastal state (Master, immediately) and Flag within 24h"],
    ["PSC detention / detainable deficiency", "Sev 4", "PSC Coordinator → Safety Manager + DPA within 1h", "QHSE Manager within 4h", "MD Director within 24h", "Flag State and Class within 24h"],
    ["High-potential near miss", "Sev 3", "Fleet Safety Officer → Safety Manager within 24h", "DPA if not investigated in 48h", "—", "—"],
    ["Risk assessment score ≥ 20", "Sev 3", "Safety Superintendent → Safety Manager within 24h", "DPA within 48h — work held", "—", "—"],
    ["LSA / FFA defect", "Sev 2–4", "Fleet Safety Officer → Technical Superintendent within 24h", "Safety Manager if no work order in 72h", "DPA after 7 days", "PSC Coordinator if detainable"],
    ["CAPA overdue", "Sev 2", "Reminder to owner 3 days before due; Fleet Safety Officer on due date", "Safety Manager at due + 7 days", "DPA at due + 30 days", "—"],
    ["Drill overdue", "Sev 2", "Fleet Safety Officer → Master on due date", "Safety Manager at + 7 days", "DPA at + 30 days", "—"],
    ["Bulletin not acknowledged", "Sev 1", "Safety Assistant → Master at day 5", "Safety Manager at day 10", "DPA at day 14", "—"],
    ["Security threat / piracy", "Sev 5", "Master → CSO / DPA immediately", "ERT activated; MD Director", "—", "UKMTO / MSCHOA, Flag State"],
    ["Medical emergency on board", "Sev 3–4", "Master → Radio Medical Advice + Fleet Safety Officer", "Safety Manager and Crewing Superintendent (relief, repatriation)", "DPA if MEDEVAC", "P&I Club"],
    ["NCR overdue (plan or evidence)", "Sev 2", "Reminder to NCR owner 3 days before due; QHSE Manager on due date", "DPA at due + 14 days", "—", "Flag / Class if the NCR came from an external audit"],
    ["Vetting operator response not submitted", "Sev 3", "Vetting Coordinator at day 10 of 14", "QHSE Manager at day 12", "DPA at day 14 — oil major approval at risk", "Charterer if the report is rejected"],
    ["Vetting — high-risk observation or oil major rejection", "Sev 4", "Vetting Coordinator → QHSE Manager within 24h", "DPA within 48h", "MD Director (commercial impact)", "Charterer"],
    ["Projected CII rating D or E / EU ETS deficit", "Sev 3", "Env. Compliance Officer → QHSE Manager within 5 days", "DPA (SEEMP Part III corrective plan)", "MD Director (commercial / ETS cost)", "Flag State (CII corrective action plan if rated E, or D three years running)"],
    ["MARPOL record book irregularity", "Sev 3", "Env. Compliance Officer → Master immediately", "QHSE Manager if repeated (NCR request)", "DPA", "Flag / coastal state if reportable"],
    ["Internal audit overdue (> 12 months since last)", "Sev 3", "QHSE Manager → DPA", "MD Director", "—", "Flag / Class (ISM DOC / SMC at risk)"]
  ],
  severity: [
    ['1 Negligible', 'First aid only', 'Contained on deck, no discharge', '< $5,000', 'Internal only', 'Monthly report', 'green'],
    ['2 Minor', 'Medical treatment, no lost time', 'Minor discharge, contained on board', '$5K – $50K', 'Local, no media', '24h', 'blue'],
    ['3 Moderate', 'Restricted work / 1–3 days lost', 'Discharge < 1 m³ overboard', '$50K – $250K', 'Charterer / PSC interest', '12h', 'gold'],
    ['4 Major', 'LTI > 3 days, permanent injury', 'Discharge 1–10 m³', '$250K – $1M', 'Flag / national media', '2h', 'red'],
    ['5 Catastrophic', 'Fatality or multiple serious injuries', 'Discharge > 10 m³', '> $1M or loss of vessel', 'International media, detention', 'Immediately', 'red']
  ],
  authority: [
    ["Spend per item (one approver, never own request)", "Request", "Request", "≤ $5,000 (Safety lines)", "≤ $15,000 (budget holder)", "≤ $50,000", "> $50,000"],
    ["Budget allocation & top-ups", "—", "—", "—", "Request top-up / transfer", "Allocate; approve top-ups & transfers", "Approve annual budget"],
    ["Payment voucher (before any payment)", "Prepare", "Prepare", "Authorise if you approved the spend", "Authorise if you approved the spend", "Authorise / co-sign > $15,000", "Authorise if you approved the spend"],
    ["Already-paid claim (retrospective)", "Submit", "Submit", "≤ $5,000 (Safety lines)", "≤ $15,000", "≤ $50,000; co-sign > $15,000 or over balance", "> $50,000"],
    ["Risk assessment approval", "—", "Completeness check", "Score < 12", "Score 12–19", "Score ≥ 20", "—"],
    ["Incident investigation report", "—", "Sev 1–2 (vessel report)", "Recommend", "Sev 1–3 approve", "Sev 4–5 approve", "Sev 5 informed"],
    ["CAPA closure", "—", "Verify evidence", "Verify (Major)", "Close", "Close (DPA-raised)", "—"],
    ["Inspection report approval", "—", "Prepare", "Prepare", "Approve", "Joint visits", "—"],
    ["Safety bulletin issue", "Chase acks", "Draft", "Draft", "Approve & issue", "Fleet directives", "—"],
    ["SMS procedure change", "—", "Propose", "Propose", "Recommend", "Approve", "Policy only"],
    ["Stop-work / hold vessel", "—", "Recommend", "Recommend", "Order stop-work", "Hold vessel", "Informed"],
    ["User & role admin", "—", "—", "—", "—", "Full", "—"],
    ["NCR raise & close", "—", "Request", "Request", "QHSE Mgr raises & closes", "Informed of Major NCR; approves extensions", "—"],
    ["Vetting operator responses", "—", "—", "Vetting Coord. prepares & submits", "QHSE Mgr reviews result", "High-risk observations", "—"],
    ["Emissions submission (DCS / MRV)", "—", "—", "Env. Officer validates & submits", "QHSE Mgr reviews flagged vessels", "Signs SEEMP Part III plan", "—"],
    ["Internal audit programme", "—", "—", "—", "QHSE Mgr plans & audits", "Approves annual programme", "—"]
  ]
};

/* Mandatory Vocabulary (Doc 00 Section 12) */
export const TERMS = {
  status: [
    ['Draft', 'gray', 'Saved but not sent. Only the creator can see it.'],
    ['Submitted', 'blue', 'Sent into its workflow; the first reviewer has it.'],
    ['In Progress', 'blue', 'Moving through workflow steps.'],
    ['Returned', 'gold', 'Sent back one step for correction or more information.'],
    ['Approved', 'green', 'A decision step was passed.'],
    ['Rejected', 'red', 'Stopped at a decision step — the record ends.'],
    ['Escalated', 'purple', 'Sent up a level under the Escalation Matrix.'],
    ['Issued', 'green', 'A bulletin released to vessels.'],
    ['Verified', 'green', 'Evidence checked and accepted.'],
    ['Closed', 'green', 'Workflow complete. No further action.']
  ],
  esc: [
    ['Escalated', 'purple', 'Raised and sent to the person above; waiting for them to acknowledge.'],
    ['Acknowledged', 'teal', 'The person escalated to has accepted it and is working on a decision.'],
    ['Returned', 'gold', 'Sent back to the raiser with a reason — more information needed or not an escalation matter.'],
    ['Resolved · Pending Confirmation', 'purple', 'Decision and action recorded; waiting for the raiser to confirm.'],
    ['Reopened', 'gold', 'The raiser did not accept the resolution (reason required); back with the person escalated to.'],
    ['Closed', 'green', 'Raiser confirmed the resolution (or an auto-escalation was resolved).'],
    ['Withdrawn', 'gray', 'The raiser withdrew a returned escalation (reason required).']
  ],
  task: [
    ['Assigned', 'blue', 'Task created and sent; waiting for the assignee to acknowledge (24h).'],
    ['Acknowledged', 'teal', 'Assignee has accepted the task and is working on it.'],
    ['Clarification Requested', 'gold', 'Assignee returned it to the assigner with a question.'],
    ['Closed Out · Pending Verification', 'purple', 'Assignee finished the work and attached evidence.'],
    ['Reopened', 'gold', 'Assigner did not accept the close-out; back with the assignee.'],
    ['Closed', 'green', 'Assigner verified the close-out.']
  ],
  actions: [
    ['Submit', 'Send a new record into its workflow.'],
    ['Acknowledge', 'Accept a task assigned to you.'],
    ['Return', 'Send back one step with a reason.'],
    ['Approve', 'Pass a decision step.'],
    ['Reject', 'Stop the record at a decision step.'],
    ['Escalate', 'Send up a level (see Escalation Matrix).'],
    ['Verify', 'Check evidence / close-out and accept it.'],
    ['Close Out', 'Done by the person who did the work: finished, evidence attached.'],
    ['Verify & Close', 'Done by the assigner: accepts the close-out and closes the task.'],
    ['Reopen', 'Assigner rejects the close-out; task goes back to the assignee.'],
    ['Close', 'Final step of a record, by its owner.']
  ]
};

export const TEAM_MEMBERS = [
  ['SUPT', 'Safety Superintendent (L3)', 3],
  ['FSO', 'Fleet Safety Officer (L2)', 2],
  ['SA', 'Safety Assistant (L1)', 1]
];

export function resolveEscRole(rec, roleIdentifier) {
  if (roleIdentifier === 'RAISER') return rec.data?.raiser_role || rec.by;
  if (roleIdentifier === 'ESCTO') return rec.data?.esc_to_role;
  if (roleIdentifier === 'ASSIGNEE') return rec.data?.assignee_role;
  if (roleIdentifier === 'ASSIGNER') return rec.by;
  return roleIdentifier;
}

export const ESC_TO = {
  'Safety Superintendent': 'SUPT',
  'Safety Manager': 'SM',
  DPA: 'DPA',
  'QHSE Manager': 'QM',
  'PSC Coordinator': 'PSC',
  'Env. Compliance Officer': 'ENV',
  'Vetting Coordinator': 'VC',
  'Fleet Safety Officer': 'FSO',
  'Technical Superintendent': 'TECH',
  'Crewing Superintendent': 'CRW',
  'MD Director': 'MD',
};

export const ESC_WHY = [
  'Serious incident',
  'Detention risk',
  'Budget above my limit',
  'Equipment defect not actioned',
  'Crew competency gap',
  'SLA breached — no response',
  'Safety concern',
  'Decision above my authority',
  'Regulatory / vetting risk',
];
