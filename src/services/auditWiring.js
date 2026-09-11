/**
 * STEP 31 — Audit Log / Activity History wiring helpers
 * Shared GET /api/audit payload for MD, Directors, DPA, Crewing Manager.
 */
import { listAudit } from './auditApi';

export const AUDIT_PAGE_SIZE = 20;

export const AUDIT_MODULE_FILTERS = [
  { id: 'all', label: 'All modules' },
  { id: 'approvals', label: 'Approvals', path: '/api/approvals' },
  { id: 'communications', label: 'Communications', path: '/api/messages' },
  { id: 'certificates', label: 'Certificates', path: '/api/certificates' },
  { id: 'crew_changes', label: 'Crew changes', path: '/api/crew-changes' },
  { id: 'crew', label: 'Crew database', path: '/api/crew' },
  { id: 'tasks', label: 'Tasks', path: '/api/tasks' },
  { id: 'travel', label: 'Travel', path: '/api/travel' },
  { id: 'documents', label: 'Documents', path: '/api/documents' },
  { id: 'training', label: 'Training', path: '/api/training' },
  { id: 'payroll', label: 'Payroll', path: '/api/payroll' },
];

export const AUDIT_RESULT_FILTERS = [
  { id: 'all', label: 'All results' },
  { id: 'success', label: 'Success' },
  { id: 'failed', label: 'Failed' },
];

export const AUDIT_ROLE_FILTERS = [
  { id: 'all', label: 'All users' },
  { id: 'crewing_officer', label: 'Crewing Officer' },
  { id: 'crewing_coordinator', label: 'Crewing Coordinator' },
  { id: 'crewing_manager', label: 'Crewing Manager' },
  { id: 'md_director', label: 'MD Director' },
  { id: 'fleet_director', label: 'Fleet Director' },
  { id: 'hr_director', label: 'HR Director' },
  { id: 'dpa', label: 'DPA' },
];

export function buildAuditQueryParams(options = {}) {
  const params = {};

  if (options.page) params.page = options.page;
  if (options.limit) params.limit = options.limit;
  if (options.includeHistory != null) params.includeHistory = options.includeHistory;

  const search = String(options.q || options.search || '').trim();
  if (search) params.q = search;

  if (options.result && options.result !== 'all') params.result = options.result;
  if (options.role && options.role !== 'all') params.role = options.role;

  if (options.path) {
    params.path = options.path;
  } else if (options.module && options.module !== 'all') {
    const moduleDef = AUDIT_MODULE_FILTERS.find((item) => item.id === options.module);
    if (moduleDef?.path) params.path = moduleDef.path;
  }

  if (options.method) params.method = options.method;
  if (options.statusCode) params.statusCode = options.statusCode;
  if (options.userId) params.userId = options.userId;
  if (options.client) params.client = options.client;

  return params;
}

