export const OW_USER = {
  name: 'Kumar, Rajesh',
  rank: 'Oiler',
  employeeId: 'EMP-IND-2019-0789',
  nationality: 'Indian',
  reportDate: '2026-06-19',
  thirdEngineer: '3/E — Raj, Vikram',
  secondEngineer: '2/E — Chen Wei',
  chiefEngineer: 'C/E — Mr. Petrov',
};

export const DASHBOARD_KPIS = [
  { color: 'blue', title: 'Tasks Today', value: '4', subtitle: 'Assigned by 3/E Raj, Vikram' },
  { color: 'green', title: 'Completed', value: '1', subtitle: 'Morning rounds done' },
  { color: 'amber', title: 'Watch', value: '0800-1200', subtitle: 'Engine room watch-keeping' },
  { color: 'teal', title: 'Next Port', value: 'Shanghai', subtitle: 'ETA 21-Jun-2026' },
];

export const DASHBOARD_TASKS = [
  { id: 1, task: 'Engine room morning rounds — check all running machinery, log readings', assignedBy: '3/E Raj', time: '0800', ppe: 'Boiler suit, ear protection, safety boots', status: 'good', statusLabel: 'Done' },
  { id: 2, task: 'Grease stern tube bearing — apply grease gun per schedule', assignedBy: '3/E Raj', time: '0900', ppe: 'Boiler suit, gloves, safety glasses', status: 'warning', statusLabel: 'In Progress' },
  { id: 3, task: 'Clean purifier room bilge — pump out and wipe down', assignedBy: '2/E Chen Wei', time: '1030', ppe: 'Boiler suit, rubber gloves, safety boots', status: 'info', statusLabel: 'Pending' },
  { id: 4, task: 'Assist 3/E — fuel oil transfer from No.3 to settling tank', assignedBy: '3/E Raj', time: '1400', ppe: 'Boiler suit, gloves, safety glasses', status: 'info', statusLabel: 'Pending' },
];

export const PMS_JOBS = [
  { jobId: 'PMS-E-1204', equipment: 'Stern Tube Bearing', task: 'Grease bearing — 10 pumps each side', interval: 'Weekly', due: '19-Jun', assignedBy: '3/E Raj', status: 'warning', statusLabel: 'Due Today' },
  { jobId: 'PMS-E-1198', equipment: 'Main Engine', task: 'Clean LO sump strainer', interval: 'Monthly', due: '22-Jun', assignedBy: '3/E Raj', status: 'info', statusLabel: 'Upcoming' },
  { jobId: 'PMS-E-1195', equipment: 'Aux Engine #1', task: 'Check/top up coolant expansion tank', interval: 'Weekly', due: '23-Jun', assignedBy: '2/E Chen Wei', status: 'info', statusLabel: 'Upcoming' },
  { jobId: 'PMS-E-1190', equipment: 'Bilge System', task: 'Test bilge high-level alarm', interval: 'Monthly', due: '25-Jun', assignedBy: '3/E Raj', status: 'info', statusLabel: 'Upcoming' },
  { jobId: 'PMS-E-1185', equipment: 'Emergency Generator', task: 'Run weekly test — record load and runtime', interval: 'Weekly', due: '26-Jun', assignedBy: '3/E Raj', status: 'info', statusLabel: 'Upcoming' },
];

export const PMS_JOB_OPTIONS = [
  'PMS-E-1204 — Grease stern tube bearing (Due 19-Jun)',
  'PMS-E-1198 — Clean LO sump strainer (Due 22-Jun)',
  'PMS-E-1195 — Check coolant expansion tank (Due 23-Jun)',
];

