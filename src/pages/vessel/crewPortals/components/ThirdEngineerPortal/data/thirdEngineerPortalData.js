// Third Engineer Portal — static mock data extracted from ThirdEngineerPortalMainArea.js

export const TE_USER = {
  name: 'Raj, Vikram',
  displayName: '3/E Raj, Vikram',
  fullName: '3/E Raj, Vikram',
  rank: '3rd Engineer',
  employeeId: 'EMP-IND-2024-0842',
  nationality: 'Indian',
  reportDate: '2026-06-19',
  cdc: 'IND-MEO-88420',
  passport: 'P8842103',
  seaman: 'SB-IN-2021-4420',
  imo: '9876543',
  flag: 'Panama',
  vesselClass: "Lloyd's Register",
  joinedVessel: '11-Jun-2026',
  contractEnd: '11-Dec-2026',
  monthsOnBoard: '1.0',
  secondEngineer: '2/E — Mr. Chen Wei',
  chiefEngineer: 'C/E — Mr. Petrov',
  master: 'Master — Capt. Anderson',
  techSuperintendent: 'Tech Supt — Mr. Nakamura',
  dutyInfo: {
    watchHours: '0400–0800 & 1600–2000',
    responsibility: 'Auxiliary Machinery',
    reportsTo: '2/E — Mr. Chen Wei',
    joinedVessel: '11-Jun-2026',
  },
};

export const TE_PROFILE_CERTIFICATES = [
  { name: 'CoC — MEO Class IV', number: 'IND-MEO-88420', issued: 'Mar 2022', expiry: 'Mar 2027' },
  { name: 'STCW Basic Safety', number: 'STCW-IND-2020-4421', issued: 'Jan 2020', expiry: 'Jan 2030' },
  { name: 'Advanced Fire Fighting', number: 'AFF-IND-2019-883', issued: 'Jun 2019', expiry: 'Jun 2029' },
  { name: 'Medical First Aid', number: 'MFA-IND-2021-112', issued: 'Apr 2021', expiry: 'Apr 2026' },
];

export const TE_SCREENS = {
  's-dash': { title: 'Dashboard', icon: 'fa-solid fa-gear' },
  's-pms': { title: 'TechDex PMS', icon: 'fa-solid fa-gear' },
  's-watchsched': { title: 'Watch Schedule', icon: 'fa-solid fa-gear' },
  's-enginelog': { title: 'Engine Log', icon: 'fa-solid fa-gear' },
  's-readings': { title: 'Machinery Readings', icon: 'fa-solid fa-gear' },
  's-permits': { title: 'Permit to Work', icon: 'fa-solid fa-gear' },
  's-riskassess': { title: 'Risk Assessment', icon: 'fa-solid fa-gear' },
  's-certs': { title: 'My Certificates', icon: 'fa-solid fa-gear' },
  's-incidents': { title: 'Incident Reporting', icon: 'fa-solid fa-gear' },
  's-dailyreport': { title: 'Daily Report (3/E)', icon: 'fa-solid fa-gear' },
  's-emergency': { title: 'Emergency Situations', icon: 'fa-solid fa-gear' },
  's-myprofile': { title: 'Profile', icon: 'fa-solid fa-gear' },
};

export const TE_TAB_GROUPS = {
  pm: ['Job Summary', 'Complete Job'],
  ws: ['Current Schedule', 'Watch Handover'],
  el: ['Log Entries', 'New Entry'],
  rd: ['Latest Readings', 'Record Readings'],
  pw: ['Active Permits', 'Request Permit', 'Close Job', 'Closed Jobs'],
  ra: ['Active Assessments', 'New Assessment', 'Close Assessment'],
  ir: ['Recent', 'Report New', 'Close Incident'],
};

// ─── s-dash ───────────────────────────────────────────────────────────────────

export const DASH_KPIS = [
  { color: 'amber', title: 'PMS Jobs Due', value: '7', subtitle: '3 overdue, 4 upcoming' },
  { color: 'red', title: 'Overdue Jobs', value: '3', subtitle: 'Action required' },
  { color: 'green', title: 'Running Hours', value: '18,245', subtitle: 'No.1 Generator' },
  { color: 'blue', title: 'My Watch', value: '04-08', subtitle: 'Next: Today 16:00' },
];

export const DASH_PENDING_ACTIONS = [
  { priority: 'danger', priorityLabel: 'Overdue', task: 'Purifier bowl overhaul — FO Purifier No.1', equipment: 'Aux — Purifier', due: '17-Jun-2026', actionBtn: 'primary' },
  { priority: 'danger', priorityLabel: 'Overdue', task: 'Air compressor valve inspection', equipment: 'Aux — Compressor', due: '18-Jun-2026', actionBtn: 'primary' },
  { priority: 'danger', priorityLabel: 'Overdue', task: 'Fresh water generator plate cleaning', equipment: 'Aux — FWG', due: '18-Jun-2026', actionBtn: 'primary' },
  { priority: 'warning', priorityLabel: 'Due Today', task: 'Generator No.2 — lube oil sample', equipment: 'Aux — Generator', due: '19-Jun-2026', actionBtn: 'primary' },
  { priority: 'warning', priorityLabel: 'Due Today', task: 'Boiler water test — morning', equipment: 'Aux — Boiler', due: '19-Jun-2026', actionBtn: 'primary' },
  { priority: 'info', priorityLabel: 'Upcoming', task: 'Sewage treatment plant — monthly service', equipment: 'System — STP', due: '22-Jun-2026', actionBtn: 'outline' },
  { priority: 'info', priorityLabel: 'Upcoming', task: 'OWS 15 ppm alarm calibration', equipment: 'System — OWS', due: '25-Jun-2026', actionBtn: 'outline' },
];

