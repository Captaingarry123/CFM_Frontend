const STATUS_CLASS_MAP = {
  'on board': 'green',
  onboard: 'green',
  active: 'green',
  valid: 'green',
  'in pool': 'blue',
  available: 'blue',
  'on leave': 'gold',
  vacation: 'gold',
  'pre-deploy': 'gold',
  expiring: 'gold',
  blacklisted: 'red',
  permanent: 'red',
  pending: 'gray',
};

export const mapStatusClass = (status = '') => {
  const key = String(status).toLowerCase().trim();
  return STATUS_CLASS_MAP[key] || 'gray';
};

const getInitials = (name = '') => {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  return (parts[0]?.slice(0, 2) || 'CR').toUpperCase();
};

export const PORTAL_CREW_PROFILES = {
  'CR-1001': {
    id: 'CR-1001',
    initials: 'JD',
    displayName: 'Juan Dela Cruz',
    fullName: 'Juan Dela Cruz',
    rank: 'C/O',
    cdc: 'CDC-1001',
    nationality: 'Filipino',
    dob: '12-Apr-1992',
    age: 34,
    passport: 'P1234567',
    passportExp: '10-Jan-2028',
    phone: '+63 917 XXX XXXX',
    email: 'juan.delacruz@seafarer.com',
    vessel: 'MV Pacific Star',
    status: 'On Board',
    statusClass: 'green',
    contractPeriod: '01-Jan-2026 to 15-Aug-2026 (7 months)',
    seaExperience: '11 years',
    approvals: [
      { label: 'ADNOC', className: 'green' },
      { label: 'Shell', className: 'blue' },
    ],
    manningAgent: 'Manila Maritime Services',
    lastUpdated: '24-May-2026',
  },
  'CR-1002': {
    id: 'CR-1002',
    initials: 'OP',
    displayName: 'Oleksandr Petrov',
    fullName: 'Oleksandr Petrov',
    rank: '2/E',
    cdc: 'CDC-1002',
    nationality: 'Ukrainian',
    dob: '03-Jun-1988',
    age: 38,
    passport: 'UA7845123',
    passportExp: '22-Nov-2027',
    phone: '+380 67 XXX XXXX',
    email: 'o.petrov@seafarer.com',
    vessel: 'MT Horizon',
    status: 'On Board',
    statusClass: 'green',
    contractPeriod: '10-Dec-2025 to 15-Jul-2026 (7 months)',
    seaExperience: '14 years',
    approvals: [{ label: 'Shell', className: 'blue' }],
    manningAgent: 'Eastern European Crew',
    lastUpdated: '23-May-2026',
  },
  'CR-1003': {
    id: 'CR-1003',
    initials: 'RK',
    displayName: 'Ravi Kumar',
    fullName: 'Ravi Kumar',
    rank: 'AB',
    cdc: 'CDC-1003',
    nationality: 'Indian',
    dob: '18-Sep-1998',
    age: 28,
    passport: 'IN9087123',
    passportExp: '05-May-2027',
    phone: '+91 98XXX XXXXX',
    email: 'ravi.kumar@seafarer.com',
    vessel: 'MV Atlas',
    status: 'On Board',
    statusClass: 'green',
    contractPeriod: '01-Mar-2026 to 20-Sep-2026 (6 months)',
    seaExperience: '6 years',
    approvals: [{ label: 'BP', className: 'purple' }],
    manningAgent: 'Mumbai Crew Management',
    lastUpdated: '22-May-2026',
  },
  'CR-1004': {
    id: 'CR-1004',
    initials: 'CS',
    displayName: 'Carlos Santos',
    fullName: 'Carlos Santos',
    rank: 'Bosun',
    cdc: 'CDC-1004',
    nationality: 'Filipino',
    dob: '25-Jan-1984',
    age: 42,
    passport: 'P5678901',
    passportExp: '14-Aug-2028',
    phone: '+63 926 XXX XXXX',
    email: 'carlos.santos@seafarer.com',
    vessel: 'MT Voyager',
    status: 'On Board',
    statusClass: 'green',
    contractPeriod: '15-Oct-2025 to 30-Nov-2026 (13 months)',
    seaExperience: '18 years',
    approvals: [
      { label: 'ADNOC', className: 'green' },
      { label: 'Shell', className: 'blue' },
      { label: 'BP', className: 'purple' },
    ],
    manningAgent: 'Manila Maritime Services',
    lastUpdated: '24-May-2026',
  },
  'CR-1005': {
    id: 'CR-1005',
    initials: 'FL',
    displayName: 'Fernando Lopez',
    fullName: 'Fernando Lopez',
    rank: '2/O',
    cdc: 'CDC-1005',
    nationality: 'Filipino',
    dob: '07-Jul-1994',
    age: 32,
    passport: 'P3344556',
    passportExp: '19-Feb-2029',
    phone: '+63 918 XXX XXXX',
    email: 'fernando.lopez@seafarer.com',
    vessel: '—',
    status: 'In Pool',
    statusClass: 'blue',
    contractPeriod: 'Awaiting assignment',
    seaExperience: '9 years',
    approvals: [{ label: 'Shell', className: 'blue' }],
    manningAgent: 'Manila Maritime Services',
    lastUpdated: '21-May-2026',
  },
  'CR-1006': {
    id: 'CR-1006',
    initials: 'YP',
    displayName: 'Yuri Popov',
    fullName: 'Yuri Popov',
    rank: 'Motorman',
    cdc: 'CDC-1006',
    nationality: 'Ukrainian',
    dob: '11-Feb-1991',
    age: 35,
    passport: 'UA6677889',
    passportExp: '30-Sep-2027',
    phone: '+380 63 XXX XXXX',
    email: 'yuri.popov@seafarer.com',
    vessel: 'MT Horizon',
    status: 'On Board',
    statusClass: 'green',
    contractPeriod: '05-Jan-2026 to 28-Jun-2026 (6 months)',
    seaExperience: '10 years',
    approvals: [],
    manningAgent: 'Eastern European Crew',
    lastUpdated: '20-May-2026',
  },
  'CR-1007': {
    id: 'CR-1007',
    initials: 'AH',
    displayName: 'Ahmed Hassan',
    fullName: 'Ahmed Hassan',
    rank: 'AB',
    cdc: 'CDC-1007',
    nationality: 'Egyptian',
    dob: '29-Mar-1996',
    age: 30,
    passport: 'EG4455667',
    passportExp: '08-Dec-2028',
    phone: '+20 10X XXX XXXX',
    email: 'ahmed.hassan@seafarer.com',
    vessel: '—',
    status: 'Pre-Deploy',
    statusClass: 'gold',
    contractPeriod: 'Pending deployment',
    seaExperience: '7 years',
    approvals: [{ label: 'ADNOC', className: 'green' }],
    manningAgent: 'Direct Hire',
    lastUpdated: '19-May-2026',
  },
  'CR-1008': {
    id: 'CR-1008',
    initials: 'HY',
    displayName: 'Hiroshi Yamada',
    fullName: 'Hiroshi Yamada',
    rank: '2/O',
    cdc: 'CDC-1008',
    nationality: 'Japanese',
    dob: '16-Oct-1997',
    age: 29,
    passport: 'JP7788990',
    passportExp: '03-Jul-2030',
    phone: '+81 90 XXXX XXXX',
    email: 'hiroshi.yamada@seafarer.com',
    vessel: 'MT Voyager',
    status: 'On Board',
    statusClass: 'green',
    contractPeriod: '01-Apr-2026 to 10-Oct-2026 (6 months)',
    seaExperience: '5 years',
    approvals: [{ label: 'BP', className: 'purple' }],
    manningAgent: 'Direct Hire',
    lastUpdated: '24-May-2026',
  },
  'CRW-0001': {
    id: 'CRW-0001',
    initials: 'JS',
    displayName: 'Capt. John Smith',
    fullName: 'John Alexander Smith',
    rank: 'Master',
    cdc: 'CDC-847291',
    nationality: 'British',
    dob: '15-Mar-1978',
    age: 48,
    passport: 'GB-9928374',
    passportExp: '01-Jan-2033',
    phone: '+44 7700 900123',
    email: 'j.smith@email.com',
    vessel: 'MV Pacific Star',
    status: 'On Board',
    statusClass: 'green',
    contractPeriod: '01-Jan-2026 to 01-Jul-2026 (6 months)',
    seaExperience: '22 years',
    approvals: [
      { label: 'Shell', className: 'blue' },
      { label: 'BP', className: 'purple' },
    ],
    manningAgent: 'Anna Kim (Crewing Officer)',
    lastUpdated: '24-May-2026',
  },
  'CRW-0002': {
    id: 'CRW-0002',
    initials: 'ML',
    displayName: 'Maria Lopez',
    fullName: 'Maria Lopez',
    rank: 'C/E',
    cdc: 'CDC-552901',
    nationality: 'Filipino',
    dob: '08-Nov-1982',
    age: 43,
    passport: 'P8829100',
    passportExp: '12-Aug-2029',
    phone: '+63 918 XXX XXXX',
    email: 'maria.lopez@seafarer.com',
    vessel: '—',
    status: 'Available',
    statusClass: 'blue',
    contractPeriod: 'Awaiting assignment',
    seaExperience: '18 years',
    approvals: [{ label: 'ADNOC', className: 'green' }],
    manningAgent: 'Sarah Lee (Crewing Officer)',
    lastUpdated: '23-May-2026',
  },
  'CRW-0005': {
    id: 'CRW-0005',
    initials: 'DW',
    displayName: 'David Wong',
    fullName: 'David Wong',
    rank: '3/E',
    cdc: 'CDC-441022',
    nationality: 'Malaysian',
    dob: '22-Jun-1995',
    age: 30,
    passport: 'MY7788123',
    passportExp: '05-Mar-2028',
    phone: '+60 12 XXX XXXX',
    email: 'david.wong@seafarer.com',
    vessel: '—',
    status: 'Blacklisted',
    statusClass: 'red',
    contractPeriod: 'Not eligible',
    seaExperience: '6 years',
    approvals: [],
    manningAgent: 'Sarah Lee (Crewing Officer)',
    lastUpdated: '15-Mar-2026',
  },
};

