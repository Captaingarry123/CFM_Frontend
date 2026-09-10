/**
 * STEP 31 — Audit Log / Activity History wiring helpers
 * Shared GET /api/audit payload for MD, Directors, DPA, Crewing Manager.
 */
import { listAudit } from './auditApi';

export async function loadAuditLog(params = {}) {
  const res = await listAudit(params);
  return {
    items: res.data?.data || [],
    meta: res.data?.meta || { total: 0, page: 1, limit: 100 },
  };
}

/** Client-side filters for CM sub-tabs (same shared GET /api/audit payload). */
export function filterAuditRows(items = [], options = {}) {
  let rows = Array.isArray(items) ? [...items] : [];
  const methods = options.methods || options.method;
  if (methods) {
    const allowed = new Set(
      (Array.isArray(methods) ? methods : [methods]).map((m) => String(m).toUpperCase())
    );
    rows = rows.filter((row) => allowed.has(String(row.method || '').toUpperCase()));
  }
  if (options.pathIncludes) {
    const needles = Array.isArray(options.pathIncludes) ? options.pathIncludes : [options.pathIncludes];
    rows = rows.filter((row) => {
      const path = String(row.path || '').toLowerCase();
      return needles.some((n) => path.includes(String(n).toLowerCase()));
    });
  }
  if (options.pathExcludes) {
    const needles = Array.isArray(options.pathExcludes) ? options.pathExcludes : [options.pathExcludes];
    rows = rows.filter((row) => {
      const path = String(row.path || '').toLowerCase();
      return !needles.some((n) => path.includes(String(n).toLowerCase()));
    });
  }
  return rows;
}

export function formatTimestamp(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleString(undefined, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function statusTone(statusCode) {
  const n = Number(statusCode);
  if (n >= 200 && n < 300) return 'gn';
  if (n >= 400 && n < 500) return 'yl';
  if (n >= 500) return 'rd';
  return 'bl';
}

export function methodTone(method) {
  const m = String(method || '').toUpperCase();
  if (m === 'POST') return 'gn';
  if (m === 'PUT' || m === 'PATCH') return 'bl';
  if (m === 'DELETE') return 'rd';
  return 'gy';
}

export function previewBody(body) {
  if (body == null) return '—';
  if (typeof body !== 'object') return String(body);
  const keys = Object.keys(body);
  if (!keys.length) return '—';
  try {
    const json = JSON.stringify(body);
    return json.length > 120 ? `${json.slice(0, 117)}…` : json;
  } catch {
    return '—';
  }
}

export function roleLabel(role) {
  return String(role || '—').replace(/_/g, ' ');
}
