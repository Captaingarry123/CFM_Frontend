/**
 * Small pure rules the forms screens share, kept apart so they can be tested
 * without rendering.
 */

const ROLE_NAMES = {
  master: 'Master', 'chief-officer': 'Chief Officer', 'chief-engineer': 'Chief Engineer', 'second-engineer': 'Second Engineer',
};

/** The record's state in words. Never a colour or an icon alone. */
export function statusText(rec) {
  switch (rec.status) {
    case 'draft':
      return 'Draft, not submitted';
    case 'submitted':
    case 'under_review': {
      const w = rec.waitingOn;
      const who = w?.roleName || ROLE_NAMES[w?.roleKey] || w?.roleKey || 'review';
      return w ? `Waiting for ${who} (step ${w.step} of ${w.of})` : 'Submitted';
    }
    case 'returned':
      return 'Returned to the author';
    case 'closed':
      return `Closed${rec.closedAt ? ` on ${new Date(rec.closedAt).toLocaleDateString()}` : ''}`;
    case 'void':
      return `Cancelled: ${rec.voidReason || ''}`.trim();
    default:
      return rec.status;
  }
}

/** Short status for table cells and Excel. */
export function statusShort(rec) {
  if (rec.status === 'submitted' || rec.status === 'under_review') {
    return rec.waitingOn ? `Waiting: ${rec.waitingOn.roleName || rec.waitingOn.roleKey}` : 'Submitted';
  }
  return { draft: 'Draft', returned: 'Returned', closed: 'Closed', void: 'Cancelled' }[rec.status] || rec.status;
}

const ACTIONS = {
  created: 'Started', saved: 'Saved', submitted: 'Submitted', accepted: 'Accepted', returned: 'Returned to author',
  closed: 'Closed', commented: 'Comment', voided: 'Cancelled', sent: 'Sent to the ships', acknowledged: 'Read on board',
};

/** One line of the history thread: "Forwarded to Anna Lee", "Raised NCR QHS-NCR-26-000004". */
export function historyLabel(h) {
  if (h.action === 'forwarded') return `Forwarded to ${h.forwardedTo || 'a colleague'}`;
  if (h.action === 'raised') return `Raised ${h.linkedRecord?.reference || 'a follow-up form'}`;
  if (h.action === 'created' && h.linkedRecord) return `Started from ${h.linkedRecord.reference || 'another form'}`;
  return ACTIONS[h.action] || h.action;
}

/** Fields in their sections, in form order: [[section title or '', fields[]], ...]. */
export function groupBySection(fields) {
  const groups = [];
  for (const f of fields) {
    const title = f.section || '';
    const last = groups[groups.length - 1];
    if (last && last[0] === title) last[1].push(f);
    else groups.push([title, [f]]);
  }
  return groups;
}

/**
 * Drops empty answers before saving, so a half-filled draft is accepted:
 * blank text, unanswered checklist items, empty table rows.
 */
export function cleanValues(values) {
  const out = {};
  for (const [k, v] of Object.entries(values || {})) {
    if (v === undefined || v === null || v === '') continue;
    if (Array.isArray(v)) {
      const rows = v.filter((x) => (x && typeof x === 'object' ? Object.values(x).some((c) => c !== '' && c !== undefined) : true));
      if (rows.length) out[k] = rows;
      continue;
    }
    if (typeof v === 'object') {
      const answered = Object.fromEntries(Object.entries(v).filter(([, a]) => a !== '' && a !== undefined));
      if (Object.keys(answered).length) out[k] = answered;
      continue;
    }
    out[k] = v;
  }
  return out;
}

/** "Read on 2 of 3 ships", for a circular that was sent. */
export const readText = (receipts) => `Read on ${receipts.filter((r) => r.acknowledgedAt).length} of ${receipts.length} ${receipts.length === 1 ? 'ship' : 'ships'}`;