const formatDob = (value) => {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/ /g, '-');
};

const calcAge = (value) => {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  const today = new Date();
  let age = today.getFullYear() - d.getFullYear();
  const m = today.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < d.getDate())) age -= 1;
  return age >= 0 ? age : '—';
};

const formatStatusFromApi = (crew = {}) => {
  const op = String(crew.operationalStatus || '').toLowerCase();
  if (op === 'onboard') return 'Onboard';
  if (op === 'on_leave') return 'On Leave';
  if (op === 'available') return 'Available';
  const as = String(crew.assignmentStatus || crew.status || '').trim();
  if (!as) return 'Available';
  if (/^assigned$/i.test(as)) return 'Onboard';
  if (/on\s*leave/i.test(as)) return 'On Leave';
  if (/unassigned|pending/i.test(as)) return as === 'Pending Joining' ? 'Pending Joining' : 'Available';
  return as;
};

export const buildProfileFromRow = (row) => {
  if (!row) return null;
  const name = row.name || row.fullName || row.displayName || 'Unknown Crew';
  const vessel =
    (typeof row.vessel === 'object' ? row.vessel?.name : row.vessel)
    || row.currentVessel?.name
    || '—';
  const vesselLabel = vessel && vessel !== '—' ? vessel : '—';
  const status = row.statusLabel || formatStatusFromApi(row) || row.status || 'Available';
  const rawId = String(row.id || row._id || row.crewId || row.mongoId || '').trim();
  const mongoId = /^[a-f0-9]{24}$/i.test(rawId) ? rawId : String(row.mongoId || row._id || '').trim();
  const crewCode = String(row.crewCode || row.liveId || '').trim();
  const id = mongoId || crewCode || rawId;
  return {
    id: String(id),
    mongoId: mongoId ? String(mongoId) : '',
    crewCode,
    liveId: crewCode,
    initials: row.initials || getInitials(name),
    displayName: name,
    fullName: name,
    rank: row.rank || '—',
    cdc: row.cdc || row.seamanBookNo || row.passportNo || (id ? `CDC-${String(id).slice(-4).toUpperCase()}` : '—'),
    nationality: row.nat || row.nationality || '—',
    dob: row.dob || formatDob(row.dateOfBirth) || '—',
    age: row.age || calcAge(row.dateOfBirth) || '—',
    passport: row.passport || row.passportNo || '—',
    passportExp: row.passportExp || '—',
    phone: row.phone || '—',
    email: row.email || '—',
    vessel: vesselLabel,
    status,
    statusClass: row.statusClass || mapStatusClass(status),
    contractPeriod: row.contractEnd ? `Ends ${row.contractEnd}` : row.contractPeriod || '—',
    seaExperience: row.seaExperience || '—',
    approvals: row.approvals || [],
    manningAgent: row.manningAgent || row.dept || '—',
    lastUpdated: row.lastUpdated
      ? formatDob(row.lastUpdated)
      : (row.updatedAt ? formatDob(row.updatedAt) : '—'),
  };
};

