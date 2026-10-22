/**
 * DexCentral QHSE Department Configuration
 * Supports all 9 QHSE roles:
 * 1. DPA
 * 2. Safety Manager
 * 3. Safety Superintendent
 * 4. Fleet Safety Officer
 * 5. Safety Assistant
 * 6. QHSE Manager
 * 7. Vetting Coordinator
 * 8. PSC Coordinator
 * 9. Environment Compliance Officer
 */

export const QHSE_ROLES_LIST = [
  { id: 'dpa', label: 'DPA', fullName: 'Designated Person Ashore', icon: 'ShieldAlert', tone: 'danger' },
  { id: 'safety-manager', label: 'Safety Manager', fullName: 'Safety Manager', icon: 'ShieldCheck', tone: 'primary' },
  { id: 'safety-supt', label: 'Safety Superintendent', fullName: 'Safety Superintendent', icon: 'Compass', tone: 'info' },
  { id: 'fleet-safety-officer', label: 'Fleet Safety Officer', fullName: 'Fleet Safety Officer', icon: 'AlertTriangle', tone: 'warning' },
  { id: 'safety-asst', label: 'Safety Assistant', fullName: 'Safety Assistant', icon: 'ClipboardList', tone: 'slate' },
  { id: 'qhse-manager', label: 'QHSE Manager', fullName: 'QHSE Manager', icon: 'Award', tone: 'purple' },
  { id: 'vetting-coordinator', label: 'Vetting Coordinator', fullName: 'Vetting Coordinator', icon: 'FileCheck', tone: 'cyan' },
  { id: 'psc-coordinator', label: 'PSC Coordinator', fullName: 'PSC Coordinator', icon: 'Anchor', tone: 'amber' },
  { id: 'env-compliance-officer', label: 'Environment Compliance Officer', fullName: 'Environment Compliance Officer', icon: 'Leaf', tone: 'success' },
];

export const QHSE_FLEET_VESSELS = [
  { id: 'v-101', name: 'MV Pacific Star', type: 'Bulk Carrier', imo: '9845123', flag: 'Panama', dwt: 82000, cii: 'A', sire: 'Approved', psc: 'Zero Deficiency' },
  { id: 'v-102', name: 'MT Oceanic Pride', type: 'Crude Oil Tanker', imo: '9765431', flag: 'Marshall Islands', dwt: 115000, cii: 'B', sire: 'Approved', psc: 'Zero Deficiency' },
  { id: 'v-103', name: 'MV Crystal Bay', type: 'Container Ship', imo: '9821345', flag: 'Singapore', dwt: 68000, cii: 'B', sire: 'N/A', psc: 'Action Code 17' },
  { id: 'v-104', name: 'MT Horizon Pioneer', type: 'Chemical Tanker', imo: '9912048', flag: 'Liberia', dwt: 49000, cii: 'A', sire: 'Approved', psc: 'Zero Deficiency' },
  { id: 'v-105', name: 'MV Dragon Bulk', type: 'Bulk Carrier', imo: '9834567', flag: 'Panama', dwt: 64000, cii: 'C', sire: 'N/A', psc: 'Zero Deficiency' },
  { id: 'v-106', name: 'MT Baltic Voyager', type: 'Product Tanker', imo: '9798124', flag: 'Cyprus', dwt: 50000, cii: 'B', sire: 'Approved', psc: 'Zero Deficiency' },
];

