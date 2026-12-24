/**
 * Shared helpers to wire existing portal HTML/JSX forms to /api/crew-changes
 * without redesigning UI. Reads fields by label text inside .fi / .fg blocks.
 */
import toast from 'react-hot-toast';
import { getClientVessels } from '../constants/clientFleet';
import {
  normalizeSignerEntry,
  parseSignerOptionLabel,
  sanitizeDisplayText,
} from '../utils/sanitizeDisplayText';
import {
  createCrewChange,
  updateCrewChange,
  submitCrewChange,
  listCrewChanges,
  actOnApproval,
  getMyApprovalInbox,
  getApprovalInboxApi,
  getApprovalHistory,
  getApproval,
  completeCrewChange,
  deleteCrewChange,
} from './crewChangesApi';
import { emitCrewChangeDelete, emitSignOnOffChange } from './socket';
import { appConfirm } from '../utils/appDialog';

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
    pending: 'Pending Approval',
    approved: 'Approved',
    completed: 'Completed',
    rejected: 'Rejected',
    cancelled: 'Cancelled',
  };
  return map[status] || status || '—';
}

export function durationFromSignOnOff(startValue, endValue) {
  if (!startValue || !endValue) return '';
  const start = new Date(startValue);
  const end = new Date(endValue);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) return '';
  let months = (end.getUTCFullYear() - start.getUTCFullYear()) * 12 + (end.getUTCMonth() - start.getUTCMonth());
  let days = end.getUTCDate() - start.getUTCDate();
  if (days < 0) {
    months -= 1;
    days += new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), 0)).getUTCDate();
  }
  const parts = [];
  if (months > 0) parts.push(months === 1 ? '1 month' : `${months} months`);
  if (days > 0) parts.push(days === 1 ? '1 day' : `${days} days`);
  return parts.join(' ') || '0 days';
}

export function formatDateShort(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' });
}

function formatSignerLine(signer) {
  if (!signer) return '—';
  const p = signer?.crew?.personalInfo;
  if (p) {
    const name = sanitizeDisplayText([p.firstName, p.lastName].filter(Boolean).join(' '));
    const rank = sanitizeDisplayText(signer.rank || '');
    if (name && rank) return `${name} – ${rank}`;
    return name || '—';
  }
  if (signer?.name) {
    const parsed = parseSignerOptionLabel(signer.name);
    const rank = sanitizeDisplayText(signer.rank || parsed.rank || '');
    const name = parsed.name || sanitizeDisplayText(signer.name);
    if (parsed.meta) {
      return rank ? `${name} – ${rank} (${parsed.meta})` : `${name} (${parsed.meta})`;
    }
    if (rank && rank !== name) return `${name} – ${rank}`;
    return name || '—';
  }
  return '—';
}

export function signerDisplay(signers = []) {
  if (!Array.isArray(signers) || !signers.length) return '—';
  return signers.map((s) => formatSignerLine(s)).join(', ');
}

export function rankDisplay(item) {
  const fromOn = item?.onSigners?.[0]?.rank;
  const fromOff = item?.offSigners?.[0]?.rank;
  return sanitizeDisplayText(fromOn || fromOff || '') || '—';
}

