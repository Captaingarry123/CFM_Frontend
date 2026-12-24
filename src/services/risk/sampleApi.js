/**
 * Sample version of riskApi, for development only.
 *
 * WHY: the backend has no Risk & Compliance endpoints yet, but the screens and
 * the hand-overs between the three positions still have to be tried out. This
 * file answers the same three calls from the fictional data of the approved
 * prototype and applies the same workflow rules the server will have to apply.
 *
 * It is loaded only by src/portals/risk/preview.jsx, which App.js mounts in
 * development. It is never part of a production build, nothing is saved, and
 * reloading the page starts again.
 */
import sampleData from './sampleData.json';
import workflowCatalogue from '../../components/risk/workflowCatalogue.json';
import { roleLabel } from '../../components/risk/roles';
import {
  beforeBracket,
  beforeDash,
  dayFromToday,
  formatDate,
  formatMoney,
  isBreach,
  isWaitingOn,
  positionOfStep,
} from '../../components/risk/rules';

const HOUR = 36e5;
const DAY = 24 * HOUR;
const HOURS_PER_STEP = [0, 4, 48, 24];

const workflows = Object.fromEntries(workflowCatalogue.map((workflow) => [workflow.id, workflow]));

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

function freshData() {
  const age = Math.max(0, Math.floor((Date.now() - new Date(sampleData.capturedAt)) / DAY));
  return shiftDates(sampleData, age);
}

const now = () => new Date().toISOString();
const shorten = (text, length) => (text.length > length ? `${text.slice(0, length - 1)}…` : text);

/* ---------- workflow rules the server will own ---------- */

/** Where a returned record goes, when that is not simply the previous step. */
const RETURN_TO = {
  'WF-SCR': { 2: 0 },
  'WF-DPR': { 2: 0 },
  'WF-TSK': { 1: 3, 3: 2 },
  'WF-ESC': { 1: 3, 3: 2 },
};

/**
 * Nobody decides on their own declaration. The reviewer's own goes straight to the
 * approver, and the approver's own goes to the position the company named for it.
 */
function declaredBy(state, record, position) {
  return record.raisedBy.name === personIn(state, position).name;
}

function giftSkipReason(state, record, step) {
  const { limit, reviewer, approver } = state.approvalRules.gifts;
  const byReviewer = declaredBy(state, record, reviewer);
  if (step === 1) return byReviewer ? "Reviewer's own declaration — the approver decides" : '';
  const needsApproval =
    byReviewer ||
    declaredBy(state, record, approver) ||
    Number(record.data.value) > limit ||
    /Conflict/.test(record.data.declarationType);
  return needsApproval ? '' : `${formatMoney(limit)} or less — the review is enough`;
}

function skipReason(state, record, step) {
  const { workflow, data } = record;
  if (workflow === 'WF-SCR' && step === 1 && data.result === 'Clear') return 'Screening clear — no decision needed';
  if (workflow === 'WF-GFT') return giftSkipReason(state, record, step);
  if (workflow === 'WF-DPR' && step === 1 && !isBreach(data.caseType)) return 'Not a breach — no Risk review needed';
  return '';
}

function dueAtOf(record) {
  if (record.workflow === 'WF-TSK' && record.step === 2) return new Date(`${record.data.dueDate}T18:00:00`).toISOString();
  return new Date(Date.now() + (HOURS_PER_STEP[record.step] || 24) * HOUR).toISOString();
}

/** Titles of records started from a form. */
const TITLES = {
  'WF-RTA': (v) => `Risk action — ${v.riskId}: ${shorten(v.action, 50)}`,
  'WF-KCH': (v) => `Indicator limit — ${v.indicatorId}`,
  'WF-RRP': (v) => `Risk report — ${v.period} (${new Date().toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })})`,
  'WF-SCR': (v) => `Screening — ${v.vendorName}`,
  'WF-GFT': (v) => `${beforeBracket(v.declarationType)} — ${v.party} (${formatMoney(v.value)})`,
  'WF-DPR': (v) => `${beforeBracket(v.caseType)} — ${v.subject}`,
  'WF-RREC': (v) => `Recommendation — ${shorten(v.about, 60)}`,
  'WF-TSK': (v) => v.task,
  'WF-ESC': (v) => v.subject,
  'WF-VEN': (v) => `New vendor: ${v.vendorName}`,
};
const PREFIX = { 'WF-RREC': 'RRC' };

