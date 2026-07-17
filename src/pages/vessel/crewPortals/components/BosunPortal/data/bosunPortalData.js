export const BOSUN_USER = {
  name: 'Kim, Dong-hyun',
  fullName: 'Bosun Kim, Dong-hyun',
  rank: 'Bosun (Boatswain)',
  employeeId: 'EMP-KOR-2018-0234',
  nationality: 'Korean',
  reportDate: '2026-06-19',
};

export const SUBMIT_TO_OPTIONS = ['C/O — Chief Officer', 'Master — Capt. Anderson'];

export const CREW_LOCATIONS = [
  'Forecastle', 'Main Deck P/S', 'Main Deck S/B', 'Boat Deck', 'Poop Deck', 'Paint Store', 'Bosun Store',
];

export const TIME_SLOTS = ['0600-0800', '0800-1000', '1000-1200', '1300-1500', '1500-1700'];

export const CREW_MEMBERS = [
  'AB Lee, Jun-seo', 'AB Tanaka Yuki', 'AB Santos Marco',
  'OS Park Hyun-woo', 'OS Kim Sang-min', 'OS Chen Xiao',
];

export const DASHBOARD_KPIS = [
  { color: 'amber', title: "Today's Tasks", value: '6', subtitle: '2 priority, 4 routine' },
  { color: 'green', title: 'Crew Available', value: '6/7', subtitle: '1 on medical leave' },
  { color: 'red', title: 'PMS Overdue', value: '3', subtitle: 'Launch TechDex PMS' },
  { color: 'blue', title: 'Active Permits', value: '2', subtitle: 'Working aloft, hot work' },
  { color: 'teal', title: 'Next Port', value: 'Shanghai', subtitle: 'ETA 21-Jun-2026' },
  { color: 'purple', title: 'Weather', value: 'BF 4', subtitle: 'NE 15 kt, moderate sea' },
];

export const DASHBOARD_TASKS = [
  { priority: 'danger', priorityLabel: 'Urgent', task: 'Railing corrosion repair S/B sections 12-14', location: 'Main Deck S/B', crew: 'AB Lee, AB Tanaka', status: 'warning', statusLabel: 'In Progress' },
  { priority: 'danger', priorityLabel: 'Urgent', task: 'Spring line fwd — inspect chafe at eye splice', location: 'Forecastle', crew: 'AB Santos', status: 'info', statusLabel: 'Planned' },
  { priority: 'warning', priorityLabel: 'Normal', task: 'Deck wash — main deck port side', location: 'Main Deck P/S', crew: 'OS Park, OS Kim', status: 'info', statusLabel: 'Planned' },
  { priority: 'warning', priorityLabel: 'Normal', task: 'Lifeboat No.1 — weekly inspection', location: 'Boat Deck', crew: 'AB Lee, OS Chen', status: 'info', statusLabel: 'Planned' },
  { priority: '', priorityLabel: 'Routine', task: 'Chipping & painting — bollard No.3 fwd', location: 'Forecastle', crew: 'OS Chen', status: 'info', statusLabel: 'Planned' },
  { priority: '', priorityLabel: 'Routine', task: 'Toolbox talk — working aloft safety', location: 'Crew Mess', crew: 'All Deck', status: 'good', statusLabel: '0800' },
];

export const PMS_KPIS = [
  { color: 'red', title: 'Overdue', value: '3', subtitle: 'Requires immediate action' },
  { color: 'amber', title: 'Due This Week', value: '4', subtitle: 'Plan and schedule' },
  { color: 'green', title: 'Completed (MTD)', value: '14', subtitle: 'On track for month' },
  { color: 'blue', title: 'Total Active Jobs', value: '31', subtitle: 'Deck equipment & safety' },
];