export function vesselNameOf(item) {
  if (item?.vesselName) return sanitizeDisplayText(item.vesselName);
  if (!item?.vessel) return '—';
  if (typeof item.vessel === 'object') return sanitizeDisplayText(item.vessel.name || '') || '—';
  return sanitizeDisplayText(String(item.vessel)) || '—';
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

  const offEntry = offName ? normalizeSignerEntry(offName, rank) : null;
  const onEntry = onName ? normalizeSignerEntry(onName, rank) : null;
  const offSigners = offEntry ? [offEntry] : [];
  const onSigners = onEntry ? [onEntry] : [];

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

export async function saveHandoverNotes({ crewChangeId, handoverNotes = '', specialEquipmentTraining = '' }) {
  if (!crewChangeId) {
    toast.error('Select a crew change first.');
    return null;
  }
  const res = await updateCrewChange(crewChangeId, {
    handoverNotes,
    specialEquipmentTraining,
  });
  toast.success('Handover notes saved — live across all portals');
  return res?.data?.data || res?.data;
}

const calendarDayCache = new WeakMap();

export function isBackendCrewChangeId(id) {
  return Boolean(id && /^[a-f\d]{24}$/i.test(String(id)));
}

/** Main table tab: 0 = Upcoming, 3 = History */
export function crewChangeTableTabIndex(item) {
  const status = String(item?.status || '').toLowerCase();
  if (['completed', 'rejected', 'cancelled'].includes(status)) return 3;
  return 0;
}

export function highlightCrewChangeRow(root, id) {
  if (!root || !id) return false;
  root.querySelectorAll('tr[data-cc-id].cc-row-highlight').forEach((tr) => {
    tr.classList.remove('cc-row-highlight');
  });
  const row = root.querySelector(`tr[data-cc-id="${CSS.escape(String(id))}"]`);
  if (!row) return false;
  row.classList.add('cc-row-highlight');
  row.style.outline = '2px solid var(--brand, #0fc4b5)';
  row.style.background = 'rgba(15,196,181,.14)';
  row.scrollIntoView({ behavior: 'smooth', block: 'center' });
  window.setTimeout(() => {
    row.classList.remove('cc-row-highlight');
    row.style.outline = '';
    row.style.background = '';
  }, 3200);
  return true;
}

/** All crew-change rows cached for a calendar grid day (ISO date key). */
export function getCalendarDayItems(grid, dayKey) {
  if (!grid || !dayKey) return [];
  const byDay = calendarDayCache.get(grid);
  return byDay?.get(dayKey) || [];
}

/** Paint a 6-week calendar grid from live crew-change target dates */
export function paintCrewChangeCalendar(root, items = []) {
  if (!root) return;
  const grid = root.querySelector('[data-cc-calendar]');
  if (!grid) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(today);
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));

  const byDay = new Map();
  dedupeCrewChangesById(items).forEach((item) => {
    const raw = item.targetDate || item.createdAt;
    if (!raw) return;
    const d = new Date(raw);
    if (Number.isNaN(d.getTime())) return;
    d.setHours(0, 0, 0, 0);
    const key = d.toISOString().slice(0, 10);
    if (!byDay.has(key)) byDay.set(key, []);
    byDay.get(key).push(item);
  });

  calendarDayCache.set(grid, byDay);

  const dayNames = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  const cells = dayNames
    .map(
      (name) =>
        `<div style="text-align:center;padding:6px;font-size:10px;color:var(--text2);font-weight:700;letter-spacing:.4px">${name}</div>`
    )
    .join('');

  const dayBlocks = [];
  for (let i = 0; i < 42; i += 1) {
    const day = new Date(start);
    day.setDate(start.getDate() + i);
    const key = day.toISOString().slice(0, 10);
    const dayItems = byDay.get(key) || [];
    const isToday = key === today.toISOString().slice(0, 10);
    const badges = dayItems
      .slice(0, 3)
      .map((item) => {
        const rank = rankDisplay(item);
        const vessel = vesselNameOf(item).split(' ').slice(-1)[0] || 'CC';
        const bg =
          item.status === 'approved'
            ? 'var(--brand)'
            : item.status === 'pending_approval'
              ? 'var(--gold)'
              : '#e84545';
        const color = item.status === 'pending_approval' ? '#000' : '#fff';
        return `<span style="display:block;font-size:9px;background:${bg};color:${color};padding:1px 5px;border-radius:3px;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis" title="${item.referenceCode || ''} — ${vesselNameOf(item)}">${rank} ${vessel}</span>`;
      })
      .join('');
    const hiddenCount = dayItems.length - 3;
    const extra =
      hiddenCount > 0
        ? `<button type="button" class="cc-cal-more-btn" data-cc-cal-more="1" data-cc-cal-day="${key}" title="View all ${dayItems.length} crew changes" style="display:block;margin-top:4px;padding:0;border:none;background:none;font-size:9px;color:var(--brand);cursor:pointer;text-decoration:underline;font-weight:600">+${hiddenCount} more</button>`
        : '';
    dayBlocks.push(
      `<div class="cc-cal-day-cell" data-cc-cal-day="${key}" style="background:${isToday ? 'rgba(15,196,181,.12)' : 'var(--card2)'};padding:8px;border-radius:6px;min-height:60px;border:1px solid ${isToday ? 'var(--brand)' : 'var(--border)'}"><span style="font-size:11px;color:var(--text2)">${day.getDate()}${dayItems.length ? ` <span style="font-size:9px;color:var(--brand)">(${dayItems.length})</span>` : ''}</span>${badges}${extra}</div>`
    );
  }

  grid.innerHTML = `<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px">${cells}${dayBlocks.join('')}</div>`;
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
  const raw = String(action === true ? 'approved' : action || '').toLowerCase();
  const isChanges = ['request_changes', 'changes_requested', 'return'].includes(raw);
  const isApprove = raw === 'approved' || raw === 'approve' || action === true;
  const decision = isChanges ? 'request_changes' : (isApprove ? 'approved' : 'rejected');
  const res = await actOnApproval(approvalId, {
    approved: isApprove,
    action: decision,
    comments,
    remarks: comments,
  });
  toast.success(res?.data?.message || `Approval ${decision.replace(/_/g, ' ')}`);
  return res?.data;
}

const LOCAL_SOO_KEY = 'co-local-signonoff-records';