export const QHSE_ROLE_SPECS = {
  'dpa': {
    title: 'Designated Person Ashore (DPA) Portal',
    subTitle: 'ISM Code Compliance, Direct Executive Line, Safety Oversight & Verification of SMS',
    badge: 'ISM CODE CLAUSE 4 MANDATE',
    colorTone: '#e11d48',
    gradient: 'linear-gradient(135deg, #be123c 0%, #e11d48 100%)',
    kpis: [
      { id: 'sms', label: 'Fleet SMS Compliance', value: '99.4%', sub: 'Target: ≥98.0%', status: 'optimal', change: '24/24 Vessels SMC Valid' },
      { id: 'ncrs', label: 'Open Major Non-Conformities', value: '0', sub: 'Zero Tolerance Standard', status: 'optimal', change: 'Zero overdue' },
      { id: 'drills', label: 'Emergency Drill Readiness', value: '100%', sub: 'Mandatory Monthly/Quarterly', status: 'optimal', change: 'All vessels verified' },
      { id: 'master', label: 'Master Reviews Pending', value: '1', sub: 'MV Pacific Star (Annual SMS)', status: 'warning', change: 'Action required' },
      { id: 'direct', label: 'Direct Board Access Line', value: 'ACTIVE', sub: 'CEO / Managing Director direct link', status: 'optimal', change: '24/7 Monitored' },
    ],
    modules: [
      {
        id: 'dpa-overview',
        name: 'DPA Executive Safety Command',
        icon: 'ShieldAlert',
        tabs: ['Fleet SMS Status', 'Major NCRs (0)', 'Master Overrides', 'DOC / SMC Certificates'],
        tableData: [
          { col1: 'MV Pacific Star', col2: 'DOC-2024-001', col3: 'SMC Valid to 2028', col4: 'Panama Maritime', col5: 'Zero Open Major NCRs', col6: 'Fully Compliant', col7: 'Inspect' },
          { col1: 'MT Oceanic Pride', col2: 'DOC-2024-001', col3: 'SMC Valid to 2027', col4: 'Marshall Islands (IRI)', col5: 'Zero Open Major NCRs', col6: 'Fully Compliant', col7: 'Inspect' },
          { col1: 'MV Crystal Bay', col2: 'DOC-2024-001', col3: 'SMC Valid to 2028', col4: 'MPA Singapore', col5: '1 Minor Observation', col6: 'Rectified in Port', col7: 'Inspect' },
        ],
        tableColumns: ['Vessel', 'DOC Company Ref', 'SMC Certificate', 'Flag State Authority', 'ISM Audit Status', 'Compliance Verification', 'Action'],
      },
      {
        id: 'dpa-investigations',
        name: 'Critical Incident & Near-Miss Oversight',
        icon: 'AlertTriangle',
        tabs: ['High Potential Events', 'Investigation Sign-offs', 'Flag State Notifications'],
        tableData: [
          { col1: 'DPA-INC-2026-02', col2: 'MT Oceanic Pride', col3: 'Cargo Vapor Header Pressure Drift', col4: 'Hi-Hi alarm tripped safely', col5: 'DPA Final Review Completed', col6: 'Apr 26, 2026', col7: 'Approve' },
          { col1: 'DPA-INC-2026-01', col2: 'MV Pacific Star', col3: 'Mooring snap-back observation', col4: 'Crew evacuated area in time', col5: 'Circular SB-2026-05 Issued', col6: 'Apr 18, 2026', col7: 'View' },
        ],
        tableColumns: ['Record #', 'Vessel', 'Event Description', 'Preliminary Finding', 'DPA Endorsement', 'Date Logged', 'Action'],
      },
    ],
  },
  'safety-manager': {
    title: 'Safety Manager Portal',
    subTitle: 'Safety Leadership, Incident Investigations & Formal Risk Assessments',
    badge: 'SAFETY LEADERSHIP',
    colorTone: '#0284c7',
    gradient: 'linear-gradient(135deg, #0369a1 0%, #0284c7 100%)',
    kpis: [
      { id: 'ltir', label: 'Fleet LTIR (12m)', value: '0.00', sub: 'Target: <0.20', status: 'optimal', change: 'Zero LTI 342 days' },
      { id: 'trcf', label: 'TRCF (Total Recordable)', value: '0.45', sub: 'Industry Benchmark: 0.90', status: 'good', change: '-32% vs LY' },
      { id: 'inv', label: 'Active Investigations', value: '2', sub: '1 Near-Miss, 1 Property', status: 'warning', change: 'On schedule' },
      { id: 'drills', label: 'Fleet Drill Compliance', value: '98.5%', sub: 'Target: ≥95%', status: 'optimal', change: '24/24 Vessels valid' },
      { id: 'campaign', label: 'Active Safety Campaign', value: 'Safe Slips & Trips', sub: 'Q2 2026 Fleet-wide', status: 'info', change: '92% completed' },
    ],
    modules: [
      {
        id: 'sm-overview',
        name: 'Safety Management Dashboard',
        icon: 'ShieldCheck',
        tabs: ['Safety KPIs', 'Active Investigations', 'Campaigns', 'Vessel Safety Index'],
        tableData: [
          { col1: 'INV-2026-018', col2: 'MV Pacific Star', col3: 'Hydraulic leak near mooring winch #2', col4: 'Medium', col5: 'RCA in progress', col6: 'May 02, 2026', col7: 'Investigate' },
          { col1: 'INV-2026-017', col2: 'MT Oceanic Pride', col3: 'Minor slip on wet main deck walkway', col4: 'Low', col5: 'CAPA Implemented', col6: 'Apr 28, 2026', col7: 'Review' },
          { col1: 'INV-2026-016', col2: 'MV Crystal Bay', col3: 'Near-miss during container lashing check', col4: 'Medium', col5: 'Closed', col6: 'Apr 19, 2026', col7: 'View' },
          { col1: 'INV-2026-015', col2: 'MT Horizon Pioneer', col3: 'Gas detector calibration discrepancy', col4: 'High', col5: 'Sensor replaced', col6: 'Apr 12, 2026', col7: 'View' },
        ],
        tableColumns: ['Case Ref', 'Vessel', 'Event Description', 'Severity', 'Investigation Status', 'Date Logged', 'Action'],
      },
      {
        id: 'sm-incidents',
        name: 'Incident Investigations',
        icon: 'Search',
        tabs: ['Open Incidents', 'Root Cause Analysis (5-Why)', 'TapRooT Reports', 'Closed Cases'],
        tableData: [
          { col1: 'INC-2026-004', col2: 'MV Pacific Star', col3: 'Mooring Line Snapping Near-Miss', col4: 'Snub line angle discrepancy', col5: 'Human + Hardware', col6: 'Under DPA Review', col7: 'Analyze' },
          { col1: 'INC-2026-003', col2: 'MT Baltic Voyager', col3: 'Cargo Pump Room Alarm Malfunction', col4: 'Sensor diaphragm fatigue', col5: 'Maintenance Interval', col6: 'Pending Sign-off', col7: 'Analyze' },
          { col1: 'INC-2026-002', col2: 'MV Dragon Bulk', col3: 'Enclosed space entry pre-check warning', col4: 'O2 level 20.4% stabilized', col5: 'Procedure Followed', col6: 'Commended', col7: 'View' },
        ],
        tableColumns: ['Incident #', 'Vessel', 'Incident Title', 'Preliminary Finding', 'Factor Category', 'Workflow Stage', 'Action'],
      },
      {
        id: 'sm-risk',
        name: 'Fleet Risk Assessments',
        icon: 'AlertOctagon',
        tabs: ['Risk Register', 'Task Risk Assessments', 'Formal Safety Studies', 'MOC Approvals'],
        tableData: [
          { col1: 'RA-FLT-2026-041', col2: 'Working Aloft — Radar Scanner Maint', col3: 'MV Pacific Star', col4: 'Initial: 16 (High)', col5: 'Residual: 4 (Low)', col6: 'Approved by SM', col7: 'Details' },
          { col1: 'RA-FLT-2026-040', col2: 'Heavy Weather Ballast Operations', col3: 'All Fleet', col4: 'Initial: 20 (Critical)', col5: 'Residual: 6 (Med)', col6: 'Valid to Dec 2026', col7: 'Details' },
          { col1: 'RA-FLT-2026-039', col2: 'Enclosed Space — Double Bottom Tank', col3: 'MT Oceanic Pride', col4: 'Initial: 25 (Extreme)', col5: 'Residual: 4 (Low)', col6: 'Approved', col7: 'Details' },
        ],
        tableColumns: ['RA Reference', 'Operation / Task', 'Scope', 'Initial Risk', 'Residual Risk', 'Approval Status', 'Action'],
      },
      {
        id: 'sm-drills',
        name: 'Emergency Preparedness & Drills',
        icon: 'Bell',
        tabs: ['Drill Matrix', 'Drill Evaluations', 'Overdue Drills (0)', 'Emergency Scenarios'],
        tableData: [
          { col1: 'DRL-2026-092', col2: 'MV Pacific Star', col3: 'Abandon Ship Drill', col4: 'Apr 26, 2026', col5: '12 min', col6: 'Satisfactory (94/100)', col7: 'View' },
          { col1: 'DRL-2026-091', col2: 'MT Oceanic Pride', col3: 'SOPEP Oil Spill Response', col4: 'Apr 24, 2026', col5: '8 min', col6: 'Excellent (98/100)', col7: 'View' },
          { col1: 'DRL-2026-090', col2: 'MV Crystal Bay', col3: 'Enclosed Space Rescue', col4: 'Apr 22, 2026', col5: '14 min', col6: 'Satisfactory (91/100)', col7: 'View' },
        ],
        tableColumns: ['Drill ID', 'Vessel', 'Drill Category', 'Conducted Date', 'Response Time', 'Evaluation Score', 'Action'],
      },
      {
        id: 'sm-bulletins',
        name: 'Safety Bulletins & Circulars',
        icon: 'FileText',
        tabs: ['Published Alerts', 'Draft Circulars', 'Acknowledgment Tracker'],
        tableData: [
          { col1: 'SB-2026-05', col2: 'Mooring Safety & Snap-Back Zone Hazards', col3: 'All Fleet Vessels', col4: 'Apr 15, 2026', col5: '24/24 Acknowledged', col6: 'Active', col7: 'Broadcast' },
          { col1: 'SB-2026-04', col2: 'Summer Heat Stress & Hydration Protocols', col3: 'All Vessels (Persian Gulf & Red Sea)', col4: 'Apr 02, 2026', col5: '24/24 Acknowledged', col6: 'Active', col7: 'Broadcast' },
        ],
        tableColumns: ['Bulletin #', 'Title / Topic', 'Target Fleet', 'Issue Date', 'Vessel Sign-offs', 'Status', 'Action'],
      },
    ],
  },

  'safety-supt': {
    title: 'Safety Superintendent Portal',
    subTitle: 'Shipboard Physical Audits, LSA/FFA Deep Checks & Superintendent Inspections',
    badge: 'SHIPBOARD & FIELD SAFETY',
    colorTone: '#0ea5e9',
    gradient: 'linear-gradient(135deg, #0284c7 0%, #0ea5e9 100%)',
    kpis: [
      { id: 'vvisits', label: 'Vessel Visits (YTD)', value: '18', sub: 'Target: 24/yr', status: 'optimal', change: '+3 this month' },
      { id: 'lsa', label: 'LSA & FFA Readiness', value: '99.4%', sub: 'Zero critical defect', status: 'optimal', change: 'All surveyed' },
      { id: 'ptwaudits', label: 'PTW Field Audits', value: '42', sub: 'Last 90 days', status: 'good', change: '100% compliant' },
      { id: 'obs', label: 'Superintendent Observations', value: '6', sub: 'Minor housekeeping', status: 'warning', change: '4 Rectified' },
      { id: 'nextvisit', label: 'Next Scheduled Visit', value: 'MV Crystal Bay', sub: 'Port of Singapore', status: 'info', change: 'May 05, 2026' },
    ],
    modules: [
      {
        id: 'ss-overview',
        name: 'Superintendent Inspection Hub',
        icon: 'Compass',
        tabs: ['Upcoming Ship Visits', 'Inspection Reports', 'Vessel Priority Matrix'],
        tableData: [
          { col1: 'VIS-2026-012', col2: 'MV Crystal Bay', col3: 'Port of Singapore', col4: 'May 05, 2026', col5: 'Pre-PSC & Annual Safety Audit', col6: 'Scheduled', col7: 'Prepare' },
          { col1: 'VIS-2026-011', col2: 'MT Oceanic Pride', col3: 'Port of Fujairah', col4: 'Apr 20, 2026', col5: 'SIRE 2.0 Physical Walkthrough', col6: 'Completed', col7: 'Report' },
          { col1: 'VIS-2026-010', col2: 'MV Pacific Star', col3: 'Port of Richards Bay', col4: 'Apr 08, 2026', col5: 'LSA / FFA Quarterly Overhaul Check', col6: 'Completed', col7: 'Report' },
        ],
        tableColumns: ['Visit Ref', 'Vessel', 'Port Location', 'Visit Date', 'Purpose of Visit', 'Status', 'Action'],
      },
      {
        id: 'ss-lsaffa',
        name: 'LSA & FFA Deep Audit',
        icon: 'Shield',
        tabs: ['Lifeboats & Davits', 'Fire Detection & Fixed Systems', 'SCBA & EEBD Sets', 'Pyrotechnics'],
        tableData: [
          { col1: 'MV Pacific Star', col2: 'Lifeboat Davit Winch Dynamic Brake', col3: 'Annual load test completed', col4: 'Valid to Mar 2027', col5: 'Class Certified', col6: 'Excellent', col7: 'View' },
          { col1: 'MT Oceanic Pride', col2: 'Fixed Deck Foam System Proportioner', col3: 'Foam sample sent to laboratory', col4: 'Lab Report: Pass', col5: 'Certified', col6: 'Good', col7: 'View' },
          { col1: 'MV Crystal Bay', col2: 'EEBD Emergency Escape Sets (Bridge & ER)', col3: '22 Sets verified & pressured at 200 bar', col4: 'Hydrotest: 2028', col5: 'Ready', col6: 'Good', col7: 'View' },
        ],
        tableColumns: ['Vessel', 'Equipment System', 'Inspection Check', 'Validity / Hydro', 'Certification', 'Rating', 'Action'],
      },
      {
        id: 'ss-ptw',
        name: 'Permit to Work (PTW) Audits',
        icon: 'CheckSquare',
        tabs: ['Enclosed Space Entry', 'Hot Work Audits', 'Working Aloft', 'Electrical Isolation'],
        tableData: [
          { col1: 'PTW-AUD-044', col2: 'MV Pacific Star', col3: 'Cargo Hold #3 Bilge Well Entry', col4: 'Full gas test, standby crew, lifeline verified', col5: 'Audited Onboard', col6: 'Approved', col7: 'Review' },
          { col1: 'PTW-AUD-043', col2: 'MT Oceanic Pride', col3: 'Main Deck Pipe Bracket Hot Work', col4: 'Fire watch, 10m perimeter clear, extinguisher at site', col5: 'Audited Onboard', col6: 'Approved', col7: 'Review' },
        ],
        tableColumns: ['Audit Ref', 'Vessel', 'Permit Type / Task', 'Safety Controls Verified', 'Verification Method', 'Audit Result', 'Action'],
      },
    ],
  },

  'fleet-safety-officer': {
    title: 'Fleet Safety Officer Portal',
    subTitle: 'Live Operational Safety Monitoring, Hazard Observation & Toolbox Talks',
    badge: 'OPERATIONAL SAFETY OPS',
    colorTone: '#f59e0b',
    gradient: 'linear-gradient(135deg, #d97706 0%, #f59e0b 100%)',
    kpis: [
      { id: 'actptw', label: 'Active Permits to Work', value: '14', sub: 'Across 24 vessels', status: 'info', change: '8 Hot, 4 Enclosed, 2 Aloft' },
      { id: 'hoc', label: 'Hazard Observations (HOC)', value: '128', sub: 'Last 30 days', status: 'optimal', change: '+14% reporting rate' },
      { id: 'tbt', label: 'Toolbox Talks Logged', value: '410', sub: '100% pre-job briefs', status: 'optimal', change: 'Zero unlogged tasks' },
      { id: 'swa', label: 'Stop Work Authority Invoked', value: '3', sub: 'Positive safety culture', status: 'good', change: 'All resolved safely' },
      { id: 'gascal', label: 'Gas Detectors Calibrated', value: '96/96', sub: 'Calibration valid', status: 'optimal', change: 'All sensors green' },
    ],
    modules: [
      {
        id: 'fso-overview',
        name: 'Fleet Safety Operations Center',
        icon: 'AlertTriangle',
        tabs: ['Live Safety Feed', 'High Risk Permits', 'Vessel Safety Status', 'Shift Handover'],
        tableData: [
          { col1: 'LIVE-082', col2: 'MV Pacific Star', col3: 'Enclosed space entry — Forward Peak Tank', col4: 'Enclosed Space', col5: 'Gas tested 20.9% O2, 0ppm H2S', col6: 'Active Now', col7: 'Monitor' },
          { col1: 'LIVE-081', col2: 'MT Oceanic Pride', col3: 'Scupper welding repairs deck aft', col4: 'Hot Work', col5: 'Continuous fire watch active', col6: 'Active Now', col7: 'Monitor' },
          { col1: 'LIVE-080', col2: 'MV Dragon Bulk', col3: 'Mast antenna sensor re-alignment', col4: 'Working Aloft', col5: 'Safety harness dual lanyard inspected', col6: 'Completed', col7: 'Log' },
        ],
        tableColumns: ['Feed ID', 'Vessel', 'Operation Activity', 'Permit Type', 'Control Verification', 'Status', 'Action'],
      },
      {
        id: 'fso-hazard',
        name: 'Hazard Observation Cards (HOC)',
        icon: 'Eye',
        tabs: ['Active HOCs', 'Stop Work Authority Log', 'Hazard Categories', 'Trend Matrix'],
        tableData: [
          { col1: 'HOC-2026-312', col2: 'MV Crystal Bay', col3: 'Loose grating on steering flat ladder', col4: 'Slip / Fall Hazard', col5: 'Clamped & welded immediately', col6: 'Closed Onboard', col7: 'View' },
          { col1: 'HOC-2026-311', col2: 'MT Baltic Voyager', col3: 'Eyewash bottle water expired in workshop', col4: 'Health & First Aid', col5: 'Replaced with fresh sterile solution', col6: 'Closed Onboard', col7: 'View' },
          { col1: 'HOC-2026-310', col2: 'MV Pacific Star', col3: 'Improper lifting sling detected', col4: 'Rigging Safety', col5: 'SWA invoked — sling discarded', col6: 'Commended', col7: 'View' },
        ],
        tableColumns: ['HOC #', 'Vessel', 'Unsafe Condition / Act', 'Risk Category', 'Corrective Action Taken', 'Resolution', 'Action'],
      },
      {
        id: 'fso-ppe',
        name: 'PPE & Gas Detection Equipment',
        icon: 'Package',
        tabs: ['Inventory by Vessel', 'Supply Requests', 'Gas Detector Calibration', 'Harness Expiry Tracker'],
        tableData: [
          { col1: 'MT Oceanic Pride', col2: 'Riken Keiki GX-8000 Multi-Gas (4 units)', col3: 'Calibrated with bump test gas', col4: 'Valid to Oct 2026', col5: 'Operational', col6: 'Certified', col7: 'Record' },
          { col1: 'MV Pacific Star', col2: 'Fall Arrest Harnesses (6 sets)', col3: 'Webbing & stitching inspected', col4: 'Valid to 2028', col5: 'Operational', col6: 'Passed', col7: 'Record' },
        ],
        tableColumns: ['Vessel', 'Equipment Type & Serial', 'Inspection / Test', 'Expiry / Calibration', 'Condition', 'Status', 'Action'],
      },
    ],
  },

  'safety-asst': {
    title: 'Safety Assistant Portal',
    subTitle: 'Drill Calendars, Safety Meeting Records, Certificate Archives & Notice Dispatch',
    badge: 'SAFETY ADMINISTRATION',
    colorTone: '#475569',
    gradient: 'linear-gradient(135deg, #334155 0%, #475569 100%)',
    kpis: [
      { id: 'drillsched', label: 'Scheduled Drills (Month)', value: '48', sub: '2 per vessel/month', status: 'optimal', change: '100% on schedule' },
      { id: 'minutes', label: 'Safety Minutes Received', value: '24/24', sub: 'April 2026', status: 'optimal', change: 'All logged' },
      { id: 'certstrack', label: 'Certificates Monitored', value: '144', sub: 'Safety Construction/Radio/Equip', status: 'optimal', change: 'Zero overdue' },
      { id: 'dispatch', label: 'Notices Dispatched (YTD)', value: '14', sub: 'To fleet Masters', status: 'good', change: 'All signed' },
    ],
    modules: [
      {
        id: 'sa-overview',
        name: 'Safety Admin Dashboard',
        icon: 'ClipboardList',
        tabs: ['Action Queue', 'Document Approvals', 'Vessel Submissions Today'],
        tableData: [
          { col1: 'SUB-2026-088', col2: 'MV Pacific Star', col3: 'Monthly Safety Committee Minutes — Apr', col4: 'Apr 30, 2026', col5: 'Logged & Archived', col6: 'Ready for SM', col7: 'Review' },
          { col1: 'SUB-2026-087', col2: 'MT Oceanic Pride', col3: 'Quarterly Fire Drill Video & Report', col4: 'Apr 29, 2026', col5: 'Validated', col6: 'Approved', col7: 'Review' },
          { col1: 'SUB-2026-086', col2: 'MV Crystal Bay', col3: 'Pre-Arrival Singapore Safety Checklist', col4: 'Apr 28, 2026', col5: 'Filed', col6: 'Forwarded to Supt', col7: 'View' },
        ],
        tableColumns: ['Submission #', 'Vessel', 'Document Title', 'Received Date', 'Clerical Status', 'Workflow', 'Action'],
      },
      {
        id: 'sa-drillsched',
        name: 'Drill & Exercise Schedule',
        icon: 'Calendar',
        tabs: ['Annual Fleet Calendar', 'Monthly Drill Plan', 'Overdue Tracker (0)'],
        tableData: [
          { col1: 'MV Pacific Star', col2: 'May 04, 2026', col3: 'Fire Drill — Engine Room Purifier Room', col4: 'Chief Engineer', col5: 'Scheduled', col6: 'Green', col7: 'Update' },
          { col1: 'MT Oceanic Pride', col2: 'May 06, 2026', col3: 'Lifeboat Muster & Lowering to Water', col4: 'Chief Officer', col5: 'Scheduled', col6: 'Green', col7: 'Update' },
          { col1: 'MV Crystal Bay', col2: 'May 09, 2026', col3: 'Enclosed Space Rescue Scenario', col4: '2nd Officer', col5: 'Scheduled', col6: 'Green', col7: 'Update' },
        ],
        tableColumns: ['Vessel', 'Scheduled Date', 'Drill Scenario', 'Drill Coordinator', 'Schedule Status', 'Alert Status', 'Action'],
      },
      {
        id: 'sa-certs',
        name: 'Safety Equipment & Radio Certs',
        icon: 'FileCheck',
        tabs: ['Cert Expiry Radar', 'Surveys Booked', 'Service Provider Reports'],
        tableData: [
          { col1: 'MV Pacific Star', col2: 'Safety Equipment Certificate (SEC)', col3: 'ABS Class', col4: 'Dec 14, 2026', col5: 'Valid', col6: '228 days left', col7: 'View' },
          { col1: 'MT Oceanic Pride', col2: 'Safety Radio Certificate (SRC)', col3: 'DNV Class', col4: 'Nov 02, 2026', col5: 'Valid', col6: '194 days left', col7: 'View' },
        ],
        tableColumns: ['Vessel', 'Certificate Name', 'Issuing Society', 'Expiry Date', 'Status', 'Remaining Days', 'Action'],
      },
    ],
  },

  'qhse-manager': {
    title: 'QHSE Manager Portal',
    subTitle: 'Integrated Management System (IMS), ISO 9001/14001/45001 & Quality Governance',
    badge: 'INTEGRATED QHSE GOVERNANCE',
    colorTone: '#7c3aed',
    gradient: 'linear-gradient(135deg, #6d28d9 0%, #7c3aed 100%)',
    kpis: [
      { id: 'imsindex', label: 'IMS Compliance Score', value: '98.8%', sub: 'ISO 9001, 14001, 45001', status: 'optimal', change: 'Top quartile' },
      { id: 'audprog', label: 'Audit Program Execution', value: '92%', sub: '11/12 Audits Completed', status: 'optimal', change: 'On schedule' },
      { id: 'openncr', label: 'Company Open NCRs', value: '4', sub: 'Zero major non-conformity', status: 'good', change: 'Average closure 14d' },
      { id: 'mrmres', label: 'MRM Action Item Progress', value: '88%', sub: '2026 Strategy Roadmap', status: 'optimal', change: '22/25 Closed' },
      { id: 'docctrl', label: 'SMS Manuals Under Review', value: '2', sub: 'Section 7 & 10 updates', status: 'info', change: 'Drafting' },
    ],
    modules: [
      {
        id: 'qm-overview',
        name: 'IMS Executive Overview',
        icon: 'Award',
        tabs: ['Integrated Performance', 'ISO Compliance Index', 'Management Review Items', 'Fleet Risk Heatmap'],
        tableData: [
          { col1: 'IMS-KPI-01', col2: 'Safety: Lost Time Injury Frequency (LTIF)', col3: '0.00', col4: '<0.30', col5: 'Exceeded', col6: 'Green', col7: 'Analyze' },
          { col1: 'IMS-KPI-02', col2: 'Quality: On-Time Crew Change Readiness', col3: '96.8%', col4: '≥95.0%', col5: 'Exceeded', col6: 'Green', col7: 'Analyze' },
          { col1: 'IMS-KPI-03', col2: 'Environmental: Fleet Average CII Rating', col3: 'B (High Tier)', col4: 'C or Better', col5: 'Exceeded', col6: 'Green', col7: 'Analyze' },
          { col1: 'IMS-KPI-04', col2: 'Vetting: Zero Deficiency SIRE Inspection Rate', col3: '82%', col4: '≥80%', col5: 'Exceeded', col6: 'Green', col7: 'Analyze' },
        ],
        tableColumns: ['KPI Code', 'Performance Metric Name', 'Current Value', 'Target Benchmark', 'Target Performance', 'Status', 'Action'],
      },
      {
        id: 'qm-audits',
        name: 'Internal & External Audits',
        icon: 'CheckSquare',
        tabs: ['Audit Program 2026', 'Lead Auditor Schedule', 'ISM/ISPS/MLC Findings', 'Third-Party Audits'],
        tableData: [
          { col1: 'AUD-2026-08', col2: 'MV Pacific Star', col3: 'Internal ISM & ISPS Audit', col4: 'Priya Sharma (Lead)', col5: 'May 12, 2026', col6: 'Scheduled', col7: 'Brief' },
          { col1: 'AUD-2026-07', col2: 'Head Office (Crewing & QHSE)', col3: 'DNV ISO 9001/14001 Annual Recert', col4: 'DNV Lead Auditor', col5: 'Apr 18, 2026', col6: 'Passed — Zero Major', col7: 'Certificate' },
          { col1: 'AUD-2026-06', col2: 'MT Oceanic Pride', col3: 'MLC 2006 Seafarer Welfare Audit', col4: 'James Wilson', col5: 'Apr 04, 2026', col6: 'Completed (2 minor)', col7: 'Findings' },
        ],
        tableColumns: ['Audit Ref', 'Audit Target / Vessel', 'Audit Scope', 'Lead Auditor', 'Audit Date', 'Audit Status', 'Action'],
      },
      {
        id: 'qm-ncr',
        name: 'Non-Conformity (NCR) & CAPA',
        icon: 'AlertOctagon',
        tabs: ['Open NCRs', 'CAPA Review & Approval', 'Overdue NCRs (0)', 'Root Cause Analytics'],
        tableData: [
          { col1: 'NCR-2026-047', col2: 'MV Oceanic Pride', col3: 'Safety training records incomplete for 3 crew', col4: 'Minor', col5: 'May 22, 2026', col6: 'Open — Training in progress', col7: 'Approve' },
          { col1: 'NCR-2026-046', col2: 'MV Crystal Bay', col3: 'Rest hours log discrepancy during port turnaround', col4: 'Minor', col5: 'May 15, 2026', col6: 'CAPA Under Review', col7: 'Approve' },
          { col1: 'NCR-2026-045', col2: 'MV Pacific Star', col3: 'Bridge navigational book missing signature', col4: 'Obs', col5: 'Closed', col6: 'Closed & Verified', col7: 'View' },
        ],
        tableColumns: ['NCR Number', 'Vessel / Entity', 'Non-Conformity Summary', 'Severity Level', 'Due Date', 'Current Status', 'Action'],
      },
    ],
  },

  'vetting-coordinator': {
    title: 'Vetting Coordinator Portal',
    subTitle: 'SIRE 2.0 Inspection Program, OCIMF/CDI Audits & Oil Major Clearances',
    badge: 'OCIMF SIRE 2.0 & VETTING',
    colorTone: '#0891b2',
    gradient: 'linear-gradient(135deg, #0e7490 0%, #0891b2 100%)',
    kpis: [
      { id: 'vetsire', label: 'SIRE 2.0 Valid Inspections', value: '12/12', sub: 'Tanker fleet 100% current', status: 'optimal', change: 'Zero lapsed SIRE' },
      { id: 'oilmajors', label: 'Oil Major Clearances', value: '98.2%', sub: 'Shell, BP, Chevron, Exxon', status: 'optimal', change: 'All vessels approved' },
      { id: 'avrgobs', label: 'Average Observations / SIRE', value: '1.8', sub: 'Industry average: 3.4', status: 'optimal', change: 'Exceptional score' },
      { id: 'respclock', label: '14-Day Response Compliance', value: '100%', sub: 'All CAPA submitted in time', status: 'optimal', change: 'Average 6.2 days' },
      { id: 'nextvet', label: 'Next Vetting Inspection', value: 'MT Oceanic Pride', sub: 'Shell SIRE 2.0 — Rotterdam', status: 'info', change: 'May 18, 2026' },
    ],
    modules: [
      {
        id: 'vc-overview',
        name: 'Vetting Operations Center',
        icon: 'FileCheck',
        tabs: ['Vetting Matrix', 'Upcoming Inspections', 'Oil Major Clearances', 'Inspection Scores'],
        tableData: [
          { col1: 'MT Oceanic Pride', col2: 'Crude Oil Tanker', col3: 'Rotterdam, Netherlands', col4: 'Shell Vetting Team', col5: 'May 18, 2026', col6: 'Confirmed SIRE 2.0', col7: 'Prepare' },
          { col1: 'MT Baltic Voyager', col2: 'Product Tanker', col3: 'Houston, USA', col4: 'BP Maritime', col5: 'Jun 04, 2026', col6: 'Applied / Awaiting Date', col7: 'Coordinate' },
          { col1: 'MT Horizon Pioneer', col2: 'Chemical Tanker', col3: 'Antwerp, Belgium', col4: 'TotalEnergies / CDI', col5: 'Jun 22, 2026', col6: 'Self-Assessment Ready', col7: 'Review' },
        ],
        tableColumns: ['Vessel Name', 'Ship Type', 'Inspection Port', 'Oil Major / Inspector', 'Expected Date', 'Vetting Status', 'Action'],
      },
      {
        id: 'vc-oilmajors',
        name: 'Oil Major Clearance Matrix',
        icon: 'Award',
        tabs: ['Shell', 'BP', 'ExxonMobil', 'Chevron', 'TotalEnergies', 'Equinor'],
        tableData: [
          { col1: 'MT Oceanic Pride', col2: 'Shell International', col3: 'Approved (Green)', col4: 'Valid to Nov 2026', col5: 'Zero high observations', col6: 'Eligible for all charters', col7: 'View' },
          { col1: 'MT Oceanic Pride', col2: 'BP Shipping', col3: 'Approved (Green)', col4: 'Valid to Dec 2026', col5: 'Cleared for VLCC voyages', col6: 'Eligible', col7: 'View' },
          { col1: 'MT Baltic Voyager', col2: 'ExxonMobil', col3: 'Approved (Green)', col4: 'Valid to Oct 2026', col5: 'Cleared for clean petroleum', col6: 'Eligible', col7: 'View' },
          { col1: 'MT Horizon Pioneer', col2: 'Chevron', col3: 'Approved (Green)', col4: 'Valid to Jan 2027', col5: 'Chemical matrix certified', col6: 'Eligible', col7: 'View' },
        ],
        tableColumns: ['Vessel', 'Oil Major Vetting Dept', 'Clearance Rating', 'Validity Period', 'Vetting Comments', 'Charter Eligibility', 'Action'],
      },
      {
        id: 'vc-capa',
        name: 'Vetting Responses & Observations',
        icon: 'CheckSquare',
        tabs: ['14-Day Response Clock', 'Root Cause Analysis', 'Operator Comments', 'Accepted Closures'],
        tableData: [
          { col1: 'SIRE-OBS-2026-08', col2: 'MT Oceanic Pride', col3: 'Cargo pumproom bilge sensor test tag faded', col4: 'Day 5 of 14', col5: 'Photo evidence of re-tagging uploaded', col6: 'Submitted to Shell', col7: 'Track' },
          { col1: 'SIRE-OBS-2026-07', col2: 'MT Baltic Voyager', col3: 'ECDIS backup power test procedure clarification', col4: 'Closed', col5: 'Procedure amended & acknowledged', col6: 'Accepted by BP', col7: 'Archive' },
        ],
        tableColumns: ['Obs Ref', 'Vessel', 'Observation Description', '14-Day Clock', 'Operator Corrective Action', 'Approval Status', 'Action'],
      },
    ],
  },

  'psc-coordinator': {
    title: 'PSC Coordinator Portal',
    subTitle: 'Port State Control Readiness, MoU Global Regimes & Zero Detention Defense',
    badge: 'PSC GLOBAL DEFENSE',
    colorTone: '#ea580c',
    gradient: 'linear-gradient(135deg, #c2410c 0%, #ea580c 100%)',
    kpis: [
      { id: 'pscdet', label: 'Fleet PSC Detentions', value: '0', sub: 'Target: 0 Detentions', status: 'optimal', change: 'Zero in 5+ years' },
      { id: 'zerodef', label: 'Zero-Deficiency Rate', value: '88.5%', sub: 'Paris, Tokyo, USCG', status: 'optimal', change: 'Top 5% worldwide' },
      { id: 'riskfactor', label: 'Fleet Target Factor (TF)', value: 'Low Risk', sub: 'Paris MoU Ship Risk Profile', status: 'optimal', change: 'Green across all 24' },
      { id: 'qualship', label: 'USCG QUALSHIP 21', value: 'Qualified', sub: 'Certificate active', status: 'optimal', change: 'Preferred boarding' },
      { id: 'insps', label: 'Inspections Past 12m', value: '38', sub: '34 Zero Deficiencies', status: 'good', change: '4 minor action 17' },
    ],
    modules: [
      {
        id: 'psc-overview',
        name: 'Global PSC Operations Hub',
        icon: 'Anchor',
        tabs: ['MoU Risk Matrix', 'Zero-Deficiency Target', 'Recent Inspections', 'Target Factor (TF)'],
        tableData: [
          { col1: 'PSC-2026-024', col2: 'MV Pacific Star', col3: 'Port of Rotterdam (Paris MoU)', col4: 'Apr 25, 2026', col5: '0 Deficiencies', col6: 'Clean — Zero Deficiency Award', col7: 'View' },
          { col1: 'PSC-2026-023', col2: 'MT Oceanic Pride', col3: 'Port of Yokohama (Tokyo MoU)', col4: 'Apr 18, 2026', col5: '0 Deficiencies', col6: 'Clean — Zero Deficiency Award', col7: 'View' },
          { col1: 'PSC-2026-022', col2: 'MV Crystal Bay', col3: 'Port of Long Beach (USCG)', col4: 'Apr 10, 2026', col5: '1 Deficiency', col6: 'Action Code 17 (Rectified)', col7: 'View' },
          { col1: 'PSC-2026-021', col2: 'MT Horizon Pioneer', col3: 'Port of Melbourne (AMSA)', col4: 'Mar 28, 2026', col5: '0 Deficiencies', col6: 'Clean', col7: 'View' },
        ],
        tableColumns: ['Inspection #', 'Vessel', 'Port / MoU Authority', 'Inspection Date', 'Deficiencies Count', 'Inspection Outcome', 'Action'],
      },
      {
        id: 'psc-prearrival',
        name: 'Pre-Arrival PSC Checklists',
        icon: 'CheckSquare',
        tabs: ['High Risk Port Pre-Checks', 'Vessel Master Sign-off', 'Shore Pre-Verification', 'CIC Guidelines'],
        tableData: [
          { col1: 'PAC-2026-092', col2: 'MV Crystal Bay', col3: 'Port of Singapore', col4: 'ETA: May 05', col5: '92 Check items verified by Master', col6: 'Shore Approved by PSC Coord', col7: 'Inspect' },
          { col1: 'PAC-2026-091', col2: 'MV Dragon Bulk', col3: 'Port of Newcastle (AMSA)', col4: 'ETA: May 08', col5: 'AMSA Concentrated Checklist done', col6: 'Shore Approved', col7: 'Inspect' },
        ],
        tableColumns: ['Checklist Ref', 'Vessel', 'Destination Port', 'Arrival ETA', 'Vessel Verification', 'Shore Clearance', 'Action'],
      },
      {
        id: 'psc-analytics',
        name: 'Deficiency Trends & Coding',
        icon: 'BarChart2',
        tabs: ['Deficiency Categories', 'Action Codes (16/17/30)', 'Port Risk Profiles'],
        tableData: [
          { col1: '07105 — Fire Doors', col2: 'Fire Safety', col3: '1 occurrence across fleet', col4: 'Self-closing mechanism adjusted', col5: 'Action Code 17', col6: 'Rectified in port', col7: 'Report' },
          { col1: '15150 — ISM System', col2: 'ISM / Documentation', col3: '0 occurrences', col4: 'N/A', col5: 'None', col6: 'Optimal', col7: 'Report' },
        ],
        tableColumns: ['Code & Item', 'MoU Category', 'Fleet Incidence', 'Preventive Action', 'MoU Action Code', 'Current Status', 'Action'],
      },
    ],
  },

  'env-compliance-officer': {
    title: 'Environment Compliance Officer Portal',
    subTitle: 'MARPOL Annex I-VI, Fleet Carbon Intensity (CII), SEEMP & EU ETS / FuelEU Maritime',
    badge: 'MARPOL & GREEN MARITIME',
    colorTone: '#16a34a',
    gradient: 'linear-gradient(135deg, #15803d 0%, #16a34a 100%)',
    kpis: [
      { id: 'ciifleet', label: 'Fleet CII Average', value: 'Rating B', sub: 'Target: A or B', status: 'optimal', change: '8 Vessels A, 14 B, 2 C' },
      { id: 'marpolcomp', label: 'MARPOL Compliance Index', value: '100%', sub: 'Annex I through VI', status: 'optimal', change: 'Zero non-compliance' },
      { id: 'euets', label: 'EU ETS Liability (YTD)', value: '14,280 EUA', sub: '100% hedged / acquired', status: 'good', change: 'On forecast' },
      { id: 'bwts', label: 'BWTS D-2 Treatment', value: '100%', sub: 'Ballast water standard', status: 'optimal', change: 'Zero un-treated' },
      { id: 'waste', label: 'Sludge / Waste Offload', value: '1,420 m³', sub: 'Certified port reception', status: 'optimal', change: '100% receipts filed' },
    ],
    modules: [
      {
        id: 'eco-overview',
        name: 'Environmental Operations Hub',
        icon: 'Leaf',
        tabs: ['CII Fleet Rating', 'MARPOL Compliance Index', 'EU ETS Liability', 'Waste Offloaded'],
        tableData: [
          { col1: 'MV Pacific Star', col2: 'Bulk Carrier', col3: 'Rating A (Superior)', col4: '3.42 gCO2/dwt-nm', col5: 'Target: 4.10', col6: 'Exceeding SEEMP-III', col7: 'View' },
          { col1: 'MT Oceanic Pride', col2: 'Crude Oil Tanker', col3: 'Rating B (Good)', col4: '2.84 gCO2/dwt-nm', col5: 'Target: 3.20', col6: 'On Track', col7: 'View' },
          { col1: 'MV Crystal Bay', col2: 'Container Ship', col3: 'Rating B (Good)', col4: '9.12 gCO2/TEU-nm', col5: 'Target: 9.80', col6: 'On Track', col7: 'View' },
          { col1: 'MV Dragon Bulk', col2: 'Bulk Carrier', col3: 'Rating C (Moderate)', col4: '4.35 gCO2/dwt-nm', col5: 'Target: 4.40', col6: 'Hull clean planned', col7: 'Improve' },
        ],
        tableColumns: ['Vessel', 'Ship Type', 'CII Fleet Rating', 'Current Operational Value', 'Annual Target Trajectory', 'Compliance Status', 'Action'],
      },
      {
        id: 'eco-marpol',
        name: 'MARPOL Annex I - VI Tracker',
        icon: 'Shield',
        tabs: ['Annex I: Oil (ORB)', 'Annex II: Noxious Liquid', 'Annex IV: Sewage', 'Annex V: Garbage (GRB)', 'Annex VI: Air (NOx/SOx)'],
        tableData: [
          { col1: 'ORB-2026-081', col2: 'MV Pacific Star', col3: '15ppm OWS Discharge Bilge Water', col4: 'En route Durban — Overboard via 15ppm OWS', col5: 'Apr 26, 2026', col6: 'Master Countersigned', col7: 'Verify' },
          { col1: 'ORB-2026-080', col2: 'MT Oceanic Pride', col3: 'Sludge Incineration & Oil Transfer', col4: 'Internal transfer from drain to sludge tank', col5: 'Apr 24, 2026', col6: 'Chief Eng Verified', col7: 'Verify' },
          { col1: 'GRB-2026-042', col2: 'MV Crystal Bay', col3: 'Plastics & Food Waste Segregation', col4: 'Incinerated non-plastics, food waste discharged >12nm', col5: 'Apr 22, 2026', col6: 'Compliant', col7: 'Verify' },
        ],
        tableColumns: ['Record #', 'Vessel', 'MARPOL Operation Category', 'Operation Coordinates / Details', 'Execution Date', 'Verification Stage', 'Action'],
      },
      {
        id: 'eco-ets',
        name: 'EU ETS & FuelEU Maritime',
        icon: 'BarChart2',
        tabs: ['Allowances (EUA) Balance', 'Surrender Deadlines', 'GHG Intensity Factors', 'Bunker Delivery Notes (BDN)'],
        tableData: [
          { col1: 'VOY-EU-26-01', col2: 'MV Pacific Star', col3: 'Gibraltar to Rotterdam', col4: '840 tonnes CO2', col5: '40% phase-in: 336 EUA', col6: 'Surrendered / Covered', col7: 'Audit' },
          { col1: 'VOY-EU-26-02', col2: 'MT Oceanic Pride', col3: 'Suez to Fos-sur-Mer', col4: '1,240 tonnes CO2', col5: '40% phase-in: 496 EUA', col6: 'Covered in Account', col7: 'Audit' },
        ],
        tableColumns: ['Voyage Ref', 'Vessel', 'Voyage Segment in EU Waters', 'Total Emissions', 'EUA Compliance Obligation', 'Account Status', 'Action'],
      },
      {
        id: 'eco-bwm',
        name: 'Ballast Water Management (BWM)',
        icon: 'Layers',
        tabs: ['BWTS Operations', 'D-2 Standard Verification', 'Ballast Exchange Logs'],
        tableData: [
          { col1: 'BWM-2026-052', col2: 'MV Pacific Star', col3: 'Alfa Laval PureBallast 3.2', col4: 'Full UV treatment uptake & discharge', col5: 'Compliant with D-2 Standard', col6: 'Logged in BWRB', col7: 'View' },
          { col1: 'BWM-2026-051', col2: 'MT Oceanic Pride', col3: 'Panasia GloEn-Patrol', col4: 'Filter + UV treatment verified', col5: 'Compliant with D-2 Standard', col6: 'Logged', col7: 'View' },
        ],
        tableColumns: ['BWM Log ID', 'Vessel', 'BWTS Treatment System', 'Operation Notes', 'Standard Verification', 'Status', 'Action'],
      },
    ],
  },
};
