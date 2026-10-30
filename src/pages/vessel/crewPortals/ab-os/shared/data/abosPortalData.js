export const ABOS_USER = {
  name: 'AB Lee, Jun-seo',
  displayName: 'AB Lee',
  rank: 'Able Seaman (AB)',
  employeeId: 'EMP-KOR-2020-0456',
  nationality: 'Korean',
  bosun: 'Bosun Kim, Dong-hyun',
  reportDate: '2026-06-19',
};

export const DASHBOARD_KPIS = [
  { color: 'amber', title: 'Tasks Today', value: '3', subtitle: 'Assigned by Bosun' },
  { color: 'green', title: 'Completed', value: '1', subtitle: 'Deck rounds done' },
  { color: 'blue', title: 'Watch / Duty', value: 'Day Work', subtitle: '0600 — 1800' },
  { color: 'teal', title: 'Weather', value: 'BF 4', subtitle: 'NE 15 kt — all work OK' },
];

export const TODAY_TASKS = [
  {
    id: 1,
    time: '0800-1000',
    task: 'Railing corrosion repair — grinding & prep',
    location: 'Main Deck S/B 12-14',
    with: 'AB Tanaka',
    ppe: 'Helmet, harness, gloves',
    status: 'warning',
    statusLabel: 'In Progress',
  },
  {
    id: 2,
    time: '1000-1200',
    task: 'Lifeboat No.1 — weekly inspection',
    location: 'Boat Deck',
    with: 'OS Chen',
    ppe: 'Helmet, gloves',
    status: 'info',
    statusLabel: 'Upcoming',
  },
  {
    id: 3,
    time: '1300-1500',
    task: 'Mooring equipment check — fwd winch',
    location: 'Forecastle',
    with: 'Solo',
    ppe: 'Gloves, safety shoes',
    status: 'info',
    statusLabel: 'Upcoming',
  },
];

export const MY_TASKS = [
  {
    id: 1,
    time: '0800-1000',
    task: 'Railing corrosion repair — grinding, cleaning, primer application',
    location: 'Main Deck S/B Sections 12-14',
    with: 'AB Tanaka Yuki',
    ppe: 'Safety helmet, safety harness, work gloves, goggles',
    permit: 'PTW-D-2026-019 (Hot Work)',
    status: 'warning',
    statusLabel: 'In Progress',
  },
  {
    id: 2,
    time: '1000-1200',
    task: 'Lifeboat No.1 weekly inspection — checklist items, engine run, provisions check',
    location: 'Boat Deck',
    with: 'OS Chen Xiao',
    ppe: 'Safety helmet, work gloves',
    permit: '—',
    status: 'info',
    statusLabel: 'Upcoming',
  },
  {
    id: 3,
    time: '1300-1500',
    task: 'Mooring equipment check — fwd winch brake test, wire visual inspection',
    location: 'Forecastle',
    with: 'Solo',
    ppe: 'Work gloves, safety shoes',
    permit: '—',
    status: 'info',
    statusLabel: 'Upcoming',
  },
];

export const COMPLETED_TASKS = [
  { time: '0600-0700', task: 'Morning deck rounds — visual inspection fwd to aft', location: 'All Decks' },
  { time: '0700-0800', task: 'Toolbox talk attendance — Working Aloft Safety', location: 'Crew Mess' },
];

export const TASK_REPORT_OPTIONS = [
  'Railing corrosion repair — Main Deck S/B 12-14',
  'Lifeboat No.1 weekly inspection — Boat Deck',
  'Mooring equipment check — Forecastle fwd winch',
];

export const RECENT_TASK_REPORTS = [
  { date: '18-Jun-2026', task: 'Deck wash — Main Deck P/S', status: 'good', statusLabel: 'Completed', ack: 'Bosun ✓' },
  { date: '18-Jun-2026', task: 'Accommodation ladder painting — 2nd coat', status: 'good', statusLabel: 'Completed', ack: 'Bosun ✓' },
  { date: '17-Jun-2026', task: 'Chipping forecastle bollard No.2', status: 'good', statusLabel: 'Completed', ack: 'Bosun ✓' },
  { date: '17-Jun-2026', task: 'Wire rope lubrication — crane wire', status: 'good', statusLabel: 'Completed', ack: 'Bosun ✓' },
];

export const DEFICIENCY_LOCATIONS = [
  'Forecastle', 'Main Deck P/S', 'Main Deck S/B', 'Boat Deck', 'Poop Deck',
  'Accommodation', 'Paint Store', 'Bosun Store', 'Mooring Deck Fwd', 'Mooring Deck Aft',
];

export const PREVIOUS_DEFICIENCY_REPORTS = [
  { date: '16-Jun-2026', location: 'Paint Store', description: 'Vent fan noisy bearing', severity: 'warning', severityLabel: 'Medium', status: 'good', statusLabel: 'Fixed ✓' },
  { date: '12-Jun-2026', location: 'Main Deck P/S', description: 'Scupper blocked — debris', severity: 'info', severityLabel: 'Low', status: 'good', statusLabel: 'Fixed ✓' },
  { date: '08-Jun-2026', location: 'Forecastle', description: 'Fairlead roller seized', severity: 'warning', severityLabel: 'Medium', status: 'good', statusLabel: 'Fixed ✓' },
];