/** Map live GET /api/crew/:id (or client crew) → portal profile shape */
export const mapApiCrewToPortalProfile = (apiCrew) => {
  if (!apiCrew) return null;
  const general = apiCrew.profile?.generalInfo || {};
  const merged = {
    ...apiCrew,
    fullName: general.fullName || apiCrew.fullName || apiCrew.displayName,
    rank: general.rank || apiCrew.rank,
    nationality: general.nationality || apiCrew.nationality,
    dateOfBirth: general.dateOfBirth || apiCrew.dateOfBirth,
    phone: general.phone || apiCrew.phone,
    email: general.email || apiCrew.email,
    vessel: general.vessel || apiCrew.vessel || apiCrew.currentVessel?.name,
    currentVessel: apiCrew.currentVessel || general.currentVessel,
    operationalStatus: general.operationalStatus || apiCrew.operationalStatus,
    assignmentStatus: general.assignmentStatus || apiCrew.assignmentStatus,
    passportNo: apiCrew.passportNo || apiCrew.documents?.passport?.name || apiCrew.profile?.documentFiles?.passport?.name,
    seamanBookNo: apiCrew.seamanBookNo || apiCrew.documents?.seamanBook?.name || apiCrew.profile?.documentFiles?.seamanBook?.name,
    lastUpdated: apiCrew.updatedAt || apiCrew.lastUpdated,
  };
  return buildProfileFromRow(merged);
};

