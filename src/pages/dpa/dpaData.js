/**
 * DexCentral DPA Portal — Data Models, Workflows, Escalation Matrix & Budget System
 * Head of QHSE / Designated Person Ashore (L5)
 */

export const TITLES = {
  dash: ['fa-gauge-high', 'Dashboard'],
  inbox: ['fa-inbox', 'Live Inbox'],
  tasks: ['fa-list-check', 'Tasks to Managers'],
  create: ['fa-square-plus', 'Create Record'],
  ism: ['fa-certificate', 'ISM Compliance'],
  sms: ['fa-book-open', 'SMS Management'],
  'doc-control': ['fa-file-shield', 'Document Control'],
  incidents: ['fa-triangle-exclamation', 'Incident Management'],
  'near-miss': ['fa-eye', 'Near Miss Reports'],
  'safety-obs': ['fa-clipboard-check', 'Safety Observations'],
  risk: ['fa-scale-balanced', 'Risk Assessment'],
  drills: ['fa-person-running', 'Drill Management'],
  emergency: ['fa-truck-medical', 'Emergency Response'],
  ncr: ['fa-circle-exclamation', 'NCR Register'],
  'int-audit': ['fa-magnifying-glass', 'Internal Audits'],
  'ext-audit': ['fa-building-shield', 'External Audits'],
  capa: ['fa-wrench', 'CAPA Tracker'],
  psc: ['fa-anchor', 'Port State Control'],
  flag: ['fa-flag', 'Flag State Compliance'],
  class: ['fa-building-columns', 'Classification Society'],
  'vessel-board': ['fa-ship', 'Vessel Status Board'],
  inspections: ['fa-search', 'Vessel Inspections'],
  'vessel-certs': ['fa-scroll', 'Vessel Certificates'],
  'safety-equip': ['fa-fire-extinguisher', 'Safety Equipment'],
  environmental: ['fa-leaf', 'Environmental Compliance'],
  'crew-comp': ['fa-user-shield', 'Crew Competency'],
  'mgmt-review': ['fa-users-rectangle', 'Management Review'],
  'kpi-analytics': ['fa-chart-pie', 'KPI & Analytics'],
  reports: ['fa-file-lines', 'Reports Center'],
  approvals: ['fa-stamp', 'Approvals Center'],
  escalation: ['fa-arrow-up-right-from-square', 'Escalation Hub'],
  workflows: ['fa-diagram-project', 'Workflows'],
  escmatrix: ['fa-table-cells', 'Escalation Matrix'],
  settings: ['fa-gear', 'Settings'],
  budget: ['fa-landmark', 'QHSE Budget Overview'],
  allocations: ['fa-hand-holding-dollar', 'Allocations'],
  topups: ['fa-right-left', 'Top-ups & Transfers'],
  spend: ['fa-sack-dollar', 'Spend Approvals'],
  releases: ['fa-building-columns', 'Fund Releases'],
  ledger: ['fa-book', 'Budget Ledger']
};

export const FLEET_VESSELS = [
  'MV Oceanic Pride',
  'MT Pacific Star',
  'MV Crystal Bay',
  'MT Global Horizon',
  'MV Sea Venture'
];

export const QHSE_ROLES = {
  MD: 'MD Director (L6)',
  DPA: 'Designated Person Ashore (L5)',
  SM: 'Safety Manager (L4)',
  QM: 'QHSE Manager (L4)',
  SUPT: 'Safety Superintendent (L3)',
  TECH: 'Technical Superintendent (L3)',
  FSO: 'Fleet Safety Officer (L2)',
  VC: 'Vetting Coordinator (L2)',
  PSC: 'PSC Coordinator (L2)',
  ENV: 'Environmental Compliance Officer (L2)',
  SA: 'Safety Assistant (L1)',
  MASTER: 'Vessel Master (L2)',
  CO: 'Chief Officer',
  CE: 'Chief Engineer',
  VSO: 'Vessel Safety Officer',
  CREW: 'Vessel Crew'
};

export const BUDGET_TOTAL = 850000; // MD Approved for FY2026