export function getLocalSignOnOff() {
  try {
    const raw = localStorage.getItem(LOCAL_SOO_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function removeLocalSignOnOff(id) {
  try {
    const existing = getLocalSignOnOff();
    const updated = existing.filter((r) => String(r._id || r.id) !== String(id));
    localStorage.setItem(LOCAL_SOO_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
}

export async function deleteSignOnOffRecord(id) {
  removeLocalSignOnOff(id);
  emitCrewChangeDelete(id);
  if (id && /^[a-f\d]{24}$/i.test(String(id))) {
    try {
      await deleteCrewChange(id);
    } catch (e) {
      console.warn('Backend DELETE error:', e);
    }
  }
}

export function storeLocalSignOnOff(record) {
  try {
    const existing = getLocalSignOnOff();
    const updated = [record, ...existing.filter((r) => String(r._id || r.id) !== String(record._id || record.id))];
    localStorage.setItem(LOCAL_SOO_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
}

export function isSignOnOffRecord(record) {
  const type = String(record?.changeType || '').toLowerCase();
  return type.includes('sign on') || type.includes('sign off');
}

function parseContractMonths(durationStr) {
  if (!durationStr) return null;
  const match = String(durationStr).match(/(\d+(?:\.\d+)?)\s*month/i);
  return match ? Number(match[1]) : null;
}

function addDaysToIsoDate(isoDate, days) {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function addMonthsToIsoDate(isoDate, months) {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;
  d.setMonth(d.getMonth() + months);
  return d.toISOString().slice(0, 10);
}

function resolveCrewMemberName(record) {
  return (
    record?.crewMember ||
    record?.seafarerName ||
    signerDisplay(record?.onSigners) ||
    signerDisplay(record?.offSigners) ||
    '—'
  );
}

function resolveRecordRank(record) {
  const direct = record?.rank;
  if (direct && direct !== '—') return direct;
  const fromRank = rankDisplay(record);
  return fromRank !== '—' ? fromRank : 'C/O';
}

function ganttStatusFromRecord(record, isSignOn) {
  const status = String(record?.status || '').toLowerCase();
  if (status === 'completed' || status === 'approved') {
    return isSignOn ? 'on_board' : 'approaching_end';
  }
  if (status === 'pending_approval' || status === 'draft') return 'reliever_assigned';
  if (status === 'rejected' || status === 'cancelled') return 'gap_emergency';
  return isSignOn ? 'on_board' : 'approaching_end';
}

/** Map a Sign-On/Sign-Off record to a Gantt planner bar. */
export function signOnOffRecordToGanttBar(record) {
  if (!record) return null;
  const isSignOn = String(record.changeType || '').toLowerCase().includes('sign on');
  const targetDate = record.targetDate || record.createdAt?.slice?.(0, 10) || new Date().toISOString().slice(0, 10);
  const contractMonths = parseContractMonths(record.contractDuration);
  const defaultSpanDays = 7;

  let signOnDate;
  let signOffDate;
  if (isSignOn) {
    signOnDate = targetDate;
    signOffDate = contractMonths
      ? addMonthsToIsoDate(targetDate, contractMonths)
      : addDaysToIsoDate(targetDate, defaultSpanDays);
  } else {
    signOffDate = targetDate;
    signOnDate = contractMonths
      ? addMonthsToIsoDate(targetDate, -contractMonths)
      : addDaysToIsoDate(targetDate, -defaultSpanDays);
  }

  const id = record.id || record._id || `soo-${Date.now()}`;

  return {
    id,
    sourceRecordId: id,
    changeType: isSignOn ? 'Sign On' : 'Sign Off',
    vessel: vesselNameOf(record),
    crewMember: resolveCrewMemberName(record),
    rank: resolveRecordRank(record),
    signOnDate,
    signOffDate,
    portSignOn: isSignOn ? (record.port || '—') : '—',
    portSignOff: !isSignOn ? (record.port || '—') : '—',
    status: ganttStatusFromRecord(record, isSignOn),
    contractDuration: record.contractDuration || '6 months',
    relieverName: record.replacementCrew || '',
    recordStatus: record.status || 'completed',
    otbLetterGenerated: Boolean(record.otbLetterGenerated),
  };
}

export function buildGanttItemsFromSignOnOffRecords(records = []) {
  return records
    .filter(isSignOnOffRecord)
    .map(signOnOffRecordToGanttBar)
    .filter(Boolean)
    .sort((a, b) => new Date(b.signOnDate) - new Date(a.signOnDate));
}

/** Merge sign-on/off records with saved Gantt drag-resize overrides. */
export function mergeGanttWithSignOnOffRecords(savedGanttItems = [], sooRecords = []) {
  const savedById = new Map(
    (Array.isArray(savedGanttItems) ? savedGanttItems : [])
      .filter((item) => item?.id || item?._id)
      .map((item) => [String(item.id || item._id), item])
  );

  return buildGanttItemsFromSignOnOffRecords(sooRecords).map((bar) => {
    const saved = savedById.get(String(bar.id));
    if (!saved) return bar;
    return {
      ...bar,
      signOnDate: saved.signOnDate || bar.signOnDate,
      signOffDate: saved.signOffDate || bar.signOffDate,
    };
  });
}

export async function loadSignOnOffRecordsForGantt() {
  const all = await fetchCrewChangesForTab('all');
  return all.filter(isSignOnOffRecord);
}

export async function loadGanttItemsFromSignOnOffRecords() {
  const records = await loadSignOnOffRecordsForGantt();
  let savedGantt = [];
  try {
    const raw = localStorage.getItem('co-gantt-planner-items-v2');
    savedGantt = raw ? JSON.parse(raw) : [];
  } catch {
    savedGantt = [];
  }
  return mergeGanttWithSignOnOffRecords(savedGantt, records);
}

export async function submitSignOnOffFromForm(panel, type = 'Sign On') {
  if (!panel) return null;
  const isSignOn = type === 'Sign On';

  const crewRaw = readFieldByLabel(panel, ['crew member', 'crew', 'seafarer']);
  const vesselRaw =
    readFieldByLabel(panel, ['vessel']) ||
    panel.querySelector('select[data-vessel-source]')?.value ||
    '';
  const vesselId = resolveVesselId(vesselRaw);
  const rank = readFieldByLabel(panel, ['rank on board', 'rank', 'position']);
  const dateRaw = readFieldByLabel(panel, [
    'sign-on date',
    'sign-off date',
    'date',
    'target date',
  ]);
  const date = parseFormDate(dateRaw);
  const port = readFieldByLabel(panel, [
    'port of embarkation',
    'port of disembarkation',
    'port',
  ]);
  const contractDuration = readFieldByLabel(panel, ['contract duration']);
  const contractType = readFieldByLabel(panel, ['contract type']);
  const wageScale = readFieldByLabel(panel, ['wage scale']);
  const signOffReason = readFieldByLabel(panel, ['sign-off reason', 'reason']);

  const medical = readFieldByLabel(panel, ['medical certificate valid?', 'medical certificate']);
  const stcw = readFieldByLabel(panel, ['all stcw certificates valid?', 'stcw certificates']);
  const flagState = readFieldByLabel(panel, ['flag state endorsement?']);
  const drugAlcohol = readFieldByLabel(panel, ['drug & alcohol test']);
  const otbLetter = readFieldByLabel(panel, ['otb letter generated?']);
  const travel = readFieldByLabel(panel, ['travel arranged?', 'travel arrangement']);
  const notes = readFieldByLabel(panel, ['notes', 'sign-off notes']);

  let crewName = crewRaw ? crewRaw.split('—')[0].trim() : '';
  if (!crewName) {
    crewName = crewRaw ? crewRaw.trim() : '';
  }

  if (!crewName) {
    toast.error('Please select a Crew Member.');
    return null;
  }

  const checklist = {
    medical: medical || 'Yes — Valid',
    stcw: stcw || 'Yes — All Valid',
    flagState: flagState || 'Yes — Valid',
    drugAlcohol: drugAlcohol || 'Passed',
    travel: travel || 'Yes — Booked',
  };

  const payload = {
    vesselId: vesselId || undefined,
    vesselName: vesselRaw || 'MV Nordic Spirit',
    changeType: isSignOn ? 'Sign On' : 'Sign Off',
    port: port || (isSignOn ? 'Fujairah' : 'Singapore'),
    targetDate: date || new Date().toISOString().slice(0, 10),
    reason: isSignOn ? `${contractDuration || '6 months'} (${contractType || 'SEA Contract'})` : (signOffReason || 'Contract Completion'),
    notes: notes || '',
    contractDuration,
    contractType,
    wageScale,
    checklist,
    otbLetterGenerated: otbLetter === 'Yes' || isSignOn,
    onSigners: isSignOn ? [{ name: crewName, rank: rank || 'AB' }] : [],
    offSigners: !isSignOn ? [{ name: crewName, rank: rank || 'C/O' }] : [],
  };

  if (!vesselId) {
    toast.error('Select a valid vessel from the fleet list');
    return null;
  }

  const res = await createCrewChange(payload);
  const createdRecord = res?.data?.data || res?.data;
  if (!createdRecord?._id) {
    toast.error('Failed to save Sign-On/Off record');
    return null;
  }

  toast.success(`${isSignOn ? 'Sign-On' : 'Sign-Off'} record saved (draft)`);
  return createdRecord;
}

export function dedupeCrewChangesById(items = []) {
  const byId = new Map();
  (Array.isArray(items) ? items : []).forEach((item) => {
    const id = String(item?._id || item?.id || '').trim();
    if (!id || id === 'undefined') return;
    byId.set(id, item);
  });
  return [...byId.values()];
}

export async function fetchCrewChangesForTab(tab, { includeLocal = false } = {}) {
  const params =
    tab === 'completed'
      ? { status: 'completed', includeHistory: true }
      : tab === 'rejected'
        ? { status: 'rejected' }
      : tab === 'cancelled'
        ? { status: 'cancelled' }
        : tab === 'pending'
          ? { status: 'pending' }
        : tab === 'in_progress' || tab === 'progress'
          ? { tab: 'in_progress' }
          : tab === 'upcoming'
            ? { tab: 'upcoming' }
            : tab === 'approved'
              ? { status: 'approved' }
              : tab === 'all'
                ? {}
                : {};
  let remoteItems = [];
  try {
    const res = await listCrewChanges(params);
    remoteItems = res?.data?.data || [];
  } catch (err) {
    remoteItems = [];
  }
  if (!includeLocal) {
    return dedupeCrewChangesById(remoteItems);
  }
  const locals = getLocalSignOnOff();
  if (locals.length > 0) {
    const existingIds = new Set(remoteItems.map((item) => String(item._id || item.id)));
    const uniqueLocals = locals.filter((loc) => !existingIds.has(String(loc._id || loc.id)));
    return dedupeCrewChangesById([...uniqueLocals, ...remoteItems]);
  }
  return dedupeCrewChangesById(remoteItems);
}

/** Completed + rejected + cancelled for History / closed-items tabs */
export async function fetchCrewChangeHistory(options = {}) {
  const includeLocal = options.includeLocal !== false;
  const [completed, rejected, cancelled] = await Promise.all([
    fetchCrewChangesForTab('completed', { includeLocal }),
    fetchCrewChangesForTab('rejected', { includeLocal }),
    fetchCrewChangesForTab('cancelled', { includeLocal }),
  ]);
  return dedupeCrewChangesById([...completed, ...rejected, ...cancelled]).sort(
    (a, b) =>
      new Date(b.updatedAt || b.rejectedAt || b.completedAt || b.createdAt) -
      new Date(a.updatedAt || a.rejectedAt || a.completedAt || a.createdAt)
  );
}

/** Bucket upcoming crew changes by target date windows (fleet director / dashboard views). */
export function bucketCrewChangesByDueDate(items = []) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const in30 = new Date(today);
  in30.setDate(in30.getDate() + 30);
  const in90 = new Date(today);
  in90.setDate(in90.getDate() + 90);

  const overdue = [];
  const due30 = [];
  const due30to90 = [];

  items.forEach((c) => {
    const status = String(c.status || '').toLowerCase();
    if (['completed', 'cancelled', 'rejected'].includes(status)) return;
    if (!c.targetDate) {
      due30.push(c);
      return;
    }
    const d = new Date(c.targetDate);
    if (Number.isNaN(d.getTime())) return;
    d.setHours(0, 0, 0, 0);
    if (d < today) overdue.push(c);
    else if (d <= in30) due30.push(c);
    else if (d <= in90) due30to90.push(c);
  });

  return { overdue, due30, due30to90 };
}

export function computeFleetCrewChangeSummary(upcoming = [], history = []) {
  const { overdue, due30, due30to90 } = bucketCrewChangesByDueDate(upcoming);
  const completed = history.filter((i) => String(i.status || '').toLowerCase() === 'completed');
  const now = new Date();
  const completedMtd = completed.filter((i) => {
    const d = new Date(i.completedAt || i.updatedAt || i.createdAt);
    if (Number.isNaN(d.getTime())) return false;
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
  const withRelief = due30to90.filter(
    (i) => Array.isArray(i.onSigners) && i.onSigners.some((s) => s?.name || s?.crew)
  );
  return {
    overdueCount: overdue.length,
    due30Count: due30.length,
    due30to90Count: due30to90.length,
    completedCount: completed.length,
    completedMtdCount: completedMtd.length,
    reliefIdentifiedCount: withRelief.length,
    needsPlanningCount: Math.max(0, due30to90.length - withRelief.length),
    overdue,
    due30,
    due30to90,
    completed,
    completedMtd,
  };
}

/** Live API-only data for Crew Change Planning (no local/static duplicates). */
export async function fetchLiveCrewChangesForPlanning() {
  const [upcoming, history] = await Promise.all([
    fetchCrewChangesForTab('upcoming', { includeLocal: false }),
    fetchCrewChangeHistory({ includeLocal: false }),
  ]);
  const upcomingLive = dedupeCrewChangesById(upcoming).filter((item) => !isSignOnOffRecord(item));
  const historyLive = dedupeCrewChangesById(history).filter((item) => !isSignOnOffRecord(item));
  const historyIds = new Set(historyLive.map((item) => String(item._id || item.id)));
  const upcomingOnly = upcomingLive.filter((item) => !historyIds.has(String(item._id || item.id)));
  return {
    upcoming: upcomingOnly,
    history: historyLive,
    calendar: dedupeCrewChangesById([...upcomingOnly, ...historyLive]),
  };
}

/** Manager "All Changes" — every status */
export async function fetchAllCrewChanges() {
  return fetchCrewChangesForTab('all');
}

export async function fetchApprovalInbox() {
  const res = await getApprovalInboxApi().catch(() => getMyApprovalInbox());
  return res?.data?.data || [];
}

export async function fetchApprovalHistory() {
  const res = await getApprovalHistory();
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

export function computeCrewChangeOverviewStats(upcoming = [], history = []) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const in30 = new Date(today);
  in30.setDate(in30.getDate() + 30);
  const now = new Date();

  const upcoming30 = upcoming.filter((i) => {
    if (!i.targetDate) return true;
    const d = new Date(i.targetDate);
    if (Number.isNaN(d.getTime())) return false;
    d.setHours(0, 0, 0, 0);
    return d >= today && d <= in30;
  });

  const completedMtd = history.filter((i) => {
    if (String(i.status || '').toLowerCase() !== 'completed') return false;
    const d = new Date(i.completedAt || i.updatedAt || i.createdAt);
    if (Number.isNaN(d.getTime())) return false;
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });

  return {
    upcoming30Count: upcoming30.length,
    inProgressCount: upcoming.filter((i) => ['pending_approval', 'approved'].includes(i.status)).length,
    completedMtdCount: completedMtd.length,
    pendingApprovalCount: upcoming.filter((i) => i.status === 'pending_approval').length,
    draftCount: upcoming.filter((i) => i.status === 'draft').length,
  };
}

export function computeCrewChangeHistoryStats(history = []) {
  const now = new Date();
  const yearStart = new Date(now.getFullYear(), 0, 1);
  const completedYtd = history.filter((i) => {
    if (String(i.status || '').toLowerCase() !== 'completed') return false;
    const d = new Date(i.completedAt || i.updatedAt || i.createdAt);
    return !Number.isNaN(d.getTime()) && d >= yearStart;
  });

  let onTime = 0;
  let delayed = 0;
  let totalCost = 0;
  let costCount = 0;

  completedYtd.forEach((item) => {
    const completedAt = new Date(item.completedAt || item.updatedAt || item.createdAt);
    const target = item.targetDate ? new Date(item.targetDate) : null;
    if (target && !Number.isNaN(completedAt.getTime()) && !Number.isNaN(target.getTime())) {
      target.setHours(23, 59, 59, 999);
      if (completedAt <= target) onTime += 1;
      else delayed += 1;
    } else {
      onTime += 1;
    }
    const cost = Number(item.actualCostUSD || 0) + Number(item.travelCostUSD || 0);
    if (cost > 0) {
      totalCost += cost;
      costCount += 1;
    }
  });

  return {
    completedYtdCount: completedYtd.length,
    onTimeRatePct: completedYtd.length ? Math.round((onTime / completedYtd.length) * 100) : 0,
    avgCostUsd: costCount ? totalCost / costCount : 0,
    delayedCount: delayed,
    cancelledCount: history.filter((i) => String(i.status || '').toLowerCase() === 'cancelled').length,
  };
}

function setStatCardValue(panel, labelMatcher, value) {
  if (!panel) return;
  panel.querySelectorAll('.sc').forEach((card) => {
    const label = String(card.querySelector('.sl')?.textContent || '').toLowerCase();
    const sv = card.querySelector('.sv');
    if (!sv || !labelMatcher(label)) return;
    sv.textContent = value;
  });
}

export function updateCrewChangeOverviewStatCards(panel, upcoming = [], history = []) {
  const stats = computeCrewChangeOverviewStats(upcoming, history);
  setStatCardValue(panel, (l) => l.includes('upcoming'), String(stats.upcoming30Count));
  setStatCardValue(panel, (l) => l.includes('in progress'), String(stats.inProgressCount));
  setStatCardValue(panel, (l) => l.includes('completed (mtd)'), String(stats.completedMtdCount));
  setStatCardValue(panel, (l) => l.includes('pending'), String(stats.pendingApprovalCount));
  setStatCardValue(panel, (l) => l.includes('draft'), String(stats.draftCount));
}

export function updateCrewChangeHistoryStatCards(panel, history = []) {
  const stats = computeCrewChangeHistoryStats(history);
  setStatCardValue(panel, (l) => l.includes('completed (ytd)'), String(stats.completedYtdCount));
  setStatCardValue(panel, (l) => l.includes('on-time'), `${stats.onTimeRatePct}%`);
  setStatCardValue(
    panel,
    (l) => l.includes('avg cost'),
    stats.avgCostUsd > 0 ? `$${(stats.avgCostUsd / 1000).toFixed(1)}k` : '—'
  );
  setStatCardValue(panel, (l) => l.includes('delayed'), String(stats.delayedCount));
}

export function updateCrewChangeStatCards(root, items = [], { upcoming, history } = {}) {
  if (!root) return;
  const upcomingItems = upcoming || items.filter(
    (i) => !['completed', 'cancelled', 'rejected'].includes(String(i.status || '').toLowerCase())
  );
  const historyItems = history || items.filter(
    (i) => ['completed', 'cancelled', 'rejected'].includes(String(i.status || '').toLowerCase())
  );
  const overviewPanel = root.querySelector('#ccp-0');
  const historyPanel = root.querySelector('#ccp-3');
  updateCrewChangeOverviewStatCards(overviewPanel, upcomingItems, historyItems);
  updateCrewChangeHistoryStatCards(historyPanel, historyItems);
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
    if (h.includes('off') && !h.includes('sign on / sign off')) return signerDisplay(item.offSigners);
    if (h.includes('on-signer') || h.includes('on signer') || h.includes('replacement')) {
      return signerDisplay(item.onSigners);
    }
    if (h.includes('crew') || h.includes('seafarer') || h.includes('name')) {
      return item.crewMember || item.seafarerName || signerDisplay(item.onSigners) || signerDisplay(item.offSigners) || '—';
    }
    if (h.includes('rank') || h.includes('position')) return rankDisplay(item);
    if (h.includes('port')) return item.port || '—';
    if (h === 'date' || h.includes('join date') || h.includes('target')) {
      return formatDateShort(item.targetDate || item.createdAt);
    }
    if (h.includes('planned')) return formatDateShort(item.targetDate || item.createdAt);
    if (h.includes('actual')) return formatDateShort(item.completedAt) || '—';
    if (h.includes('otb')) {
      return item.otbLetterGenerated || item.otbLetter
        ? '<span class="b green">Issued</span>'
        : '<span class="b b-gray">—</span>';
    }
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
      const id = item._id || item.id;
      const isSoo = String(id).startsWith('soo-') || item.seafarerName || item.crewMember;
      const completeBtn =
        showComplete && item.status === 'approved'
          ? `<button type="button" class="tbtn tbtn-g tbtn-sm" data-cc-complete="${id}"><i class="fa-solid fa-check"></i> Complete</button>`
          : '';
      const submitBtn =
        item.status === 'draft'
          ? `<button type="button" class="tbtn tbtn-primary tbtn-sm" data-cc-submit="${id}"><i class="fa-solid fa-paper-plane"></i> Submit for Approval</button>`
          : '';
      const viewBtn = isSoo
        ? `<button type="button" class="tbtn tbtn-sm" data-soo-view="${id}"><i class="fa-solid fa-eye"></i> View</button>`
        : `<button type="button" class="tbtn tbtn-sm" data-cc-view="${id}"><i class="fa-solid fa-eye"></i> View</button>`;
      const deleteBtn = `<button type="button" class="tbtn tbtn-sm co-del-btn" data-soo-delete="${id}" style="color:#ef4444;border-color:rgba(239,68,68,0.35);background:rgba(239,68,68,0.08)"><i class="fa-solid fa-trash-can"></i> Delete</button>`;

      return `<div class="cc-actions-cell" style="display:inline-flex;gap:6px;align-items:center;white-space:nowrap">
          ${viewBtn}
          ${deleteBtn}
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

/** Map logged-in user → backend roleKey for approval step checks */
export function resolveActorRoleKey(user = {}) {
  const raw = String(
    user?.portalRole || user?.roleKey || user?.staffDesignation || user?.designation || user?.role || ''
  ).toLowerCase();
  if (raw.includes('crewing_superintendent') || raw.includes('crew supt') || raw.includes('superintendent')) {
    return 'crewing_superintendent';
  }
  if (raw.includes('crewing_manager') || raw.includes('crew manager')) return 'crewing_manager';
  if (raw.includes('senior') && raw.includes('officer')) return 'senior_crewing_officer';
  if (raw.includes('crewing_officer') || raw.includes('crewing officer')) return 'crewing_officer';
  if (raw.includes('hr_director') || raw.includes('hr director')) return 'hr_director';
  if (raw.includes('fleet_director') || raw.includes('fleet director')) return 'fleet_director';
  if (raw.includes('md_director') || raw.includes('md') || raw.includes('director')) return 'md_director';
  if (raw.includes('dpa')) return 'dpa';
  return raw.replace(/[\s-]+/g, '_') || '';
}

const CONTRACT_APPROVER_ROLE_KEYS = ['crewing_manager', 'crewing_superintendent'];

export function canActorActOnApproval(item, actorRoleKey) {
  if (!item || !actorRoleKey) return false;
  if (String(item.status || '').toLowerCase() !== 'pending') return false;
  const type = String(item.type || '').toLowerCase();
  if (type === 'contract') {
    return CONTRACT_APPROVER_ROLE_KEYS.includes(String(actorRoleKey));
  }
  return String(item.currentApprover || '') === String(actorRoleKey);
}

export function buildApprovalActionCell(item, options = {}) {
  const id = item._id || item.id;
  const relatedId =
    item.relatedId?._id ||
    (typeof item.relatedId === 'string' ? item.relatedId : '') ||
    '';
  const relatedType = String(item.relatedType || item.type || '').toLowerCase();
  const readOnly = options.readOnly === true;
  const submitterView = options.submitterView === true;
  const actorRoleKey = options.actorRoleKey || '';
  const canAct = !readOnly && !submitterView && canActorActOnApproval(item, actorRoleKey);

  const viewBtn = relatedId && relatedType === 'crew_change'
    ? `<button type="button" class="apr-btn apr-btn-view" data-cc-view="${relatedId}" data-approval-id="${id}" data-approval-type="${relatedType}" title="View details"><i class="fa-solid fa-eye"></i><span>View</span></button>`
    : `<button type="button" class="apr-btn apr-btn-view" data-approval-view="${id}" data-approval-id="${id}" data-approval-type="${relatedType}" title="View details"><i class="fa-solid fa-eye"></i><span>View</span></button>`;

  if (canAct) {
    return `<div class="approval-actions cc-actions-cell">
      ${viewBtn}
      <button type="button" class="apr-btn apr-btn-approve" data-approval-act="approved" data-approval-id="${id}" title="Approve this request">
        <i class="fa-solid fa-check"></i><span>Approve</span>
      </button>
      <button type="button" class="apr-btn apr-btn-reject" data-approval-act="rejected" data-approval-id="${id}" title="Reject this request">
        <i class="fa-solid fa-xmark"></i><span>Reject</span>
      </button>
    </div>`;
  }

  if (submitterView) {
    return `<div class="approval-actions cc-actions-cell">${viewBtn}</div>`;
  }

  const awaiting = item.currentApproverLabel
    ? `<span class="apr-btn apr-btn-await" title="Waiting for ${item.currentApproverLabel}"><i class="fa-solid fa-hourglass-half"></i> ${item.currentApproverLabel}</span>`
    : '';

  return `<div class="approval-actions cc-actions-cell">${viewBtn}${awaiting}</div>`;
}

/**
 * Paint approval inbox table rows matching thead columns.
 */
export function paintApprovalTable(root, items, options = {}) {
  if (!root) return;
  const table = root.querySelector('table');
  if (!table) return;
  let tbody = table.querySelector('tbody');
  if (!tbody) {
    tbody = document.createElement('tbody');
    table.appendChild(tbody);
  }

  const heading = String(root.querySelector('h3')?.textContent || '');
  const contractColumns = options.contractColumns || /contract approvals/i.test(heading);
  if (contractColumns) {
    let thead = table.querySelector('thead');
    if (!thead) {
      thead = document.createElement('thead');
      table.insertBefore(thead, tbody);
    }
    thead.innerHTML = '<tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Duration</th><th>Actions</th></tr>';
    delete table.dataset.coTableEnhanced;
  }

  tbody.innerHTML = '';

  const headers = Array.from(table.querySelectorAll('thead th')).map((th) =>
    String(th.textContent || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  );
  const colCount = headers.length || 10;

  if (!items.length) {
    tbody.innerHTML = `<tr><td colspan="${colCount}" style="text-align:center;padding:16px;color:var(--text2)">No pending approvals.</td></tr>`;
    return;
  }

  const buildActionCell = options.buildActionCell
    || ((item) => buildApprovalActionCell(item, options));

  const relatedContract = (item) => {
    const related = item?.relatedId;
    if (!related || typeof related !== 'object') return {};
    return related;
  };

  const contractLabel = (item) => {
    const related = relatedContract(item);
    if (related.contractReference) return related.contractReference;
    const title = String(item.title || '');
    const prefixed = title.replace(/^contract approval:\s*/i, '').trim();
    return prefixed || item.referenceCode || '—';
  };

  const partyLabel = (item) => {
    const related = relatedContract(item);
    const name = related.crewMember || related.fullName || '';
    const rank = related.rank || '';
    const vessel = related.vesselName || item.vessel?.name || '';
    const bits = [name, rank, vessel].filter(Boolean);
    if (bits.length) return bits.join(' · ');
    const description = String(item.description || '');
    const first = description.split('—')[0].trim();
    return first || '—';
  };

  const valueLabel = (item) => {
    const wage = relatedContract(item).wageUSD;
    if (wage == null || wage === '') return '—';
    const amount = Number(wage);
    if (Number.isNaN(amount)) return String(wage);
    return `$${amount.toLocaleString('en-US')}`;
  };

  const durationLabel = (item) => {
    const related = relatedContract(item);
    const counted = durationFromSignOnOff(
      related.joiningDate || related.startDate,
      related.expectedSignOffDate || related.signOffDate || related.endDate
    );
    if (counted) return counted;
    if (related.contractMonths) return `${related.contractMonths} months`;
    return '—';
  };

  const reviewLabel = (item) => {
    const status = String(item.status || '').toLowerCase();
    if (status === 'pending' && item.currentApproverLabel) {
      return `<span class="b b-gold">Awaiting ${item.currentApproverLabel}</span>`;
    }
    if (status) return `<span class="${statusBadgeClass(item.status)}">${formatStatusLabel(item.status)}</span>`;
    return '—';
  };

  const cellFor = (header, item) => {
    const h = header;
    const id = item._id;
    const ref = item.referenceCode || id;
    const related = relatedContract(item);
    const view = item.contractView || {};
    const descriptionParts = String(item.description || '')
      .split(/\s*[—–-]\s*/)
      .map((part) => part.trim())
      .filter(Boolean);
    if (h === 'ref id' || h === 'ref' || h.startsWith('ref ')) {
      return view.ref || view.contract || contractLabel(item);
    }
    if (h === 'crew' || h.includes('seafarer')) {
      return view.crew || related.crewMember || related.fullName || descriptionParts[0] || '—';
    }
    if (h === 'rank' || h.startsWith('rank')) {
      return view.rank || related.rank || descriptionParts[1] || '—';
    }
    if (h.includes('sign off') || h.includes('signoff')) {
      return view.signOff || formatDateShort(related.expectedSignOffDate || related.signOffDate || related.endDate);
    }
    if (h.includes('sign on') || h.includes('signon')) {
      return view.signOn || formatDateShort(related.joiningDate || related.startDate);
    }
    if (h.includes('requested')) {
      return view.requestedBy || item.requestedByName || related.createdByName || '—';
    }
    if (h === 'contract' || h.startsWith('contract')) return view.contract || contractLabel(item);
    if (h.includes('party')) return view.party || partyLabel(item);
    if (h === 'value' || h.includes('wage')) return view.value || valueLabel(item);
    if (h.includes('duration')) {
      const counted = durationFromSignOnOff(
        related.joiningDate || related.startDate,
        related.expectedSignOffDate || related.signOffDate || related.endDate
      );
      return counted || view.duration || durationLabel(item);
    }
    if (h === 'review' || h.startsWith('review')) {
      if (view.review) return `<span class="b b-gold">${view.review}</span>`;
      return reviewLabel(item);
    }
    const isIdColumn = h === '#' || h === 'id' || h === 'req id' || h === 'request id' || h.endsWith(' id');
    if (isIdColumn) return ref;
    if (h.includes('type')) {
      const label = item.typeLabel || item.type || 'Other';
      const cls =
        item.type === 'budget' ? 'b-gold'
          : item.type === 'travel' ? 'b-blue'
            : item.type === 'contract' ? 'b-purple'
              : item.type === 'crew_change' ? 'b-teal'
                : 'b-gray';
      return `<span class="b ${cls}">${label}</span>`;
    }
    if (h.includes('subject') || h.includes('description')) {
      return item.title || item.description || 'Crew Change';
    }
    if (h.includes('approver')) return item.currentApproverLabel || '—';
    if (h.includes('from') || h.includes('submitted')) return item.requestedByName || '—';
    if (h.includes('vessel')) {
      return view.vessel || related.vesselName || item.vessel?.name || descriptionParts[2] || '—';
    }
    if (h.includes('amount') || h.includes('cost')) return '—';
    if (h.includes('priority') || h.includes('sla')) {
      const p = String(item.priority || 'normal').toLowerCase();
      if (p === 'urgent') return '<span class="b b-red">Urgent</span>';
      if (h.includes('sla') && item.currentApproverLabel) {
        return `<span class="b b-gold">${item.currentApproverLabel}</span>`;
      }
      if (p === 'high') return '<span class="b b-gold">High</span>';
      return '<span class="b b-blue">Normal</span>';
    }
    if (h.includes('date') || h.includes('join')) return formatDateShort(item.createdAt);
    if (h.includes('status')) {
      const s = item.status || 'pending';
      return `<span class="${statusBadgeClass(s)}">${formatStatusLabel(s)}</span>`;
    }
    if (h.includes('position') || h.includes('rank')) return '—';
    if (h.includes('current') || h.includes('replacement') || h.includes('reason') || h.includes('manning')) {
      return '—';
    }
    if (h.includes('action')) return buildActionCell(item);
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
          <td>${buildActionCell(item)}</td>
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

/**
 * Wire painted crew-change table action buttons (View, Submit, Complete, Delete, Approve/Reject).
 * Returns cleanup function to remove the listener.
 */
export function wireCrewChangeTableActions(root, callbacks = {}) {
  if (!root || typeof root.addEventListener !== 'function') return () => {};

  const { onView, onApprovalView, onSooView, onRefresh, onApprovalRefresh } = callbacks;

  const handleClick = async (event) => {
    const within = (el) => el && root.contains(el);

    const approvalViewBtn = event.target.closest('[data-approval-view]');
    if (within(approvalViewBtn)) {
      event.preventDefault();
      event.stopPropagation();
      const approvalId =
        approvalViewBtn.getAttribute('data-approval-view') ||
        approvalViewBtn.getAttribute('data-approval-id') ||
        approvalViewBtn.closest('tr')?.getAttribute('data-approval-id') ||
        '';
      if (!approvalId) {
        toast.error('Unable to open this approval');
        return;
      }
      if (onApprovalView) {
        onApprovalView(approvalId, approvalViewBtn);
        return;
      }
      try {
        approvalViewBtn.disabled = true;
        const res = await getApproval(approvalId);
        const a = res?.data?.data || res?.data;
        if (a) {
          toast.success(
            `${a.referenceCode || approvalId}: ${a.title || a.description || 'Approval'} — ${formatStatusLabel(a.status)}${a.currentApproverLabel ? ` (${a.currentApproverLabel})` : ''}`,
            { duration: 5000 }
          );
        } else {
          toast.error('Unable to open this approval');
        }
      } catch (err) {
        toast.error(err?.response?.data?.message || 'Unable to open this approval');
      } finally {
        approvalViewBtn.disabled = false;
      }
      return;
    }

    const viewBtn = event.target.closest('[data-cc-view]');
    if (within(viewBtn)) {
      event.preventDefault();
      event.stopPropagation();
      const id = viewBtn.getAttribute('data-cc-view');
      if (id && onView) onView(id);
      return;
    }

    const sooViewBtn = event.target.closest('[data-soo-view]');
    if (within(sooViewBtn)) {
      event.preventDefault();
      event.stopPropagation();
      const id = sooViewBtn.getAttribute('data-soo-view');
      if (!id) return;
      const local = getLocalSignOnOff().find((r) => String(r._id || r.id) === String(id));
      if (local && onSooView) {
        onSooView(local);
      } else if (onView && isBackendCrewChangeId(id)) {
        onView(id);
      } else {
        toast.error('Record not found');
      }
      return;
    }

    const submitBtn = event.target.closest('[data-cc-submit]');
    if (within(submitBtn)) {
      event.preventDefault();
      event.stopPropagation();
      const id = submitBtn.getAttribute('data-cc-submit');
      if (!id) return;
      try {
        submitBtn.disabled = true;
        await submitCrewChange(id);
        toast.success('Submitted for approval');
        onRefresh?.();
      } catch (err) {
        toast.error(err?.response?.data?.message || 'Submit failed');
      } finally {
        submitBtn.disabled = false;
      }
      return;
    }

    const completeBtn = event.target.closest('[data-cc-complete]');
    if (within(completeBtn)) {
      event.preventDefault();
      event.stopPropagation();
      const id = completeBtn.getAttribute('data-cc-complete');
      if (!id) return;
      try {
        completeBtn.disabled = true;
        await completeCrewChange(id);
        toast.success('Crew change completed');
        onRefresh?.();
      } catch (err) {
        toast.error(err?.response?.data?.message || 'Complete failed');
      } finally {
        completeBtn.disabled = false;
      }
      return;
    }

    const deleteBtn = event.target.closest('[data-soo-delete]');
    if (within(deleteBtn)) {
      event.preventDefault();
      event.stopPropagation();
      const id = deleteBtn.getAttribute('data-soo-delete');
      if (!id) return;
      if (!await appConfirm('Delete this crew change record?')) return;
      try {
        deleteBtn.disabled = true;
        await deleteSignOnOffRecord(id);
        toast.success('Record deleted');
        onRefresh?.();
      } catch (err) {
        toast.error(err?.response?.data?.message || 'Delete failed');
      } finally {
        deleteBtn.disabled = false;
      }
      return;
    }

    const approvalBtn = event.target.closest('[data-approval-act]');
    if (within(approvalBtn)) {
      event.preventDefault();
      event.stopPropagation();
      const quickAct = approvalBtn.getAttribute('data-approval-act');
      if (quickAct !== 'approved' && quickAct !== 'rejected') return;
      const approvalId =
        approvalBtn.getAttribute('data-approval-id') ||
        approvalBtn.closest('tr')?.getAttribute('data-approval-id') ||
        '';
      if (quickAct === 'rejected' && !await appConfirm('Reject this approval request?')) return;
      try {
        approvalBtn.disabled = true;
        await decideApproval(approvalId, quickAct);
        onApprovalRefresh?.();
        onRefresh?.();
      } catch (err) {
        toast.error(err?.response?.data?.message || 'Approval action failed');
      } finally {
        approvalBtn.disabled = false;
      }
    }
  };

  root.addEventListener('click', handleClick);
  return () => root.removeEventListener('click', handleClick);
}
