/**
 * Live crew directory rows — CRW-YYYY-NNNN in ID column, Mongo _id for navigation.
 */
import { loadClientCrewList, computeCrewDbStats } from './clientCrewWiring';
import { crewReferenceId } from '../utils/entityReferenceIds';
import {
  VESSEL_NOT_ASSIGNED_LABEL,
  buildCrewDirectoryVesselFields,
  isCrewVesselUnassigned,
} from '../utils/vesselAssignmentDisplay';

export const VESSEL_UNASSIGNED_LABEL = VESSEL_NOT_ASSIGNED_LABEL;
export const isVesselUnassigned = isCrewVesselUnassigned;

const RANK_INIT_BG = {
  Master: 'linear-gradient(135deg,#f4b942,#e65100)',
  'C/O': 'linear-gradient(135deg,#00695C,#004D40)',
  'Chief Officer': 'linear-gradient(135deg,#00695C,#004D40)',
  '2/O': 'linear-gradient(135deg,#0fc4b5,#00695C)',
  '3/O': 'linear-gradient(135deg,#1a8fe3,#0d47a1)',
  'C/E': 'linear-gradient(135deg,#EF6C00,#BF360C)',
  'Chief Engineer': 'linear-gradient(135deg,#EF6C00,#BF360C)',
  '2/E': 'linear-gradient(135deg,#1a8fe3,#0d47a1)',
  '3/E': 'linear-gradient(135deg,#8e44ad,#6a1b9a)',
  AB: 'linear-gradient(135deg,#EF6C00,#BF360C)',
  Bosun: 'linear-gradient(135deg,#8e44ad,#6a1b9a)',
  Oiler: 'linear-gradient(135deg,#e84545,#b71c1c)',
  ETO: 'linear-gradient(135deg,#0fc4b5,#00695C)',
};

const DEFAULT_INIT_BG = 'linear-gradient(135deg,#00695C,#004D40)';

function getInitials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '—';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ''}${parts[parts.length - 1][0] || ''}`.toUpperCase();
}

function calcAge(dob) {
  if (!dob) return '—';
  const d = new Date(dob);
  if (Number.isNaN(d.getTime())) return '—';
  const today = new Date();
  let age = today.getFullYear() - d.getFullYear();
  const m = today.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < d.getDate())) age -= 1;
  return age > 0 ? String(age) : '—';
}

function mapOperationalStatus(crew) {
  const op = String(crew?.operationalStatus || '').toLowerCase().replace(/[\s-]+/g, '_');
  const as = String(crew?.assignmentStatus || '').toLowerCase();
  if (op === 'onboard' || op === 'on_board' || (!op && /(\bassigned\b|on board|\bonboard\b)/.test(as))) {
    return { status: 'On Board', statusClass: 'green' };
  }
  if (op === 'on_leave' || op === 'onleave' || (!op && /leave/.test(as))) {
    return { status: 'On Leave', statusClass: 'gold' };
  }
  if (/pool|standby/.test(as) && op !== 'available') {
    return { status: 'In Pool', statusClass: 'purple' };
  }
  return { status: 'Available', statusClass: 'blue' };
}

export function mapListCrewToDirectoryRow(crew, options = {}) {
  if (!crew) return null;
  const clientLabel = String(
    options.clientLabel || crew?.clientName || crew?.clientCompanyName || ''
  ).trim();
  const vesselFields = buildCrewDirectoryVesselFields(crew, clientLabel);
  const mongoId = String(crew._id || crew.id || '');
  const liveId = crewReferenceId(crew) || '—';
  const name = crew.fullName || crew.name || '—';
  const { status, statusClass } = mapOperationalStatus(crew);

  return {
    id: liveId,
    mongoId,
    crewCode: crew.crewCode || '',
    name,
    rank: crew.rank || '—',
    nationality: crew.nationality || '—',
    ...vesselFields,
    vesselClient: crew.vesselClient || '',
    age: crew.age || calcAge(crew.dateOfBirth),
    status,
    statusClass,
    contractEnd: crew.contractEnd || '—',
    initials: getInitials(name),
    initBg: RANK_INIT_BG[crew.rank] || DEFAULT_INIT_BG,
    certStatus: 'Valid',
    certStatusClass: 'green',
    performance: '4.2/5',
  };
}

export function computeDirectoryStatsFromCrews(crews = []) {
  const db = computeCrewDbStats(crews);
  let inPool = 0;
  crews.forEach((c) => {
    const { status } = mapOperationalStatus(c);
    if (status === 'In Pool' || status === 'Available') inPool += 1;
  });
  return {
    total: db.total,
    onBoard: db.onboard,
    onLeave: db.onLeave,
    inPool: inPool || db.standby,
  };
}

let directoryCache = null;

export function invalidateCrewDirectoryCache() {
  directoryCache = null;
}

export function peekCrewDirectoryCache() {
  return directoryCache;
}

export async function loadCrewDirectoryData(options = {}) {
  const { force = false, ...mapOptions } = options;
  if (force) {
    directoryCache = null;
  } else if (directoryCache) {
    return directoryCache;
  }
  const { crews } = await loadClientCrewList({ limit: 500, force });
  const rows = crews.map((crew) => mapListCrewToDirectoryRow(crew, mapOptions)).filter(Boolean);
  const stats = computeDirectoryStatsFromCrews(crews);
  const payload = { rows, stats, crews };
  directoryCache = payload;
  return payload;
}