export const INITIAL_BLINES = [
  { id: 'S-LSA', name: 'Life Saving & Fire Fighting (LSA/FFA)', holder: 'Safety Manager', holderRole: 'SM', plan: 140000, allocated: 90000, committed: 12000, spent: 34000, div: 'Safety' },
  { id: 'S-TRN', name: 'Crew Safety Training & Drills', holder: 'Safety Manager', holderRole: 'SM', plan: 95000, allocated: 60000, committed: 8000, spent: 22000, div: 'Safety' },
  { id: 'S-PPE', name: 'Personal Protective Equipment (PPE)', holder: 'Safety Manager', holderRole: 'SM', plan: 75000, allocated: 45000, committed: 10000, spent: 18000, div: 'Safety' },
  { id: 'S-AUD', name: 'Internal Safety Audits & Travel', holder: 'Safety Manager', holderRole: 'SM', plan: 85000, allocated: 55000, committed: 4000, spent: 26000, div: 'Safety' },
  { id: 'S-EMR', name: 'Emergency Preparedness & Response', holder: 'Safety Manager', holderRole: 'SM', plan: 55000, allocated: 35000, committed: 0, spent: 14000, div: 'Safety' },
  { id: 'Q-ISO', name: 'Quality & ISM External Audits (DOC/SMC)', holder: 'QHSE Manager', holderRole: 'QM', plan: 110000, allocated: 70000, committed: 5000, spent: 31000, div: 'QHSE' },
  { id: 'Q-PSC', name: 'PSC Readiness & Pre-Vetting', holder: 'QHSE Manager', holderRole: 'QM', plan: 90000, allocated: 50000, committed: 3000, spent: 19000, div: 'QHSE' },
  { id: 'Q-ENV', name: 'Environmental Compliance (MARPOL/CII)', holder: 'QHSE Manager', holderRole: 'QM', plan: 120000, allocated: 75000, committed: 0, spent: 21000, div: 'QHSE' },
  { id: 'Q-SYS', name: 'SMS Documentation & Software Licenses', holder: 'QHSE Manager', holderRole: 'QM', plan: 80000, allocated: 50000, committed: 0, spent: 15000, div: 'QHSE' }
];

export const INITIAL_LEDGER = [
  { n: 1, date: '15 Jan 2026', type: 'RELEASE', line: '—', amt: 250000, ref: 'FRL-2026-001', by: 'Finance', note: 'Q1 Fund Release tranche approved by MD' },
  { n: 2, date: '16 Jan 2026', type: 'ALLOCATE', line: 'S-LSA', amt: 50000, ref: 'ALC-2026-001', by: 'DPA', note: 'Initial Q1 allocation for LSA/FFA servicing' },
  { n: 3, date: '16 Jan 2026', type: 'ALLOCATE', line: 'S-TRN', amt: 35000, ref: 'ALC-2026-002', by: 'DPA', note: 'Initial Q1 training allocation' },
  { n: 4, date: '16 Jan 2026', type: 'ALLOCATE', line: 'Q-ISO', amt: 40000, ref: 'ALC-2026-003', by: 'DPA', note: 'Initial Q1 external audits allocation' },
  { n: 5, date: '16 Jan 2026', type: 'ALLOCATE', line: 'Q-ENV', amt: 45000, ref: 'ALC-2026-004', by: 'DPA', note: 'Initial Q1 environmental compliance allocation' },
  { n: 6, date: '01 Apr 2026', type: 'RELEASE', line: '—', amt: 250000, ref: 'FRL-2026-002', by: 'Finance', note: 'Q2 Fund Release tranche received from Finance' },
  { n: 7, date: '05 Apr 2026', type: 'ALLOCATE', line: 'S-LSA', amt: 40000, ref: 'ALC-2026-005', by: 'DPA', note: 'Q2 tranche addition for LSA/FFA' },
  { n: 8, date: '05 Apr 2026', type: 'ALLOCATE', line: 'S-PPE', amt: 45000, ref: 'ALC-2026-006', by: 'DPA', note: 'Q2 allocation for fleet PPE renewal' },
  { n: 9, date: '05 Apr 2026', type: 'ALLOCATE', line: 'Q-PSC', amt: 50000, ref: 'ALC-2026-007', by: 'DPA', note: 'Q2 PSC preparation and SIRE vetting' },
  { n: 10, date: '12 Apr 2026', type: 'COMMIT', line: 'S-LSA', amt: 12000, ref: 'REQ-2026-038', by: 'DPA', note: 'Approved PO for Riken portable 4-gas detectors' },
  { n: 11, date: '18 Apr 2026', type: 'PAY', line: 'S-LSA', amt: 12000, ref: 'PV-2026-192', by: 'Finance', note: 'Invoice INV-8821 paid to Maritek Safety Equipment', release: 12000 },
  { n: 12, date: '22 Apr 2026', type: 'COMMIT', line: 'S-PPE', amt: 10000, ref: 'REQ-2026-041', by: 'Safety Manager', note: 'Deck boiler suits & safety boots PO-2026-441' }
];

export const INITIAL_ALLOCATIONS = [
  { id: 'ALC-2026-011', date: '27 Apr 2026', lineId: 'Q-PSC', lineName: 'PSC Readiness & Pre-Vetting', amt: 5000, holder: 'Priya Sharma (QHSE Mgr)', status: 'Pending Ack', purpose: 'Tokyo MOU emergency readiness campaign pack' },
  { id: 'ALC-2026-010', date: '15 Apr 2026', lineId: 'S-LSA', lineName: 'Life Saving & Fire Fighting', amt: 15000, holder: 'James Wilson (Safety Mgr)', status: 'Acknowledged', purpose: 'Lifeboat davit wire renewals MV Crystal Bay' },
  { id: 'ALC-2026-009', date: '05 Apr 2026', lineId: 'Q-ENV', lineName: 'Environmental Compliance', amt: 30000, holder: 'Priya Sharma (QHSE Mgr)', status: 'Acknowledged', purpose: 'CII verification and SEEMP audit compliance' },
  { id: 'ALC-2026-008', date: '05 Apr 2026', lineId: 'S-PPE', lineName: 'Personal Protective Equipment', amt: 25000, holder: 'James Wilson (Safety Mgr)', status: 'Acknowledged', purpose: 'Fleet-wide anti-flash gear & chemical gloves' }
];

