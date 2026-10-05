/**
 * STEP 9 — Onboarding / Joining Formalities wiring helpers
 */
import {
  listOnboarding,
  getOnboarding,
  createOnboarding,
  updateOnboarding,
  verifyOnboarding,
} from './onboardingApi';
import { listSharedCrew, unwrapCrewList } from './sharedCrewApi';
import { dedupeCrewList, loadClientCrewList } from './clientCrewWiring';
import { crewSelectLabel as formatCrewSelectLabel } from '../utils/entityReferenceIds';

export function formatJoinDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' });
}

export function statusTone(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'completed') return 'gn';
  if (s === 'in_progress' || s === 'in progress') return 'yl';
  if (s === 'cancelled') return 'rd';
  return 'bl';
}

export function statusLabel(status) {
  const s = String(status || 'pending').replace(/_/g, ' ');
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function docsSummary(documents = []) {
  const list = Array.isArray(documents) ? documents : [];
  if (!list.length) return { label: '—', tone: 'gy' };
  const required = list.filter((d) => d.required !== false);
  const verified = required.filter((d) => d.status === 'verified').length;
  const uploaded = required.filter((d) => d.status === 'uploaded' || d.status === 'verified').length;
  if (verified === required.length) return { label: 'Complete', tone: 'gn' };
  if (uploaded > 0) return { label: 'Partial', tone: 'yl' };
  return { label: 'Missing', tone: 'rd' };
}

export function checklistSummary(checklist) {
  if (!checklist || !Array.isArray(checklist.items)) {
    return { label: '—', tone: 'gy', completed: 0, total: 0 };
  }
  const total = checklist.totalCount ?? checklist.items.length;
  const completed = checklist.completedCount
    ?? checklist.items.filter((i) => i.completed).length;
  if (total > 0 && completed >= total) return { label: 'Done', tone: 'gn', completed, total };
  if (completed > 0) return { label: 'Preparing', tone: 'yl', completed, total };
  return { label: 'Pending', tone: 'rd', completed, total };
}

export async function loadOnboardingList(params = {}) {
  const res = await listOnboarding(params);
  return Array.isArray(res.data?.data) ? res.data.data : [];
}

export async function loadOnboardingDetail(id) {
  const res = await getOnboarding(id);
  return res.data?.data || null;
}

export async function saveOnboarding(id, payload) {
  const res = await updateOnboarding(id, payload);
  return res.data;
}

export async function startOnboarding(payload) {
  const res = await createOnboarding(payload);
  return res.data;
}

export async function verifyOnboardingRecord(id) {
  const res = await verifyOnboarding(id);
  return res.data;
}

const CREW_PAGE_SIZE = 500;
const CREW_MAX_PAGES = 20;

function sortCrewOptions(crews = []) {
  return [...crews].sort((a, b) =>
    formatCrewSelectLabel(a).localeCompare(formatCrewSelectLabel(b), undefined, { sensitivity: 'base' })
  );
}

/** Every crew row the Crew Database uses (GET /api/crew), not a short first page. */
export async function loadCrewOptions() {
  try {
    const rows = [];
    let page = 1;
    let total = Infinity;

    while (rows.length < total && page <= CREW_MAX_PAGES) {
      const res = await listSharedCrew({ limit: CREW_PAGE_SIZE, page });
      const batch = unwrapCrewList(res);
      const reported = Number(res?.data?.total);
      if (Number.isFinite(reported) && reported >= 0) total = reported;
      if (!batch.length) break;
      rows.push(...batch);
      if (batch.length < CREW_PAGE_SIZE) break;
      page += 1;
    }

    const unique = sortCrewOptions(dedupeCrewList(rows));
    if (unique.length) return unique;

    const fallback = await loadClientCrewList({ limit: CREW_PAGE_SIZE });
    return sortCrewOptions(Array.isArray(fallback?.crews) ? fallback.crews : []);
  } catch (err) {
    console.error('[onboarding] load crew options failed', err);
    try {
      const fallback = await loadClientCrewList({ limit: CREW_PAGE_SIZE });
      return sortCrewOptions(Array.isArray(fallback?.crews) ? fallback.crews : []);
    } catch (fallbackErr) {
      console.error('[onboarding] crew database fallback failed', fallbackErr);
      return [];
    }
  }
}

export function crewOptionLabel(c) {
  return formatCrewSelectLabel(c);
}

export function crewIdOf(c) {
  return String(c._id || c.id || '');
}
