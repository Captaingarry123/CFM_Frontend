/**
 * Shared helpers to wire existing portal HTML/JSX forms to /api/crew-changes
 * without redesigning UI. Reads fields by label text inside .fi / .fg blocks.
 */
import toast from 'react-hot-toast';
import { getClientVessels } from '../constants/clientFleet';
import {
  createCrewChange,
  submitCrewChange,
  listCrewChanges,
  actOnApproval,
  getMyApprovalInbox,
  getApprovalHistory,
  completeCrewChange,
} from './crewChangesApi';

const normalizeLabel = (value = '') =>
  String(value || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[*:]/g, '')
    .trim();

/** Word-boundary match so matcher "date" does not hit label "Candidate". */
export function labelFieldMatches(label, matcher) {
  const l = normalizeLabel(label);
  const m = normalizeLabel(matcher);
  if (!l || !m) return false;
  if (l === m) return true;
  try {
    const escaped = m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
    return new RegExp(`(?:^|\\s)${escaped}(?:\\s|$)`).test(l);
  } catch {
    return l.includes(m);
  }
}

export function readFieldByLabel(root, labelMatchers = []) {
  if (!root) return '';
  const matchers = (Array.isArray(labelMatchers) ? labelMatchers : [labelMatchers]).map(normalizeLabel);
  const blocks = root.querySelectorAll('.fi, .fg, .form-row > div');
  for (const block of blocks) {
    const labelEl = block.querySelector('label, .fl');
    const label = normalizeLabel(labelEl?.textContent || '');
    if (!label || !matchers.some((m) => labelFieldMatches(label, m))) continue;
    const input = block.querySelector('input, select, textarea');
    if (!input) continue;
    return String(input.value || '').trim();
  }
  return '';
}

export function resolveVesselId(vesselValue) {
  const raw = String(vesselValue || '').trim();
  if (!raw || /select/i.test(raw) || raw === '-') return '';
  if (/^[a-f\d]{24}$/i.test(raw)) return raw;
  const vessels = getClientVessels();
  const match = vessels.find(
    (v) => String(v.id) === raw || String(v.name).toLowerCase() === raw.toLowerCase()
  );
  return match?.id || '';
}

export function statusBadgeClass(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'completed' || s === 'approved') return 'b b-green';
  if (s === 'pending_approval' || s === 'pending') return 'b b-gold';
  if (s === 'draft') return 'b b-blue';
  if (s === 'rejected' || s === 'cancelled') return 'b b-red';
  return 'b b-blue';
}

export function formatStatusLabel(status) {
  const map = {
    draft: 'Draft',
    pending_approval: 'Pending Approval',
    approved: 'Approved',
    completed: 'Completed',
    rejected: 'Rejected',
    cancelled: 'Cancelled',
  };
  return map[status] || status || '—';
}

export function formatDateShort(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' });
}

export function signerDisplay(signers = []) {
  if (!Array.isArray(signers) || !signers.length) return '—';
  return signers
    .map((s) => {
      if (s?.name) return s.name;
      const p = s?.crew?.personalInfo;
      if (p) return [p.firstName, p.lastName].filter(Boolean).join(' ') || '—';
      return '—';
    })
    .join(', ');
}

export function rankDisplay(item) {
  const fromOn = item?.onSigners?.[0]?.rank;
  const fromOff = item?.offSigners?.[0]?.rank;
  return fromOn || fromOff || '—';
}

export function vesselNameOf(item) {
  if (!item?.vessel) return '—';
  if (typeof item.vessel === 'object') return item.vessel.name || '—';
  return String(item.vessel);
}

/**
 * Map UI "Change Reason" labels to backend CrewChange.changeType enum.
 */
export function normalizeChangeType(raw = '') {
  const value = String(raw || '').trim();
  if (!value) return 'Planned Rotation';

  const allowed = new Set([
    'Planned Rotation',
    'Relief Rotation',
    'Emergency Replacement',
    'Contract Completion',
    'Medical Repatriation',
    'Medical',
    'Compassionate',
    'Performance',
    'Dry Dock',
    'Sign On',
    'Sign Off',
    'Transfer',
    'Other',
  ]);
  if (allowed.has(value)) return value;

  const key = value.toLowerCase();
  if (key.includes('relief') || key.includes('rotation') || key.includes('planned')) {
    return 'Relief Rotation';
  }
  if (key.includes('emergency')) return 'Emergency Replacement';
  if (key.includes('contract')) return 'Contract Completion';
  if (key.includes('medical') || key.includes('repatriat')) return 'Medical Repatriation';
  if (key.includes('compassion')) return 'Compassionate';
  if (key.includes('performance') || key.includes('disciplin')) return 'Performance';
  if (key.includes('dry')) return 'Dry Dock';
  if (key.includes('sign on') || key.includes('sign-on')) return 'Sign On';
  if (key.includes('sign off') || key.includes('sign-off')) return 'Sign Off';
  if (key.includes('transfer')) return 'Transfer';
  return 'Other';
}

