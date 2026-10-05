/**
 * Paint Crew Database tables from live GET /api/client/crew
 */
import { listClientCrew } from './clientCrewApi';
import { listSharedCrew, unwrapCrewList } from './sharedCrewApi';
import { createQuickAddCrewFromForm } from './crewingPhase1Api';
import { crewReferenceId } from '../utils/entityReferenceIds';

/**
 * Keep one row per person — by id, email, then name+rank (newest first).
 */
export function dedupeCrewList(crews = []) {
  const list = Array.isArray(crews) ? [...crews] : [];
  list.sort((a, b) => {
    const tb = new Date(b.updatedAt || b.createdAt || 0).getTime() || 0;
    const ta = new Date(a.updatedAt || a.createdAt || 0).getTime() || 0;
    return tb - ta;
  });

  const seenId = new Set();
  const seenEmail = new Set();
  const seenName = new Set();
  const out = [];

  list.forEach((crew) => {
    if (!crew) return;
    const id = String(crew.id || crew._id || '').trim();
    const email = String(crew.email || '').trim().toLowerCase();
    const name = String(crew.fullName || '').trim().toLowerCase().replace(/\s+/g, ' ');

    if (id && seenId.has(id)) return;
    if (email && email.includes('@') && seenEmail.has(email)) return;
    if (name.length >= 3 && seenName.has(name)) return;

    if (id) seenId.add(id);
    if (email && email.includes('@')) seenEmail.add(email);
    if (name.length >= 3) seenName.add(name);
    out.push(crew);
  });

  return out;
}

let crewListCache = null;
let crewListInflight = null;

export function peekClientCrewList() {
  return Array.isArray(crewListCache?.crews) ? crewListCache.crews : null;
}

function isFullCrewListRequest(params = {}) {
  const limit = Number(params.limit);
  const page = Number(params.page);
  return !params.search && (!page || page <= 1) && (!limit || limit >= 500);
}

function buildFastCrewListParams(params = {}) {
  const { force, full, ...rest } = params;
  if (full === true) {
    return { limit: 500, ...rest };
  }
  return { limit: 500, lite: true, directory: true, ...rest };
}

async function fetchClientCrewList(params = {}) {
  const requestParams = buildFastCrewListParams(params);
  let crews = [];
  try {
    const shared = await listSharedCrew(requestParams);
    crews = unwrapCrewList(shared);
  } catch (err) {
    console.warn('[clientCrew] shared list failed', err?.message || err);
    crews = [];
  }
  if (!crews.length) {
    try {
      const res = await listClientCrew(requestParams);
      crews = res?.data?.data || res?.data?.crews || [];
    } catch (err) {
      console.warn('[clientCrew] client list failed', err?.message || err);
      crews = [];
    }
  }
  crews = dedupeCrewList(crews);
  return {
    crews,
    total: crews.length,
  };
}

export function invalidateClientCrewListCache() {
  crewListCache = null;
}

export async function loadClientCrewList(params = {}) {
  if (!isFullCrewListRequest(params)) return fetchClientCrewList(params);
  if (params.force !== true && crewListCache) return crewListCache;
  if (crewListInflight) return crewListInflight;
  crewListInflight = fetchClientCrewList(params)
    .then((result) => {
      crewListCache = result;
      return result;
    })
    .finally(() => {
      crewListInflight = null;
    });
  return crewListInflight;
}

/** Clear coTableEnhance state so old static rows are never re-appended after live paint. */
function resetTableEnhance(table) {
  if (!table) return;
  delete table.dataset.coTableEnhanced;
  table.querySelectorAll('.co-sort-indicator').forEach((el) => el.remove());
  table.querySelectorAll('.co-sortable-th').forEach((th) => th.classList.remove('co-sortable-th'));
  const scrollWrap = table.closest('.tw, .table-wrap, .co-table-wrap');
  const block = table.closest('.co-table-block');
  const removePagers = (node) => {
    if (!node) return;
    Array.from(node.querySelectorAll(':scope > .co-table-pager')).forEach((pager) => {
      try { pager._coSelectCleanup?.(); } catch { /* ignore */ }
      pager.remove();
    });
  };
  removePagers(block);
  const anchor = scrollWrap || table;
  let sibling = anchor.nextElementSibling;
  while (sibling?.classList?.contains('co-table-pager')) {
    const pager = sibling;
    sibling = sibling.nextElementSibling;
    try { pager._coSelectCleanup?.(); } catch { /* ignore */ }
    pager.remove();
  }
}