export const DASH_MACHINERY_STATUS = [
  { equipment: 'Generator No.1 (Yanmar 6EY22)', status: 'good', statusLabel: 'Running', runningHours: '18,245 hrs', loadOutput: '380 kW (65%)', nextPms: '22-Jun — LO sample' },
  { equipment: 'Generator No.2 (Yanmar 6EY22)', status: 'info', statusLabel: 'Standby', runningHours: '16,892 hrs', loadOutput: '—', nextPms: '19-Jun — LO sample' },
  { equipment: 'Generator No.3 (Yanmar 6EY22)', status: 'info', statusLabel: 'Standby', runningHours: '15,110 hrs', loadOutput: '—', nextPms: '28-Jun — Valve inspect' },
  { equipment: 'Exhaust Gas Boiler', status: 'good', statusLabel: 'Running', runningHours: '—', loadOutput: 'Steam: 6.5 bar', nextPms: '25-Jun — Water test' },
  { equipment: 'Aux Boiler (Aalborg)', status: 'info', statusLabel: 'Standby', runningHours: '4,210 hrs', loadOutput: '—', nextPms: '01-Jul — Burner service' },
  { equipment: 'FO Purifier No.1', status: 'danger', statusLabel: 'Defective', runningHours: '12,450 hrs', loadOutput: '—', nextPms: 'OVERDUE — Bowl OH', nextPmsBold: true },
  { equipment: 'FO Purifier No.2', status: 'good', statusLabel: 'Running', runningHours: '11,980 hrs', loadOutput: '2.5 m³/h', nextPms: '05-Jul — Disc check' },
  { equipment: 'LO Purifier', status: 'good', statusLabel: 'Running', runningHours: '9,830 hrs', loadOutput: '1.8 m³/h', nextPms: '10-Jul — Bowl OH' },
  { equipment: 'Air Compressor No.1', status: 'good', statusLabel: 'Running', runningHours: '8,560 hrs', loadOutput: '30 bar', nextPms: '18-Jun — Valve inspect' },
  { equipment: 'Air Compressor No.2', status: 'info', statusLabel: 'Standby', runningHours: '7,210 hrs', loadOutput: '—', nextPms: '15-Jul — Valve inspect' },
];

// ─── s-pms (tabs: pm) ───────────────────────────────────────────────────────

export const PMS_KPIS = [
  { color: 'red', title: 'Overdue', value: '3', subtitle: 'Requires immediate action' },
  { color: 'amber', title: 'Due This Week', value: '4', subtitle: 'Plan and schedule' },
  { color: 'green', title: 'Completed (MTD)', value: '12', subtitle: 'On track for month' },
  { color: 'blue', title: 'Total Active Jobs', value: '28', subtitle: 'Auxiliary equipment' },
];

export const PMS_JOBS = [
  { jobId: 'PMS-3E-0221', equipment: 'FO Purifier No.1', task: 'Bowl overhaul — disc stack, seals', interval: '3000 hrs', dueDate: '17-Jun-2026', status: 'danger', statusLabel: 'Overdue' },
  { jobId: 'PMS-3E-0222', equipment: 'Air Compressor No.1', task: 'Suction/discharge valve inspection', interval: '2000 hrs', dueDate: '18-Jun-2026', status: 'danger', statusLabel: 'Overdue' },
  { jobId: 'PMS-3E-0223', equipment: 'Fresh Water Generator', task: 'Plate heat exchanger cleaning', interval: 'Monthly', dueDate: '18-Jun-2026', status: 'danger', statusLabel: 'Overdue' },
  { jobId: 'PMS-3E-0224', equipment: 'Generator No.2', task: 'Lub oil sample and analysis', interval: '500 hrs', dueDate: '19-Jun-2026', status: 'warning', statusLabel: 'Due Today' },
  { jobId: 'PMS-3E-0225', equipment: 'Aux Boiler', task: 'Boiler water test and treatment', interval: 'Daily', dueDate: '19-Jun-2026', status: 'warning', statusLabel: 'Due Today' },
  { jobId: 'PMS-3E-0226', equipment: 'Sewage Treatment Plant', task: 'Monthly service — chlorine check', interval: 'Monthly', dueDate: '22-Jun-2026', status: 'info', statusLabel: 'Upcoming' },
  { jobId: 'PMS-3E-0227', equipment: 'Generator No.1', task: 'Lub oil sample and analysis', interval: '500 hrs', dueDate: '22-Jun-2026', status: 'info', statusLabel: 'Upcoming' },
  { jobId: 'PMS-3E-0228', equipment: 'OWS', task: '15 ppm alarm calibration', interval: 'Monthly', dueDate: '25-Jun-2026', status: 'info', statusLabel: 'Upcoming' },
];

export const PMS_COMPLETE_JOB_ALERT = {
  icon: 'fa-solid fa-info-circle',
  type: 'info',
  title: 'Complete PMS Job:',
  message: 'Select a job, record findings and actions, attach evidence, and submit to 2/E for acknowledgment.',
};

export const PMS_JOB_OPTIONS = [
  'PMS-3E-0221 — FO Purifier No.1 Bowl OH',
  'PMS-3E-0222 — Air Compressor Valve Inspect',
  'PMS-3E-0223 — FWG Plate Cleaning',
  'PMS-3E-0224 — Gen No.2 LO Sample',
  'PMS-3E-0225 — Boiler Water Test',
];

