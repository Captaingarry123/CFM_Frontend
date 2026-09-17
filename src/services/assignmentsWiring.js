/**
 * Paint shared assignment/contract tables into existing portal HTML (read-only).
 */
import {
  fetchActiveAssignments,
  fetchExpiringAssignments,
  fetchRotationAssignments,
  createAssignment,
  updateAssignment,
  listAssignments,
} from './assignmentsApi';
import {
  fetchCertificateTracker,
  fetchCriticalCertificates,
  fetchExpiredCriticalCertificates,
  fetchExpiringCertificates,
  uploadCertificate,
} from './certificatesApi';

export { createAssignment, updateAssignment, uploadCertificate };

function unwrapAssignmentList(res) {
  const body = res?.data;
  if (Array.isArray(body?.data?.assignments)) return body.data.assignments;
  if (Array.isArray(body?.data?.records)) return body.data.records;
  if (Array.isArray(body?.assignments)) return body.assignments;
  if (Array.isArray(body?.data) && body.data.every((item) => item && item.id)) return body.data;
  return [];
}

export function formatDateShort(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' });
}

/** Plain-language API errors — hide Mongoose/validation jargon from portal users. */
export function userFacingAssignmentError(err, fallback = 'Something went wrong. Please try again.') {
  const raw = String(
    err?.response?.data?.error
    || err?.response?.data?.message
    || err?.message
    || ''
  ).trim();
  if (!raw) return fallback;
  if (/validation failed|enum value for path|cast to objectid/i.test(raw)) {
    return fallback;
  }
  if (/already approved/i.test(raw)) {
    return 'This contract has already been approved.';
  }
  if (/already submitted|pending_approval|waiting for approval/i.test(raw)) {
    return 'This contract is already waiting for approval.';
  }
  if (/not found/i.test(raw)) {
    return 'Contract record not found. Refresh the page and try again.';
  }
  return raw;
}

export function daysUntil(value) {
  if (!value) return null;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((d - today) / (1000 * 60 * 60 * 24));
}

export function contractStatusBadge(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'active' || s === 'valid') return 'b b-green';
  if (s === 'upcoming' || s === 'pending signature') return 'b b-blue';
  if (s === 'expiring') return 'b b-gold';
  if (s === 'expired') return 'b b-red';
  return 'b b-blue';
}

export function certStatusBadge(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'valid') return 'b b-green';
  if (s === 'expiring') return 'b b-gold';
  if (s === 'expired') return 'b b-red';
  return 'b b-blue';
}

export function findTableBody(root) {
  if (!root) return null;
  return root.querySelector('table tbody') || root.querySelector('.tw tbody');
}

export function paintLoadingTable(root, message = 'Loading…') {
  const tbody = findTableBody(root);
  if (!tbody) return;
  const cols = tbody.closest('table')?.querySelectorAll('thead th')?.length || 6;
  tbody.innerHTML = `<tr><td colspan="${cols}" style="text-align:center;padding:16px;color:var(--text2)">${message}</td></tr>`;
}