export const ACTIVE_TASKS = [
  { title: 'Grease stern tube bearing', detail: 'Apply grease gun — 10 pumps each side per schedule card', assignedBy: '3/E Raj', location: 'Shaft tunnel', ppe: 'Boiler suit, gloves, safety glasses', permit: 'No', workingWith: 'Solo', status: 'warning', statusLabel: 'In Progress' },
  { title: 'Clean purifier room bilge', detail: 'Pump out bilge water, wipe down, check for oil traces', assignedBy: '2/E Chen Wei', location: 'Purifier Room', ppe: 'Boiler suit, rubber gloves, boots', permit: 'No', workingWith: 'Solo', status: 'info', statusLabel: 'Pending' },
  { title: 'Assist fuel oil transfer', detail: 'Open/close valves as directed by 3/E. Monitor tank levels.', assignedBy: '3/E Raj', location: 'Engine Room — Fuel system', ppe: 'Boiler suit, gloves, safety glasses', permit: 'No', workingWith: 'With 3/E Raj', status: 'info', statusLabel: 'Pending' },
];

export const COMPLETED_TASKS_TODAY = [
  { task: 'Engine room morning rounds — all readings normal, logged on round sheet', completed: '0830', reportedTo: '3/E Raj' },
];

export const TASK_REPORT_OPTIONS = [
  'Grease stern tube bearing (assigned by 3/E Raj)',
  'Clean purifier room bilge (assigned by 2/E Chen Wei)',
  'Assist fuel oil transfer (assigned by 3/E Raj)',
];

export const RECENT_TASK_REPORTS = [
  { date: '19-Jun 0830', task: 'Engine room morning rounds', reportedTo: '3/E Raj', condition: 'good', conditionLabel: 'Good', status: 'good', statusLabel: 'Acknowledged' },
  { date: '18-Jun 1600', task: 'Clean E/R floor plates — aft section', reportedTo: '3/E Raj', condition: 'good', conditionLabel: 'Good', status: 'good', statusLabel: 'Acknowledged' },
  { date: '18-Jun 1100', task: 'Bilge pumping — engine room bilge well', reportedTo: '2/E Chen Wei', condition: 'good', conditionLabel: 'Good', status: 'good', statusLabel: 'Acknowledged' },
  { date: '18-Jun 0830', task: 'Engine room morning rounds', reportedTo: '3/E Raj', condition: 'good', conditionLabel: 'Good', status: 'good', statusLabel: 'Acknowledged' },
  { date: '17-Jun 1500', task: 'Grease aux engine turnings gear', reportedTo: '3/E Raj', condition: 'warning', conditionLabel: 'Needs attention', status: 'good', statusLabel: 'Acknowledged' },
];

export const LATEST_ROUND_READINGS = [
  { equipment: 'Main Engine', parameter: 'Exhaust temp (avg)', reading: '385°C', normalRange: '350-420°C', status: 'good', statusLabel: 'Normal' },
  { equipment: 'Main Engine', parameter: 'LO pressure', reading: '4.2 bar', normalRange: '3.5-5.0 bar', status: 'good', statusLabel: 'Normal' },
  { equipment: 'Main Engine', parameter: 'Coolant temp', reading: '78°C', normalRange: '70-85°C', status: 'good', statusLabel: 'Normal' },
  { equipment: 'Aux Engine #1', parameter: 'Load', reading: '380 kW', normalRange: '200-500 kW', status: 'good', statusLabel: 'Normal' },
  { equipment: 'Aux Engine #1', parameter: 'Exhaust temp', reading: '340°C', normalRange: '300-400°C', status: 'good', statusLabel: 'Normal' },
  { equipment: 'Boiler', parameter: 'Steam pressure', reading: '6.5 bar', normalRange: '6.0-7.0 bar', status: 'good', statusLabel: 'Normal' },
  { equipment: 'FO Purifier', parameter: 'Running', reading: 'Yes', normalRange: '—', status: 'good', statusLabel: 'OK' },
  { equipment: 'Steering Gear', parameter: 'Oil level', reading: 'Sight glass OK', normalRange: 'Between marks', status: 'good', statusLabel: 'Normal' },
  { equipment: 'Bilge Well', parameter: 'Level', reading: 'Low', normalRange: 'Below alarm', status: 'good', statusLabel: 'Normal' },
  { equipment: 'E/R Temp', parameter: 'Ambient', reading: '42°C', normalRange: '35-45°C', status: 'good', statusLabel: 'Normal' },
];