export const PMS_COMPLETE_JOB_DEFAULTS = {
  completedBy: '3/E Raj, Vikram',
  completionDate: '2026-06-19',
  runningHoursPlaceholder: 'e.g. 18245',
  workDonePlaceholder: 'Describe what was done, any findings, measurements taken...',
  partsPlaceholder: 'List spare parts, consumables, or materials used...',
  conditionAssessment: 'Good — No issues found',
  submitTo: '2/E — Mr. Chen Wei',
};

export const PMS_CONDITION_OPTIONS = [
  'Good — No issues found',
  'Satisfactory — Minor wear noted',
  'Fair — Monitoring required',
  'Poor — Follow-up action needed',
  'Defective — Requires repair/replacement',
];

export const PMS_SUBMIT_TO_OPTIONS = [
  '2/E — Mr. Chen Wei',
  'C/E — Mr. Petrov',
];

// ─── s-watchsched (tabs: ws) ──────────────────────────────────────────────────

export const WATCH_SCHEDULE_ALERT = {
  icon: 'fa-solid fa-clock',
  type: 'info',
  title: '3/E Watch:',
  message: '0400-0800 & 1600-2000. Current watch: 0400-0800. Engine room team: 3/E Raj + Oiler Mendez.',
};

export const WATCH_SCHEDULE_ROWS = [
  { watch: '0000-0400', engineer: '4/E Santos, Pedro', rating: 'Oiler Kim', period: 'Night', status: 'good', statusLabel: 'Active', isCurrentWatch: false },
  { watch: '0400-0800', engineer: '3/E Raj, Vikram', rating: 'Oiler Mendez', period: 'Morning', status: 'active', statusLabel: 'On Watch', isCurrentWatch: true },
  { watch: '0800-1200', engineer: '2/E Chen Wei', rating: 'Motorman Park', period: 'Day', status: 'info', statusLabel: 'Scheduled', isCurrentWatch: false },
  { watch: '1200-1600', engineer: '4/E Santos, Pedro', rating: 'Oiler Kim', period: 'Afternoon', status: 'info', statusLabel: 'Scheduled', isCurrentWatch: false },
  { watch: '1600-2000', engineer: '3/E Raj, Vikram', rating: 'Oiler Mendez', period: 'Evening', status: 'info', statusLabel: 'Scheduled', isCurrentWatch: true },
  { watch: '2000-0000', engineer: '2/E Chen Wei', rating: 'Motorman Park', period: 'First Watch', status: 'info', statusLabel: 'Scheduled', isCurrentWatch: false },
];

export const WATCH_HANDOVER_DEFAULTS = {
  handingOver: '3/E Raj, Vikram',
  takingOver: '2/E Chen Wei',
  dateTime: '2026-06-19T08:00',
  notesPlaceholder: 'Key information: FO purifier No.1 defective, air comp valve inspect pending, any alarms during watch...',
};

export const WATCH_HANDOVER_TAKING_OVER_OPTIONS = [
  '2/E Chen Wei',
  '4/E Santos',
];

export const WATCH_HANDOVER_CHECKLIST = [
  { label: 'M/E parameters checked and normal', checked: true },
  { label: 'Generator load and switchboard status briefed', checked: true },
  { label: 'Auxiliary machinery status briefed', checked: true },
  { label: 'Tank levels checked (FO, LO, FW, bilge)', checked: true },
  { label: 'Alarms — any outstanding alarms briefed', checked: true },
  { label: 'Ongoing maintenance / repairs explained', checked: false },
  { label: 'Standing orders from C/E reviewed', checked: false },
  { label: 'UMS alarm system status confirmed', checked: false },
];

// ─── s-enginelog (tabs: el) ───────────────────────────────────────────────────

export const ENGINE_LOG_ALERT = {
  icon: 'fa-solid fa-book',
  type: 'info',
  title: 'Engine Room Log:',
  message: 'Record all significant events, machinery status changes, and operations during watch. Entries are permanent.',
};

export const ENGINE_LOG_ENTRIES = [
  { time: '07:30', event: 'Generator Changeover', details: 'Switched from Gen No.2 to Gen No.1 — parallel running 10 min, load transfer smooth', engineer: '3/E Raj' },
  { time: '06:30', event: 'Readings Taken', details: 'All machinery readings recorded — parameters normal', engineer: '3/E Raj' },
  { time: '06:00', event: 'FWG Check', details: 'FWG output 12 T/day, salinity 2 ppm, vacuum normal', engineer: '3/E Raj' },
  { time: '05:30', event: 'Bilge Round', details: 'ER bilge levels normal, no abnormal accumulation', engineer: '3/E Raj' },
  { time: '04:00', event: 'Watch Commenced', details: 'Took over from 4/E Santos. M/E running normal, Gen No.2 on load 350 kW, FO purifier No.2 running', engineer: '3/E Raj' },
];

export const ENGINE_LOG_NEW_ENTRY_DEFAULTS = {
  date: '2026-06-19',
  time: '08:00',
  engineer: '3/E Raj, Vikram',
  logEntryPlaceholder: 'Describe the event in detail...',
  meRpmPlaceholder: '105',
};

export const ENGINE_LOG_EVENT_TYPES = [
  'Watch Commenced/Ended',
  'Machinery Start/Stop',
  'Generator Changeover',
  'Readings Taken',
  'Tank Transfer',
  'Bilge Pumping',
  'Purifier Operation',
  'Incinerator Operation',
  'Alarm',
  'Maintenance',
  'Bunkering',
  'Speed/RPM Change',
  'Other',
];

// ─── s-readings (tabs: rd) ────────────────────────────────────────────────────

