import {
  listAccommodations,
  createAccommodation,
  updateAccommodation,
  activateAccommodation,
  completeAccommodation,
  reviewAccommodation,
  verifyAccommodation,
} from './accommodationsApi';
import { listVessels, unwrapVesselsList } from './vesselsApi';
import { fetchPhase1Vessels } from './crewingPhase1Api';
import { fetchFleetVesselsStats } from './fleetVesselsApi';

/** Live vessels for F25 dropdowns — tries register API, then phase-1 / fleet stats. */
export async function loadAccommodationVesselOptions(user) {
  try {
    const res = await listVessels();
    const fromRegister = unwrapVesselsList(res);
    if (Array.isArray(fromRegister) && fromRegister.length) return fromRegister;
  } catch {
    /* fall through */
  }
  try {
    const phase1 = await fetchPhase1Vessels();
    if (Array.isArray(phase1) && phase1.length) return phase1;
  } catch {
    /* fall through */
  }
  try {
    const stats = await fetchFleetVesselsStats(user);
    if (Array.isArray(stats) && stats.length) return stats;
  } catch {
    /* fall through */
  }
  return [];
}

export function unwrapAccommodationList(res) {
  if (Array.isArray(res?.data)) return res.data;
  if (Array.isArray(res?.data?.data)) return res.data.data;
  if (Array.isArray(res)) return res;
  return [];
}

export async function loadAccommodations(params = {}) {
  const res = await listAccommodations(params);
  return unwrapAccommodationList(res);
}

function parseLocalDateStart(isoDate) {
  const parts = String(isoDate || '').trim().split('-').map((n) => parseInt(n, 10));
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return null;
  const [y, m, d] = parts;
  const start = new Date(y, m - 1, d, 0, 0, 0, 0);
  return Number.isNaN(start.getTime()) ? null : start;
}

function parseLocalDateEnd(isoDate) {
  const parts = String(isoDate || '').trim().split('-').map((n) => parseInt(n, 10));
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return null;
  const [y, m, d] = parts;
  const end = new Date(y, m - 1, d, 23, 59, 59, 999);
  return Number.isNaN(end.getTime()) ? null : end;
}

export function hasActiveAccommodationFilters(criteria = {}) {
  const {
    search,
    kindFilter,
    vesselFilter,
    statusFilter,
    occupiedFilter,
    dateFrom,
    dateTo,
  } = criteria;
  return Boolean(
    String(search || '').trim()
    || kindFilter
    || vesselFilter
    || statusFilter
    || occupiedFilter
    || dateFrom
    || dateTo,
  );
}