export const PREVIOUS_INCIDENT_REPORTS = [
  { date: '10-Jun-2026', type: 'info', typeLabel: 'Near Miss', description: 'Unsecured paint drum rolled during swell — caught before hitting anyone', status: 'good', statusLabel: 'Closed ✓' },
];

export const CERTIFICATES = [
  { name: 'Able Seaman Certificate', number: 'KOR-AB-2020-6614', issued: '15-May-2020', expires: '—', authority: 'KMA, Korea', status: 'good', statusLabel: 'No Expiry' },
  { name: 'STCW Basic Safety Training', number: 'BST-2022-9920', issued: '10-Feb-2022', expires: '10-Feb-2027', authority: 'KMA, Korea', status: 'good', statusLabel: 'Valid' },
  { name: 'Proficiency in Survival Craft', number: 'PSC-2022-4412', issued: '25-Feb-2022', expires: '25-Feb-2027', authority: 'KMA, Korea', status: 'good', statusLabel: 'Valid' },
  { name: 'Advanced Fire Fighting', number: 'AFF-2022-5523', issued: '15-Mar-2022', expires: '15-Mar-2027', authority: 'KMA, Korea', status: 'good', statusLabel: 'Valid' },
  { name: 'Medical First Aid', number: 'MFA-2022-6634', issued: '01-Apr-2022', expires: '01-Apr-2027', authority: 'KMA, Korea', status: 'good', statusLabel: 'Valid' },
  { name: 'Security Awareness (ISPS)', number: 'ISPS-2022-7745', issued: '15-Apr-2022', expires: '15-Apr-2027', authority: 'KMA, Korea', status: 'good', statusLabel: 'Valid' },
  { name: 'Panama Endorsement', number: 'PAN-R-2024-8812', issued: '15-Jun-2024', expires: '15-Jun-2029', authority: 'Panama Maritime Auth', status: 'good', statusLabel: 'Valid' },
];

export const ABOS_PROFILE_CERTIFICATES = CERTIFICATES.map(({ name, number, issued, expires, statusLabel }) => ({
  name,
  number,
  issued,
  expiry: expires,
  status: statusLabel || 'Valid',
}));

export const EMERGENCY_KPIS = [
  { color: 'red', title: 'Fire', icon: 'fa-solid fa-fire', subtitle: 'Fire team — hose No.1' },
  { color: 'amber', title: 'Abandon Ship', icon: 'fa-solid fa-life-ring', subtitle: 'Lifeboat No.1 — crew' },
  { color: 'blue', title: 'Man Overboard', icon: 'fa-solid fa-person-falling', subtitle: 'Rescue boat crew' },
];

export const EMERGENCY_DUTIES = [
  { emergency: 'Fire — Deck', station: 'Fire Station 1', duty: 'Hose team No.1 — deploy and operate fire hose under Bosun direction', equipment: 'Lifejacket, helmet, gloves' },
  { emergency: 'Abandon Ship', station: 'Lifeboat No.1', duty: 'Assist Bosun with davit operation, embark as directed', equipment: 'Lifejacket, immersion suit' },
  { emergency: 'Man Overboard', station: 'Rescue Boat', duty: 'Rescue boat crew — assist with launching and recovery', equipment: 'Lifejacket, lifeline' },
  { emergency: 'Flooding', station: 'Forward Spaces', duty: 'Assist Bosun — portable pump, damage control, sounding', equipment: 'Lifejacket, torch' },
  { emergency: 'Grounding', station: 'Forecastle', duty: 'Stand by anchors, assist with sounding', equipment: 'Lifejacket, communication' },
];

export const EMERGENCY_CONTACTS = [
  { contact: 'Bridge (OOW)', reach: 'CH 1 / Phone 101' },
  { contact: 'Bosun — Kim, Dong-hyun', reach: 'Phone 401 / Radio CH 6' },
  { contact: 'C/O — Chief Officer', reach: 'Phone 301 / Cabin 2-01' },
  { contact: 'Master — Capt. Anderson', reach: 'Phone 100 / Cabin 1-01' },
];

export const AI_ALERTS = [
  { time: '19-Jun 07:00', level: 'warning', levelLabel: 'Warning', message: 'Railing repair S/B 12-14:', detail: 'Heavy corrosion area — wear safety harness at all times. Keep work area barricaded. Report any structural weakness to Bosun immediately.' },
  { time: '19-Jun 06:30', level: 'info', levelLabel: 'Reminder', message: 'Toolbox Talk at 0800:', detail: 'Working Aloft Safety — attendance mandatory before starting railing repair work.' },
  { time: '18-Jun 16:00', level: 'info', levelLabel: 'Info', message: 'Weather update:', detail: 'Conditions stable BF 4 through tomorrow. All planned deck work can proceed.' },
  { time: '17-Jun 08:00', level: 'info', levelLabel: 'Info', message: 'Shanghai arrival 21-Jun:', detail: 'Mooring stations will be assigned. Check mooring gloves and hard hat.' },
];

export const NOTIFICATION_SETTINGS = [
  'Task assignments from Bosun',
  'Safety alerts',
  'Weather warnings',
  'Drill reminders',
  'Certificate expiry (90 days)',
];