export const READINGS_ALERT = {
  icon: 'fa-solid fa-temperature-half',
  type: 'info',
  title: 'Machinery Readings:',
  message: 'Take comprehensive readings every watch. Record M/E, generators, purifiers, and auxiliary systems. Report any abnormal values to 2/E immediately.',
};

export const READINGS_LATEST_HEADER = 'Latest Readings — 19 Jun 2026, 06:00';

export const READINGS_LATEST_ROWS = [
  { equipment: 'M/E (MAN B&W 6S50MC)', parameter: 'RPM', value: '105', normalRange: '100-115', status: 'good', statusLabel: 'Normal' },
  { equipment: 'M/E', parameter: 'Scav Air Press', value: '1.2 bar', normalRange: '1.0-1.5', status: 'good', statusLabel: 'Normal' },
  { equipment: 'M/E', parameter: 'Exh Gas Temp (avg)', value: '285°C', normalRange: '260-310', status: 'good', statusLabel: 'Normal' },
  { equipment: 'M/E', parameter: 'LO Press', value: '3.2 bar', normalRange: '2.5-4.0', status: 'good', statusLabel: 'Normal' },
  { equipment: 'Gen No.1', parameter: 'Load', value: '380 kW', normalRange: '—', status: 'good', statusLabel: 'Normal' },
  { equipment: 'Gen No.1', parameter: 'LO Press', value: '3.8 bar', normalRange: '3.0-4.5', status: 'good', statusLabel: 'Normal' },
  { equipment: 'FO Purifier No.2', parameter: 'Flow Rate', value: '2.5 m³/h', normalRange: '2.0-3.0', status: 'good', statusLabel: 'Normal' },
  { equipment: 'FWG', parameter: 'Output', value: '12 T/day', normalRange: '10-15', status: 'good', statusLabel: 'Normal' },
  { equipment: 'Air Comp No.1', parameter: 'Discharge Press', value: '30 bar', normalRange: '29-31', status: 'good', statusLabel: 'Normal' },
  { equipment: 'EG Boiler', parameter: 'Steam Press', value: '6.5 bar', normalRange: '5.0-7.0', status: 'good', statusLabel: 'Normal' },
];

export const READINGS_RECORD_DEFAULTS = {
  dateTime: '2026-06-19T08:00',
  recordedBy: '3/E Raj, Vikram',
  meRpmPlaceholder: '105',
  mePowerPlaceholder: '5800',
  scavAirPressPlaceholder: '1.2',
  exhGasTempPlaceholder: '285',
  loPressPlaceholder: '3.2',
  loTempPlaceholder: '45',
  jwTempInPlaceholder: '72',
  jwTempOutPlaceholder: '78',
  foInletPressPlaceholder: '8.0',
  foInletTempPlaceholder: '135',
  foSettlingTankPlaceholder: '65',
  foServiceTankPlaceholder: '80',
  meLoSumpPlaceholder: '1850',
  fwTankPlaceholder: '85',
  bilgeWellLevel: 'Normal',
  sludgeTankPlaceholder: '45',
  sternTubeLoLevel: 'Normal',
  remarksPlaceholder: 'Note any abnormal readings, alarms, or concerns...',
};

export const READINGS_BILGE_LEVEL_OPTIONS = ['Normal', 'Slightly High', 'High — Investigate'];
export const READINGS_STERN_TUBE_OPTIONS = ['Normal', 'Low — Top up needed'];

// ─── s-permits (tabs: pw) ─────────────────────────────────────────────────────

export const PERMITS_HEADER_ACTION = { label: 'Request Permit', icon: 'fa-solid fa-plus' };

export const PERMITS_ACTIVE_ALERT = {
  icon: 'fa-solid fa-file-shield',
  type: 'info',
  title: 'Permit to Work:',
  message: '3/E prepares and requests permits for E/R work. Approval is given by 2/E, C/E, or Master. No work shall commence without an approved permit.',
};

export const PERMITS_ACTIVE_ROWS = [
  { ptwNo: 'PTW-E-2026-034', type: 'danger', typeLabel: 'Hot Work', workDescription: 'Welding — FO purifier mounting', location: 'E/R Purifier Flat', validUntil: '19-Jun 18:00', approvedBy: 'C/E Petrov', status: 'active', statusLabel: 'Active' },
  { ptwNo: 'PTW-E-2026-033', type: 'warning', typeLabel: 'Electrical', workDescription: 'Motor starter replacement — FWG pump', location: 'E/R Lower Platform', validUntil: '20-Jun 08:00', approvedBy: '2/E Chen', status: 'active', statusLabel: 'Active' },
  { ptwNo: 'PTW-E-2026-035', type: 'info', typeLabel: 'Cold Work', workDescription: 'Compressor valve overhaul', location: 'E/R Comp Platform', validUntil: '—', approvedBy: '—', status: 'warning', statusLabel: 'Pending Approval' },
];

export const PERMITS_REQUEST_ALERT = {
  icon: 'fa-solid fa-info-circle',
  type: 'warning',
  title: 'Request Only:',
  message: 'As 3/E, you prepare the permit request with precautions. The permit must be approved by 2/E, C/E, or Master before work commences.',
};

export const PERMITS_REQUEST_DEFAULTS = {
  startDateTime: '2026-06-19T08:00',
  endDateTime: '2026-06-19T16:00',
  requestedBy: '3/E Raj, Vikram',
  relatedRaPlaceholder: 'e.g. RA-E-2026-015',
  workDescriptionPlaceholder: 'Describe the work to be done',
  locationPlaceholder: 'Exact location in E/R',
  specialPrecautionsPlaceholder: 'Additional precautions specific to this task...',
};

