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
  closed: 'Closed', commented: 'Comment', voided: 'Cancelled',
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

/** Department tabs of the hub. Vessel forms are grouped by category; office forms by department. */
export function hubTabs(templates, side) {
  const key = (t) => (side === 'vessel' ? t.category : t.departmentCode);
  return [...new Set(templates.filter((t) => t.side === side).map(key))].sort();
}