export const PMS_JOBS = [
  { jobId: 'PMS-DK-0301', category: 'Deck Maint.', task: 'Main deck steel renewal survey — S/B sections 12-14', interval: 'As Required', dueDate: '17-Jun-2026', status: 'danger', statusLabel: 'Overdue', actionStyle: 'primary' },
  { jobId: 'PMS-DK-0302', category: 'Mooring', task: 'Mooring wire No.3 — end-for-end / renew', interval: '30 months', dueDate: '18-Jun-2026', status: 'danger', statusLabel: 'Overdue', actionStyle: 'primary' },
  { jobId: 'PMS-DK-0303', category: 'LSA', task: 'Lifeboat No.1 — monthly inspection (SOLAS)', interval: 'Monthly', dueDate: '18-Jun-2026', status: 'danger', statusLabel: 'Overdue', actionStyle: 'primary' },
  { jobId: 'PMS-DK-0304', category: 'FFA', task: 'Fire extinguisher inspection — accommodation deck', interval: 'Monthly', dueDate: '19-Jun-2026', status: 'warning', statusLabel: 'Due Today', actionStyle: 'outline' },
  { jobId: 'PMS-DK-0305', category: 'Rigging', task: 'Crane wire rope inspection — broken wire count', interval: 'Monthly', dueDate: '19-Jun-2026', status: 'warning', statusLabel: 'Due Today', actionStyle: 'outline' },
  { jobId: 'PMS-DK-0306', category: 'Deck Maint.', task: 'Forecastle deck — chipping, priming, painting', interval: '6 Months', dueDate: '22-Jun-2026', status: 'info', statusLabel: 'Upcoming', actionStyle: 'outline' },
  { jobId: 'PMS-DK-0307', category: 'Stores', task: 'Paint store inventory check & requisition', interval: 'Monthly', dueDate: '22-Jun-2026', status: 'info', statusLabel: 'Upcoming', actionStyle: 'outline' },
  { jobId: 'PMS-DK-0308', category: 'LSA', task: 'Life raft hydrostatic release — visual check', interval: 'Monthly', dueDate: '25-Jun-2026', status: 'info', statusLabel: 'Upcoming', actionStyle: 'outline' },
  { jobId: 'PMS-DK-0309', category: 'FFA', task: 'Fire hose pressure test — all stations', interval: 'Quarterly', dueDate: '28-Jun-2026', status: 'info', statusLabel: 'Upcoming', actionStyle: 'outline' },
  { jobId: 'PMS-DK-0310', category: 'Drills', task: 'Abandon ship drill — quarterly SOLAS requirement', interval: 'Monthly', dueDate: '12-Jul-2026', status: 'info', statusLabel: 'Upcoming', actionStyle: 'outline' },
];

export const WORK_PLAN_SCHEDULE = [
  { time: '0600-0700', task: 'Deck rounds — inspection fwd to aft', location: 'All Decks', crewAssigned: 'Bosun', equipment: 'Torch, notebook', status: 'good', statusLabel: 'Done' },
  { time: '0700-0800', task: 'Toolbox talk — working aloft safety', location: 'Crew Mess', crewAssigned: 'All Deck Crew', equipment: 'Safety briefing cards', status: 'good', statusLabel: 'Done' },
  { time: '0800-1000', task: 'Railing corrosion repair S/B 12-14', location: 'Main Deck S/B', crewAssigned: 'AB Lee, AB Tanaka', equipment: 'Grinder, welder, PPE', status: 'warning', statusLabel: 'In Progress' },
  { time: '0800-1000', task: 'Spring line inspection — eye splice', location: 'Forecastle', crewAssigned: 'AB Santos', equipment: 'Mooring line chart', status: 'info', statusLabel: 'Planned' },
  { time: '0800-1200', task: 'Deck wash — main deck port side', location: 'Main Deck P/S', crewAssigned: 'OS Park, OS Kim', equipment: 'Hose, squeegee', status: 'info', statusLabel: 'Planned' },
  { time: '1000-1200', task: 'Lifeboat No.1 weekly inspection', location: 'Boat Deck', crewAssigned: 'AB Lee, OS Chen', equipment: 'Checklist, tools', status: 'info', statusLabel: 'Planned' },
  { time: '1300-1500', task: 'Chipping & painting — bollard No.3 fwd', location: 'Forecastle', crewAssigned: 'OS Chen, OS Park', equipment: 'Needle gun, primer, paint', status: 'info', statusLabel: 'Planned' },
  { time: '1500-1700', task: 'Stores preparation — Shanghai arrival', location: 'Paint Store', crewAssigned: 'AB Santos, OS Kim', equipment: 'Requisition forms', status: 'info', statusLabel: 'Planned' },
];