export const PERMITS_TYPE_OPTIONS = [
  'Hot Work',
  'Cold Work',
  'Electrical Isolation',
  'Enclosed Space Entry',
  'Pressure Testing',
];

export const PERMITS_APPROVAL_OPTIONS = [
  '2/E — Mr. Chen Wei',
  'C/E — Mr. Petrov',
  'Master — Capt. Anderson',
];

export const PERMITS_PRECAUTIONS_CHECKLIST = [
  'Risk Assessment completed',
  'Toolbox talk conducted',
  'Area inspected and prepared',
  'Electrical isolation confirmed (if applicable)',
  'PPE verified for all personnel',
  'Fire watch arranged (hot work)',
  'Communication arrangements in place',
];

export const PERMITS_CLOSE_JOB_ALERT = {
  icon: 'fa-solid fa-clipboard-check',
  type: 'info',
  title: 'Job Closure:',
  message: 'After completing the permitted work, close the job with evidence, notes, and submit to the approving officer for acknowledgment.',
};

export const PERMITS_CLOSE_JOB_DEFAULTS = {
  closedBy: '3/E Raj, Vikram',
  workStartTime: '2026-06-19T08:00',
  workEndTime: '2026-06-19T15:30',
  summaryPlaceholder: 'Describe what was done, any deviations, final status...',
};

export const PERMITS_CLOSE_JOB_OPTIONS = [
  'PTW-E-2026-034 — Hot Work (FO purifier welding)',
  'PTW-E-2026-033 — Electrical (FWG pump motor)',
];

export const PERMITS_CLOSURE_CHECKLIST = [
  { label: 'All work completed as per permit scope', checked: true },
  { label: 'Work area cleaned and restored', checked: true },
  { label: 'All tools and equipment removed', checked: true },
  { label: 'Isolation removed / systems restored', checked: false },
  { label: 'Equipment tested and operational', checked: false },
  { label: 'Fire watch maintained (hot work)', checked: false },
];

export const PERMITS_CLOSED_ROWS = [
  { ptwNo: 'PTW-E-2026-032', type: 'info', typeLabel: 'Cold Work', workDescription: 'Generator fuel injector change', closedDate: '16-Jun-2026', closedBy: '3/E Raj', submittedTo: '2/E Chen', acknowledged: 'good', acknowledgedLabel: 'Acknowledged' },
  { ptwNo: 'PTW-E-2026-030', type: 'danger', typeLabel: 'Hot Work', workDescription: 'Pipe welding — drain line', closedDate: '12-Jun-2026', closedBy: '3/E Raj', submittedTo: 'C/E Petrov', acknowledged: 'good', acknowledgedLabel: 'Acknowledged' },
];

// ─── s-riskassess (tabs: ra) ──────────────────────────────────────────────────

export const RISK_ASSESS_HEADER_ACTION = { label: 'New Assessment', icon: 'fa-solid fa-plus' };

export const RISK_ASSESS_ACTIVE_ALERT = {
  icon: 'fa-solid fa-info-circle',
  type: 'info',
  title: '3/E Role:',
  message: 'You prepare risk assessments for E/R tasks. 2/E or C/E reviews and approves before work commences.',
};

export const RISK_ASSESS_ACTIVE_ROWS = [
  { raNo: 'RA-E-2026-015', task: 'FO Purifier Bowl Overhaul', date: '19-Jun-2026', riskLevel: 'warning', riskLevelLabel: 'Medium', controls: '5 controls', reviewedBy: '2/E Chen', status: 'good', statusLabel: 'Approved' },
  { raNo: 'RA-E-2026-014', task: 'Air Compressor Valve Work', date: '18-Jun-2026', riskLevel: 'warning', riskLevelLabel: 'Medium', controls: '4 controls', reviewedBy: '2/E Chen', status: 'good', statusLabel: 'Approved' },
  { raNo: 'RA-E-2026-016', task: 'Generator Load Test', date: '19-Jun-2026', riskLevel: 'info', riskLevelLabel: 'Low', controls: '3 controls', reviewedBy: '—', status: 'warning', statusLabel: 'Pending Review' },
];

export const RISK_ASSESS_NEW_DEFAULTS = {
  raNumber: 'RA-E-2026-017',
  date: '2026-06-19',
  assessor: '3/E Raj, Vikram',
  taskPlaceholder: 'e.g. Purifier bowl overhaul',
  locationPlaceholder: 'e.g. E/R Purifier Flat',
  personsInvolvedPlaceholder: 'e.g. 3/E + Oiler Mendez',
  hazard1Placeholder: 'e.g. Heavy lifting of bowl components',
  likelihood: '2 — Unlikely',
  severity: '3 — Moderate',
  controlMeasurePlaceholder: 'e.g. Use chain block, safety shoes',
  residualRiskLevel: 'Medium — Proceed with Caution',
  submitTo: '2/E — Mr. Chen Wei',
};

export const RISK_ASSESS_LIKELIHOOD_OPTIONS = [
  '1 — Rare',
  '2 — Unlikely',
  '3 — Possible',
  '4 — Likely',
  '5 — Almost Certain',
];

export const RISK_ASSESS_SEVERITY_OPTIONS = [
  '1 — Negligible',
  '2 — Minor',
  '3 — Moderate',
  '4 — Major',
  '5 — Catastrophic',
];

export const RISK_ASSESS_RESIDUAL_OPTIONS = [
  'Low — Acceptable',
  'Medium — Proceed with Caution',
  'High — Additional Controls Required',
];