/** What the history says after each form. `v` is the submitted form, `d` the whole record. */
const HISTORY = {
  'treatment-action': (v, d, state) =>
    `Action assigned to ${ownerName(state, v.ownerKey)} — due ${formatDate(v.dueDate)}: ${v.action}`,
  'treatment-result': (v) => `${v.result}: ${v.workDone}`,
  'treatment-check': (v) => `Verified: ${v.effective}`,
  'limit-change': (v) => `Proposed ${v.indicatorId}: amber ${v.amber} / red ${v.red} — ${v.rationale}`,
  'limit-approval': (v, d) => `Approved — ${d.indicatorId} now amber ${d.amber} / red ${d.red}`,
  'report-draft': (v) => `Draft prepared — ${v.period}`,
  'report-publish': () => 'Published to the Managing Director',
  'vendor-screening': (v) => `Screened (${v.trigger}): ${v.result}${v.matchDetails ? ` — ${v.matchDetails}` : ''}`,
  'screening-decision': (v) => `${v.decision} — ${v.decisionReason}`,
  'screening-close': (v) => `Vendor record updated — next screening ${formatDate(v.nextScreening)}`,
  'bank-letter-check': (v, d) => `Verified — vendor record updated (${d.documentType}, valid to ${formatDate(d.validUntil)})`,
  'gift-declaration': (v) => `Declared: ${v.declarationType} from ${v.party}, ${formatMoney(v.value)} — ${v.description}`,
  'gift-review': (v) => `${v.assessment} — ${v.comment}`,
  'gift-approval': () => 'Approved',
  'data-protection-case': (v) => `${v.caseType} recorded — ${v.subject}`,
  'breach-review': (v) => `${v.breachRisk} — ${v.containment}`,
  'data-protection-close': (v) => `Closed — ${v.outcome}`,
  recommendation: (v) => `Recommended (${beforeDash(v.urgency)}): ${v.recommendation}`,
  'recommendation-decision': (v) => `${v.decision} — ${v.comment}`,
  task: (v, d) => `Task assigned to ${d.assignedName}, due ${formatDate(v.dueDate)}`,
  'task-acknowledge': (v) => `Acknowledged${v.acknowledgement ? `: ${v.acknowledgement}` : ''}`,
  'task-close': (v) => `Closed out: ${v.workDone}`,
  'task-verify': () => 'Verified & closed',
  escalation: (v, d) => `Escalated to ${d.assignedName}: ${v.why}`,
  'escalation-acknowledge': (v) => `Acknowledged${v.acknowledgement ? `: ${v.acknowledgement}` : ''}`,
  'escalation-resolve': (v) => `Resolved — ${v.decision}: ${v.resolution}`,
  'escalation-confirm': () => 'Verified & closed',
  'vendor-request': (v) => `New vendor requested: ${v.vendorName} (${v.categories.join(', ')})`,
};

/* ---------- people ---------- */

const riskOwner = (state, key) => state.riskOwners.find((owner) => owner.key === key);
const ownerName = (state, key) => riskOwner(state, key)?.name || key;

function personIn(state, role) {
  const colleague = state.people.find((person) => person.role === role);
  return { role, name: colleague?.name || riskOwner(state, role)?.name || roleLabel(role) };
}

function ownerOfStep(state, record) {
  const position = positionOfStep(workflows[record.workflow], record.step, state.approvalRules);
  if (record.workflow === 'WF-GFT' && record.step === 2 && declaredBy(state, record, position)) {
    return personIn(state, state.approvalRules.gifts.approverForOwn);
  }
  if (record.workflow === 'WF-SDU') return personIn(state, record.step === 0 ? 'SUP' : 'CMP');
  if (position === 'OWNER') {
    // Owners without an inbox are recorded on their behalf by the Risk & Compliance Manager.
    const owner = riskOwner(state, record.data.ownerKey);
    return owner?.hasInbox ? { role: owner.key, name: owner.name } : personIn(state, 'RISK');
  }
  if (position === 'ASSIGNEE' || position === 'ESCTO') return record.assignedTo;
  if (position === 'ASSIGNER' || position === 'RAISER' || position === record.raisedBy?.role) return record.raisedBy;
  return personIn(state, position);
}

/* ---------- moving a record ---------- */

const addHistory = (record, person, text) =>
  record.history.push({ role: person.role, name: person.name, text, at: now() });