export const INITIAL_TOPUPS = [
  { id: 'BTU-2026-004', date: '27 Apr 2026', requester: 'James Wilson (Safety Mgr)', lineId: 'S-PPE', lineName: 'Personal Protective Equipment', amt: 10000, just: 'Unexpected PPE requirement for drydock crew joining MV Crystal Bay and MT Pacific Star', status: 'Pending DPA', type: 'Top-up' },
  { id: 'BTU-2026-003', date: '14 Apr 2026', requester: 'Priya Sharma (QHSE Mgr)', lineId: 'Q-PSC', lineName: 'PSC Readiness & Pre-Vetting', amt: 8000, just: 'High-risk port campaign materials Singapore & Tokyo MOU', status: 'Approved', type: 'Top-up' },
  { id: 'BTU-2026-002', date: '02 Apr 2026', requester: 'James Wilson (Safety Mgr)', lineId: 'S-LSA', fromLineId: 'S-AUD', lineName: 'Life Saving & Fire Fighting', amt: 12000, just: 'Inter-line transfer from Audits to LSA for fast-rescue boat engine service', status: 'Approved', type: 'Transfer' }
];

export const INITIAL_SPEND_REQUESTS = [
  { id: 'REQ-2026-042', date: '27 Apr 2026', lineId: 'S-LSA', lineName: 'Life Saving & Fire Fighting', vendor: 'Survitec Marine Safety', amt: 18500, title: 'Annual Liferaft Servicing & Hydrostatic Releases — 4 Vessels', approverRole: 'DPA', status: 'Pending DPA Approval', pvNo: 'PV-2026-202' },
  { id: 'REQ-2026-041', date: '26 Apr 2026', lineId: 'S-PPE', lineName: 'Personal Protective Equipment', vendor: 'Jotun Safety Gear Ltd', amt: 9800, title: 'Summer Supply Deck Boiler Suits, Safety Helmets & Harnesses', approverRole: 'Safety Manager', status: 'Committed (PO Issued)', pvNo: 'PV-2026-201' },
  { id: 'REQ-2026-039', date: '21 Apr 2026', lineId: 'Q-ISO', lineName: 'Quality & ISM External Audits', vendor: 'DNV GL Maritime Assurance', amt: 24000, title: 'ISM DOC Annual Company Shore Audit & SMC Renewal MV Crystal Bay', approverRole: 'DPA', status: 'Pending DPA Approval', pvNo: 'PV-2026-199' },
  { id: 'REQ-2026-035', date: '15 Apr 2026', lineId: 'S-TRN', lineName: 'Crew Safety Training & Drills', vendor: 'Wartsila Training Academy', amt: 14500, title: 'Bridge Resource Management & ECDIS Refresher for 8 Senior Officers', approverRole: 'Safety Manager', status: 'Approved', pvNo: 'PV-2026-195' }
];

export const INITIAL_FUND_RELEASES = [
  { id: 'FRL-2026-003', quarter: 'Q3 FY2026', requestedDate: '25 Apr 2026', amt: 212500, status: 'With Finance', requestedBy: 'Suresh Menon (DPA)', note: 'Scheduled Q3 operating fund release for fleet safety services & class surveys' },
  { id: 'FRL-2026-002', quarter: 'Q2 FY2026', requestedDate: '28 Mar 2026', amt: 250000, status: 'Released', requestedBy: 'Suresh Menon (DPA)', note: 'Tranche released on 01 Apr 2026 — FIN-REL-002' },
  { id: 'FRL-2026-001', quarter: 'Q1 FY2026', requestedDate: '05 Jan 2026', amt: 250000, status: 'Released', requestedBy: 'Suresh Menon (DPA)', note: 'Tranche released on 15 Jan 2026 — FIN-REL-001' }
];

export const INITIAL_TASKS = [
  { id: 'TSK-2026-088', subject: 'Verify life raft service certificates and hydrostatic release dates for MV Crystal Bay', assignee: 'James Wilson', assigneeRole: 'Safety Manager', vessel: 'MV Crystal Bay', priority: 'Critical', due: '2026-05-01', slaStatus: '18h left', status: 'Assigned', progress: 30 },
  { id: 'TSK-2026-087', subject: 'Conduct pre-PSC safety inspection pack preparation before Singapore arrival', assignee: 'Priya Sharma', assigneeRole: 'QHSE Manager', vessel: 'MV Crystal Bay', priority: 'High', due: '2026-04-30', slaStatus: 'Due Tomorrow', status: 'Acknowledged', progress: 65 },
  { id: 'TSK-2026-086', subject: 'Investigate near-miss NM-2026-089 (unsecured scaffolding) and issue fleet circular', assignee: 'James Wilson', assigneeRole: 'Safety Manager', vessel: 'MV Oceanic Pride', priority: 'High', due: '2026-05-04', slaStatus: '5d left', status: 'In Progress', progress: 50 },
  { id: 'TSK-2026-085', subject: 'Close out Tokyo MOU PSC observation on fire dampers MV Oceanic Pride', assignee: 'Priya Sharma', assigneeRole: 'QHSE Manager', vessel: 'MV Oceanic Pride', priority: 'Medium', due: '2026-05-10', slaStatus: 'On Schedule', status: 'Closed Out', progress: 100 },
  { id: 'TSK-2026-084', subject: 'Review and endorse annual Ship Security Plan audit records for MT Pacific Star', assignee: 'Priya Sharma', assigneeRole: 'QHSE Manager', vessel: 'MT Pacific Star', priority: 'Normal', due: '2026-04-20', slaStatus: 'Completed', status: 'Closed', progress: 100 }
];