const isBlank = (v) => v === undefined || v === null || (typeof v === 'string' && !v.trim()) || (Array.isArray(v) && !v.length);

/** Labels of the required questions without an answer. The server checks again. */
export const missingFields = (fields, values) => fields.filter((f) => f.required && isBlank(values[f.key])).map((f) => f.label);

/**
 * The reports the server found when an incident looks like one already reported, or null
 * for any other error. repeat = the same incident for certain, which cannot be sent.
 */
export function duplicatesIn(error) {
  const body = error?.response?.data;
  if (!['possible_duplicate', 'incident_already_reported'].includes(body?.error)) return null;
  return { repeat: body.error === 'incident_already_reported', matches: body.details?.matches || [] };
}

/**
 * Date-times are typed and shown in local time, unless the question itself asks for UTC,
 * as reports from ships do: then the clock on the form is UTC for everybody.
 */
export const asksUtc = (field) => /\bUTC\b/.test(field.label);

const pad = (n) => String(n).padStart(2, '0');

/** Saved time to the value of a datetime-local input. */
export function toInputTime(field, iso) {
  const d = new Date(iso);
  if (!iso || Number.isNaN(d.getTime())) return '';
  if (asksUtc(field)) return d.toISOString().slice(0, 16);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** Value of a datetime-local input to the time that is saved. */
export function fromInputTime(field, value) {
  const d = new Date(asksUtc(field) ? `${value}Z` : value);
  return value && !Number.isNaN(d.getTime()) ? d.toISOString() : undefined;
}

/** "24 Dec 2026, 14:30 UTC", the same for ship and office. */
export function utcText(iso) {
  const d = new Date(iso);
  if (!iso || Number.isNaN(d.getTime())) return '';
  return `${d.toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'UTC' })} UTC`;
}

/** Department tabs of the hub. Vessel forms are grouped by category; office forms by department. */
export function hubTabs(templates, side) {
  const key = (t) => (side === 'vessel' ? t.category : t.departmentCode);
  return [...new Set(templates.filter((t) => t.side === side).map(key))].sort();
}

export const FORM_STATUSES = [
  { value: '', label: 'All statuses' },
  { value: 'draft', label: 'Draft' },
  { value: 'submitted', label: 'Submitted' },
  { value: 'under_review', label: 'Under review' },
  { value: 'returned', label: 'Returned' },
  { value: 'closed', label: 'Closed' },
  { value: 'void', label: 'Cancelled' },
];
export const SENT_STATUSES = FORM_STATUSES.filter((s) => s.value !== 'draft');

const MS_PER_DAY = 86400000;
/** A date filter covers whole days in UTC. */
export const dayStart = (d) => (d ? new Date(`${d}T00:00:00Z`).toISOString() : '');
export const dayAfter = (d) => (d ? new Date(new Date(`${d}T00:00:00Z`).getTime() + MS_PER_DAY).toISOString() : '');

/** The answers that say best what a record is about, most telling first. */
const TELLING = [
  'title', 'subject', 'activity', 'workDescription', 'work', 'task', 'topic', 'drillType', 'drill', 'certificate', 'crewMember', 'details', 'regime', 'port', 'toPort', 'orders', 'callMaster',
  'cause', 'test', 'windFrom', 'method', 'noticeWeek', 'operation', 'group', 'entry', 'topics', 'description', 'type', 'location', 'weekStarting', 'date', 'validFrom',
];
const LONGEST_SUMMARY = 90;

/** One line about a record for a list. */
export function summaryOf(values = {}) {
  const text = TELLING.map((k) => values[k]).find((v) => typeof v === 'string' && v.trim()) || '';
  return text.length > LONGEST_SUMMARY ? `${text.slice(0, LONGEST_SUMMARY)}…` : text || '—';
}

/** The record sent last, or undefined. */
export const latestSent = (records) => records.reduce((last, r) => (!last || r.submittedAt > last.submittedAt ? r : last), undefined);
