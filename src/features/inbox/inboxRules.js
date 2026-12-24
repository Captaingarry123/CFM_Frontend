/**
 * Small pure rules of the Live Inbox, kept apart so they can be tested without
 * rendering.
 *
 * WHY one row shape: the backend returns forms and workflow records in two
 * different shapes. The person only cares that something is waiting on them, so
 * both become the same kind of row here.
 */

const day = (iso) => (iso ? new Date(iso).toLocaleDateString() : '');

function recordRow(r) {
  return {
    key: `record:${r.id}`,
    kind: 'record',
    id: r.id,
    reference: r.ref || '',
    subject: r.title || '',
    type: r.workflowName || r.workflow || '',
    vessel: r.vesselName || '',
    from: r.raisedBy?.name || '',
    with: r.owner?.name || r.owner?.roleName || '',
    step: r.stepLabel || r.step || '',
    dueAt: r.dueAt || null,
    overdue: Boolean(r.overdue),
  };
}

function formRow(f) {
  return {
    key: `form:${f.id}`,
    kind: 'form',
    id: f.id,
    reference: f.ref || '',
    subject: f.title || '',
    type: 'Form',
    vessel: '',
    from: '',
    with: '',
    step: typeof f.step === 'number' ? `Review step ${f.step}` : f.step || 'Review',
    dueAt: f.dueAt || null,
    overdue: Boolean(f.overdue),
  };
}

/** Overdue first, then the earliest due date; items without a due date last. */
function byUrgency(a, b) {
  if (a.overdue !== b.overdue) return a.overdue ? -1 : 1;
  if (!a.dueAt || !b.dueAt) return a.dueAt ? -1 : b.dueAt ? 1 : 0;
  return new Date(a.dueAt) - new Date(b.dueAt);
}

/** The backend's inbox as two lists of rows: what waits on me, and what I raised that is still open. */
export function inboxRows(inbox) {
  return {
    waiting: [...(inbox?.waitingForMe || []).map(recordRow), ...(inbox?.waitingForms || []).map(formRow)].sort(byUrgency),
    raised: (inbox?.raisedByMe || []).map(recordRow),
  };
}

export function filterRows(rows, { search = '', overdueOnly = false } = {}) {
  const q = search.trim().toLowerCase();
  return rows.filter((r) => {
    if (overdueOnly && !r.overdue) return false;
    if (!q) return true;
    return [r.reference, r.subject, r.type, r.vessel, r.from, r.with, r.step].some((v) => v.toLowerCase().includes(q));
  });
}

/** Overdue is written out, never shown by colour alone. */
export function dueText(row) {
  if (!row.dueAt) return '—';
  return row.overdue ? `${day(row.dueAt)}, overdue` : day(row.dueAt);
}

/** "close_out" and "partly-implemented" as words. */
export function words(value) {
  const s = String(value ?? '').replace(/[_-]+/g, ' ').trim();
  return s ? s[0].toUpperCase() + s.slice(1) : '';
}

/** Reads a camelCase key as words: "relatedRef" becomes "Related ref". */
const keyWords = (key) => words(key.replace(/([a-z0-9])([A-Z])/g, '$1 $2').toLowerCase());

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function answerText(value) {
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (Array.isArray(value)) return value.map(answerText).filter(Boolean).join(', ');
  if (value && typeof value === 'object') return '';
  return String(value ?? '');
}

/** What was filled in, as label and text. Internal ids are left out: people are named elsewhere. */
export function answerRows(data) {
  return Object.entries(data || {})
    .filter(([, v]) => !(typeof v === 'string' && UUID.test(v)))
    .map(([key, v]) => ({ key, label: ACTION_FIELDS[key]?.label || keyWords(key), text: answerText(v) }))
    .filter((r) => r.text);
}

/**
 * The questions a step can ask outside the Risk & Compliance portal. The backend
 * sends only the field names, so their labels live here.
 */
export const ACTION_FIELDS = {
  acknowledgement: { label: 'Message', type: 'text', optional: true },
  workDone: { label: 'What was done', type: 'text' },
  result: {
    label: 'Result',
    type: 'choice',
    options: [
      { value: 'implemented', label: 'Implemented' },
      { value: 'partly-implemented', label: 'Partly implemented' },
    ],
  },
  newDueDate: { label: 'New due date', type: 'date', optional: true },
  decision: { label: 'Decision', type: 'line' },
  resolution: { label: 'How it was resolved', type: 'text' },
  escalateToId: { label: 'Escalate to', type: 'person' },
};

/** Specialist risk steps have their own forms in the Risk & Compliance portal. */
export const canAnswerHere = (action) => (action.fields || []).every((f) => ACTION_FIELDS[f]);

/** True once every required answer is there. The server checks again. */
export function isReady(action, { values = {}, note = '', evidence = '' }) {
  if (action.needsNote && note.trim().length < 5) return false;
  if (action.needsEvidence && !evidenceList(evidence).length) return false;
  return (action.fields || []).every((f) => {
    const answer = String(values[f] ?? '').trim();
    if (!answer) return Boolean(ACTION_FIELDS[f]?.optional);
    return !['text', 'line'].includes(ACTION_FIELDS[f]?.type) || ACTION_FIELDS[f].optional || answer.length >= 2;
  });
}

/** One document name per line. */
export const evidenceList = (text) =>
  text.split('\n').map((s) => s.trim()).filter(Boolean).slice(0, 20).map((name) => ({ name: name.slice(0, 200) }));

/** The request body for an action: only what was filled in and what the step takes. */
export function actionBody(action, { values = {}, note = '', evidence = '' }) {
  const answers = Object.fromEntries(
    (action.fields || []).map((f) => [f, String(values[f] ?? '').trim()]).filter(([, v]) => v)
  );
  const files = action.needsEvidence ? evidenceList(evidence) : [];
  return {
    action: action.id,
    ...(note.trim() ? { note: note.trim() } : {}),
    ...(Object.keys(answers).length ? { values: answers } : {}),
    ...(files.length ? { evidence: files } : {}),
  };
}
