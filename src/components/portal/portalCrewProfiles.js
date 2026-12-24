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

/**
 * Demo crew records used to live here (8 people, "Juan Dela Cruz" etc.) and
 * were shown in HR portals whenever live data was missing. Removed on Ganesh's
 * instruction (5 Dec 2026): every crew profile now comes from the API. The
 * export stays (empty) so existing callers keep working.
 */
export const PORTAL_CREW_PROFILES = {};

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

const BLANK_PROFILE = {
  id: '',
  initials: '…',
  displayName: '',
  fullName: '',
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

export const getPortalCrewProfile = (crewId, rowOverride) => {
  if (rowOverride) {
    const fromRow = buildProfileFromRow(rowOverride);
    if (fromRow) return fromRow;
  }
  if (crewId && PORTAL_CREW_PROFILES[crewId]) return PORTAL_CREW_PROFILES[crewId];
  if (crewId) {
    return {
      ...BLANK_PROFILE,
      id: String(crewId),
      initials: '…',
      displayName: '',
      fullName: '',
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
  return BLANK_PROFILE;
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

// Certificate status and performance are shown only when the record has them.
// (They used to be invented from a hash of the crew id, which showed made-up
// "Expired" certificates and scores on real crew.)
const deriveCertStatus = (profile) => {
  if (profile.certStatus && profile.certStatusClass) {
    return { label: profile.certStatus, className: profile.certStatusClass };
  }
  return { label: '—', className: 'gray' };
};

const derivePerformance = (profile) => profile.performance || '—';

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

export const CO_CREW_DIRECTORY_ROWS = [];

export const CM_CREW_DIRECTORY_ROWS = CO_CREW_DIRECTORY_ROWS;

export const PORTAL_CREW_DIRECTORY_STATS = { total: 0, onBoard: 0, onLeave: 0, inPool: 0 };