export const RISK_ASSESS_CLOSE_ALERT = {
  icon: 'fa-solid fa-clipboard-check',
  type: 'info',
  title: 'Close Assessment:',
  message: 'After the assessed task is completed, close the RA with notes, evidence, and submit to the reviewing officer.',
};

export const RISK_ASSESS_CLOSE_DEFAULTS = {
  closedBy: '3/E Raj, Vikram',
  completionDate: '2026-06-19',
  summaryPlaceholder: 'Describe completion, control effectiveness, lessons learned...',
  submitTo: '2/E — Mr. Chen Wei',
};

export const RISK_ASSESS_CLOSE_OPTIONS = [
  'RA-E-2026-015 — FO Purifier Bowl OH',
  'RA-E-2026-014 — Air Compressor Valve Work',
];

export const RISK_ASSESS_CLOSURE_CHECKLIST = [
  { label: 'All identified hazards were controlled', checked: true },
  { label: 'No additional hazards encountered', checked: true },
  { label: 'No incidents during the task', checked: false },
  { label: 'Work area restored', checked: false },
];

// ─── s-certs ──────────────────────────────────────────────────────────────────

export const CERTS_ALERT = {
  icon: 'fa-solid fa-certificate',
  type: 'info',
  title: 'Certificate Tracker:',
  message: 'Monitor your STCW and flag-state certificates. Upload renewals and submit to Master/DPA for verification.',
};

export const CERTS_ROWS = [
  { certificate: 'CoC — 3rd Engineer (Motor)', number: 'IND-ME3-2024-7845', issued: '15-Mar-2024', expires: '15-Mar-2029', authority: 'DG Shipping, India', status: 'good', statusLabel: 'Valid' },
  { certificate: 'STCW Basic Safety Training', number: 'BST-2023-4521', issued: '10-Jan-2023', expires: '10-Jan-2028', authority: 'DG Shipping, India', status: 'good', statusLabel: 'Valid' },
  { certificate: 'Advanced Fire Fighting', number: 'AFF-2023-1298', issued: '22-Feb-2023', expires: '22-Feb-2028', authority: 'DG Shipping, India', status: 'good', statusLabel: 'Valid' },
  { certificate: 'Medical First Aid', number: 'MFA-2023-3310', issued: '05-Mar-2023', expires: '05-Mar-2028', authority: 'DG Shipping, India', status: 'good', statusLabel: 'Valid' },
  { certificate: 'Proficiency in Survival Craft', number: 'PSC-2023-2201', issued: '18-Jan-2023', expires: '18-Jan-2028', authority: 'DG Shipping, India', status: 'good', statusLabel: 'Valid' },
  { certificate: 'ERM Certificate', number: 'ERM-2024-0098', issued: '20-Feb-2024', expires: '20-Feb-2029', authority: 'DG Shipping, India', status: 'good', statusLabel: 'Valid' },
  { certificate: 'ECDIS (Generic)', number: 'ECDIS-2023-5501', issued: '08-Dec-2023', expires: '—', authority: 'DG Shipping, India', status: 'good', statusLabel: 'No Expiry' },
  { certificate: 'Panama Endorsement', number: 'PAN-E-2024-3390', issued: '01-Apr-2024', expires: '01-Apr-2026', authority: 'Panama Maritime Auth', status: 'danger', statusLabel: 'Expired 01-Apr' },
];

export const CERTS_RENEWAL_OPTIONS = ['Panama Endorsement — Expired'];
export const CERTS_SUBMIT_TO_OPTIONS = ['Master — Capt. Anderson', 'DPA Office'];

// ─── s-incidents (tabs: ir) ───────────────────────────────────────────────────

export const INCIDENTS_HEADER_ACTION = { label: 'Report Incident', icon: 'fa-solid fa-plus' };

export const INCIDENTS_RECENT_ALERT = {
  icon: 'fa-solid fa-triangle-exclamation',
  type: 'warning',
  title: 'ISM Code:',
  message: 'All incidents, near-misses, and hazardous occurrences must be reported within 24 hours. Near-misses are critical for safety improvement.',
};

export const INCIDENTS_RECENT_ROWS = [
  { incNo: 'INC-E-2026-008', type: 'warning', typeLabel: 'Near Miss', description: 'LO spray from loose purifier connection', date: '18-Jun', severity: 'warning', severityLabel: 'Medium', status: 'info', statusLabel: 'Under Investigation' },
  { incNo: 'INC-E-2026-007', type: 'info', typeLabel: 'Hazardous Occ.', description: 'High exhaust temp alarm — Gen No.2', date: '14-Jun', severity: 'info', severityLabel: 'Low', status: 'good', statusLabel: 'Closed' },
];

export const INCIDENTS_REPORT_DEFAULTS = {
  incidentNo: 'INC-E-2026-009',
  type: 'Near Miss',
  dateTime: '2026-06-19T06:00',
  locationPlaceholder: 'e.g. E/R lower platform',
  reportedBy: '3/E Raj, Vikram',
  severity: 'Medium',
  descriptionPlaceholder: 'What happened? Include sequence of events...',
  immediateActionPlaceholder: 'What was done immediately to control the situation...',
  reportTo: '2/E — Mr. Chen Wei',
};

export const INCIDENTS_TYPE_OPTIONS = [
  'Near Miss',
  'Hazardous Occurrence',
  'Accident — No Injury',
  'Accident — Injury',
  'Environmental',
  'Equipment Failure',
];

export const INCIDENTS_SEVERITY_OPTIONS = ['Low', 'Medium', 'High', 'Critical'];

export const INCIDENTS_REPORT_TO_OPTIONS = [
  '2/E — Mr. Chen Wei',
  'C/E — Mr. Petrov',
  'Master — Capt. Anderson',
];