export const CREW_ROSTER = [
  { name: 'Lee, Jun-seo', rank: 'AB', todaysAssignment: 'Railing repair S/B 12-14 then Lifeboat insp', status: 'good', statusLabel: 'On Duty', ppe: 'Helmet, harness, gloves' },
  { name: 'Tanaka, Yuki', rank: 'AB', todaysAssignment: 'Railing repair S/B 12-14 (welder assist)', status: 'good', statusLabel: 'On Duty', ppe: 'Welding mask, gloves, apron' },
  { name: 'Santos, Marco', rank: 'AB', todaysAssignment: 'Spring line inspection then stores prep', status: 'good', statusLabel: 'On Duty', ppe: 'Gloves, safety shoes' },
  { name: 'Park, Hyun-woo', rank: 'OS', todaysAssignment: 'Deck wash P/S then chipping bollard No.3', status: 'good', statusLabel: 'On Duty', ppe: 'Helmet, goggles, gloves' },
  { name: 'Kim, Sang-min', rank: 'OS', todaysAssignment: 'Deck wash P/S then stores prep', status: 'good', statusLabel: 'On Duty', ppe: 'Gloves, safety shoes' },
  { name: 'Chen, Xiao', rank: 'OS', todaysAssignment: 'Lifeboat insp then chipping bollard No.3', status: 'good', statusLabel: 'On Duty', ppe: 'Helmet, gloves' },
  { name: 'Gonzalez, Carlos', rank: 'AB', todaysAssignment: '—', status: 'danger', statusLabel: 'Medical Leave', ppe: '—', disabled: true },
];

export const TOOLBOX_TALKS = [
  { date: '19-Jun-2026', topic: 'Working Aloft — Harness & Lifeline', duration: '15 min', attendees: '7/7', status: 'good', statusLabel: 'Completed' },
  { date: '18-Jun-2026', topic: 'Mooring Safety — Snap-Back Zones', duration: '20 min', attendees: '6/7', status: 'good', statusLabel: 'Completed' },
  { date: '17-Jun-2026', topic: 'Heat Stress Prevention', duration: '10 min', attendees: '7/7', status: 'good', statusLabel: 'Completed' },
  { date: '16-Jun-2026', topic: 'Enclosed Space Entry — Awareness', duration: '15 min', attendees: '6/7', status: 'good', statusLabel: 'Completed' },
];

export const TOOLBOX_ATTENDANCE = [
  { name: 'Bosun Kim, Dong-hyun', present: true },
  { name: 'AB Lee, Jun-seo', present: true },
  { name: 'AB Tanaka Yuki', present: true },
  { name: 'AB Santos Marco', present: true },
  { name: 'OS Park Hyun-woo', present: true },
  { name: 'OS Kim Sang-min', present: true },
  { name: 'OS Chen Xiao', present: true },
  { name: 'AB Gonzalez, Carlos (Medical Leave)', present: false },
];

export const WEATHER_KPIS = [
  { color: 'blue', title: 'Wind', value: 'NE 15 kt', subtitle: 'Beaufort Force 4' },
  { color: 'teal', title: 'Sea State', value: 'Moderate', subtitle: 'Wave height 1.5m' },
  { color: 'amber', title: 'Swell', value: '1.5m NE', subtitle: 'Period 8 sec' },
  { color: 'green', title: 'Visibility', value: 'Good', subtitle: '> 10 nm' },
];

export const BEAUFORT_RESTRICTIONS = [
  { bf: 'BF 0-3', bfStatus: 'good', wind: '0-10 kt', seaState: 'Calm / Slight', deckWork: 'good', deckWorkLabel: 'All Permitted', aloft: 'good', aloftLabel: 'Permitted', staging: 'good', stagingLabel: 'Permitted' },
  { bf: 'BF 4', bfStatus: 'warning', wind: '11-16 kt', seaState: 'Moderate', deckWork: 'good', deckWorkLabel: 'All Permitted', aloft: 'warning', aloftLabel: 'With Caution', staging: 'warning', stagingLabel: 'C/O Approval', highlight: true },
  { bf: 'BF 5', bfStatus: 'warning', wind: '17-21 kt', seaState: 'Rough', deckWork: 'warning', deckWorkLabel: 'Essential Only', aloft: 'danger', aloftLabel: 'Suspended', staging: 'danger', stagingLabel: 'Suspended' },
  { bf: 'BF 6+', bfStatus: 'danger', wind: '22+ kt', seaState: 'Very Rough', deckWork: 'danger', deckWorkLabel: 'Suspended', aloft: 'danger', aloftLabel: 'Suspended', staging: 'danger', stagingLabel: 'Suspended' },
];