export const DEFICIENCY_REPORTS = [
  { id: 'DEF-E-045', date: '17-Jun', location: 'Shaft Tunnel', description: 'Minor oil leak at stern tube seal — dripping slowly', reportedTo: '2/E Chen Wei', status: 'warning', statusLabel: 'Under Review' },
  { id: 'DEF-E-044', date: '14-Jun', location: 'Engine Room', description: 'Floor plate loose — section near purifier room entrance', reportedTo: '3/E Raj', status: 'good', statusLabel: 'Fixed' },
  { id: 'DEF-E-043', date: '10-Jun', location: 'Workshop', description: 'Bench grinder guard cracked — needs replacement', reportedTo: '3/E Raj', status: 'good', statusLabel: 'Fixed' },
];

export const INCIDENT_REPORTS = [
  { id: 'INC-E-014', date: '15-Jun', type: 'warning', typeLabel: 'Near Miss', description: 'Slipped on oily floor plate near purifier — grabbed handrail, no fall', injury: 'None', status: 'good', statusLabel: 'Closed' },
  { id: 'INC-E-013', date: '02-Jun', type: 'warning', typeLabel: 'Near Miss', description: 'Hot steam leak from auxiliary line — detected during rounds, reported to 3/E', injury: 'None', status: 'good', statusLabel: 'Closed' },
];

export const CERTIFICATES = [
  { name: 'Engine Rating Certificate', number: 'IND-ER-2019-4521', issued: '15-Jun-2019', expires: '—', authority: 'DG Shipping, India', status: 'good', statusLabel: 'No Expiry' },
  { name: 'STCW Basic Safety Training', number: 'BST-IND-2021-7712', issued: '10-Feb-2021', expires: '10-Feb-2026', authority: 'DG Shipping, India', status: 'good', statusLabel: 'Valid' },
  { name: 'Proficiency in Survival Craft', number: 'PSC-IND-2021-8823', issued: '25-Feb-2021', expires: '25-Feb-2026', authority: 'DG Shipping, India', status: 'good', statusLabel: 'Valid' },
  { name: 'Advanced Fire Fighting', number: 'AFF-IND-2021-9934', issued: '15-Mar-2021', expires: '15-Mar-2026', authority: 'DG Shipping, India', status: 'warning', statusLabel: 'Expiring Soon' },
  { name: 'Medical First Aid', number: 'MFA-IND-2021-1045', issued: '01-Apr-2021', expires: '01-Apr-2026', authority: 'DG Shipping, India', status: 'good', statusLabel: 'Valid' },
  { name: 'Security Awareness (ISPS)', number: 'ISPS-IND-2021-1156', issued: '15-Apr-2021', expires: '15-Apr-2026', authority: 'DG Shipping, India', status: 'good', statusLabel: 'Valid' },
  { name: 'Panama Endorsement', number: 'PAN-R-2024-2267', issued: '01-Aug-2024', expires: '01-Aug-2029', authority: 'Panama Maritime Auth', status: 'good', statusLabel: 'Valid' },
];

export const EMERGENCY_KPIS = [
  { color: 'red', title: 'Fire — E/R', icon: 'fa-solid fa-fire', subtitle: 'Evacuate, report to fire station' },
  { color: 'amber', title: 'Abandon Ship', icon: 'fa-solid fa-life-ring', subtitle: 'Lifeboat No.2 — crew' },
  { color: 'blue', title: 'Man Overboard', icon: 'fa-solid fa-person-falling', subtitle: 'Muster station — headcount' },
];