function moveTo(state, record, target, status = 'In Progress') {
  const { steps } = workflows[record.workflow];
  let step = target;
  while (step < steps.length && skipReason(state, record, step)) {
    addHistory(record, { role: 'SYS', name: 'DexCentral' }, `Skipped: ${steps[step].action} — ${skipReason(state, record, step)}`);
    step += 1;
  }
  const finished = step >= steps.length;
  record.step = finished ? steps.length - 1 : step;
  record.status = finished ? 'Closed' : status;
  record.owner = finished ? null : ownerOfStep(state, record);
  record.dueAt = finished ? null : dueAtOf(record);
  record.updatedAt = now();
}

function log(state, me, riskId, text) {
  state.riskLog.unshift({ id: `LOG-${state.riskLog.length + 1}`, at: now(), by: me.name, riskId: riskId || null, text });
}

function nextId(state, workflow) {
  const prefix = PREFIX[workflow] || workflow.slice(3);
  const year = new Date().getFullYear();
  const used = state.records
    .filter((record) => record.id.startsWith(`${prefix}-`))
    .map((record) => Number(record.id.split('-').pop()));
  return `${prefix}-${year}-${String(Math.max(0, ...used) + 1).padStart(3, '0')}`;
}

const fileNames = (values) =>
  Object.fromEntries(
    Object.entries(values).map(([key, value]) => [
      key,
      Array.isArray(value) && value[0] instanceof File ? value.map((file) => file.name) : value,
    ])
  );

/** The facts the server looks up itself instead of trusting the form. */
function completeData(state, workflow, values) {
  const data = { ...values };
  if (workflow === 'WF-SCR') data.vendorName = state.vendors.find((vendor) => vendor.id === values.vendorId)?.name;
  if (workflow === 'WF-DPR') {
    const days = isBreach(values.caseType) ? 3 : 30;
    data.dueDate = new Date(new Date(values.receivedOn).getTime() + days * DAY).toISOString().slice(0, 10);
  }
  const assignee = values.assignee || values.escalateTo;
  if (assignee) data.assignedName = personIn(state, assignee).name;
  return data;
}

const describeMove = (record, label) =>
  record.owner
    ? `${record.id} — ${label} → now with ${record.owner.name} (${roleLabel(record.owner.role)})`
    : `${record.id} — ${label} → ${record.status.toLowerCase()}`;

function startRecord(state, me, formId, workflow, values, note) {
  const data = completeData(state, workflow, values);
  const assignee = values.assignee || values.escalateTo;
  const record = {
    id: nextId(state, workflow),
    workflow,
    step: 0,
    status: 'In Progress',
    title: TITLES[workflow](data),
    vessel: null,
    createdAt: now(),
    raisedBy: { role: me.role, name: me.name },
    assignedTo: assignee ? personIn(state, assignee) : undefined,
    data,
    documents: [],
    history: [],
  };
  attachDocuments(record, me, values);
  addHistory(record, me, withNote(HISTORY[formId](values, data, state), note));
  moveTo(state, record, 1);
  state.records.unshift(record);
  return record;
}

const withNote = (text, note) => (note ? `${text} — Notes: ${note}` : text);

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

/** One level up; the Procurement Director is the last level that has an inbox here. */
const LEVEL_UP = { RAN: 'RISK', CMP: 'RISK', RISK: 'HOP' };

function moveRecord(state, me, record, formId, action, values, note) {
  if (action === 'return') {
    record.returnReason = values.reason;
    addHistory(record, me, `Returned: ${values.reason}`);
    moveTo(state, record, RETURN_TO[record.workflow]?.[record.step] ?? record.step - 1, 'Returned');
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
    const superior = personIn(state, LEVEL_UP[me.role] || 'MD');
    addHistory(record, me, `Escalated further to ${superior.name}: ${values.reason}`);
    if (record.workflow === 'WF-ESC') {
      record.assignedTo = superior;
      moveTo(state, record, 1);
    }
    return 'escalated';
  }
  const { reason, ...answers } = values;
  Object.assign(record.data, record.step === 0 ? completeData(state, record.workflow, answers) : answers);
  delete record.returnReason;
  attachDocuments(record, me, values);
  addHistory(record, me, withNote(HISTORY[formId](values, record.data, state), note));
  moveTo(state, record, action === 'close' ? Infinity : record.step + 1);
  return 'sent';
}

/* ---------- what a finished step changes elsewhere ---------- */

const LIMIT_REJECTED = 'limit-rejected';