export async function loadAuditLog(params = {}) {
  const res = await listAudit(params);
  return {
    items: res.data?.data || [],
    meta: res.data?.meta || { total: 0, page: 1, limit: AUDIT_PAGE_SIZE },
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

const BODY_SUMMARY_KEYS = [
  'action',
  'type',
  'approvalType',
  'title',
  'subject',
  'name',
  'status',
  'certificateType',
  'vesselName',
  'crewName',
  'message',
  'description',
  'email',
  'role',
  'event',
  'entity',
  'entityType',
  'operation',
  'reason',
  'comment',
];

function formatBodyFieldValue(value) {
  if (value == null || value === '') return '';
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return String(value).trim();
  }
  if (Array.isArray(value)) {
    return value
      .slice(0, 3)
      .map((item) => formatBodyFieldValue(item))
      .filter(Boolean)
      .join(', ');
  }
  if (typeof value === 'object') {
    return formatBodyFieldValue(value.name ?? value.title ?? value.label ?? value.id);
  }
  return '';
}

function truncatePreview(text, max = 120) {
  const value = String(text || '').trim();
  if (!value) return '';
  return value.length > max ? `${value.slice(0, max - 1)}…` : value;
}

export function previewBody(body) {
  if (body == null) return '—';
  if (typeof body !== 'object') return truncatePreview(body) || '—';

  if (body._truncated && body.preview) {
    return truncatePreview(String(body.preview), 100) || 'Truncated payload';
  }

  const keys = Object.keys(body);
  if (!keys.length) return '—';

  const parts = [];
  const seen = new Set();

  const addPart = (text) => {
    const normalized = String(text || '').trim();
    if (!normalized) return;
    const key = normalized.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    parts.push(normalized);
  };

  for (const field of BODY_SUMMARY_KEYS) {
    if (!(field in body)) continue;
    const formatted = formatBodyFieldValue(body[field]);
    if (!formatted) continue;
    if (field === 'type' || field === 'action' || field === 'approvalType') {
      addPart(formatted);
    } else {
      addPart(`${field}: ${formatted}`);
    }
    if (parts.length >= 3) break;
  }

  if (!parts.length) {
    for (const key of keys.slice(0, 3)) {
      if (key.startsWith('_')) continue;
      const formatted = formatBodyFieldValue(body[key]);
      if (!formatted) continue;
      addPart(`${key}: ${formatted}`);
    }
  }

  if (parts.length) return truncatePreview(parts.join(' · '));

  try {
    return truncatePreview(JSON.stringify(body), 100);
  } catch {
    return '—';
  }
}

const ROLE_DISPLAY = {
  crewing_officer: 'Crewing Officer',
  crewing_coordinator: 'Crewing Coordinator',
  crewing_manager: 'Crewing Manager',
  crewing_assistant: 'Crewing Assistant',
  crew_superintendent: 'Crew Superintendent',
  md_director: 'MD Director',
  fleet_director: 'Fleet Director',
  hr_director: 'HR Director',
  dpa: 'DPA',
  admin: 'Administrator',
  master: 'Master',
  chief_officer: 'Chief Officer',
  chief_engineer: 'Chief Engineer',
};

export function roleLabel(role) {
  const key = String(role || '').trim().toLowerCase();
  if (ROLE_DISPLAY[key]) return ROLE_DISPLAY[key];
  return key
    ? key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    : '—';
}

export function formatActorLabel(row) {
  const role = roleLabel(row?.role);
  if (!row?.userId) return role === '—' ? 'System' : role;
  return role;
}

export function statusLabel(statusCode) {
  const n = Number(statusCode);
  if (n === 201) return 'Created';
  if (n === 204) return 'Completed';
  if (n >= 200 && n < 300) return 'Success';
  if (n === 403) return 'Not allowed';
  if (n === 404) return 'Not found';
  if (n >= 400 && n < 500) return 'Failed';
  if (n >= 500) return 'Server error';
  if (!Number.isFinite(n)) return '—';
  return `Error ${n}`;
}

function normalizeAuditPath(path) {
  const clean = String(path || '').split('?')[0].replace(/\/+$/, '') || '/';
  return clean.replace(/\/[a-f0-9]{24}(?=\/|$)/gi, '/:id');
}

function humanizeToken(value) {
  return String(value || '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function methodVerb(method) {
  switch (String(method || '').toUpperCase()) {
    case 'POST':
      return 'Created';
    case 'PUT':
    case 'PATCH':
      return 'Updated';
    case 'DELETE':
      return 'Deleted';
    default:
      return 'Changed';
  }
}

const AUDIT_PATH_RULES = [
  { test: /\/api\/approvals\/:id\/submit$/i, action: 'Submitted approval request', module: 'Approvals' },
  { test: /\/api\/approvals\/:id\/approve$/i, action: 'Approved request', module: 'Approvals' },
  { test: /\/api\/approvals\/:id\/reject$/i, action: 'Rejected request', module: 'Approvals' },
  { test: /\/api\/approvals\/:id\/act$/i, action: 'Acted on approval request', module: 'Approvals' },
  { test: /\/api\/approvals$/i, method: 'POST', action: 'Created approval request', module: 'Approvals' },
  { test: /\/api\/approvals\/:id$/i, method: 'PATCH', action: 'Updated approval request', module: 'Approvals' },
  { test: /\/api\/approvals\/:id$/i, method: 'PUT', action: 'Updated approval request', module: 'Approvals' },
  { test: /\/api\/messages\/attachments$/i, action: 'Uploaded message attachment', module: 'Communications' },
  { test: /\/api\/messages\/:id\/read$/i, action: 'Marked message as read', module: 'Communications' },
  { test: /\/api\/messages$/i, method: 'POST', action: 'Sent message or notice', module: 'Communications' },
  { test: /\/api\/messages\/:id$/i, method: 'PATCH', action: 'Updated message', module: 'Communications' },
  { test: /\/api\/certificates\/:id\/submit$/i, action: 'Submitted certificate for verification', module: 'Certificates' },
  { test: /\/api\/certificates\/:id\/verify$/i, action: 'Verified certificate', module: 'Certificates' },
  { test: /\/api\/certificates$/i, method: 'POST', action: 'Uploaded or renewed certificate', module: 'Certificates' },
  { test: /\/api\/certificates\/:id$/i, method: 'PATCH', action: 'Updated certificate record', module: 'Certificates' },
  { test: /\/api\/crew-changes$/i, method: 'POST', action: 'Created crew change plan', module: 'Crew Changes' },
  { test: /\/api\/crew-changes\/:id$/i, method: 'PATCH', action: 'Updated crew change plan', module: 'Crew Changes' },
  { test: /\/api\/crew-changes\/:id$/i, method: 'DELETE', action: 'Removed crew change plan', module: 'Crew Changes' },
  { test: /\/api\/crew\/:id\/sign-on$/i, action: 'Recorded crew sign-on', module: 'Crew Operations' },
  { test: /\/api\/crew\/:id\/sign-off$/i, action: 'Recorded crew sign-off', module: 'Crew Operations' },
  { test: /\/api\/crew$/i, method: 'POST', action: 'Added crew record', module: 'Crew Database' },
  { test: /\/api\/crew\/:id$/i, method: 'PATCH', action: 'Updated crew profile', module: 'Crew Database' },
  { test: /\/api\/tasks$/i, method: 'POST', action: 'Created task', module: 'Tasks' },
  { test: /\/api\/tasks\/:id$/i, method: 'PATCH', action: 'Updated task', module: 'Tasks' },
  { test: /\/api\/tasks\/:id$/i, method: 'DELETE', action: 'Deleted task', module: 'Tasks' },
  { test: /\/api\/travel$/i, method: 'POST', action: 'Created travel booking', module: 'Travel' },
  { test: /\/api\/travel\/:id$/i, method: 'PATCH', action: 'Updated travel booking', module: 'Travel' },
  { test: /\/api\/manning$/i, method: 'POST', action: 'Updated manning record', module: 'Manning' },
  { test: /\/api\/training$/i, method: 'POST', action: 'Added training record', module: 'Training' },
  { test: /\/api\/recruitment$/i, method: 'POST', action: 'Added recruitment record', module: 'Recruitment' },
  { test: /\/api\/payroll$/i, method: 'POST', action: 'Updated payroll record', module: 'Payroll' },
  { test: /\/api\/documents$/i, method: 'POST', action: 'Uploaded document', module: 'Documents' },
  { test: /\/api\/onboarding$/i, method: 'POST', action: 'Updated onboarding record', module: 'Onboarding' },
  { test: /\/api\/compliance$/i, method: 'POST', action: 'Updated compliance record', module: 'Compliance' },
  { test: /\/api\/assignments$/i, method: 'POST', action: 'Created assignment', module: 'Assignments' },
  { test: /\/api\/assignments\/:id$/i, method: 'PATCH', action: 'Updated assignment', module: 'Assignments' },
  { test: /\/api\/budget$/i, method: 'POST', action: 'Updated budget record', module: 'Budget' },
  { test: /\/api\/reports$/i, method: 'POST', action: 'Generated report', module: 'Reports' },
  { test: /\/api\/notifications$/i, method: 'POST', action: 'Sent notification', module: 'Notifications' },
  { test: /\/api\/team$/i, method: 'POST', action: 'Updated team record', module: 'Team' },
  { test: /\/api\/agents$/i, method: 'POST', action: 'Updated agent record', module: 'Agents' },
  { test: /\/api\/vessel$/i, method: 'POST', action: 'Updated vessel record', module: 'Vessels' },
  { test: /\/api\/auth\/login$/i, action: 'Signed in', module: 'System' },
  { test: /\/api\/auth\/logout$/i, action: 'Signed out', module: 'System' },
];

function deriveActivityFromPath(path, method) {
  const normalized = normalizeAuditPath(path);
  const upperMethod = String(method || '').toUpperCase();

  for (const rule of AUDIT_PATH_RULES) {
    if (!rule.test.test(normalized)) continue;
    if (rule.method && rule.method !== upperMethod) continue;
    return { action: rule.action, module: rule.module };
  }

  const parts = normalized.split('/').filter(Boolean);
  const resource = parts[1] ? humanizeToken(parts[1]) : 'System';
  const tail = parts[parts.length - 1];
  const hasSubAction = tail && tail !== ':id' && tail !== parts[1];

  if (hasSubAction) {
    return {
      action: `${methodVerb(method)} ${humanizeToken(tail).toLowerCase()}`,
      module: resource,
    };
  }

  return {
    action: `${methodVerb(method)} ${resource.toLowerCase()} record`,
    module: resource,
  };
}

const LIVE_REF_PATTERN = /^[A-Z]{2,5}-\d{4}-\d{4,6}$/;
const REF_BODY_FIELDS = [
  'referenceCode',
  'expenseCode',
  'travelCode',
  'payrollCode',
  'taskCode',
  'certificateCode',
  'activityId',
  'code',
];

function extractLiveReferenceFromBody(body) {
  if (!body || typeof body !== 'object') return null;
  for (const field of REF_BODY_FIELDS) {
    const value = body[field];
    if (typeof value === 'string') {
      const trimmed = value.trim();
      if (LIVE_REF_PATTERN.test(trimmed)) return trimmed;
    }
  }
  try {
    const match = JSON.stringify(body).match(/([A-Z]{2,5}-\d{4}-\d{4,6})/);
    if (match) return match[1];
  } catch {
    // ignore
  }
  return null;
}

function buildFallbackActivityId(row) {
  const year = row?.createdAt ? new Date(row.createdAt).getFullYear() : new Date().getFullYear();
  const hex = String(row?.id || '').replace(/\W/g, '').slice(-8) || '1';
  const seq = String((parseInt(hex, 16) % 9999) + 1).padStart(4, '0');
  return `ACT-${year}-${seq}`;
}

export function formatAuditActivityId(row) {
  if (row?.activityId && LIVE_REF_PATTERN.test(String(row.activityId))) {
    return String(row.activityId);
  }
  const fromBody = extractLiveReferenceFromBody(row?.body);
  if (fromBody) return fromBody;
  return buildFallbackActivityId(row);
}

export function describeAuditActivity(row) {
  const derived = deriveActivityFromPath(row?.path, row?.method);
  const details = previewBody(row?.body);
  const result = statusLabel(row?.statusCode);

  return {
    activityId: formatAuditActivityId(row),
    when: formatTimestamp(row?.createdAt),
    actor: formatActorLabel(row),
    action: derived.action,
    module: derived.module,
    details: details === '—' ? 'No additional details' : details,
    result,
    resultTone: statusTone(row?.statusCode),
  };
}