export const INCIDENTS_CLOSE_ALERT = {
  icon: 'fa-solid fa-clipboard-check',
  type: 'info',
  title: 'Close Incident:',
  message: 'Complete investigation findings, root cause analysis, corrective/preventive actions, and submit for acknowledgment.',
};

export const INCIDENTS_CLOSE_DEFAULTS = {
  closedBy: '3/E Raj, Vikram',
  investigationDate: '2026-06-19',
  rootCausePlaceholder: 'Identify the root cause(s)...',
  correctiveActionsPlaceholder: 'What was done to correct the situation...',
  preventiveMeasuresPlaceholder: 'What will prevent recurrence...',
  submitTo: '2/E — Mr. Chen Wei',
};

export const INCIDENTS_CLOSE_OPTIONS = ['INC-E-2026-008 — LO spray near miss'];

export const INCIDENTS_CLOSURE_CHECKLIST = [
  { label: 'Investigation completed', checked: true },
  { label: 'Root cause identified', checked: false },
  { label: 'Corrective actions implemented', checked: false },
  { label: 'Crew briefed on lessons learned', checked: false },
];

// ─── s-dailyreport ────────────────────────────────────────────────────────────

export const DAILY_REPORT_ALERT = {
  icon: 'fa-solid fa-file-lines',
  type: 'info',
  title: 'Daily Report:',
  message: 'Submit end-of-watch report to 2/E covering machinery status, work done, readings, and pending items.',
};

export const DAILY_REPORT_DEFAULTS = {
  date: '2026-06-19',
  watchPeriod: '0400-0800 (Morning)',
  reportedBy: '3/E Raj, Vikram',
  mainEngine: 'Running — Normal',
  generatorInUse: 'Gen No.1',
  boilerStatus: 'EG Boiler — Running',
  foPurifier: 'FO Pur No.2 — Running',
  workDescriptionPlaceholder: 'List all work done during this watch period...',
  meRpmPlaceholder: '105',
  genLoadPlaceholder: '380',
  foRobPlaceholder: '285.5',
  fwRobPlaceholder: '120.0',
  pendingItemsPlaceholder: 'Items requiring attention, follow-up, or handover to next watch...',
  submitTo: '2/E — Mr. Chen Wei',
};

export const DAILY_REPORT_WATCH_OPTIONS = ['0400-0800 (Morning)', '1600-2000 (Evening)'];
export const DAILY_REPORT_ME_STATUS_OPTIONS = ['Running — Normal', 'Running — Abnormal', 'Standby'];
export const DAILY_REPORT_GEN_OPTIONS = ['Gen No.1', 'Gen No.2', 'Gen No.3'];
export const DAILY_REPORT_BOILER_OPTIONS = ['EG Boiler — Running', 'Composite — Running', 'Both Running'];
export const DAILY_REPORT_PURIFIER_OPTIONS = ['FO Pur No.2 — Running', 'FO Pur No.1 — Standby (Defective)'];

// ─── s-emergency ──────────────────────────────────────────────────────────────

export const EMERGENCY_ALERT = {
  icon: 'fa-solid fa-bell',
  type: 'danger',
  title: 'EMERGENCY PROCEDURES — 3rd Engineer',
  message: 'Know your duties. React immediately. Follow the Muster List.',
};

export const EMERGENCY_KPIS = [
  { color: 'red', title: 'Fire in E/R', icon: 'fa-solid fa-fire', subtitle: 'Stop ventilation, activate CO2 (on C/E order), boundary cooling' },
  { color: 'amber', title: 'Abandon Ship', icon: 'fa-solid fa-life-ring', subtitle: 'Muster Station B — Lifeboat No.2, Engine crew duties' },
  { color: 'blue', title: 'Man Overboard', icon: 'fa-solid fa-person-falling', subtitle: 'Standby E/R for engine maneuvers, MOB boat davit' },
];

export const EMERGENCY_MUSTER_DUTIES = [
  { emergency: 'Fire — E/R', station: 'E/R Entrance', primaryDuty: 'E/R fire team member, boundary cooling, assist C/E with CO2', equipment: 'BA set, fire suit' },
  { emergency: 'Fire — Accommodation', station: 'Fire Station 2', primaryDuty: 'Hose team No.2, fire boundary', equipment: 'Fire hose, nozzle' },
  { emergency: 'Abandon Ship', station: 'Lifeboat No.2', primaryDuty: 'Engine crew — assist with davit, embark', equipment: 'Lifejacket, immersion suit' },
  { emergency: 'Man Overboard', station: 'E/R Control Room', primaryDuty: 'Standby for engine orders, MOB boat assist', equipment: 'As directed by C/E' },
  { emergency: 'Flooding — E/R', station: 'E/R', primaryDuty: 'Bilge pumping, identify ingress point, assist damage control', equipment: 'Portable pump, tools' },
  { emergency: 'Oil Spill', station: 'E/R / Deck', primaryDuty: 'Stop source, contain spill, absorbent deployment', equipment: 'SOPEP equipment' },
];

export const EMERGENCY_CONTACTS = [
  { contact: 'Bridge (OOW)', channel: 'CH 1 / Phone 101', when: 'All emergencies — first notification' },
  { contact: 'C/E — Mr. Petrov', channel: 'Phone 201 / Cabin 2-04', when: 'All E/R emergencies' },
  { contact: '2/E — Mr. Chen', channel: 'Phone 202 / Cabin 2-06', when: 'Machinery failures, assist' },
  { contact: 'Company DPA', channel: '+65 6234 5678', when: 'Serious incidents (via Master)' },
];