const AFTER_STEP = {
  'treatment-result': (state, me, record, v) => log(state, me, record.data.riskId, `${record.id}: ${v.result}`),
  'treatment-check': (state, me, record, v) => log(state, me, record.data.riskId, `${record.id}: ${v.effective}`),
  'limit-approval': (state, me, { data }) => {
    const indicator = state.indicators.find((item) => item.id === data.indicatorId);
    Object.assign(indicator, { amber: Number(data.amber), red: Number(data.red), limitsChanged: true });
    log(state, me, null, `Indicator ${data.indicatorId} limits approved: amber ${data.amber} / red ${data.red}`);
  },
  [LIMIT_REJECTED]: (state, me, { data }, v) =>
    log(state, me, null, `Indicator change ${data.indicatorId} rejected: ${v.reason}`),
  'report-publish': (state, me, record, v) => {
    state.publishedReports.unshift({
      id: `REPORT-${record.id}`,
      recordId: record.id,
      at: now(),
      by: me.name,
      period: record.data.period,
      keyMessages: v.finalMessages,
      draftedBy: record.raisedBy.name,
    });
    log(state, me, null, `Monthly risk report built (${record.data.period})`);
  },
  'vendor-screening': (state, me, record) => {
    if (record.data.result !== 'Clear') return;
    updateVendorScreening(state, me, record.data, dayFromToday(365));
  },
  'screening-close': (state, me, record) => updateVendorScreening(state, me, record.data, record.data.nextScreening),
  'recommendation-decision': (state, me, record, v) =>
    log(state, me, record.data.riskId, `${record.id} from ${record.raisedBy.name}: ${v.decision}`),
};

function updateVendorScreening(state, me, data, nextDue) {
  const vendor = state.vendors.find((item) => item.id === data.vendorId);
  if (/Suspend/.test(data.decision)) vendor.status = 'Suspended';
  if (/Blacklist/.test(data.decision)) vendor.status = 'Blacklisted';
  vendor.screening = { date: dayFromToday(), result: data.result, decision: data.decision || null, nextDue };
  log(state, me, 'R06', `Screening ${vendor.name}: ${data.result}${data.decision ? ` → ${data.decision}` : ''}`);
}

/* ---------- forms that change a register instead of starting a workflow ---------- */

const REGISTER_FORMS = {
  'risk-review': (state, me, v) => {
    const risk = state.risks.find((item) => item.id === v.riskId);
    risk.review = {
      likelihood: Number(v.likelihood),
      impact: Number(v.impact),
      controls: v.controls || risk.review?.controls,
      nextReview: v.nextReview,
      at: now(),
      by: me.name,
    };
    log(state, me, v.riskId, `Reviewed: residual ${v.likelihood}×${v.impact}=${v.likelihood * v.impact} — ${v.rationale}`);
    return `Review saved for ${v.riskId}`;
  },
  'risk-acceptance': (state, me, v) => {
    const until = formatDate(v.validUntil);
    state.risks.find((item) => item.id === v.riskId).acceptance = {
      rationale: v.rationale,
      approvalReference: v.approvalReference,
      validUntil: v.validUntil,
      at: now(),
      by: me.name,
    };
    log(state, me, v.riskId, `Risk accepted until ${until}${v.approvalReference ? ` (MD ref ${v.approvalReference})` : ''}: ${v.rationale}`);
    return `Risk ${v.riskId} accepted until ${until}`;
  },
  'report-build': (state, me, v) => {
    log(state, me, null, `Monthly risk report built (${v.period})`);
    return 'Report built';
  },
  snapshot: (state, me, v) => {
    const values = Object.fromEntries(state.indicators.map((item) => [item.id, item.value]));
    state.snapshots.unshift({ at: now(), by: me.name, label: v.label, values });
    log(state, me, null, `Indicator snapshot: ${v.label}`);
    return 'Snapshot saved';
  },
  'data-check': (state, me, v) => {
    state.dataChecks.unshift({
      id: `DQ-${state.dataChecks.length + 1}`,
      at: now(),
      by: me.name,
      source: v.source,
      result: v.result,
      recordsChecked: Number(v.recordsChecked),
      issues: v.issues,
      fixFrom: v.fixFrom,
    });
    log(state, me, null, `Data check ${v.source}: ${v.result}`);
    return 'Data check saved';
  },
  'loss-event': (state, me, v) => {
    state.lossEvents.unshift({
      id: `LOSS-${state.lossEvents.length + 1}`,
      recordedAt: now(),
      recordedBy: me.name,
      date: v.date,
      type: v.type,
      vessel: v.vessel || null,
      amount: Number(v.amount),
      recovered: Number(v.recovered || 0),
      riskId: v.riskId,
      description: v.description,
      status: 'Open',
      updates: [],
    });
    log(state, me, v.riskId, `Loss event: ${v.type} ${formatMoney(v.amount)} — ${v.description}`);
    return 'Loss event recorded';
  },
  'loss-update': (state, me, v, itemId) => {
    const event = state.lossEvents.find((item) => item.id === itemId);
    event.recovered = Number(v.recovered);
    event.status = v.status;
    event.updates.unshift({ at: now(), by: me.name, text: v.update });
    log(state, me, event.riskId, `Loss event ${event.type} updated — recovered ${formatMoney(event.recovered)}, ${v.status}: ${v.update}`);
    return 'Loss event updated';
  },
  'chase-owner': (state, me, v) => {
    const record = state.records.find((item) => item.id === v.actionId);
    const newDate = v.newDate ? ` — new agreed date ${formatDate(v.newDate)} (was ${formatDate(record.data.dueDate)})` : '';
    addHistory(record, me, `Followed up by ${v.channel}: ${v.message}${newDate}`);
    if (v.newDate) record.data.dueDate = v.newDate;
    record.data.timesChased = (record.data.timesChased || 0) + 1;
    record.updatedAt = now();
    log(state, me, record.data.riskId, `Chased ${record.id} (${ownerName(state, record.data.ownerKey)}): ${v.message}`);
    return `Follow-up recorded on ${record.id}`;
  },
  'regulatory-change': (state, me, v) => {
    state.regulatoryChanges.unshift({
      ...v,
      id: `REG-${state.regulatoryChanges.length + 101}`,
      loggedAt: now(),
      loggedBy: me.name,
      status: 'Open',
      updates: [],
    });
    log(state, me, null, `Regulatory change logged: ${v.title}`);
    return 'Regulatory change logged';
  },
  'regulatory-update': (state, me, v) => {
    const change = state.regulatoryChanges.find((item) => item.id === v.changeId);
    change.status = v.status.startsWith('Ready') ? 'Closed' : v.status;
    change.updates.unshift({ at: now(), by: me.name, text: v.update });
    log(state, me, null, `${change.id} ${change.status}: ${v.update}`);
    return 'Updated';
  },
  note: (state, me, v, itemId) => {
    const notes = state.notes[itemId] || [];
    state.notes[itemId] = [{ at: now(), by: me.name, role: me.role, text: v.text, files: v.files || [] }, ...notes];
    log(state, me, null, `Note on ${v.about}: ${v.text}`);
    return 'Note saved';
  },
};