export function parseFormDate(raw) {
  if (!raw) return undefined;
  const str = String(raw).trim();
  if (!str) return undefined;
  const dmy = str.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
  if (dmy) {
    const iso = `${dmy[3]}-${dmy[2].padStart(2, '0')}-${dmy[1].padStart(2, '0')}`;
    return iso;
  }
  const d = new Date(str);
  if (Number.isNaN(d.getTime())) return str;
  return d.toISOString().slice(0, 10);
}

/**
 * Build create payload from an existing form root (modal / plan panel).
 */
export function buildCrewChangePayloadFromForm(root) {
  const vesselRaw =
    readFieldByLabel(root, ['vessel']) ||
    root.querySelector('select[data-vessel-source]')?.value ||
    '';
  const vesselId = resolveVesselId(vesselRaw);
  const changeType = normalizeChangeType(
    readFieldByLabel(root, ['change type', 'change reason', 'reason', 'emergency type']) ||
      'Planned Rotation'
  );
  const port = readFieldByLabel(root, ['port', 'preferred port']);
  const targetDateRaw = readFieldByLabel(root, [
    'target date',
    'planned date',
    'requested join date',
    'preferred date',
    'replacement needed by',
  ]);
  const targetDate = parseFormDate(targetDateRaw);
  const notes = readFieldByLabel(root, [
    'notes',
    'handover notes',
    'additional notes',
    "master's remarks",
    'cm notes',
    'emergency description',
  ]);
  const offName = readFieldByLabel(root, [
    'sign-off crew',
    'off-signing crew',
    'current crew member',
    'current crew',
    'crew to be relieved',
  ]);
  const onName = readFieldByLabel(root, [
    'replacement crew',
    'on-signing crew',
    'sign-on',
  ]);
  const rank = readFieldByLabel(root, ['rank', 'position', 'rank affected']);

  const offSigners = offName ? [{ name: offName, rank }] : [];
  const onSigners = onName ? [{ name: onName, rank }] : [];

  return {
    vesselId,
    vesselRaw,
    changeType,
    port,
    targetDate: targetDate || undefined,
    notes,
    reason: changeType,
    onSigners,
    offSigners,
  };
}

export async function createFromForm(root, { submit = false } = {}) {
  const payload = buildCrewChangePayloadFromForm(root);
  if (!payload.vesselId) {
    toast.error('Select a valid vessel before saving.');
    return null;
  }
  if (!payload.onSigners.length && !payload.offSigners.length) {
    toast.error('Add at least one sign-on or sign-off crew member.');
    return null;
  }

  const { vesselRaw, ...body } = payload;
  void vesselRaw;

  try {
    const createRes = await createCrewChange(body);
    const created = createRes?.data?.data || createRes?.data;
    if (!created?._id) {
      toast.error('Failed to create crew change.');
      return null;
    }

    if (submit) {
      const submitRes = await submitCrewChange(created._id);
      const submitted = submitRes?.data?.data || submitRes?.data;
      toast.success(`Submitted ${submitted?.referenceCode || created.referenceCode} for approval`);
      return submitted || created;
    }

    toast.success(`Draft saved: ${created.referenceCode}`);
    return created;
  } catch (err) {
    toast.error(err?.response?.data?.message || err.message || 'Crew change request failed');
    throw err;
  }
}

export async function decideApproval(approvalId, action, comments = '') {
  if (!approvalId) {
    toast.error('No approval selected.');
    return null;
  }
  const isApprove = action === true || action === 'approved' || action === 'approve';
  const res = await actOnApproval(approvalId, {
    approved: isApprove,
    action: isApprove ? 'approved' : 'rejected',
    comments,
  });
  toast.success(res?.data?.message || `Approval ${isApprove ? 'approved' : 'rejected'}`);
  return res?.data;
}

export async function fetchCrewChangesForTab(tab) {
  const params =
    tab === 'completed'
      ? { status: 'completed' }
      : tab === 'rejected'
        ? { status: 'rejected' }
      : tab === 'cancelled'
        ? { status: 'cancelled' }
        : tab === 'in_progress' || tab === 'progress'
          ? { tab: 'in_progress' }
          : tab === 'upcoming'
            ? { tab: 'upcoming' }
            : tab === 'approved'
              ? { status: 'approved' }
              : tab === 'all'
                ? {}
                : {};
  const res = await listCrewChanges(params);
  return res?.data?.data || [];
}