export const getPortalCrewProfile = (crewId, rowOverride) => {
  if (rowOverride) {
    const fromRow = buildProfileFromRow(rowOverride);
    if (fromRow) return fromRow;
  }
  if (crewId && PORTAL_CREW_PROFILES[crewId]) return PORTAL_CREW_PROFILES[crewId];
  // Never fall back to Juan Dela Cruz for a real clicked Mongo id
  if (crewId) {
    return {
      id: String(crewId),
      initials: '…',
      displayName: 'Loading…',
      fullName: 'Loading…',
      rank: '—',
      cdc: '—',
      nationality: '—',
      dob: '—',
      age: '—',
      passport: '—',
      passportExp: '—',
      phone: '—',
      email: '—',
      vessel: '—',
      status: '—',
      statusClass: 'gray',
      contractPeriod: '—',
      seaExperience: '—',
      approvals: [],
      manningAgent: '—',
      lastUpdated: '—',
    };
  }
  return PORTAL_CREW_PROFILES['CR-1001'];
};

export const personalizeProfileHtml = (html, crew) => {
  if (!html || !crew) return html || '';
  return html
    .replace(/John Alexander Smith/g, crew.fullName)
    .replace(/Capt\. John Smith/g, crew.displayName)
    .replace(/CDC-0451/g, crew.cdc)
    .replace(/MV Nordic Spirit/g, crew.vessel === '—' ? '—' : crew.vessel)
    .replace(/>JS</g, `>${crew.initials}<`)
    .replace(/Master — MV Nordic Spirit/g, `${crew.rank} — ${crew.vessel}`)
    .replace(/Master/g, crew.rank)
    .replace(/British/g, crew.nationality);
};