export const WEATHER_FORECAST = [
  { dateTime: '19-Jun PM', wind: 'NE 15 kt (BF 4)', sea: 'Moderate', swell: '1.5m NE', visibility: 'Good', notes: 'Conditions stable' },
  { dateTime: '20-Jun AM', wind: 'NE 12 kt (BF 4)', sea: 'Slight-Moderate', swell: '1.0m NE', visibility: 'Good', notes: 'Easing slightly' },
  { dateTime: '20-Jun PM', wind: 'E 10 kt (BF 3)', sea: 'Slight', swell: '0.8m E', visibility: 'Good', notes: 'Favorable for deck work' },
  { dateTime: '21-Jun AM', wind: 'E 8 kt (BF 3)', sea: 'Slight', swell: '0.5m E', visibility: 'Moderate — Fog', notes: 'Shanghai approach — fog possible' },
];

export const ACTIVE_PERMITS = [
  { ptwNo: 'PTW-D-2026-018', type: 'Working Aloft', workDescription: 'Lifeboat davit greasing — Boat Deck', location: 'Boat Deck', validUntil: '19-Jun 1700', status: 'good', statusLabel: 'Active' },
  { ptwNo: 'PTW-D-2026-019', type: 'Hot Work', workDescription: 'Railing welding repair — S/B sections 12-14', location: 'Main Deck S/B', validUntil: '19-Jun 1700', status: 'good', statusLabel: 'Active' },
];

export const CLOSED_PERMITS = [
  { ptwNo: 'PTW-D-2026-017', type: 'Working Aloft', workDescription: 'Accommodation ladder painting', closed: '18-Jun 1630', acknowledgedBy: 'C/O' },
  { ptwNo: 'PTW-D-2026-016', type: 'Cold Work', workDescription: 'Anchor chain locker inspection', closed: '17-Jun 1500', acknowledgedBy: 'C/O' },
  { ptwNo: 'PTW-D-2026-015', type: 'Hot Work', workDescription: 'Pipe clamp welding — forecastle drain', closed: '16-Jun 1700', acknowledgedBy: 'C/O' },
];

export const PTW_CLOSE_CHECKLIST = [
  'All work completed as described in permit',
  'Work area cleaned and secured',
  'All equipment/tools returned and accounted for',
  'Safety barriers / signs removed',
  'Fire watch maintained for required period (hot work)',
  'All crew accounted for and clear of work area',
  'No outstanding hazards or abnormal conditions',
];

export const RISK_ASSESSMENTS = [
  { raNo: 'RA-D-2026-031', activity: 'Working aloft — lifeboat davit greasing', riskLevel: 'danger', riskLabel: 'High', date: '19-Jun-2026', status: 'good', statusLabel: 'Active' },
  { raNo: 'RA-D-2026-032', activity: 'Hot work — railing welding repair', riskLevel: 'danger', riskLabel: 'High', date: '19-Jun-2026', status: 'good', statusLabel: 'Active' },
  { raNo: 'RA-D-2026-030', activity: 'Mooring operation — Shanghai arrival', riskLevel: 'warning', riskLabel: 'Medium', date: '18-Jun-2026', status: 'info', statusLabel: 'Preparing' },
];

export const RA_CLOSE_CHECKLIST = [
  'All identified hazards were controlled',
  'No incidents occurred during activity',
  'Control measures were effective',
  'Work area restored to safe condition',
  'Lessons learned documented',
];