export const INITIAL_INBOX = [
  {
    id: 'ESC-2026-018',
    ref: 'ESC-2026-018',
    vessel: 'MV Crystal Bay',
    title: 'PSC Detention Risk — Galley Fire Extinguisher Expired & Port Readiness',
    type: 'Escalation',
    source: 'Safety Manager',
    raisedBy: 'James Wilson',
    roleWaiting: 'DPA',
    waitingOnMe: true,
    step: 'Acknowledge & Resolve (L5 DPA Authority)',
    slaText: 'Critical · 2h left',
    slaLevel: 'red',
    date: '28 Apr 2026, 08:30',
    details: 'During pre-PSC checks before Singapore arrival, galley fixed CO2 and extinguisher tags show expiry. Immediate shore contractor approval required to avoid Tokyo MOU Code 30 detention.',
    docs: ['pre_psc_checklist.pdf', 'extinguisher_tag.jpg'],
    history: [
      { by: 'Master — MV Crystal Bay', action: 'Flagged expired extinguisher to office via urgent message', date: '27 Apr, 16:00' },
      { by: 'Safety Manager (James Wilson)', action: 'Escalated to DPA under ESC-2026-018: Detention risk requires DPA authorization', date: '28 Apr, 08:30' }
    ]
  },
  {
    id: 'BTU-2026-004',
    ref: 'BTU-2026-004',
    vessel: 'All Fleet',
    title: 'Budget Top-Up Request: $10,000 for Personal Protective Equipment (S-PPE)',
    type: 'Budget',
    source: 'Safety Manager',
    raisedBy: 'James Wilson',
    roleWaiting: 'DPA',
    waitingOnMe: true,
    step: 'Approve / Reject Top-Up Request',
    slaText: 'Within 24h',
    slaLevel: 'gold',
    date: '27 Apr 2026, 12:30',
    details: 'Current S-PPE line balance is $17,000 against upcoming drydock PPE bulk orders of $25,000. Requesting $10,000 allocation from the unallocated pool ($50,000 available).',
    docs: ['ppe_requisition_summary.xlsx'],
    history: [
      { by: 'Safety Manager', action: 'Submitted top-up request with drydock schedule breakdown', date: '27 Apr, 12:30' }
    ]
  },
  {
    id: 'INC-2026-042',
    ref: 'INC-2026-042',
    vessel: 'MV Crystal Bay',
    title: 'Serious Navigation Incident — Near Collision During Maneuvering in Port Approach',
    type: 'Incident',
    source: 'Master — MV Crystal Bay',
    raisedBy: 'Capt. Rodriguez',
    roleWaiting: 'DPA',
    waitingOnMe: true,
    step: 'DPA Review & Investigation Appointment',
    slaText: 'Urgent · 6h left',
    slaLevel: 'red',
    date: '27 Apr 2026, 14:30',
    details: 'Outbound container vessel crossed inbound lane with CPA 0.2nm. Emergency full astern ordered. No contact made, but high-potential incident requiring formal RCA investigation.',
    docs: ['vdr_playback_log.pdf', 'bridge_team_statement.docx'],
    history: [
      { by: 'Master', action: 'Initial Incident Report INC-2026-042 submitted to DPA & Safety Team', date: '27 Apr, 14:30' }
    ]
  },
  {
    id: 'REQ-2026-042',
    ref: 'REQ-2026-042',
    vessel: 'Multi-Vessel',
    title: 'Spend Approval: $18,500 for Annual Liferaft Servicing (Survitec Marine Safety)',
    type: 'Spend',
    source: 'Safety Manager',
    raisedBy: 'James Wilson',
    roleWaiting: 'DPA',
    waitingOnMe: true,
    step: 'Commitment Authorization (> $15,000 threshold)',
    slaText: '24h left',
    slaLevel: 'blue',
    date: '27 Apr 2026, 10:15',
    details: 'Covers annual inspection and certification of 8 liferafts across MV Oceanic Pride and MT Pacific Star. Competitive quotes received; Survitec recommended.',
    docs: ['quotation_comparison.pdf', 'survitec_quote.pdf'],
    history: [
      { by: 'Fleet Safety Officer', action: 'Obtained 3 quotations from approved class service suppliers', date: '25 Apr, 11:00' },
      { by: 'Safety Manager', action: 'Endorsed and submitted for DPA co-signature', date: '27 Apr, 10:15' }
    ]
  },
  {
    id: 'NCR-2026-048',
    ref: 'NCR-2026-048',
    vessel: 'MV Crystal Bay',
    title: 'Major Non-Conformity: PMS Overdue Items Exceeding 30 Days on Main Engine',
    type: 'NCR',
    source: 'Internal Audit AUD-INT-022',
    raisedBy: 'Priya Sharma (QHSE Mgr)',
    roleWaiting: 'Safety Manager',
    waitingOnMe: false,
    step: 'Root Cause & CAPA Implementation by Tech Team',
    slaText: 'Due in 14d',
    slaLevel: 'green',
    date: '25 Apr 2026, 15:00',
    details: 'Critical spare parts delay resulted in PMS jobs for fuel injector overhaul and governor checks running 34 days past due window.',
    docs: ['audit_finding_ncr048.pdf'],
    history: [
      { by: 'QHSE Manager', action: 'Raised Major NCR and notified DPA pursuant to ISM Code 10.1', date: '25 Apr, 15:00' }
    ]
  }
];

