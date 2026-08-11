/**
 * Paint shared assignment/contract tables into existing portal HTML (read-only).
 */
import {
  fetchActiveAssignments,
  fetchExpiringAssignments,
  fetchRotationAssignments,
  createAssignment,
  listAssignments,
} from './assignmentsApi';
import {
  fetchCertificateTracker,
  fetchCriticalCertificates,
  fetchExpiredCriticalCertificates,
  fetchExpiringCertificates,
  uploadCertificate,
} from './certificatesApi';

export { createAssignment, uploadCertificate };

export function formatDateShort(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' });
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
      .map((item) => `<tr>
        <td>${item.vessel || '—'}</td>
        <td>${item.rank || '—'}</td>
        <td>${item.crewMember || '—'}</td>
        <td>${formatDateShort(item.endDate)}</td>
        <td>—</td>
        <td>—</td>
        <td><span class="${contractStatusBadge(item.status)}">${item.status || '—'}</span></td>
        <td><button type="button" class="tbtn"><i class="fa-solid fa-eye"></i></button></td>
      </tr>`)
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

export function paintCertificatesTable(root, items = []) {
  const tbody = findTableBody(root);
  if (!tbody) return;
  const table = tbody.closest('table');
  const headers = Array.from(table?.querySelectorAll('thead th') || []).map((th) =>
    String(th.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase()
  );
  const colCount = headers.length || 6;

  if (!items.length) {
    tbody.innerHTML = `<tr><td colspan="${colCount}" style="text-align:center;padding:16px;color:var(--text2)">No certificates found.</td></tr>`;
    return;
  }

  const cellFor = (header, item) => {
    const h = header;
    const days = daysUntil(item.expiryDate);
    if (h.includes('crew') || h.includes('name')) return item.crewMember || '—';
    if (h.includes('rank')) return item.rank || '—';
    if (h.includes('vessel')) return item.vessel || '—';
    if (h.includes('certificate') || h.includes('type') || h.includes('cert')) {
      return item.certificateTypeLabel || item.certificateType || '—';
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
        return '<button type="button" class="tbtn" data-cert-renew="1">Renew</button>';
      }
      return '<button type="button" class="tbtn">View</button>';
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
  return res.data?.assignments || [];
}

export async function loadExpiringAssignments(days = 90) {
  const res = await fetchExpiringAssignments(days);
  return res.data?.assignments || [];
}

export async function loadRotationAssignments() {
  const res = await fetchRotationAssignments();
  return res.data?.assignments || [];
}

export async function loadCertificates(params = {}) {
  const res = await fetchCertificateTracker(params);
  return res.data?.certificates || [];
}

/** 🔴 GET /api/certificates?severity=critical */
export async function loadCriticalCertificates(params = {}) {
  const res = await fetchCriticalCertificates(params);
  return res.data?.certificates || [];
}

/** 🔴 GET /api/certificates?expiryBefore=today&severity=critical */
export async function loadExpiredCriticalCertificates(params = {}) {
  const res = await fetchExpiredCriticalCertificates(params);
  return res.data?.certificates || [];
}

/** 🟡 GET /api/certificates?expiringDays=90 */
export async function loadExpiringCertificates(days = 90, params = {}) {
  const res = await fetchExpiringCertificates(days, params);
  return res.data?.certificates || [];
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
  const labelOf = (c) => `${c.certificateTypeLabel || ''} ${c.certificateType || ''}`.toLowerCase();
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
  return res.data?.assignments || [];
}