export function paintAssignmentsTable(root, items = [], mode = 'active') {
  const tbody = findTableBody(root);
  if (!tbody) return;
  const table = tbody.closest('table');
  const colCount = table?.querySelectorAll('thead th')?.length || 0;

  if (!items.length) {
    tbody.innerHTML = `<tr><td colspan="${colCount || 6}" style="text-align:center;padding:16px;color:var(--text2)">No records found.</td></tr>`;
    return;
  }

  if (mode === 'expiring') {
    tbody.innerHTML = items
      .map((item) => {
        const days = daysUntil(item.endDate);
        const daysLabel = days == null ? '—' : days < 0 ? 'Expired' : `${days} days`;
        const daysClass = days != null && days <= 30 ? 'b b-gold' : 'b b-blue';
        return `<tr>
          <td>${item.contractId || item.id || '—'}</td>
          <td>${item.crewMember || '—'}</td>
          <td>${item.rank || '—'}</td>
          <td>${item.vessel || '—'}</td>
          <td>${formatDateShort(item.endDate)}</td>
          <td><span class="${daysClass}">${daysLabel}</span></td>
          <td>—</td>
          <td><span class="${contractStatusBadge(item.status)}">${item.status || 'Active'}</span></td>
        </tr>`;
      })
      .join('');
    return;
  }

  if (mode === 'rotation') {
    tbody.innerHTML = items
      .map((item) => {
        const days = daysUntil(item.endDate);
        const remaining = days == null ? '—' : days < 0 ? 'OVERDUE' : `${days} days`;
        const remainingClass = days == null ? 'b b-blue' : days < 0 ? 'b b-red' : days <= 30 ? 'b b-gold' : 'b b-green';
        const fatigue = days == null ? '—' : days < 0 || days <= 16 ? 'High' : days <= 45 ? 'Medium' : 'Low';
        const fatigueClass = fatigue === 'High' ? 'b b-red' : fatigue === 'Medium' ? 'b b-gold' : 'b b-green';
        return `<tr>
          <td>${item.vessel || '—'}</td>
          <td>${item.crewMember || '—'}</td>
          <td>${item.rank || '—'}</td>
          <td>${formatDateShort(item.startDate || item.joiningDate)}</td>
          <td>${item.durationLabel || '—'}</td>
          <td><span class="${remainingClass}">${remaining}</span></td>
          <td>${item.durationFull || item.durationLabel || '—'}</td>
          <td><span class="${fatigueClass}">${fatigue}</span></td>
          <td>${item.relieverName || '—'}</td>
          <td><button type="button" class="tbtn blue"><i class="fa-solid fa-eye"></i> View</button></td>
        </tr>`;
      })
      .join('');
    return;
  }

  // Default active / overview contract table
  tbody.innerHTML = items
    .map((item) => `<tr>
      <td style="font-weight:600;color:var(--brand)">${item.contractId || item.id || '—'}</td>
      <td>${item.crewMember || '—'}</td>
      <td>${item.rank || '—'}</td>
      <td>${item.vessel || '—'}</td>
      <td>${item.contractType || 'SEA Contract'}</td>
      <td>${formatDateShort(item.startDate)}</td>
      <td>${formatDateShort(item.endDate)}</td>
      <td><span class="b b-green">Yes</span></td>
      <td><span class="${contractStatusBadge(item.status)}">${item.status || 'Active'}</span></td>
    </tr>`)
    .join('');
}

const STCW_MATRIX_CODES = ['bst', 'aff', 'mfa', 'pssr', 'psc', 'sso'];