export const INITIAL_ESCALATIONS = [
  {
    id: 'ESC-2026-018',
    ref: 'ESC-2026-018',
    vessel: 'MV Crystal Bay',
    subject: 'PSC Detention Risk — Galley Fire Extinguisher Expired & Port Readiness',
    severity: 'Critical',
    raisedBy: 'Safety Manager (James Wilson)',
    assignedTo: 'Suresh Menon (DPA)',
    sla: 'Critical 24h',
    slaTimeLeft: '2h remaining',
    status: 'In Progress (Waiting on DPA)',
    rel: 'NCR-2026-046 / INC-2026-042',
    history: [
      { by: 'Safety Manager', action: 'Raised escalation to DPA: Immediate emergency expenditure authorization required', date: '28 Apr, 08:30' }
    ]
  },
  {
    id: 'ESC-2026-017',
    ref: 'ESC-2026-017',
    vessel: 'MT Global Horizon',
    subject: 'Lifeboat Davit Winch Motor Failure — Spare Parts Lead Time 6 Weeks',
    severity: 'High',
    raisedBy: 'Technical Superintendent',
    assignedTo: 'Safety Manager',
    sla: 'High 48h',
    slaTimeLeft: '14h remaining',
    status: 'In Progress',
    rel: 'INC-2026-039',
    history: [
      { by: 'Tech Supt', action: 'Escalated motor replacement lead-time obstacle', date: '26 Apr, 11:20' }
    ]
  },
  {
    id: 'ESC-2026-016',
    ref: 'ESC-2026-016',
    vessel: 'MV Oceanic Pride',
    subject: 'Repeated Mooring Line Snap-Back Observations During High Tide',
    severity: 'Medium',
    raisedBy: 'Fleet Safety Officer',
    assignedTo: 'Safety Superintendent',
    sla: '3 Days',
    slaTimeLeft: 'Resolved',
    status: 'Resolved · Pending Confirmation',
    rel: 'OBS-2026-312',
    history: [
      { by: 'FSO', action: 'Escalated unsafe condition', date: '22 Apr, 09:00' },
      { by: 'Safety Supt', action: 'Issued Fleet Circular and modified mooring line operational protocol', date: '24 Apr, 14:00' }
    ]
  }
];