export const OPEN_DEFICIENCIES = [
  { defNo: 'DEF-D-041', area: 'Main Deck S/B', description: 'Heavy railing corrosion sections 12-14 — structural concern', severity: 'danger', severityLabel: 'Critical', reported: '15-Jun-2026', status: 'warning', statusLabel: 'In Progress' },
  { defNo: 'DEF-D-042', area: 'Forecastle', description: 'Spring line fwd — chafe wear at eye splice', severity: 'warning', severityLabel: 'Medium', reported: '17-Jun-2026', status: 'info', statusLabel: 'Open' },
  { defNo: 'DEF-D-043', area: 'Boat Deck', description: 'Lifeboat No.1 davit grease nipple — blocked', severity: 'info', severityLabel: 'Low', reported: '18-Jun-2026', status: 'info', statusLabel: 'Open' },
  { defNo: 'DEF-D-044', area: 'Fire Station 2', description: 'Hydrant valve — stiff to operate, needs greasing', severity: 'warning', severityLabel: 'Medium', reported: '18-Jun-2026', status: 'info', statusLabel: 'Open' },
];

export const CLOSED_DEFICIENCIES = [
  { defNo: 'DEF-D-040', area: 'Poop Deck', description: 'Fairlead roller — seized, greased and freed', closed: '14-Jun-2026', acknowledged: 'C/O' },
  { defNo: 'DEF-D-039', area: 'Paint Store', description: 'Ventilation fan — noisy bearing, replaced', closed: '12-Jun-2026', acknowledged: 'C/O' },
  { defNo: 'DEF-D-038', area: 'Main Deck P/S', description: 'Scupper blocked — cleared debris', closed: '10-Jun-2026', acknowledged: 'C/O' },
];

export const DEF_CLOSE_CHECKLIST = [
  'Deficiency fully rectified',
  'Repair quality verified',
  'Equipment tested and operational',
  'Work area cleaned and secured',
  'Before/after photo evidence attached',
];

export const RECENT_INCIDENTS = [
  { incNo: 'INC-D-008', date: '16-Jun-2026', type: 'Near Miss', description: 'Unsecured paint drum rolled during swell — no injury', severity: 'warning', severityLabel: 'Medium', status: 'good', statusLabel: 'Closed' },
  { incNo: 'INC-D-007', date: '10-Jun-2026', type: 'Minor Injury', description: 'OS minor hand abrasion during chipping — first aid applied', severity: 'info', severityLabel: 'Low', status: 'good', statusLabel: 'Closed' },
];

export const INC_CLOSE_CHECKLIST = [
  'Root cause identified and documented',
  'Corrective action implemented',
  'Preventive measures established',
  'Affected crew briefed on lessons learned',
  'Supporting evidence attached',
];

export const CERTIFICATES = [
  { name: 'Able Seaman Certificate', number: 'KOR-AB-2018-5542', issued: '20-Mar-2018', expires: '—', authority: 'KMA, Korea', status: 'good', statusLabel: 'No Expiry' },
  { name: 'STCW Basic Safety Training', number: 'BST-2022-8810', issued: '15-Jan-2022', expires: '15-Jan-2027', authority: 'KMA, Korea', status: 'good', statusLabel: 'Valid' },
  { name: 'Proficiency in Survival Craft', number: 'PSC-2022-3301', issued: '20-Feb-2022', expires: '20-Feb-2027', authority: 'KMA, Korea', status: 'good', statusLabel: 'Valid' },
  { name: 'Advanced Fire Fighting', number: 'AFF-2022-4410', issued: '10-Mar-2022', expires: '10-Mar-2027', authority: 'KMA, Korea', status: 'good', statusLabel: 'Valid' },
  { name: 'Medical First Aid', number: 'MFA-2022-5520', issued: '25-Mar-2022', expires: '25-Mar-2027', authority: 'KMA, Korea', status: 'good', statusLabel: 'Valid' },
  { name: 'Security Awareness (ISPS)', number: 'ISPS-2022-6630', issued: '05-Apr-2022', expires: '05-Apr-2027', authority: 'KMA, Korea', status: 'good', statusLabel: 'Valid' },
  { name: 'Panama Endorsement', number: 'PAN-R-2024-7701', issued: '01-May-2024', expires: '01-May-2029', authority: 'Panama Maritime Auth', status: 'good', statusLabel: 'Valid' },
];