export const EMERGENCY_DUTIES = [
  { emergency: 'Fire — Engine Room', station: 'E/R Emergency Exit', duty: 'EVACUATE immediately via nearest escape route. Report to fire station on deck. Stand by for boundary cooling.', firstAction: 'Stop work, close watertight door if safe, evacuate UP' },
  { emergency: 'Fire — Elsewhere', station: 'Fire Station 2', duty: 'Stand by as fire team support. Assist with hose handling and boundary cooling.', firstAction: 'Report to muster station with lifejacket' },
  { emergency: 'Abandon Ship', station: 'Lifeboat No.2', duty: 'Proceed to lifeboat station. Assist with embarkation as directed by officer.', firstAction: 'Grab lifejacket, proceed to boat deck' },
  { emergency: 'Man Overboard', station: 'Muster Station', duty: 'Report for headcount. Stand by for further instructions.', firstAction: 'Report to muster station' },
  { emergency: 'Flooding — E/R', station: 'Engine Room', duty: 'Assist with bilge pumping, portable pumps. Close watertight doors as directed by C/E.', firstAction: 'Start bilge pump, report level to ECR' },
];

export const EMERGENCY_CONTACTS = [
  { contact: 'ECR (Engine Control Room)', reach: 'Phone 201 / Intercom' },
  { contact: '3/E — Raj, Vikram', reach: 'Phone 205 / Radio CH 5' },
  { contact: '2/E — Chen Wei', reach: 'Phone 203 / Cabin 2-06' },
  { contact: 'C/E — Mr. Petrov', reach: 'Phone 200 / Cabin 2-05' },
  { contact: 'Bridge (OOW)', reach: 'Phone 101 / CH 1' },
];

export const AI_ALERTS = [
  { time: '19-Jun 08:00', level: 'warning', levelLabel: 'Warning', message: 'PMS Job Due Today:', detail: 'Stern tube bearing greasing (PMS-E-1204). Complete and report to 3/E before end of watch.' },
  { time: '19-Jun 07:30', level: 'info', levelLabel: 'Reminder', message: 'Purifier room bilge cleaning:', detail: 'Assigned by 2/E. Use rubber gloves — check for oil traces in bilge water before pumping.' },
  { time: '18-Jun 16:00', level: 'info', levelLabel: 'Info', message: 'DEF-E-045 acknowledged:', detail: 'Stern tube seal leak — 2/E will inspect during Shanghai alongside. Continue monitoring and report any increase.' },
  { time: '18-Jun 08:00', level: 'warning', levelLabel: 'Warning', message: 'AFF certificate expiring:', detail: 'Advanced Fire Fighting expires 15-Mar-2026. Plan renewal at next crew change.' },
  { time: '17-Jun 12:00', level: 'info', levelLabel: 'Info', message: 'Shanghai arrival 21-Jun:', detail: 'E/R stores delivery expected. Assist with receiving and storage as directed by 3/E.' },
];

export const NOTIFICATION_SETTINGS = [
  'Task assignments from Engineers',
  'PMS job due reminders',
  'Safety alerts',
  'Certificate expiry (90 days)',
  'Emergency drill reminders',
];

export const WATCH_PERIODS = ['0800-1200', '1200-1600', '1600-2000', '2000-0000', '0000-0400', '0400-0800'];

export const DEFICIENCY_LOCATIONS = [
  'Engine Room — Main', 'Engine Room — Lower Platform', 'Shaft Tunnel', 'Purifier Room',
  'Workshop', 'Steering Gear Room', 'Boiler Room', 'Fuel Oil Tank Area', 'ECR (Engine Control Room)', 'E/R Store',
];

export const INCIDENT_LOCATIONS = [
  'Engine Room — Main', 'Engine Room — Lower Platform', 'Shaft Tunnel', 'Purifier Room',
  'Workshop', 'Steering Gear Room', 'Boiler Room', 'ECR',
];