export const WORKFLOWS_LIST = [
  {
    id: 'WF-INC',
    code: 'WF-INC',
    name: 'Incident Reporting, Investigation & CAPA',
    category: 'Safety',
    short: 'Incidents',
    icon: 'fa-triangle-exclamation',
    trigger: 'Vessel Master or Officer reports a safety, navigation, or environmental event onboard',
    steps: [
      { n: 1, role: 'Vessel Master', action: 'Report incident with initial photos & statements', sla: 'Immediate (4h)' },
      { n: 2, role: 'Safety Manager', action: 'Initial assessment & severity grading', sla: '12h' },
      { n: 3, role: 'DPA (YOU)', action: 'Review, endorse priority & appoint Lead Investigator', sla: '24h', you: true },
      { n: 4, role: 'Lead Investigator', action: 'Conduct 5-Why / RCA root cause analysis', sla: '14d' },
      { n: 5, role: 'Safety Manager', action: 'Formulate corrective & preventive action (CAPA)', sla: '5d' },
      { n: 6, role: 'DPA (YOU)', action: 'Final verification, close-out sign-off & flag notification', sla: '7d', you: true }
    ],
    note: 'Critical and Serious incidents trigger instant SMS and email notifications to the DPA and MD Director.'
  },
  {
    id: 'WF-NM',
    code: 'WF-NM',
    name: 'Near Miss Reporting & Trending',
    category: 'Safety',
    short: 'Near Miss',
    icon: 'fa-eye',
    trigger: 'Crew observes an unsafe event that did not cause harm but had potential for injury/damage',
    steps: [
      { n: 1, role: 'Vessel Crew', action: 'Log near miss card with potential severity', sla: '24h' },
      { n: 2, role: 'Fleet Safety Officer', action: 'Screen report & categorize risk theme', sla: '48h' },
      { n: 3, role: 'Safety Superintendent', action: 'Evaluate controls & assign onboard corrective briefing', sla: '3d' },
      { n: 4, role: 'Safety Manager', action: 'Monthly fleet trend review & safety bulletin release', sla: 'Monthly' },
      { n: 5, role: 'DPA (YOU)', action: 'Monitor leading indicators against fleet target (≥10/month)', sla: 'Quarterly', you: true }
    ],
    note: 'Near-miss reporting is non-punitive. Target: ≥10 reports per vessel per month.'
  },
  {
    id: 'WF-OBS',
    code: 'WF-OBS',
    name: 'Safety Observations & Behavioral Safety',
    category: 'Safety',
    short: 'Observations',
    icon: 'fa-clipboard-check',
    trigger: 'Safety officer or crew logs safe or unsafe behaviors during routine duties',
    steps: [
      { n: 1, role: 'Observer', action: 'Log behavioral observation (Safe / Unsafe condition)', sla: 'On the spot' },
      { n: 2, role: 'Chief Officer', action: 'Review & verify immediate on-the-spot correction', sla: '24h' },
      { n: 3, role: 'Safety Superintendent', action: 'Review recurrent unsafe habits across ship types', sla: 'Weekly' },
      { n: 4, role: 'DPA (YOU)', action: 'Inspect high-risk clusters during shipboard visits', sla: 'Bi-monthly', you: true }
    ],
    note: 'Safe behaviors are celebrated; unsafe behaviors are stopped immediately and discussed in toolbox talks.'
  },
  {
    id: 'WF-RA',
    code: 'WF-RA',
    name: 'Shipboard Risk Assessment & JSA',
    category: 'Safety',
    short: 'Risk Assessment',
    icon: 'fa-scale-balanced',
    trigger: 'Preparation for non-routine tasks, working at height, enclosed space or heavy lift',
    steps: [
      { n: 1, role: 'Work Supervisor', action: 'Draft 5x5 Likelihood x Severity matrix & controls', sla: 'Prior to work' },
      { n: 2, role: 'Vessel Safety Officer', action: 'Verify hierarchy of controls & PPE suitability', sla: '2h' },
      { n: 3, role: 'Master', action: 'Approve Job Safety Analysis & issue Permit to Work', sla: '1h' },
      { n: 4, role: 'Safety Manager', action: 'Shore-based review for High Risk (>12 score) tasks', sla: '24h' },
      { n: 5, role: 'DPA (YOU)', action: 'Annual SMS Risk Register validation & policy review', sla: 'Annual', you: true }
    ],
    note: 'Tasks scoring High (12-25) cannot start without Master and Safety Manager authorization.'
  },
  {
    id: 'WF-DRL',
    code: 'WF-DRL',
    name: 'Emergency Drill Scheduling & Evaluation',
    category: 'Safety',
    short: 'Drills',
    icon: 'fa-person-running',
    trigger: 'SOLAS mandatory schedule (Monthly Fire/Abandon Ship, Bi-monthly Enclosed Space, ISPS Quarterly)',
    steps: [
      { n: 1, role: 'Fleet Safety Officer', action: 'Generate quarterly drill matrix & scenario cards', sla: 'Quarterly' },
      { n: 2, role: 'Vessel Master', action: 'Acknowledge schedule & conduct drill with crew', sla: 'As scheduled' },
      { n: 3, role: 'Vessel Safety Officer', action: 'Submit drill completion log, photos & muster times', sla: '24h post drill' },
      { n: 4, role: 'Safety Superintendent', action: 'Grade drill performance (Good/Fair/Deficient)', sla: '48h' },
      { n: 5, role: 'DPA (YOU)', action: 'Review overdue drills, flag repeat exercises if <80% score', sla: 'Weekly', you: true }
    ],
    note: 'SOLAS III/19 requires fire and abandon ship drills every month, or within 24h of sailing if >25% crew changed.'
  },
  {
    id: 'WF-NCR',
    code: 'WF-NCR',
    name: 'Non-Conformity Tracking & Resolution (ISM Section 9)',
    category: 'Audits',
    short: 'NCRs',
    icon: 'fa-circle-exclamation',
    trigger: 'Audit finding, PSC deficiency, class observation or serious system breakdown',
    steps: [
      { n: 1, role: 'QHSE Manager', action: 'Register NCR, assign element (1-12) & severity', sla: '24h' },
      { n: 2, role: 'NCR Owner', action: 'Formulate root cause analysis & corrective action plan', sla: '14d' },
      { n: 3, role: 'QHSE Manager', action: 'Review & approve corrective plan', sla: '5d' },
      { n: 4, role: 'NCR Owner', action: 'Upload objective implementation evidence', sla: 'By due date' },
      { n: 5, role: 'DPA (YOU)', action: 'Major NCR verification & final sign-off for closure', sla: '7d', you: true },
      { n: 6, role: 'DPA (YOU)', action: '90-day effectiveness review (Major non-conformities)', sla: '90d', you: true }
    ],
    note: 'Major NCRs require mandatory notification to the Flag Administration and Class Society.'
  },
  {
    id: 'WF-PSC',
    code: 'WF-PSC',
    name: 'Port State Control Inspection & Deficiency Follow-up',
    category: 'Audits',
    short: 'PSC',
    icon: 'fa-anchor',
    trigger: 'Port State Control officer boards vessel for Tokyo/Paris/USCG inspection',
    steps: [
      { n: 1, role: 'Master', action: 'Immediately notify office of inspection start & completion', sla: '1h' },
      { n: 2, role: 'Master', action: 'Upload Form A/B deficiency report to portal', sla: '4h' },
      { n: 3, role: 'PSC Coordinator', action: 'Analyze deficiencies, assign CAPA & check MOU matrix', sla: '12h' },
      { n: 4, role: 'DPA (YOU)', action: 'Detention response / Flag State coordination (if any)', sla: 'Immediate', you: true },
      { n: 5, role: 'Superintendent', action: 'Arrange shore contractor or spares at current port', sla: '24h' },
      { n: 6, role: 'DPA (YOU)', action: 'Submit rectification evidence to inspecting authority', sla: 'Before sail', you: true }
    ],
    note: 'Zero detention standard across company fleet. High-risk vessels inspected pre-arrival.'
  },
  {
    id: 'WF-BUD',
    code: 'WF-BUD',
    name: 'Budget Allocation, Spend Approval & Payment Flow',
    category: 'Budget',
    short: 'Budget Spend',
    icon: 'fa-landmark',
    trigger: 'Requisition raised for safety equipment, training, audits, PPE or repairs',
    steps: [
      { n: 1, role: 'Requester', action: 'Submit spend request with quotations & line tag', sla: '—' },
      { n: 2, role: 'Line Holder (L4)', action: 'Review against available budget balance (≤$15k)', sla: '24h' },
      { n: 3, role: 'DPA (YOU)', action: 'Authorize expenditure between $15,001 and $50,000', sla: '24h', you: true },
      { n: 4, role: 'MD Director (L6)', action: 'Authorize expenditure >$50,000', sla: '48h' },
      { n: 5, role: 'Finance', action: 'Issue Purchase Order (PO) & lock commitment', sla: '24h' },
      { n: 6, role: 'Receiver', action: 'Confirm goods/services received onboard', sla: 'Upon delivery' },
      { n: 7, role: 'Line Holder / DPA', action: 'Authorize Payment Voucher (PV)', sla: '24h', you: true },
      { n: 8, role: 'Finance', action: 'Process bank remittance & record paid ledger entry', sla: '5d' }
    ],
    note: 'Money flow: Pool → Allocation to Line → Commitment (PO) → Goods received → Payment Voucher → Spent.'
  },
  {
    id: 'WF-ESC',
    code: 'WF-ESC',
    name: 'Escalation Protocol — Raise, Acknowledge, Resolve & Confirm',
    category: 'Management',
    short: 'Escalation',
    icon: 'fa-arrow-up-right-from-square',
    trigger: 'Decision exceeding role authority, detention risk, or SLA breach auto-escalation',
    steps: [
      { n: 1, role: 'Raiser', action: 'Raise escalation ticket with justification & priority', sla: '—' },
      { n: 2, role: 'Escalated To', action: 'Acknowledge escalation (Critical 1h / High 4h / Normal 24h)', sla: '1h–24h' },
      { n: 3, role: 'DPA / MD', action: 'Resolve ticket with formal instruction and resource allocation', sla: '24h–3d', you: true },
      { n: 4, role: 'Raiser', action: 'Confirm satisfactory resolution or return with clarification', sla: '48h' }
    ],
    note: 'SLA breaches trigger auto-escalation up the chain. DPA escalates further directly to the MD Director.'
  },
  {
    id: 'WF-TSK',
    code: 'WF-TSK',
    name: 'Manager Task Assignment & Verification',
    category: 'Management',
    short: 'Tasks',
    icon: 'fa-list-check',
    trigger: 'DPA assigns actionable directive to Safety Manager or QHSE Manager',
    steps: [
      { n: 1, role: 'DPA (YOU)', action: 'Assign task with priority, due date and reference record', sla: '—', you: true },
      { n: 2, role: 'Manager', action: 'Acknowledge task acceptance', sla: '24h' },
      { n: 3, role: 'Manager', action: 'Execute assignment and attach completion evidence', sla: 'By due date' },
      { n: 4, role: 'DPA (YOU)', action: 'Verify close-out evidence and close task (or reopen)', sla: '48h', you: true }
    ],
    note: 'Tasks track accountability. Assignee cannot close task alone; DPA verification is required.'
  }
];