// ─── Modals ───────────────────────────────────────────────────────────────────

export const MODAL_SUCCESS = {
  id: 'm-success',
  icon: 'fa-solid fa-check-circle',
  iconColor: 'var(--gn)',
  title: 'Action Completed',
  message: 'Your submission has been saved and forwarded to the responsible officer for review.',
};

export const MODAL_NEW_PTW = {
  id: 'm-newptw',
  icon: 'fa-solid fa-file-shield',
  iconColor: 'var(--brand)',
  title: 'Request New Permit',
  message: 'Navigate to the Request Permit tab to prepare a new PTW request.',
  highlight: 'Request Permit',
};

export const MODAL_NEW_RA = {
  id: 'm-newra',
  icon: 'fa-solid fa-clipboard-check',
  iconColor: 'var(--brand)',
  title: 'New Risk Assessment',
  message: 'Navigate to the New Assessment tab to prepare a risk assessment.',
  highlight: 'New Assessment',
};

export const MODAL_NEW_DEF = {
  id: 'm-newdef',
  icon: 'fa-solid fa-triangle-exclamation',
  iconColor: 'var(--am)',
  title: 'Report Deficiency',
  message: 'Navigate to the Report New tab to submit a deficiency report.',
  highlight: 'Report New',
};

export const MODAL_NEW_INC = {
  id: 'm-newinc',
  icon: 'fa-solid fa-burst',
  iconColor: 'var(--rd)',
  title: 'Report Incident',
  message: 'Navigate to the Report New tab to submit an incident report.',
  highlight: 'Report New',
};

export const VIEW_PTW = {
  id: 'm-viewptw',
  icon: 'fa-solid fa-file-shield',
  iconColor: 'var(--brand)',
  title: 'Permit Details',
  ptwNumber: 'PTW-E-2026-034',
  type: 'Hot Work',
  status: 'Active',
  approvedBy: 'C/E Petrov',
  workDescription: 'Welding repair on FO purifier mounting bracket. Purifier flat area isolated and fire watch posted.',
};

export const VIEW_RA = {
  id: 'm-viewra',
  icon: 'fa-solid fa-clipboard-check',
  iconColor: 'var(--brand)',
  title: 'Risk Assessment Details',
  raNumber: 'RA-E-2026-015',
  task: 'FO Purifier Bowl OH',
  riskLevel: 'Medium',
  reviewedBy: '2/E Chen',
  hazardsAndControls: `1. Heavy lifting — chain block + safety shoes
2. Hot surfaces — wait for cooling + gloves
3. Chemical exposure — goggles + face shield
4. Pinch points — proper tool usage
5. Slippery deck — clean before work`,
};

export const VIEW_DEF = {
  id: 'm-viewdef',
  icon: 'fa-solid fa-triangle-exclamation',
  iconColor: 'var(--am)',
  title: 'Deficiency Details',
  deficiencyNo: 'DEF-E-2026-028',
  equipment: 'FO Purifier No.1',
  priority: 'High',
  status: 'Open',
  description: 'Bowl vibration exceeding acceptable limits. Disc stack worn — requires replacement. Purifier taken out of service. FO Purifier No.2 handling all purification. Spare disc stack ordered — ETA next port (Shanghai, 21-Jun).',
};

export const VIEW_INC = {
  id: 'm-viewinc',
  icon: 'fa-solid fa-burst',
  iconColor: 'var(--rd)',
  title: 'Incident Details',
  incidentNo: 'INC-E-2026-008',
  type: 'Near Miss',
  severity: 'Medium',
  status: 'Under Investigation',
  description: 'During routine purifier check, LO spray from loose connection on LO purifier discharge line. No injury. Oil contained within drip tray. Connection re-tightened immediately. Area cleaned. Root cause: vibration loosening during previous bowl cleaning.',
};

export const VIEW_SPARE = {
  id: 'm-viewspare',
  icon: 'fa-solid fa-warehouse',
  iconColor: 'var(--brand)',
  title: 'Spare Part Details',
  partNumber: 'AL-MAPX-001',
  description: 'Disc stack — complete set',
  equipment: 'FO Purifier (Alfa Laval MAPX)',
  inStock: '1 set',
  minLevel: '1 set',
  location: 'E/R Store — Shelf B-3',
};

export const VIEW_CONS = {
  id: 'm-viewcons',
  icon: 'fa-solid fa-boxes-stacked',
  iconColor: 'var(--brand)',
  title: 'Consumable Details',
  item: 'Boiler Treatment Chemical',
  type: 'Chemical',
  inStock: '45 Litres',
  monthlyUsage: '~30 Litres',
  supplier: 'Unitor / Wilhelmsen',
  msdsAvailable: 'Yes — see document library',
};

export const VIEW_MSG = {
  id: 'm-viewmsg',
  icon: 'fa-solid fa-envelope',
  iconColor: 'var(--bl)',
  title: 'Message Details',
  from: 'Tech Supt — Mr. Nakamura',
  date: '18-Jun-2026',
  subject: 'Re: FO Purifier No.1 — Spare Parts ETA',
  message: `Dear C/E Petrov / 2/E Chen,

Regarding your report on FO Purifier No.1 disc stack deterioration:

1. Replacement disc stack set (AL-MAPX-001) has been ordered from Alfa Laval Singapore.
2. ETA: Shanghai port call (21-Jun-2026). Agent will arrange delivery.
3. Please ensure FO Purifier No.2 capacity is sufficient for current consumption.
4. If vibration on No.1 worsens, do not operate — safety first.

Best regards,
Mr. Nakamura
Technical Superintendent`,
};