export const BOSUN_PROFILE_CERTIFICATES = CERTIFICATES.map(({ name, number, issued, expires, statusLabel }) => ({
  name,
  number,
  issued,
  expiry: expires,
  status: statusLabel || 'Valid',
}));

export const EMERGENCY_KPIS = [
  { color: 'red', title: 'Fire — Deck', icon: 'fa-solid fa-fire', subtitle: 'Fire team, hose deployment, boundary cooling' },
  { color: 'amber', title: 'Abandon Ship', icon: 'fa-solid fa-life-ring', subtitle: 'Lifeboat No.1 — davit operation, head count' },
  { color: 'blue', title: 'Man Overboard', icon: 'fa-solid fa-person-falling', subtitle: 'Rescue boat crew, MOB equipment, recovery' },
];

export const EMERGENCY_DUTIES = [
  { emergency: 'Fire — Deck', station: 'Fire Station 1', primaryDuty: 'Lead hose team No.1, fire boundary fwd', equipment: 'Fire hose, BA set, axe' },
  { emergency: 'Fire — Accommodation', station: 'Fire Station 2', primaryDuty: 'Assist C/O, search & rescue if needed', equipment: 'BA set, fire suit' },
  { emergency: 'Abandon Ship', station: 'Lifeboat No.1', primaryDuty: 'Davit operation, head count, embark crew fwd', equipment: 'Lifejacket, immersion suit' },
  { emergency: 'Man Overboard', station: 'Rescue Boat', primaryDuty: 'Rescue boat coxswain / crew, recovery', equipment: 'Rescue boat, lifeline, first aid' },
  { emergency: 'Flooding', station: 'Forward Spaces', primaryDuty: 'Sound fore peak, assess damage, plug leaks', equipment: 'Damage control kit, portable pump' },
  { emergency: 'Grounding', station: 'Forecastle', primaryDuty: 'Sound tanks, check anchors, report to bridge', equipment: 'Sounding tape, communication' },
];

export const EMERGENCY_CONTACTS = [
  { contact: 'Bridge (OOW)', channelNumber: 'CH 1 / Phone 101' },
  { contact: 'C/O — Chief Officer', channelNumber: 'Phone 301 / Cabin 2-01' },
  { contact: 'Master — Capt. Anderson', channelNumber: 'Phone 100 / Cabin 1-01' },
];

export const AI_ALERT_KPIS = [
  { color: 'red', title: 'Critical', value: '1', subtitle: 'Immediate action' },
  { color: 'amber', title: 'Warnings', value: '2', subtitle: 'Monitor' },
  { color: 'green', title: 'Info', value: '3', subtitle: 'Awareness' },
];

export const AI_ALERTS = [
  { time: '19-Jun 07:00', level: 'danger', levelLabel: 'Critical', area: 'Railings S/B', alert: 'Heavy corrosion sections 12-14. Structural integrity risk. Schedule welding repair before next port inspection.' },
  { time: '18-Jun 16:00', level: 'warning', levelLabel: 'Warning', area: 'Paint Store', alert: 'Anti-corrosive primer below minimum (15L vs 20L min). Request replenishment at Shanghai.' },
  { time: '18-Jun 10:00', level: 'warning', levelLabel: 'Warning', area: 'Mooring', alert: 'Spring line fwd — chafe at eye splice reported. Inspect before arrival Shanghai.' },
  { time: '17-Jun 14:00', level: 'info', levelLabel: 'Info', area: 'LSA', alert: 'Lifeboat weekly inspection due today (19-Jun). Schedule crew for 10:00.' },
  { time: '17-Jun 08:00', level: 'info', levelLabel: 'Info', area: 'Drills', alert: 'Next fire drill due by 12-Jul. Consider scheduling before Shanghai port call.' },
  { time: '16-Jun 12:00', level: 'info', levelLabel: 'Info', area: 'Weather', alert: 'Shanghai arrival 21-Jun: fog possible AM. Prepare extra lookout and sound signals.' },
];

export const NOTIFICATION_SETTINGS = [
  'TechDex PMS job reminders',
  'Critical AI alerts',
  'Permit to Work updates',
  'Weather warnings',
  'Certificate expiry (90 days)',
  'Drill reminders',
];