function vesselLabel(crew) {
  if (crew?.vessel) return crew.vessel;
  const v = crew?.currentVessel;
  if (!v) return '—';
  if (typeof v === 'object') return v.name || v.vesselName || '—';
  return '—';
}

function statusLabel(crew) {
  const op = String(crew?.operationalStatus || '')
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, '_');
  // Newly added crew is operationally available until a vessel assignment exists.
  if (op === 'onboard' || op === 'on_board') return 'Onboard';
  if (op === 'on_leave' || op === 'onleave') return 'On Leave';
  if (op === 'available') return 'Available';

  const raw = String(crew?.assignmentStatus || crew?.status || '').trim();
  const s = raw.toLowerCase();
  if (!raw || s === 'approved' || s === 'pending' || s === 'active') return 'Available';
  // "unassigned" contains "assigned" — match the whole word first.
  if (/\bunassigned\b|\bavailable\b/.test(s)) return 'Available';
  if (/\bon\s*board\b|\bonboard\b|\bassigned\b/.test(s)) return 'Onboard';
  if (/leave|vacation/.test(s)) return 'On Leave';
  if (/standby|pool/.test(s)) return 'Standby';
  if (/train/.test(s)) return 'Training';
  if (/black/.test(s)) return 'Blacklisted';
  return raw;
}

function statusBadgeClass(label) {
  const s = String(label || '').toLowerCase();
  if (s.includes('onboard') || s.includes('on board')) return 'b green';
  if (s.includes('leave')) return 'b gold';
  if (s.includes('available') || s.includes('standby') || s.includes('pool')) return 'b blue';
  if (s.includes('train')) return 'b gold';
  if (s.includes('black')) return 'b danger';
  return 'b gray';
}

/** Same value as the Crew Database "CDC No." column. */
export function crewCdcNo(crew) {
  return (
    crew?.seamanBookNo
    || crew?.cdc
    || crew?.cdcNo
    || crew?.passportNo
    || (crew?.id || crew?._id ? `CDC-${String(crew.id || crew._id).slice(-4).toUpperCase()}` : '—')
  );
}

function cdcOf(crew) {
  return crewCdcNo(crew);
}

export function computeCrewDbStats(crews = []) {
  const total = crews.length;
  let onboard = 0;
  let onLeave = 0;
  let standby = 0;
  crews.forEach((c) => {
    const label = statusLabel(c);
    if (label === 'Onboard') onboard += 1;
    else if (label === 'On Leave') onLeave += 1;
    else standby += 1;
  });
  return { total, onboard, onLeave, standby };
}

export function updateCrewDbStatCards(root, crews = []) {
  if (!root) return;
  const stats = computeCrewDbStats(crews);
  root.querySelectorAll('.sc .sv, .fg .sc .sv').forEach((el) => {
    const label = el.closest('.sc')?.querySelector('.sl, h4')?.textContent?.toLowerCase() || '';
    if (label.includes('total')) el.textContent = String(stats.total);
    if (label.includes('onboard')) el.textContent = String(stats.onboard);
    if (label.includes('leave')) el.textContent = String(stats.onLeave);
    if (label.includes('standby') || label.includes('pool')) el.textContent = String(stats.standby);
  });
}