/** Client-side pass so UI always matches selected filters (API + race-safe). */
export function filterAccommodationRows(rows, criteria = {}, vessels = []) {
  const list = Array.isArray(rows) ? rows : [];
  const {
    tab,
    search,
    kindFilter,
    vesselFilter,
    statusFilter,
    occupiedFilter,
    dateFrom,
    dateTo,
  } = criteria;

  const q = String(search || '').trim().toLowerCase();
  const vesselMeta = vesselFilter
    ? vessels.find((v) => String(v._id || v.id) === String(vesselFilter))
    : null;
  const vesselName = vesselMeta?.name || vesselMeta?.vesselName || '';

  const allowPending = criteria.allowPending === true;

  return list.filter((row) => {
    if (tab === 'transit' && row.status !== 'completed') return false;
    if (tab === 'current') {
      if (row.status === 'completed') return false;
      if (!allowPending && row.status === 'pending') return false;
    }
    if (tab !== 'transit' && statusFilter && row.status !== statusFilter) return false;
    if (kindFilter && row.kind !== kindFilter) return false;

    if (vesselFilter) {
      const rowVesselId = String(row.vesselId || row.vessel || '');
      const idMatch = rowVesselId && rowVesselId === String(vesselFilter);
      const nameMatch = vesselName
        && String(row.vesselName || '').toLowerCase() === String(vesselName).toLowerCase();
      if (!idMatch && !nameMatch) return false;
    }

    if (occupiedFilter === 'yes' && !row.occupied) return false;
    if (occupiedFilter === 'no' && row.occupied) return false;

    if (dateFrom) {
      const start = parseLocalDateStart(dateFrom);
      if (start) {
        const created = new Date(row.createdAt);
        if (!Number.isNaN(created.getTime()) && created < start) return false;
      }
    }
    if (dateTo) {
      const end = parseLocalDateEnd(dateTo);
      if (end) {
        const created = new Date(row.createdAt);
        if (!Number.isNaN(created.getTime()) && created > end) return false;
      }
    }

    if (q) {
      const occ = (row.occupants || []).map((o) => `${o.name || ''} ${o.rank || ''}`).join(' ');
      const hay = [
        row.accommodationId,
        row.kind,
        String(row.kind || '').replace(/_/g, ' '),
        row.vesselName,
        row.hotelName,
        row.deck,
        row.cabinNo,
        row.status,
        occ,
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }

    return true;
  });
}

export {
  createAccommodation,
  updateAccommodation,
  activateAccommodation,
  completeAccommodation,
  reviewAccommodation,
  verifyAccommodation,
};

export function accommodationRecordKey(row) {
  if (!row) return '';
  return String(row.id || row._id || row.accommodationId || '');
}

export function mergeAccommodationRecord(existing, incoming) {
  if (!incoming) return existing;
  if (!existing) return { ...incoming };
  return {
    ...existing,
    ...incoming,
    id: incoming.id || existing.id || incoming._id,
    _id: incoming._id || existing._id,
  };
}

/** Instant UI patch from socket payload.record (create / review / verify / complete). */
export function patchAccommodationList(rows, incoming) {
  const list = Array.isArray(rows) ? rows : [];
  if (!incoming) return list;
  const accId = incoming.accommodationId || '';
  const key = accommodationRecordKey(incoming);
  let found = false;
  const next = list.map((row) => {
    const match =
      (key && accommodationRecordKey(row) === key)
      || (accId && row.accommodationId === accId);
    if (!match) return row;
    found = true;
    return mergeAccommodationRecord(row, incoming);
  });
  return found ? next : list;
}

/** Merge or insert row, then apply the same client filters as the table (live socket sync). */
export function upsertAccommodationInView(rows, incoming, criteria = {}, vessels = []) {
  if (!incoming) return Array.isArray(rows) ? rows : [];
  const patched = patchAccommodationList(rows, incoming);
  const key = accommodationRecordKey(incoming);
  const accId = incoming.accommodationId || '';
  const wasPresent = (Array.isArray(rows) ? rows : []).some(
    (row) =>
      (key && accommodationRecordKey(row) === key)
      || (accId && row.accommodationId === accId),
  );
  if (wasPresent) {
    return filterAccommodationRows(patched, criteria, vessels);
  }
  return filterAccommodationRows([incoming, ...(Array.isArray(rows) ? rows : [])], criteria, vessels);
}

export function extractAccommodationRecordFromPayload(payload) {
  if (!payload) return null;
  return payload.record || payload.data || null;
}

/** Table cell for Officer review (Rev. column). */
export function reviewCellDisplay(row) {
  if (!row) return { text: '—', title: '', tone: 'muted' };
  if (row.reviewedAt) {
    const by = row.reviewedByName ? ` by ${row.reviewedByName}` : '';
    return {
      text: 'Yes',
      title: `Officer review recorded${by}`,
      tone: 'yes',
    };
  }
  if (row.status === 'active') {
    return {
      text: 'No',
      title: 'Awaiting Crewing Officer review (Officer portal → Review)',
      tone: 'pending',
    };
  }
  if (row.status === 'pending') {
    return {
      text: '—',
      title: 'Awaiting activation (legacy pending — use Activate on Coordinator portal)',
      tone: 'muted',
    };
  }
  return { text: 'No', title: 'Not reviewed before completion', tone: 'pending' };
}

export const KIND_OPTIONS = [
  { value: 'hotel', label: 'Hotel' },
  { value: 'shore_accommodation', label: 'Shore Accommodation' },
  { value: 'transit', label: 'Transit' },
  { value: 'vessel', label: 'Vessel' },
];

export function kindLabel(kind) {
  const found = KIND_OPTIONS.find((k) => k.value === kind);
  return found ? found.label : kind ? String(kind).replace(/_/g, ' ') : '—';
}

export function locationLabel(row) {
  if (!row) return '—';
  if (row.hotelName) return row.hotelName;
  if (row.vesselName) return row.vesselName;
  return '—';
}

function pickText(...values) {
  for (const v of values) {
    const s = v != null ? String(v).trim() : '';
    if (s) return s;
  }
  return '';
}

export function occupantsForRow(row) {
  const list = row?.occupants || [];
  return list
    .map((o) => {
      const name = pickText(o?.name, o?.fullName);
      const rank = pickText(o?.rank, o?.designation);
      if (!name && !rank) return null;
      return { name: name || 'Crew', rank };
    })
    .filter(Boolean);
}

export function occupantsLabel(row) {
  const people = occupantsForRow(row);
  if (!people.length) return '—';
  return people.map((o) => (o.rank ? `${o.name} — ${o.rank}` : o.name)).join(', ');
}

export function statusTone(status) {
  if (status === 'active') return 'gn';
  if (status === 'completed') return 'bl';
  if (status === 'pending') return 'yl';
  return 'gy';
}
