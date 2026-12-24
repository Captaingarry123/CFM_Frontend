/**
 * Moves sample records through their workflow. For development previews only.
 *
 * WHY: every department preview starts, returns, rejects, escalates and finishes
 * records in the same way. A department only describes its own rules; see
 * createSampleApi in services/risk/sampleApi.js and services/finance/sampleApi.js.
 *
 * Rules a department gives:
 *   workflows               the workflow catalogue by id
 *   titles                  { [workflow]: (data) => title }
 *   history                 { [form]: (values, data, state) => text }
 *   returnTo                { [workflow]: { [step]: step } }, when it is not the previous step
 *   prefixes                { [workflow]: 'ABC' }, when it is not the workflow id
 *   skipReason(state, record, step)   why a step is not needed, or ''
 *   ownerOfStep(state, record)        who does the current step
 *   dueAtOf(record)                   when the current step is due
 *   completeData(state, workflow, values, me)   facts the server looks up itself
 *   assigneeOf(state, values)         the person a task or an escalation goes to
 *   superiorOf(state, me)             the person one level up
 */
const DAY = 24 * 36e5;

/** Moves every date by the age of the capture, so "due in 3 days" stays true whenever it is opened. */
function shiftDates(value, days) {
  if (Array.isArray(value)) return value.map((item) => shiftDates(item, days));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shiftDates(item, days)]));
  }
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}(T|$)/.test(value)) return value;
  const moved = new Date(new Date(value).getTime() + days * DAY).toISOString();
  return value.includes('T') ? moved : moved.slice(0, 10);
}

/** A fresh copy of captured data, as if it had been captured today. */
export function asOfToday(sampleData) {
  const age = Math.max(0, Math.floor((Date.now() - new Date(sampleData.capturedAt)) / DAY));
  return shiftDates(sampleData, age);
}

export const now = () => new Date().toISOString();

/** Nothing is uploaded in a preview; a file is remembered by its name. */
export const fileNames = (values) =>
  Object.fromEntries(
    Object.entries(values).map(([key, value]) => [
      key,
      Array.isArray(value) && value[0] instanceof File ? value.map((file) => file.name) : value,
    ])
  );

export const addHistory = (record, person, text) =>
  record.history.push({ role: person.role, name: person.name, text, at: now() });

const withNote = (text, note) => (note ? `${text} — Notes: ${note}` : text);

export function createSampleWorkflows(rules) {
  const { workflows, prefixes = {}, returnTo = {} } = rules;

  function moveTo(state, record, target, status = 'In Progress') {
    const { steps } = workflows[record.workflow];
    let step = target;
    while (step < steps.length && rules.skipReason(state, record, step)) {
      addHistory(record, { role: 'SYS', name: 'DexCentral' }, `Skipped: ${steps[step].action} — ${rules.skipReason(state, record, step)}`);
      step += 1;
    }
    const finished = step >= steps.length;
    record.step = finished ? steps.length - 1 : step;
    record.status = finished ? 'Closed' : status;
    record.owner = finished ? null : rules.ownerOfStep(state, record);
    record.dueAt = finished ? null : rules.dueAtOf(record);
    record.updatedAt = now();
  }

  function nextId(state, workflow) {
    const prefix = prefixes[workflow] || workflow.slice(3);
    const year = new Date().getFullYear();
    const used = state.records
      .filter((record) => record.id.startsWith(`${prefix}-`))
      .map((record) => Number(record.id.split('-').pop()));
    return `${prefix}-${year}-${String(Math.max(0, ...used) + 1).padStart(3, '0')}`;
  }

  function attachDocuments(record, me, values) {
    const files = [values.evidence, values.files].flat().filter(Boolean);
    if (files.length === 0) return;
    record.documents = record.documents || [];
    record.documents.push({
      files,
      step: workflows[record.workflow].steps[record.step].action,
      by: me.name,
      role: me.role,
      at: now(),
    });
  }

  function start(state, me, formId, workflow, values, note) {
    const data = rules.completeData(state, workflow, values, me);
    const record = {
      id: nextId(state, workflow),
      workflow,
      step: 0,
      status: 'In Progress',
      title: rules.titles[workflow](data),
      vessel: data.vessel || null,
      createdAt: now(),
      raisedBy: { id: me.id, role: me.role, name: me.name },
      assignedTo: rules.assigneeOf(state, values),
      data,
      documents: [],
      history: [],
    };
    attachDocuments(record, me, values);
    addHistory(record, me, withNote(rules.history[formId](values, data, state), note));
    moveTo(state, record, 1);
    state.records.unshift(record);
    return record;
  }

  /** Does what the pressed button says. Returns 'sent', 'returned', 'rejected' or 'escalated'. */
  function act(state, me, record, formId, action, values, note) {
    if (action === 'return') {
      record.returnReason = values.reason;
      addHistory(record, me, `Returned: ${values.reason}`);
      moveTo(state, record, returnTo[record.workflow]?.[record.step] ?? record.step - 1, 'Returned');
      return 'returned';
    }
    if (action === 'reject') {
      record.status = 'Rejected';
      record.owner = null;
      record.dueAt = null;
      addHistory(record, me, `Rejected: ${values.reason}`);
      return 'rejected';
    }
    if (action === 'escalate') {
      const superior = rules.superiorOf(state, me);
      addHistory(record, me, `Escalated further to ${superior.name}: ${values.reason}`);
      if (record.workflow === 'WF-ESC') {
        record.assignedTo = superior;
        moveTo(state, record, 1);
      }
      return 'escalated';
    }
    const { reason, ...answers } = values;
    Object.assign(record.data, record.step === 0 ? rules.completeData(state, record.workflow, answers, me) : answers);
    delete record.returnReason;
    attachDocuments(record, me, values);
    addHistory(record, me, withNote(rules.history[formId](values, record.data, state), note));
    moveTo(state, record, action === 'close' ? Infinity : record.step + 1);
    return 'sent';
  }

  return { start, act };
}

/* ---------- workflows every department shares ---------- */

/** A task or an escalation goes back to the person who has to answer, not to the step before. */
export const SHARED_RETURN_TO = {
  'WF-TSK': { 1: 3, 3: 2 },
  'WF-ESC': { 1: 3, 3: 2 },
};