export const ESCALATION_MATRIX_DATA = {
  tiers: [
    { level: 'L6', role: 'MD / Managing Director', limit: 'Unlimited', scope: 'Strategic safety decisions, policy amendments, major capital spend >$50k, board reporting' },
    { level: 'L5', role: 'Designated Person Ashore (DPA)', limit: '≤ $50,000', scope: 'Direct board access, ISM Code oversight, budget allocation, major NCR sign-off, PSC detention response' },
    { level: 'L4', role: 'Safety Manager / QHSE Manager', limit: '≤ $15,000', scope: 'Operational safety, incident investigations, risk assessments, internal audits, line budget control' },
    { level: 'L3', role: 'Safety Superintendent / Tech Supt', limit: '≤ $5,000', scope: 'Vessel inspections, drill oversight, equipment defect rectification, technical support' },
    { level: 'L2', role: 'Fleet Safety Officer / Vessel Master', limit: 'Requisition Only', scope: 'Shipboard safety command, onboard permits, drill execution, crew toolbox talks, incident logging' },
    { level: 'L1', role: 'Safety Assistant / Support Staff', limit: '$0 (View & File)', scope: 'Record filing, document control updates, training certificate indexing, meeting minute tracking' }
  ],
  slas: [
    { category: 'Critical Emergency (Fire, MOB, Abandon Ship, Major Spill)', acknowledge: 'Immediate (15 min)', initialAction: '1 Hour', resolution: '24 Hours', notify: 'DPA, MD, P&I Club, MRCC, Flag' },
    { category: 'PSC Detention Risk / Serious Nav Incident', acknowledge: '1 Hour', initialAction: '4 Hours', resolution: '24 Hours', notify: 'DPA, Technical Supt, Master' },
    { category: 'High Potential Near-Miss / Major NCR', acknowledge: '4 Hours', initialAction: '24 Hours', resolution: '7 Days', notify: 'Safety Manager, DPA' },
    { category: 'Routine Equipment Defect / Minor Observation', acknowledge: '24 Hours', initialAction: '48 Hours', resolution: '30 Days', notify: 'Superintendent, Vessel' }
  ]
};