export const getCoCrewProfile = (crewId) => getPortalCrewProfile(crewId);
export const personalizeCoProfileHtml = personalizeProfileHtml;
export const CO_CREW_PROFILES = PORTAL_CREW_PROFILES;

const RANK_INIT_BG = {
  Master: 'linear-gradient(135deg,#f4b942,#e65100)',
  'C/O': 'linear-gradient(135deg,#00695C,#004D40)',
  '2/O': 'linear-gradient(135deg,#0fc4b5,#00695C)',
  '3/O': 'linear-gradient(135deg,#1a8fe3,#0d47a1)',
  'C/E': 'linear-gradient(135deg,#EF6C00,#BF360C)',
  '2/E': 'linear-gradient(135deg,#1a8fe3,#0d47a1)',
  '3/E': 'linear-gradient(135deg,#8e44ad,#6a1b9a)',
  AB: 'linear-gradient(135deg,#EF6C00,#BF360C)',
  Bosun: 'linear-gradient(135deg,#8e44ad,#6a1b9a)',
  OS: 'linear-gradient(135deg,#2ecc71,#1b5e20)',
  Oiler: 'linear-gradient(135deg,#e84545,#b71c1c)',
  Motorman: 'linear-gradient(135deg,#e84545,#b71c1c)',
  ETO: 'linear-gradient(135deg,#0fc4b5,#00695C)',
};

const DEFAULT_INIT_BG = 'linear-gradient(135deg,#00695C,#004D40)';

const idHash = (id = '') => {
  let h = 0;
  for (let i = 0; i < id.length; i += 1) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return h;
};

const deriveCertStatus = (profile) => {
  if (profile.certStatus && profile.certStatusClass) {
    return { label: profile.certStatus, className: profile.certStatusClass };
  }
  const h = idHash(profile.id);
  if (h % 7 === 0) return { label: '1 Expiring', className: 'gold' };
  if (h % 13 === 0) return { label: 'Expired', className: 'red' };
  return { label: 'Valid', className: 'green' };
};

const derivePerformance = (profile) => {
  if (profile.performance) return profile.performance;
  const h = idHash(profile.id);
  const score = (3.5 + ((h % 15) / 10)).toFixed(1);
  return `${score}/5`;
};

const profileToDirectoryRow = (profile) => {
  const cert = deriveCertStatus(profile);
  return {
    id: profile.id,
    name: profile.displayName,
    rank: profile.rank,
    nationality: profile.nationality,
    vessel: profile.vessel,
    age: profile.age || '—',
    status: profile.status,
    statusClass: profile.statusClass,
    contractEnd: profile.contractPeriod?.includes(' to ')
      ? profile.contractPeriod.split(' to ')[1]?.replace(/\s*\(.*\)/, '') || '—'
      : '—',
    initials: profile.initials,
    initBg: profile.initBg || RANK_INIT_BG[profile.rank] || DEFAULT_INIT_BG,
    certStatus: cert.label,
    certStatusClass: cert.className,
    performance: derivePerformance(profile),
  };
};

export const CO_CREW_DIRECTORY_ROWS = ['CR-1001', 'CR-1002', 'CR-1003', 'CR-1004', 'CR-1005', 'CR-1006', 'CR-1007', 'CR-1008']
  .map((id) => profileToDirectoryRow(PORTAL_CREW_PROFILES[id]))
  .filter(Boolean);

export const CM_CREW_DIRECTORY_ROWS = CO_CREW_DIRECTORY_ROWS;

export const PORTAL_CREW_DIRECTORY_STATS = {
  total: 1248,
  onBoard: 1186,
  onLeave: 42,
  inPool: 186,
};