function headerKey(th) {
  const raw = Array.from(th.childNodes)
    .filter((n) => n.nodeType === Node.TEXT_NODE)
    .map((n) => n.textContent)
    .join(' ');
  return String(raw || th.textContent || '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function certMatchesStcwCode(code, item) {
  const type = String(item.certificateType || '').toLowerCase();
  if (type === code) return true;
  const blob = `${item.certificateTypeLabel || ''} ${item.stcwRegulation || ''}`.toLowerCase();
  if (code === 'bst') return /\bbst\b|basic safety/.test(blob);
  if (code === 'aff') return /\baff\b|advanced fire/.test(blob);
  if (code === 'mfa') return /\bmfa\b|medical first aid/.test(blob);
  if (code === 'pssr') return /\bpssr\b|personal safety/.test(blob);
  if (code === 'psc') return /\bpsc\b|survival craft|pscrb/.test(blob);
  if (code === 'sso') return /\bsso\b|ship security/.test(blob);
  return false;
}

function latestMatchingCert(certs, code) {
  const matches = (certs || []).filter((c) => certMatchesStcwCode(code, c));
  if (!matches.length) return null;
  return matches.slice().sort((a, b) => String(b.expiryDate || '').localeCompare(String(a.expiryDate || '')))[0];
}

function paintStcwMatrix(tbody, headers, items) {
  const grouped = new Map();
  items.forEach((item) => {
    const key = item.crewId || item.crewMember || Math.random();
    if (!grouped.has(key)) {
      grouped.set(key, {
        crewId: item.crewId || '',
        crewMember: item.crewMember || '—',
        rank: item.rank || '—',
        vessel: item.vessel && item.vessel !== '—' ? item.vessel : '',
        certs: [],
      });
    }
    const row = grouped.get(key);
    row.certs.push(item);
    if (item.crewId) row.crewId = item.crewId;
    if (item.vessel && item.vessel !== '—') row.vessel = item.vessel;
  });

  const rows = [...grouped.values()];
  tbody.innerHTML = rows
    .map((row) => {
      const cells = headers.map((h) => {
        if (h.includes('crew') || h.includes('name')) return row.crewMember;
        if (h.includes('rank')) return row.rank;
        if (h.includes('vessel')) return row.vessel || '—';
        if (h.includes('action')) {
          const needsRenew = row.certs.some((c) => {
            const s = String(c.status || '').toLowerCase();
            return s === 'expired' || s === 'expiring';
          });
          if (needsRenew) {
            return '<div class="co-table-actions-cell"><button type="button" class="tbtn" data-cert-renew="1">Renew</button></div>';
          }
          if (row.certs.length > 0) {
            const crewAttr = row.crewId ? ` data-cert-view-crew="${row.crewId}"` : '';
            return `<div class="co-table-actions-cell"><button type="button" class="tbtn" data-cert-view="1"${crewAttr}>View</button></div>`;
          }
          return '<div class="co-table-actions-cell"><button type="button" class="tbtn" data-cert-renew="1">Renew</button></div>';
        }
        const code = STCW_MATRIX_CODES.find((c) => h === c || h.startsWith(`${c} `) || h.includes(`(${c})`));
        if (code) {
          const cert = latestMatchingCert(row.certs, code);
          if (!cert) return '—';
          const label = formatDateShort(cert.expiryDate);
          return `<span class="${certStatusBadge(cert.status)}">${label || cert.status}</span>`;
        }
        return '—';
      });
      return `<tr>${cells.map((c) => `<td>${c}</td>`).join('')}</tr>`;
    })
    .join('');
}

export function paintCertificatesTable(root, items = []) {
  const tbody = findTableBody(root);
  if (!tbody) return;
  const table = tbody.closest('table');
  const headers = Array.from(table?.querySelectorAll('thead th') || []).map(headerKey);
  const colCount = headers.length || 6;

  if (!items.length) {
    tbody.innerHTML = `<tr><td colspan="${colCount}" style="text-align:center;padding:16px;color:var(--text2)">No certificates found.</td></tr>`;
    return;
  }

  const isStcwMatrix = STCW_MATRIX_CODES.filter((code) => headers.includes(code)).length >= 2;
  if (isStcwMatrix) {
    paintStcwMatrix(tbody, headers, items);
    return;
  }

  const cellFor = (header, item) => {
    const h = header;
    const days = daysUntil(item.expiryDate);
    if (h.includes('crew') || h.includes('name')) return item.crewMember || '—';
    if (h.includes('rank')) return item.rank || '—';
    if (h.includes('vessel')) return item.vessel || '—';
    if (h.includes('certificate') || h.includes('type') || h.includes('cert')) {
      return item.certificateName || item.certificateTypeLabel || item.certificateType || '—';
    }
    if (h.includes('number') || h.includes('no')) return item.certificateNumber || '—';
    if (h.includes('issue')) return formatDateShort(item.issueDate);
    if (h.includes('expiry') || h.includes('expire')) return formatDateShort(item.expiryDate);
    if (h.includes('days')) {
      if (days == null) return '—';
      if (days < 0) return `<span style="color:var(--danger)">Expired</span>`;
      return String(days);
    }
    if (h.includes('status')) {
      return `<span class="${certStatusBadge(item.status)}">${item.status || '—'}</span>`;
    }
    if (h.includes('renewal') || h.includes('plan')) return '—';
    if (h.includes('action')) {
      const s = String(item.status || '').toLowerCase();
      if (s === 'expired' || s === 'expiring') {
        return '<div class="co-table-actions-cell"><button type="button" class="tbtn" data-cert-renew="1">Renew</button></div>';
      }
      const crewAttr = item.crewId ? ` data-cert-view-crew="${item.crewId}"` : '';
      const certAttr = item.id ? ` data-cert-view-id="${item.id}"` : '';
      return `<div class="co-table-actions-cell"><button type="button" class="tbtn" data-cert-view="1"${crewAttr}${certAttr}>View</button></div>`;
    }
    return '—';
  };

  if (headers.length > 0) {
    tbody.innerHTML = items
      .map((item) => `<tr>${headers.map((h) => `<td>${cellFor(h, item)}</td>`).join('')}</tr>`)
      .join('');
    return;
  }

  tbody.innerHTML = items
    .map((item) => `<tr>
      <td>${item.crewMember || '—'}</td>
      <td>${item.rank || '—'}</td>
      <td>${item.certificateTypeLabel || item.certificateType || '—'}</td>
      <td>${item.certificateNumber || '—'}</td>
      <td>${formatDateShort(item.issueDate)}</td>
      <td>${formatDateShort(item.expiryDate)}</td>
      <td><span class="${certStatusBadge(item.status)}">${item.status || '—'}</span></td>
    </tr>`)
    .join('');
}

export async function loadActiveAssignments() {
  const res = await fetchActiveAssignments();
  return unwrapAssignmentList(res);
}

export async function loadExpiringAssignments(days = 90) {
  const res = await fetchExpiringAssignments(days);
  return unwrapAssignmentList(res);
}

export async function loadRotationAssignments() {
  const res = await fetchRotationAssignments();
  return unwrapAssignmentList(res);
}

export function paintBackToBackPairs(root, items = []) {
  const host = root?.querySelector('[data-b2b-pairs]');
  if (!host) return;

  const pairs = [];
  const seen = new Set();
  (items || []).forEach((item) => {
    const vessel = item.vessel || '—';
    const rank = item.rank || '—';
    const onboard = item.crewMember || '—';
    const reliever = item.relieverName || '';
    const key = `${vessel}|${rank}|${onboard}|${reliever}`;
    if (seen.has(key)) return;
    seen.add(key);
    pairs.push({ vessel, rank, onboard, reliever, item });
  });

  if (!pairs.length) {
    host.innerHTML = '<div class="b2b-empty">No back-to-back pairs yet. Assign a reliever on a rotation to create a pair.</div>';
    return;
  }

  host.innerHTML = pairs
    .map((pair) => {
      const days = daysUntil(pair.item.endDate);
      const changeover = days == null
        ? 'No sign-off date'
        : days < 0
          ? `Overdue ${Math.abs(days)} days`
          : `Changeover in ${days} days`;
      const paired = Boolean(pair.reliever);
      const statusClass = paired ? 'b b-green' : 'b b-gold';
      const statusLabel = paired ? 'Paired' : 'Unpaired';
      return `<article class="b2b-pair">
        <div class="b2b-meta">
          <div>
            <div class="b2b-vessel">${pair.vessel}</div>
            <div class="b2b-rank">${pair.rank}</div>
          </div>
          <span class="${statusClass}">${statusLabel}</span>
        </div>
        <div class="b2b-sides">
          <div class="b2b-person onboard">
            <div class="b2b-role">On board</div>
            <div class="b2b-name">${pair.onboard}</div>
            <div class="b2b-sub">Since ${formatDateShort(pair.item.startDate || pair.item.joiningDate)} · Sign-off ${formatDateShort(pair.item.endDate)}</div>
          </div>
          <div class="b2b-swap" aria-hidden="true"><i class="fa-solid fa-right-left"></i></div>
          <div class="b2b-person reliever">
            <div class="b2b-role">Reliever</div>
            <div class="b2b-name">${pair.reliever || 'Unassigned'}</div>
            <div class="b2b-sub">${paired ? changeover : 'No designated reliever'}</div>
          </div>
        </div>
      </article>`;
    })
    .join('');
}

function unwrapCertificateRows(res) {
  const body = res?.data;
  const data = body?.data || body;
  if (Array.isArray(data?.certificates)) return data.certificates;
  if (Array.isArray(data?.records)) return data.records;
  if (Array.isArray(body?.certificates)) return body.certificates;
  return [];
}

export async function loadCertificates(params = {}) {
  const res = await fetchCertificateTracker(params);
  return unwrapCertificateRows(res);
}

/** 🔴 GET /api/certificates?severity=critical */
export async function loadCriticalCertificates(params = {}) {
  const res = await fetchCriticalCertificates(params);
  return unwrapCertificateRows(res);
}

/** 🔴 GET /api/certificates?expiryBefore=today&severity=critical */
export async function loadExpiredCriticalCertificates(params = {}) {
  const res = await fetchExpiredCriticalCertificates(params);
  return unwrapCertificateRows(res);
}

/** 🟡 GET /api/certificates?expiringDays=90 */
export async function loadExpiringCertificates(days = 90, params = {}) {
  const res = await fetchExpiringCertificates(days, params);
  return unwrapCertificateRows(res);
}

export function updateAssignmentKpis(root, items = [], expiringDays = 90) {
  if (!root) return;
  const active = items.filter((i) => {
    const s = String(i.status || '').toLowerCase();
    return s === 'active' || s === 'upcoming' || s === 'expiring';
  }).length;
  const expiring = items.filter((i) => {
    const d = daysUntil(i.endDate);
    return d != null && d >= 0 && d <= expiringDays;
  }).length;
  const pending = items.filter((i) => String(i.status || '').toLowerCase() === 'pending signature').length;

  root.querySelectorAll('.kpi .kv, .sc .sv').forEach((el) => {
    const label = el.closest('.kpi, .sc')?.querySelector('.kl, .sl')?.textContent?.toLowerCase() || '';
    if (label.includes('active') && !label.includes('rotation')) el.textContent = String(active);
    if (label.includes('expiring')) el.textContent = String(expiring);
    if (label.includes('pending')) el.textContent = String(pending);
  });
}

export function computeCertificateStats(certs = []) {
  const total = certs.length;
  const valid = certs.filter((c) => c.status === 'Valid').length;
  const expired = certs.filter((c) => c.status === 'Expired').length;
  const expiring90 = certs.filter((c) => {
    const d = daysUntil(c.expiryDate);
    return d != null && d >= 0 && d <= 90;
  }).length;
  const expiring30 = certs.filter((c) => {
    const d = daysUntil(c.expiryDate);
    return d != null && d >= 0 && d <= 30;
  }).length;
  const flagged = expired + certs.filter((c) => {
    const d = daysUntil(c.expiryDate);
    return c.status === 'Expiring' && d != null && d <= 30;
  }).length;
  return { total, valid, expired, expiring90, expiring30, flagged };
}

export function filterCertificates(certs = [], category = 'all') {
  const labelOf = (c) => `${c.certificateTypeLabel || ''} ${c.certificateType || ''} ${c.certificateName || ''} ${c.category || ''}`.toLowerCase();
  if (category === 'stcw') {
    return certs.filter((c) => /stcw|coc|gmdss|bst|aff|mfa|pssr|psc|sso|survival|fire/.test(labelOf(c)));
  }
  if (category === 'medical') return certs.filter((c) => /medical|peme|fitness/.test(labelOf(c)));
  if (category === 'endorse') return certs.filter((c) => /endorse|flag state|flag/.test(labelOf(c)));
  if (category === 'flagged') {
    return certs.filter((c) => c.status === 'Expired' || (daysUntil(c.expiryDate) != null && daysUntil(c.expiryDate) <= 30));
  }
  if (category === 'critical') {
    return certs.filter((c) => {
      const d = daysUntil(c.expiryDate);
      return c.status === 'Expired' || (d != null && d <= 7);
    });
  }
  if (category === '30d') {
    return certs.filter((c) => {
      const d = daysUntil(c.expiryDate);
      return d != null && d >= 0 && d <= 30;
    });
  }
  if (category === '90d') {
    return certs.filter((c) => {
      const d = daysUntil(c.expiryDate);
      return d != null && d >= 0 && d <= 90;
    });
  }
  return certs;
}

export function filterContractsOnly(items = []) {
  return items.filter((c) => c.source !== 'deployment');
}

export async function loadAllAssignments() {
  const res = await listAssignments();
  return unwrapAssignmentList(res);
}