// Generate Audit Pack Markdown / Report
export function generateAuditPack(scope = 'all') {
  const date = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  return `# DEXCENTRAL MARITIME — QHSE AUDIT PACK
**Generated by:** Suresh Menon (Designated Person Ashore)
**Date:** ${date}
**Scope:** ${scope.toUpperCase()} — FY2026 Live Budget & ISM Compliance Verification
**System Standard:** ISM Code Clause 4 & 12 · ISO 9001/14001/45001

---

## 1. Executive Summary
- **Total Approved Budget:** $850,000.00
- **Total Funds Released by Finance:** $500,000.00
- **Total Allocated by DPA to Lines:** $450,000.00
- **Committed POs:** $42,000.00
- **Disbursed / Paid Expenses:** $185,000.00
- **Unallocated Reserve Pool:** $50,000.00
- **Net Available Line Balance:** $223,000.00

---

## 2. Department Budget Lines Status
| Line ID | Budget Line Description | Division | Holder | Allocated | Committed | Spent | Available |
|---|---|---|---|---|---|---|---|
| S-LSA | Life Saving & Fire Fighting | Safety | James Wilson | $90,000 | $12,000 | $34,000 | $44,000 |
| S-TRN | Crew Safety Training & Drills | Safety | James Wilson | $60,000 | $8,000 | $22,000 | $30,000 |
| S-PPE | Personal Protective Equipment | Safety | James Wilson | $45,000 | $10,000 | $18,000 | $17,000 |
| S-AUD | Internal Safety Audits | Safety | James Wilson | $55,000 | $4,000 | $26,000 | $25,000 |
| S-EMR | Emergency Preparedness | Safety | James Wilson | $35,000 | $0 | $14,000 | $21,000 |
| Q-ISO | Quality & ISM External Audits | QHSE | Priya Sharma | $70,000 | $5,000 | $31,000 | $34,000 |
| Q-PSC | PSC Readiness & Pre-Vetting | QHSE | Priya Sharma | $50,000 | $3,000 | $19,000 | $28,000 |
| Q-ENV | Environmental Compliance (MARPOL) | QHSE | Priya Sharma | $75,000 | $0 | $21,000 | $54,000 |
| Q-SYS | SMS Docs & System Licenses | QHSE | Priya Sharma | $50,000 | $0 | $15,000 | $35,000 |

---

## 3. Compliance & Governance Verification
- **DOC Certificate:** DexCentral Maritime Ltd — Valid to 15 Dec 2027 (Panama Maritime Authority)
- **SMC Validity:** 5/5 Vessels Current
- **PSC Detention Record:** Zero Detentions YTD
- **Active Critical Escalations:** 1 Under DPA Resolution (ESC-2026-018)
- **Open Major Non-Conformities:** 1 In Progress (NCR-2026-048)

*End of Verified Audit Pack.*`;
}

// Generate CSV for Budget Ledger
export function generateLedgerCSV(ledgerEntries) {
  const headers = ['Entry #', 'Date', 'Type', 'Budget Line', 'Amount (USD)', 'Reference Code', 'Authorized By', 'Description / Note'];
  const rows = ledgerEntries.map(e => [
    e.n,
    `"${e.date}"`,
    e.type,
    e.line,
    e.amt,
    `"${e.ref}"`,
    `"${e.by}"`,
    `"${(e.note || '').replace(/"/g, '""')}"`
  ]);
  return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
}