/** Completed + rejected + cancelled for History / closed-items tabs */
export async function fetchCrewChangeHistory() {
  const [completed, rejected, cancelled] = await Promise.all([
    fetchCrewChangesForTab('completed'),
    fetchCrewChangesForTab('rejected'),
    fetchCrewChangesForTab('cancelled'),
  ]);
  const byId = new Map();
  [...completed, ...rejected, ...cancelled].forEach((item) => {
    byId.set(String(item._id), item);
  });
  return [...byId.values()].sort(
    (a, b) =>
      new Date(b.updatedAt || b.rejectedAt || b.completedAt || b.createdAt) -
      new Date(a.updatedAt || a.rejectedAt || a.completedAt || a.createdAt)
  );
}

/** Manager "All Changes" — every status */
export async function fetchAllCrewChanges() {
  return fetchCrewChangesForTab('all');
}

export async function fetchApprovalInbox() {
  const res = await getMyApprovalInbox();
  return res?.data?.data || [];
}

export async function fetchApprovalHistory() {
  const res = await getApprovalHistory({ type: 'crew_change' });
  return res?.data?.data || [];
}

export async function masterComplete(id) {
  const res = await completeCrewChange(id);
  toast.success(res?.data?.message || 'Crew change completed');
  return res?.data?.data;
}

/**
 * Replace first table tbody in root with crew-change rows (Officer/Supt HTML tables).
 * Columns expected: Change #, Vessel, Off, On, Rank, Port, Date, Travel?, Status, Actions
 */
export function paintLoadingTable(root, message = 'Loading…') {
  if (!root) return;
  const tables = root.querySelectorAll('table');
  tables.forEach((table) => {
    let tbody = table.querySelector('tbody');
    if (!tbody) {
      tbody = document.createElement('tbody');
      table.appendChild(tbody);
    }
    const cols = table.querySelectorAll('thead th').length || 10;
    tbody.innerHTML = `<tr><td colspan="${cols}" style="text-align:center;padding:16px;color:var(--text2)">${message}</td></tr>`;
  });
}

export function updateCrewChangeStatCards(root, items = []) {
  if (!root) return;
  const counts = {
    upcoming: items.filter((i) => ['draft', 'pending_approval', 'approved'].includes(i.status)).length,
    inProgress: items.filter((i) => ['pending_approval', 'approved'].includes(i.status)).length,
    completed: items.filter((i) => i.status === 'completed').length,
    pendingApproval: items.filter((i) => i.status === 'pending_approval').length,
    draft: items.filter((i) => i.status === 'draft').length,
  };

  const cards = root.querySelectorAll('.sc');
  cards.forEach((card) => {
    const label = String(card.querySelector('.sl')?.textContent || '').toLowerCase();
    const sv = card.querySelector('.sv');
    if (!sv) return;
    if (label.includes('upcoming')) sv.textContent = String(counts.upcoming);
    else if (label.includes('in progress')) sv.textContent = String(counts.inProgress);
    else if (label.includes('completed')) sv.textContent = String(counts.completed);
    else if (label.includes('pending')) sv.textContent = String(counts.pendingApproval);
    else if (label.includes('draft')) sv.textContent = String(counts.draft);
  });
}

export function paintCrewChangeSelects(root, items = []) {
  if (!root) return;
  const selects = root.querySelectorAll('select');
  selects.forEach((select) => {
    const label = String(
      select.closest('.fi, .fg')?.querySelector('label, .fl')?.textContent || ''
    ).toLowerCase();
    if (!label.includes('crew change') && !label.includes('select approval') && !label.includes('change #')) {
      return;
    }
    const first = select.options[0] ? select.options[0].outerHTML : '<option value="">-- Select --</option>';
    const options = items
      .map((item) => {
        const ref = item.referenceCode || item._id;
        const vessel = vesselNameOf(item);
        return `<option value="${item._id}">${ref} — ${vessel}</option>`;
      })
      .join('');
    select.innerHTML = `${first}${options}`;
  });
}

