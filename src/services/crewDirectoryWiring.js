/**
 * Live crew directory rows — CRW-YYYY-NNNN in ID column, Mongo _id for navigation.
 */
import { loadClientCrewList, computeCrewDbStats } from './clientCrewWiring';
import { crewReferenceId } from '../utils/entityReferenceIds';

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
export const VESSEL_UNASSIGNED_LABEL = 'Not assigned';

export function isVesselUnassigned(vessel) {
  const value = String(vessel || '').trim();
  return !value || value === '—' || value === VESSEL_UNASSIGNED_LABEL;
}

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

function resolveAssignedVessel(crew) {
  const direct = String(crew?.vessel || crew?.vesselName || '').trim();
  if (direct && direct !== '—' && direct !== VESSEL_UNASSIGNED_LABEL) return direct;
  const v = crew?.currentVessel;
  if (!v) return '';
  if (typeof v === 'object') {
    return String(v.name || v.vesselName || '').trim();
  }
  return '';
}

export function mapListCrewToDirectoryRow(crew, options = {}) {
  if (!crew) return null;
  const clientLabel = String(
    options.clientLabel || crew?.clientName || crew?.clientCompanyName || ''
  ).trim();
  const assignedVessel = resolveAssignedVessel(crew);
  const hasVesselAssignment = !isVesselUnassigned(assignedVessel);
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
    vessel: hasVesselAssignment ? assignedVessel : '',
    vesselDisplay: hasVesselAssignment
      ? assignedVessel
      : (clientLabel || VESSEL_UNASSIGNED_LABEL),
    hasVesselAssignment,
    clientLabel,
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

export async function loadCrewDirectoryData(options = {}) {
  const { crews } = await loadClientCrewList({ limit: 500 });
  const rows = crews.map((crew) => mapListCrewToDirectoryRow(crew, options)).filter(Boolean);
  const stats = computeDirectoryStatsFromCrews(crews);
  return { rows, stats, crews };
}