export function paintCrewDatabaseTable(root, crews = []) {
  if (!root) return;
  const table = root.querySelector('table');
  if (!table) return;
  resetTableEnhance(table);
  let tbody = table.querySelector('tbody');
  if (!tbody) {
    tbody = document.createElement('tbody');
    table.appendChild(tbody);
  }

  const uniqueCrews = dedupeCrewList(crews);
  const headers = Array.from(table.querySelectorAll('thead th')).map((th) =>
    String(th.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase()
  );
  const colCount = headers.length || 9;

  if (!uniqueCrews.length) {
    tbody.innerHTML = `<tr><td colspan="${colCount}" style="text-align:center;padding:16px;color:var(--text2)">No records found</td></tr>`;
    return;
  }

  const cellFor = (header, crew) => {
    const h = header;
    const id = crew.id || crew._id || '';
    const status = statusLabel(crew);
    if (h === 'id' || (h.includes('id') && !h.includes('valid') && !h.includes('cdc'))) {
      return crewReferenceId(crew) || '—';
    }
    if (h.includes('cdc')) return cdcOf(crew);
    if (h.includes('name')) {
      return `<span style="font-weight:600">${crew.fullName || '—'}</span>`;
    }
    if (h.includes('rank')) return crew.rank || '—';
    if (h.includes('national')) return crew.nationality || '—';
    if (h.includes('vessel')) return vesselLabel(crew);
    if (h.includes('status') && !h.includes('cert')) {
      return `<span class="${statusBadgeClass(status)}">${status}</span>`;
    }
    if (h.includes('contract')) return crew.contractEnd || '—';
    if (h.includes('cert')) {
      const tone = crew.certsTone || 'gray';
      const label = crew.certsStatus || '—';
      return `<span class="b ${tone === 'danger' ? 'danger' : tone === 'gold' ? 'gold' : tone === 'green' ? 'green' : 'gray'}">${label}</span>`;
    }
    if (h.includes('action')) {
      return `<button type="button" class="tbtn pri" data-nav-screen="s-crewprofile-detail" data-crew-id="${id}">Profile</button>
        <button type="button" class="tbtn" data-nav-screen="s-crewprofile-detail" data-crew-id="${id}" data-open-edit="1">Edit</button>`;
    }
    return '—';
  };

  tbody.innerHTML = uniqueCrews
    .map((crew) => {
      const id = crew.id || crew._id || '';
      const cells = headers.length
        ? headers.map((h) => `<td>${cellFor(h, crew)}</td>`).join('')
        : `<td>${cdcOf(crew)}</td>
           <td style="font-weight:600">${crew.fullName || '—'}</td>
           <td>${crew.rank || '—'}</td>
           <td>${crew.nationality || '—'}</td>
           <td>${vesselLabel(crew)}</td>
           <td><span class="${statusBadgeClass(statusLabel(crew))}">${statusLabel(crew)}</span></td>
           <td>${crew.contractEnd || '—'}</td>
           <td><span class="b ${crew.certsTone === 'danger' ? 'danger' : crew.certsTone === 'gold' ? 'gold' : crew.certsTone === 'green' ? 'green' : 'gray'}">${crew.certsStatus || '—'}</span></td>
           <td><button type="button" class="tbtn pri" data-nav-screen="s-crewprofile-detail" data-crew-id="${id}">Profile</button>
               <button type="button" class="tbtn" data-nav-screen="s-crewprofile-detail" data-crew-id="${id}" data-open-edit="1">Edit</button></td>`;
      return `<tr data-crew-id="${id}">${cells}</tr>`;
    })
    .join('');
}

export function filterClientCrew(crews = [], { search = '', vessel = '', status = '', rank = '' } = {}) {
  const q = String(search || '').trim().toLowerCase();
  const vesselQ = String(vessel || '').trim().toLowerCase();
  const statusQ = String(status || '').trim().toLowerCase();
  const rankQ = String(rank || '').trim().toLowerCase();

  return crews.filter((c) => {
    if (q) {
      const hay = `${c.fullName || ''} ${cdcOf(c)} ${c.passportNo || ''} ${c.rank || ''} ${c.email || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (vesselQ && !/^all/.test(vesselQ)) {
      if (!vesselLabel(c).toLowerCase().includes(vesselQ)) return false;
    }
    if (statusQ && statusQ !== 'all') {
      if (!statusLabel(c).toLowerCase().includes(statusQ.replace(/on board/, 'onboard'))) return false;
    }
    if (rankQ && !/^all/.test(rankQ)) {
      if (String(c.rank || '').toLowerCase() !== rankQ) return false;
    }
    return true;
  });
}

export { createQuickAddCrewFromForm };