export function paintCrewChangeTable(root, items, { showComplete = false } = {}) {
  if (!root) return;
  const table = root.querySelector('table');
  if (!table) return;
  let tbody = table.querySelector('tbody');
  if (!tbody) {
    tbody = document.createElement('tbody');
    table.appendChild(tbody);
  }

  tbody.innerHTML = '';

  const headerCells = Array.from(table.querySelectorAll('thead th'));
  const headers = headerCells.map((th) =>
    String(th.textContent || '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase()
  );
  const colCount = headers.length || 10;

  if (!items.length) {
    tbody.innerHTML = `<tr><td colspan="${colCount}" style="text-align:center;padding:16px;color:var(--text2)">No crew changes found.</td></tr>`;
    return;
  }

  const cellFor = (header, item) => {
    const h = header;
    if (h.includes('change #') || h === 'req id' || h === 'cc id' || h === 'id' || h === 'request #') {
      return item.referenceCode || item._id;
    }
    if (h.includes('vessel')) return vesselNameOf(item);
    if (h.includes('off')) return signerDisplay(item.offSigners);
    if (h.includes('on-signer') || h.includes('on signer') || h.includes('replacement')) {
      return signerDisplay(item.onSigners);
    }
    if (h.includes('rank') || h.includes('position')) return rankDisplay(item);
    if (h.includes('port')) return item.port || '—';
    if (h === 'date' || h.includes('join date') || h.includes('target')) {
      return formatDateShort(item.targetDate || item.createdAt);
    }
    if (h.includes('planned')) return formatDateShort(item.targetDate || item.createdAt);
    if (h.includes('actual')) return formatDateShort(item.completedAt) || '—';
    if (h.includes('variance')) return '—';
    if (h.includes('cost') || h.includes('amount')) return '—';
    if (h.includes('travel')) {
      return '<span class="b b-gray">—</span>';
    }
    if (h.includes('status')) {
      return `<span class="${statusBadgeClass(item.status)}">${formatStatusLabel(item.status)}</span>`;
    }
    if (h.includes('submitted') || h.includes('from') || h.includes('managed')) {
      return item.createdByName || item.requestedByName || '—';
    }
    if (h.includes('reason') || h.includes('type') || h.includes('description') || h.includes('subject')) {
      return item.changeType || item.reason || item.notes || '—';
    }
    if (h.includes('current crew')) return signerDisplay(item.offSigners);
    if (h.includes('manning')) return '—';
    if (h.includes('action')) {
      const id = item._id;
      const completeBtn =
        showComplete && item.status === 'approved'
          ? `<button type="button" class="tbtn tbtn-g tbtn-sm" data-cc-complete="${id}"><i class="fa-solid fa-check"></i> Complete</button>`
          : '';
      const submitBtn =
        item.status === 'draft'
          ? `<button type="button" class="tbtn tbtn-primary tbtn-sm" data-cc-submit="${id}"><i class="fa-solid fa-paper-plane"></i> Submit for Approval</button>`
          : '';
      return `<div class="cc-actions-cell">
          <button type="button" class="tbtn tbtn-sm" data-cc-view="${id}"><i class="fa-solid fa-eye"></i> View</button>
          ${submitBtn}
          ${completeBtn}
        </div>`;
    }
    return '—';
  };

  // Fallback layout if thead missing/unexpected
  const useHeaders = headers.length > 0;

  tbody.innerHTML = items
    .map((item) => {
      if (!useHeaders) {
        const id = item._id;
        const submitBtn =
          item.status === 'draft'
            ? `<button type="button" class="tbtn tbtn-primary tbtn-sm" data-cc-submit="${id}"><i class="fa-solid fa-paper-plane"></i> Submit for Approval</button>`
            : '';
        return `<tr data-cc-id="${id}">
          <td>${item.referenceCode || id}</td>
          <td>${vesselNameOf(item)}</td>
          <td>${signerDisplay(item.offSigners)}</td>
          <td>${signerDisplay(item.onSigners)}</td>
          <td>${rankDisplay(item)}</td>
          <td>${item.port || '—'}</td>
          <td>${formatDateShort(item.targetDate || item.createdAt)}</td>
          <td><span class="b b-gray">—</span></td>
          <td><span class="${statusBadgeClass(item.status)}">${formatStatusLabel(item.status)}</span></td>
          <td><div class="cc-actions-cell">
            <button type="button" class="tbtn tbtn-sm" data-cc-view="${id}"><i class="fa-solid fa-eye"></i> View</button>
            ${submitBtn}
          </div></td>
        </tr>`;
      }

      const tds = headers
        .map((h) => {
          const isActions = h.includes('action');
          const style = isActions
            ? ' style="white-space:nowrap;vertical-align:middle"'
            : '';
          return `<td${style}>${cellFor(h, item)}</td>`;
        })
        .join('');
      return `<tr data-cc-id="${item._id}">${tds}</tr>`;
    })
    .join('');
}

/**
 * Paint approval inbox table rows matching thead columns.
 */
export function paintApprovalTable(root, items) {
  if (!root) return;
  const table = root.querySelector('table');
  if (!table) return;
  let tbody = table.querySelector('tbody');
  if (!tbody) {
    tbody = document.createElement('tbody');
    table.appendChild(tbody);
  }

  tbody.innerHTML = '';

  const headers = Array.from(table.querySelectorAll('thead th')).map((th) =>
    String(th.textContent || '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase()
  );
  const colCount = headers.length || 10;

  if (!items.length) {
    tbody.innerHTML = `<tr><td colspan="${colCount}" style="text-align:center;padding:16px;color:var(--text2)">No pending approvals.</td></tr>`;
    return;
  }

  const cellFor = (header, item) => {
    const h = header;
    const id = item._id;
    const ref = item.referenceCode || id;
    if (h.includes('id') || h.includes('request') || h.includes('req') || h === '#') return ref;
    if (h.includes('type')) return '<span class="b b-teal">Crew Change</span>';
    if (h.includes('subject') || h.includes('description')) {
      return item.title || item.description || 'Crew Change';
    }
    if (h.includes('from') || h.includes('submitted') || h.includes('approver')) {
      return item.requestedByName || '—';
    }
    if (h.includes('vessel')) return item.vessel?.name || '—';
    if (h.includes('amount') || h.includes('cost')) return '—';
    if (h.includes('priority') || h.includes('sla')) return '<span class="b b-gold">Normal</span>';
    if (h.includes('date') || h.includes('join')) return formatDateShort(item.createdAt);
    if (h.includes('status')) return '<span class="b b-gold">Pending</span>';
    if (h.includes('position') || h.includes('rank')) return '—';
    if (h.includes('current') || h.includes('replacement') || h.includes('reason') || h.includes('manning')) {
      return '—';
    }
    if (h.includes('action')) {
      const relatedId =
        item.relatedId?._id ||
        (typeof item.relatedId === 'string' ? item.relatedId : '') ||
        '';
      const viewBtn = relatedId
        ? `<button type="button" class="tbtn tbtn-sm" data-cc-view="${relatedId}"><i class="fa-solid fa-eye"></i> View</button>`
        : '';
      return `<div class="cc-actions-cell">
          ${viewBtn}
          <button type="button" class="tbtn green" data-approval-act="approved" data-approval-id="${id}">
            <i class="fa-solid fa-check"></i> Approve
          </button>
          <button type="button" class="tbtn danger" data-approval-act="rejected" data-approval-id="${id}">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>`;
    }
    return '—';
  };

  tbody.innerHTML = items
    .map((item) => {
      if (!headers.length) {
        const id = item._id;
        const ref = item.referenceCode || id;
        return `<tr data-approval-id="${id}">
          <td>${ref}</td>
          <td><span class="b b-teal">Crew Change</span></td>
          <td>${item.title || item.description || 'Crew Change'}</td>
          <td>${item.requestedByName || '—'}</td>
          <td>${item.vessel?.name || '—'}</td>
          <td>${formatDateShort(item.createdAt)}</td>
          <td><span class="b b-gold">Pending</span></td>
          <td><div class="cc-actions-cell">
            ${
              item.relatedId?._id || item.relatedId
                ? `<button type="button" class="tbtn tbtn-sm" data-cc-view="${item.relatedId?._id || item.relatedId}"><i class="fa-solid fa-eye"></i> View</button>`
                : ''
            }
            <button type="button" class="tbtn green" data-approval-act="approved" data-approval-id="${id}"><i class="fa-solid fa-check"></i> Approve</button>
            <button type="button" class="tbtn danger" data-approval-act="rejected" data-approval-id="${id}"><i class="fa-solid fa-xmark"></i></button>
          </div></td>
        </tr>`;
      }
      const tds = headers
        .map((h) => {
          const isActions = h.includes('action');
          const style = isActions ? ' style="white-space:nowrap;vertical-align:middle"' : '';
          return `<td${style}>${cellFor(h, item)}</td>`;
        })
        .join('');
      return `<tr data-approval-id="${item._id}">${tds}</tr>`;
    })
    .join('');
}

export function readDecisionFromApprovalForm(root) {
  const decision = readFieldByLabel(root, ['decision']);
  const comments =
    readFieldByLabel(root, ['comments', 'conditions', 'cm remarks', 'remarks']) || '';
  const d = normalizeLabel(decision);
  if (d.includes('reject')) return { action: 'rejected', comments };
  if (d.includes('approve') || d.includes('approved')) return { action: 'approved', comments };
  return { action: '', comments };
}

export function buttonText(el) {
  return String(el?.textContent || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}