const STARTS = {
  'treatment-action': 'WF-RTA',
  'limit-change': 'WF-KCH',
  'report-draft': 'WF-RRP',
  'vendor-screening': 'WF-SCR',
  'gift-declaration': 'WF-GFT',
  'data-protection-case': 'WF-DPR',
  recommendation: 'WF-RREC',
  task: 'WF-TSK',
  escalation: 'WF-ESC',
  'vendor-request': 'WF-VEN',
};

/**
 * One set of data shared by the three positions, so a step done by one arrives with
 * the next. `approvalRules` replaces the sample company's rules.
 */
export function createSampleApi(approvalRules) {
  const state = freshData();
  if (approvalRules) state.approvalRules = approvalRules;
  const copy = (value) => JSON.parse(JSON.stringify(value));

  return function apiFor(role) {
    const me = personIn(state, role);

    const submit = (formId, { recordId, itemId, action, note, values: submitted }) => {
      const values = fileNames(submitted);
      if (REGISTER_FORMS[formId]) return REGISTER_FORMS[formId](state, me, values, itemId);

      if (!recordId) {
        const record = startRecord(state, me, formId, STARTS[formId], values, note);
        AFTER_STEP[formId]?.(state, me, record, values);
        return describeMove(record, 'sent');
      }

      const record = state.records.find((item) => item.id === recordId);
      if (!record || !isWaitingOn(record, me)) throw new Error('This record was changed in another portal — please reopen it');
      const done = moveRecord(state, me, record, formId, action, values, note);
      if (done === 'sent') AFTER_STEP[formId]?.(state, me, record, values);
      if (done === 'rejected' && formId === 'limit-approval') AFTER_STEP[LIMIT_REJECTED](state, me, record, values);
      return describeMove(record, done);
    };

    return {
      loadWorkspace: async () => {
        const { capturedAt, departments, ...workspace } = state;
        return copy({ ...workspace, me });
      },
      loadDepartment: async (name) => copy(state.departments[name]),
      submitForm: async (formId, request) => ({ message: submit(formId, request) }),
    };
  };
}
