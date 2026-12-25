export const BOSUN_USER = {
  name: 'Kim, Dong-hyun',
  fullName: 'Bosun Kim, Dong-hyun',
  rank: 'Bosun (Boatswain)',
  employeeId: 'EMP-KOR-2018-0234',
  nationality: 'Korean',
  reportDate: '2026-06-19',
};

export const SUBMIT_TO_OPTIONS = ['C/O — Chief Officer', 'Master — Capt. Anderson'];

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

