/**
 * Job positions used by the Risk & Compliance portals.
 *
 * WHY: records carry a short position code (RISK, VEN, HOP...) so that a change
 * of job title never touches stored data. This file is the only place that turns
 * a code into words, and the only place that says what each of the three
 * department positions can start or do.
 */
export const RISK_MANAGER = 'RISK';
export const RISK_ANALYST = 'RAN';
export const COMPLIANCE_OFFICER = 'CMP';

const ROLE_LABELS = {
  RISK: 'Risk & Compliance Manager',
  RAN: 'Risk Analyst',
  CMP: 'Compliance Officer',
  HOP: 'Procurement Director',
  PM: 'Procurement Manager',
  CAT: 'Category Manager',
  BUY: 'Buyer / Purchase Officer',
  PA: 'Purchase Assistant',
  VEN: 'Vendor Manager',
  LOGM: 'Logistics Manager',
  LOG: 'Logistics Coordinator',
  INV: 'Invoice / P2P Controller',
  ANA: 'Procurement Analyst',
  WHM: 'Warehouse Manager',
  HUB: 'Hub Supervisor',
  QC: 'Receiving & QC Inspector',
  SK: 'Storekeeper',
  INVC: 'Inventory Controller',
  VESSEL: 'Vessel (PMS)',
  MASTER: 'Master',
  TSUPT: 'Technical Superintendent',
  TD: 'Technical Director',
  CRM: 'Crewing Manager',
  DPA: 'Designated Person Ashore',
  MD: 'Managing Director',
  CEO: 'CEO',
  FIN: 'Finance',
  FD: 'Finance Director',
  FC: 'Financial Controller',
  VAC: 'Vessel Accountant',
  AP: 'Accounts Payable Officer',
  TRS: 'Treasury & Cash Manager',
  PAYR: 'Crew Payroll & Allotments Officer',
  OAR: "Owners' Accounts & Receivables Officer",
  FPA: 'Budget & Cost Analyst',
  FAS: 'Accounts Assistant',
  CREW: 'Crewing (Senior Crewing Officer)',
  FTR: 'Fitter',
  WLD: 'Welder',
  SO: 'Vessel Safety Officer',
  MED: "Ship's Medic",
  CE: 'Chief Engineer',
  '2E': '2nd Engineer',
  QHSE: 'QHSE (office)',
  SUP: 'Supplier (portal)',
  SYS: 'DexCentral',
  APPROVER: 'Approver (by amount)',
  OWNER: 'Risk owner',
  AUTHORISER: 'Chief Engineer or Master',
  RAISER: 'Raiser',
  ASSIGNER: 'Assigner',
  ASSIGNEE: 'Assignee',
  ESCTO: 'Escalated to',
  // A requisition can wait on another record instead of a person.
  GDR: 'Held — goods discrepancy',
  FRA: 'Held — freight approval',
  IVD: 'Held — invoice dispute',
  PCK: 'Held — pick, pack & hand-over at hub',
  PAYH: 'In payment run',
  PAYQ: 'Waiting for payment run',
  NEGH: 'Held — negotiation with vendor',
};

export const roleLabel = (code) => ROLE_LABELS[code] || code || '—';

/** Positions outside Purchasing and the Warehouse, and records held by another record. */
const OTHER_DEPARTMENT_ROLES = new Set([
  'VESSEL', 'MASTER', 'TSUPT', 'TD', 'FIN', 'CEO', 'GDR', 'FRA', 'IVD', 'PCK', 'PAYH', 'PAYQ', 'NEGH', 'CREW',
]);
export const isOtherDepartment = (code) => OTHER_DEPARTMENT_ROLES.has(code);

/** What each position can do, shown on Settings & Access and on the team member view. */
export const DUTIES = {
  [RISK_MANAGER]: [
    'Independent view of company risk across all connected portals',
    'Maintain the risk register: owners, controls, reviews, acceptance',
    'Watch key risk indicators calculated live from the portals',
    'Assign treatment actions to risk owners and verify they worked',
    'Report cost of failure and savings to the Managing Director',
  ],
  [RISK_ANALYST]: [
    'Maintain indicators: snapshots for trends, propose limit changes (Risk Manager approves)',
    'Data quality checks on every source',
    'Record loss events',
    'Chase owners on treatment actions; escalate when they do not respond',
    'Draft the monthly risk report',
  ],
  [COMPLIANCE_OFFICER]: [
    'Sanctions / PEP / adverse-media / ownership screening of vendors',
    'Verify vendor bank-detail changes by call-back',
    'Gifts, hospitality and conflict-of-interest register',
    'Data protection requests (30 days) and breaches (72 hours)',
    'Regulatory change register',
  ],
};

/** Tiles on the Create screen. The Risk & Compliance Manager has no Create screen. */
export const CREATE_TILES = {
  [RISK_ANALYST]: [
    { form: 'snapshot', icon: 'fa-camera', label: 'Indicator snapshot', detail: 'For trends' },
    { form: 'limit-change', icon: 'fa-sliders', label: 'Propose limit change', detail: 'Risk Manager approves' },
    { form: 'data-check', icon: 'fa-clipboard-check', label: 'Data quality check' },
    { form: 'loss-event', icon: 'fa-sack-xmark', label: 'Loss event' },
    { form: 'chase-owner', icon: 'fa-bell', label: 'Chase an owner' },
    { form: 'report-draft', icon: 'fa-file-lines', label: 'Monthly report draft', detail: 'Risk Manager publishes' },
    { form: 'escalation', icon: 'fa-arrow-up-right-from-square', label: 'Escalate', detail: 'To the Risk & Compliance Manager' },
    { form: 'recommendation', icon: 'fa-lightbulb', label: 'Recommend to Risk Manager', detail: 'Needs a decision / action' },
  ],
  [COMPLIANCE_OFFICER]: [
    { form: 'vendor-screening', icon: 'fa-user-shield', label: 'Screen a vendor', detail: 'Sanctions / KYC' },
    { form: 'data-protection-case', icon: 'fa-user-lock', label: 'Data protection case', detail: 'Request or breach' },
    { form: 'regulatory-change', icon: 'fa-scale-balanced', label: 'Regulatory change' },
    { form: 'gift-declaration', icon: 'fa-gift', label: 'Declare gift / interest' },
    { form: 'escalation', icon: 'fa-arrow-up-right-from-square', label: 'Escalate', detail: 'To the Risk & Compliance Manager' },
    { form: 'recommendation', icon: 'fa-lightbulb', label: 'Recommend to Risk Manager', detail: 'Needs a decision / action' },
  ],
};
