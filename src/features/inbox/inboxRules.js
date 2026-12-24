/**
 * Small pure rules of the Live Inbox, kept apart so they can be tested without
 * rendering.
 *
 * WHY one row shape: the backend returns forms and workflow records in two
 * different shapes. The person only cares that something is waiting on them, so
 * both become the same kind of row here.
 */

const day = (iso) => (iso ? new Date(iso).toLocaleDateString() : '');

const OUTCOMES = { done: 'Closed', rejected: 'Rejected', cancelled: 'Cancelled' };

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
    raisedAt: r.createdAt || null,
    updatedAt: r.updatedAt || null,
    outcome: OUTCOMES[r.status] || '',
  };
}

function formRow(f) {
  return {
    key: `form:${f.id}`,
    kind: 'form',
    id: f.id,
    reference: f.ref || '',
    subject: f.subject || f.title || '',
    type: f.subject ? f.title : 'Form',
    vessel: f.vesselName || '',
    from: f.from || '',
    raisedAt: f.raisedAt || null,
    with: '',
    step: typeof f.step === 'number' ? `Review step ${f.step}` : f.step || 'Review',
    dueAt: f.dueAt || null,
    overdue: Boolean(f.overdue),
  };
}

/** A form that is with somebody else or finished. The hub sends it in another shape than the inbox. */
function formRecordRow(r) {
  const title = r.template?.title || '';
  const own = r.values?.title;
  return {
    ...formRow({ id: r.id, ref: r.reference, title, subject: own, vesselName: r.vessel?.name, from: r.createdBy?.name, raisedAt: r.submittedAt }),
    step: r.status === 'returned' ? 'Returned to its author' : r.waitingOn ? `Review step ${r.waitingOn.step} of ${r.waitingOn.of}` : '',
    with: r.status === 'returned' ? r.createdBy?.name || '' : r.waitingOn?.roleName || '',
    updatedAt: r.updatedAt || null,
    outcome: { closed: 'Closed', void: 'Cancelled' }[r.status] || '',
  };
}

const latestFirst = (a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0);

/** Overdue first, then the earliest due date; items without a due date last. */
function byUrgency(a, b) {
  if (a.overdue !== b.overdue) return a.overdue ? -1 : 1;
  if (!a.dueAt || !b.dueAt) return a.dueAt ? -1 : b.dueAt ? 1 : 0;
  return new Date(a.dueAt) - new Date(b.dueAt);
}

/**
 * Everything the screen shows, as three lists of rows: what waits on me, what I
 * am involved in that is now with somebody else, and what is finished.
 *
 * WHY `raisedOnly`: the server gives some roles the records of every department.
 * Their inbox would otherwise fill with work they never touched.
 */
export function inboxRows({ inbox, open, closed, openForms, closedForms } = {}, { userId, raisedOnly = false } = {}) {
  const waiting = [...(inbox?.waitingForMe || []).map(recordRow), ...(inbox?.waitingForms || []).map(formRow)].sort(byUrgency);
  const waitingKeys = new Set(waiting.map((r) => r.key));
  const mine = (r) => !raisedOnly || r.raisedBy?.id === userId;
  return {
    waiting,
    // Without the longer list (it could not be loaded) what I raised is still known.
    inProgress: [...(open ? open.filter(mine) : inbox?.raisedByMe || []).map(recordRow), ...(openForms || []).map(formRecordRow)]
      .filter((r) => !waitingKeys.has(r.key))
      .sort(latestFirst),
    completed: [...(closed || []).filter(mine).map(recordRow), ...(closedForms || []).map(formRecordRow)].sort(latestFirst),
  };
}

/** Overdue is written out, never shown by colour alone. */
export function dueText(row) {
  if (!row.dueAt) return '—';
  return row.overdue ? `${day(row.dueAt)}, overdue` : day(row.dueAt);
}

export const dayText = (iso) => day(iso) || '—';

/** "close_out" and "partly-implemented" as words. */
export function words(value) {
  const s = String(value ?? '').replace(/[_-]+/g, ' ').trim();
  return s ? s[0].toUpperCase() + s.slice(1) : '';
}

/** Reads a camelCase key as words: "relatedRef" becomes "Related ref". */
const keyWords = (key) => words(key.replace(/([a-z0-9])([A-Z])/g, '$1 $2').toLowerCase());

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const ISO_TIME = /^\d{4}-\d\d-\d\dT\d\d:\d\d/;
/** Answers picked from a list: the backend stores "machinery-breakdown". */
const CODES = ['cause', 'eventType', 'kind', 'rating'];
/** Names of keys that would read badly, and keys that say nothing to a person. */
const LABELS = { inBudget: 'In the budget', ifNotApproved: 'What happens without it', reason: 'Why it is needed', headline: 'Main message', rating: 'Overall' };
const HIDDEN = ['reportKey'];

function answerText(value) {
  if (typeof value === 'string' && ISO_TIME.test(value)) return new Date(value).toLocaleString();
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (Array.isArray(value)) return value.map(answerText).filter(Boolean).join(', ');
  if (value && typeof value === 'object') return '';
  return String(value ?? '');
}

/** A department report carries its figures as [{ key, label, value }]: one row for each. */
const figureRows = (figures) => figures.map((f) => ({ key: `figures.${f.key}`, label: f.label || keyWords(f.key), text: answerText(f.value) }));

/** What was filled in, as label and text. Internal ids are left out: people are named elsewhere. */
export function answerRows(data) {
  return Object.entries(data || {})
    .filter(([key, v]) => !HIDDEN.includes(key) && !(typeof v === 'string' && UUID.test(v)))
    .flatMap(([key, v]) => {
      if (key === 'figures' && Array.isArray(v)) return figureRows(v);
      const text = CODES.includes(key) ? words(v) : answerText(v);
      return [{ key, label: ACTION_FIELDS[key]?.label || LABELS[key] || keyWords(key), text }];
    })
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
  endedAt: { label: 'Back in service at', type: 'datetime' },
  escalateToId: { label: 'Escalate to', type: 'person' },
};

/** Specialist steps, such as those of Risk & Compliance, have their own forms in the portal of that department. */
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

/** A date and time is typed in local time and sent with its time zone, because ship and office differ. */
const answerToSend = (field, value) => {
  const answer = String(value ?? '').trim();
  return answer && ACTION_FIELDS[field]?.type === 'datetime' ? new Date(answer).toISOString() : answer;
};

/** The request body for an action: only what was filled in and what the step takes. */
export function actionBody(action, { values = {}, note = '', evidence = '' }) {
  const answers = Object.fromEntries(
    (action.fields || []).map((f) => [f, answerToSend(f, values[f])]).filter(([, v]) => v)
  );
  const files = action.needsEvidence ? evidenceList(evidence) : [];
  return {
    action: action.id,
    ...(note.trim() ? { note: note.trim() } : {}),
    ...(Object.keys(answers).length ? { values: answers } : {}),
    ...(files.length ? { evidence: files } : {}),
  };
}
