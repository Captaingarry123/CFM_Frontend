/**
 * Translates between the screens and the workflow engine of the v2 backend.
 *
 * WHY: the server stores codes ("possible_match") and named steps ("decide"); the
 * screens show words and numbered steps from the approved prototypes. All of that
 * translation is here, so a renamed step or field on the server is one change.
 *
 * WORKFLOWS   how to read a record: server code -> screen workflow, step numbers,
 *             the form that completes each step, and the details in words
 * STARTS      how to start a record from a form, and which positions may (`by`)
 * STEPS       how to complete a step from a form: { action, values, note }
 */
import { dayFromToday, isBreach } from '../../components/risk/rules';
import { evidenceOf } from '../v2/filesApi';

const DAY = 864e5;

const flip = (table) => Object.fromEntries(Object.entries(table).map(([key, value]) => [value, key]));

/** Leaves out empty answers: the server treats "" as a wrong value, not as "not given". */
const given = (values) =>
  Object.fromEntries(Object.entries(values).filter(([, value]) => value !== undefined && value !== null && value !== ''));

const numberOf = (value) => (value === '' || value === undefined || value === null ? undefined : Number(value));

const PRIORITY = { Normal: 'medium', High: 'high', Critical: 'critical' };
const ACTION_PRIORITY = { High: 'high', Medium: 'medium', Low: 'low' };
const URGENCY = { 'High — this week': 'urgent', 'Medium — this month': 'soon', 'Low — next review': 'routine' };
const TRIGGER = {
  'Annual re-screening': 'annual-rescreen',
  'New vendor': 'new-party',
  'Ownership / director change': 'ownership-change',
  'New sanctions package': 'sanctions-update',
};
const BREACH_RISK = { Low: 'low', Medium: 'medium', High: 'high' };
const DECISION = {
  'False positive — continue': 'clear',
  'Suspend vendor (no new RFQs / POs)': 'suspended',
  'Blacklist vendor': 'blacklisted',
};
const DECISION_ACTION = { clear: 'false_positive', suspended: 'suspend', blacklisted: 'blacklist' };
const DECLINED_OFFER = 'Gift or hospitality offered to us — declined';
const DECLARATION = {
  'Gift received': 'gift',
  'Hospitality received (meal, event, travel)': 'hospitality',
  'Conflict of interest (family, shareholding, side job)': 'conflict-of-interest',
};
export const PARTY_TYPES = {
  Vendor: 'vendor',
  'Manning agent': 'manning-agent',
  'Port agent': 'port-agent',
  Charterer: 'charterer',
  'STS counterparty': 'sts-counterparty',
  'Bunker supplier': 'bunker-supplier',
  'Cargo receiver': 'cargo-receiver',
  Shipyard: 'shipyard',
  'Service company': 'service-company',
  Other: 'other',
};
export const SCREENING_TRIGGERS = Object.keys(TRIGGER);
export const BREACH_RISKS = Object.keys(BREACH_RISK);

const wordFor = (table, code) => flip(table)[code] || code;

/* ---------- reading ---------- */

const RETURNED = { index: 0, form: 'answer-return', returned: true };

export const WORKFLOWS = {
  RTA: {
    id: 'WF-RTA',
    steps: {
      implement: { index: 1, form: 'treatment-result' },
      verify: { index: 2, form: 'treatment-check' },
      reassign: { index: 0, form: 'treatment-resend', returned: true },
    },
    read: (d) => ({
      ...d,
      ownerKey: d.ownerRole,
      priority: wordFor(ACTION_PRIORITY, d.priority),
      result: { implemented: 'Implemented', 'partly-implemented': 'Partially implemented — more time needed' }[d.result],
      newDate: d.newDueDate,
    }),
  },
  GFT: {
    id: 'WF-GFT',
    steps: { review: { index: 1, form: 'gift-review' }, approve: { index: 2, form: 'gift-approval' }, revise: RETURNED },
    read: (d) => ({
      ...d,
      declarationType:
        d.accepted === false && d.declarationType !== 'conflict-of-interest' ? DECLINED_OFFER : wordFor(DECLARATION, d.declarationType),
      party: d.offeredBy,
      openBusiness: d.openBusiness ? 'Yes — listed in description' : 'None',
      assessment: d.comment && (d.conflict ? 'Conflict — remove the employee from related purchases' : 'Acceptable — within policy'),
    }),
  },
  SCR: {
    id: 'WF-SCR',
    steps: {
      screen: { index: 0, form: 'vendor-screening' },
      decide: { index: 1, form: 'screening-decision' },
      update: { index: 2, form: 'screening-close' },
    },
    read: (d, { outcome }) => ({
      ...d,
      vendorName: d.partyName,
      partyType: wordFor(PARTY_TYPES, d.partyType),
      trigger: wordFor(TRIGGER, d.trigger),
      checks: d.listsChecked,
      result: d.matchDetails ? 'Possible or true match' : { clear: 'Clear' }[outcome],
      decision: d.decision && wordFor(DECISION, d.decision),
    }),
  },
  DPR: {
    id: 'WF-DPR',
    steps: {
      assess: { index: 0, form: ({ kind }) => (kind === 'breach' ? 'breach-assessment' : 'data-protection-close') },
      review: { index: 1, form: 'breach-review' },
      respond: { index: 2, form: 'data-protection-close' },
    },
    read: (d, { createdAt }) => {
      const received = d.receivedOn || createdAt;
      const days = d.kind === 'breach' ? 3 : 30;
      return {
        ...d,
        caseType: d.kind === 'breach' ? 'Personal data breach' : 'Personal data request',
        subject: d.subjectName,
        receivedOn: received,
        dueDate: new Date(new Date(received).getTime() + days * DAY).toISOString().slice(0, 10),
        breachRisk: d.breachRisk && wordFor(BREACH_RISK, d.breachRisk),
      };
    },
  },
  BNK: {
    id: 'WF-SDU',
    steps: { verify: { index: 1, form: 'bank-call-back' } },
    read: (d) => ({ ...d, vendorName: d.partyName, documentType: 'Bank details', documentNumber: d.newAccountMasked }),
  },
  KCH: {
    id: 'WF-KCH',
    steps: { approve: { index: 1, form: 'limit-approval' }, revise: RETURNED },
    read: (d) => d,
  },
  RRP: {
    id: 'WF-RRP',
    steps: { publish: { index: 1, form: 'report-publish' }, revise: RETURNED },
    read: (d) => d,
  },
  RRC: {
    id: 'WF-RREC',
    steps: { decide: { index: 1, form: 'recommendation-decision' }, revise: RETURNED },
    read: (d, { outcome }) => ({
      ...d,
      ownerKey: d.ownerRole,
      urgency: wordFor(URGENCY, d.urgency),
      decision: { agreed: 'Agree', declined: 'Not needed — keep monitoring' }[outcome],
    }),
  },
  TSK: {
    id: 'WF-TSK',
    steps: {
      acknowledge: { index: 1, form: 'task-acknowledge' },
      do: { index: 2, form: 'task-close' },
      verify: { index: 3, form: 'task-verify' },
    },
    read: (d) => ({ ...d, priority: wordFor(PRIORITY, d.priority), relatedRecord: d.relatedRef }),
    assignedToId: (d) => d.assigneeId,
  },
  ESC: {
    id: 'WF-ESC',
    steps: {
      acknowledge: { index: 1, form: 'escalation-acknowledge' },
      resolve: { index: 2, form: 'escalation-resolve' },
      confirm: { index: 3, form: 'escalation-confirm' },
    },
    read: (d) => ({ ...d, priority: wordFor(PRIORITY, d.priority), relatedRecord: d.relatedRef }),
    assignedToId: (d) => d.escalateToId,
  },
};

/** Number of a server step on screen; a new record comes from no step, which counts as the first. */
export const stepIndexOf = (workflow, step) => WORKFLOWS[workflow].steps[step]?.index ?? 0;

/* ---------- starting ---------- */

export const STARTS = {
  'treatment-action': {
    workflow: 'RTA',
    by: ['RISK'],
    data: (v) => ({
      ownerRole: v.ownerKey,
      riskId: v.riskId,
      indicatorId: v.indicatorId,
      action: v.action,
      dueDate: v.dueDate,
      measure: v.measure,
      priority: ACTION_PRIORITY[v.priority],
    }),
  },
  'limit-change': {
    workflow: 'KCH',
    by: ['RAN'],
    data: (v) => ({ indicatorId: v.indicatorId, amber: Number(v.amber), red: Number(v.red), rationale: v.rationale }),
  },
  'report-draft': {
    workflow: 'RRP',
    by: ['RAN'],
    data: (v) => ({ period: v.period, keyMessages: v.keyMessages, changes: v.changes, overdueActions: v.overdueActions }),
  },
  'vendor-screening': {
    workflow: 'SCR',
    data: (v) => ({
      partyType: PARTY_TYPES[v.partyType],
      partyName: v.partyName,
      partyRef: v.partyRef, // the supplier on Purchasing's list, when it was started from there
      country: v.country,
      trigger: TRIGGER[v.trigger],
    }),
    // The form also holds the result, so the first step is completed right after the record exists.
    completesFirstStep: true,
  },
  'gift-declaration': {
    workflow: 'GFT',
    data: (v) => ({
      declarationType: DECLARATION[v.declarationType] || 'gift',
      accepted: v.declarationType !== DECLINED_OFFER,
      offeredBy: v.party,
      description: v.description,
      value: Number(v.value),
      currency: 'USD',
      date: v.date,
      openBusiness: v.openBusiness !== 'None',
    }),
  },
  'data-protection-case': {
    workflow: 'DPR',
    data: (v) => ({
      kind: isBreach(v.caseType) ? 'breach' : 'request',
      // The server knows two kinds; the exact type stays readable in the description.
      description: `${v.caseType}: ${v.description}`,
      subjectName: v.subject,
      receivedOn: new Date(`${v.receivedOn}T00:00:00`).toISOString(),
      peopleAffected: numberOf(v.peopleAffected),
    }),
  },
  recommendation: {
    workflow: 'RRC',
    by: ['RAN', 'CMP'],
    data: (v) => ({
      about: v.about,
      riskId: v.riskId,
      recommendation: v.recommendation,
      evidenceText: v.evidenceText,
      ownerRole: v.ownerKey,
      urgency: URGENCY[v.urgency],
    }),
  },
  task: {
    workflow: 'TSK',
    data: (v) => ({
      task: v.task,
      assigneeId: v.assignee,
      dueDate: v.dueDate,
      priority: PRIORITY[v.priority],
      instructions: v.instructions,
      relatedRef: v.relatedRecord,
    }),
  },
  escalation: {
    workflow: 'ESC',
    data: (v) => ({
      subject: v.subject,
      why: v.why,
      escalateToId: v.escalateTo,
      priority: PRIORITY[v.priority],
      details: v.details,
      relatedRef: v.relatedRecord,
    }),
  },
};

export const startData = (formId, values) => given(STARTS[formId].data(values));

/* ---------- completing a step ---------- */

/** Joins the note with answers the server has no field for, so that nothing typed is lost. */
const noteWith = (note, extras) =>
  [note, ...Object.entries(extras).filter(([, text]) => text).map(([label, text]) => `${label}: ${text}`)].filter(Boolean).join('\n');

/** What the main button of each form does. */
const COMPLETE = {
  'treatment-result': (v) => {
    // The owner cannot do it and proposes something else: the sender has to decide, so it goes back.
    if (v.result.startsWith('Not possible')) return { action: 'return', note: `${v.result}: ${v.workDone}` };
    return {
      action: 'implemented',
      values: {
        result: v.result.startsWith('Partially') ? 'partly-implemented' : 'implemented',
        workDone: v.workDone,
        newDueDate: v.newDate,
      },
    };
  },
  'treatment-check': (v) => ({ action: 'verified', values: { effective: v.effective } }),
  'treatment-resend': (v, note) => ({
    action: 'resend',
    values: { ownerRole: v.ownerKey, action: v.action, dueDate: v.dueDate },
    note,
  }),
  'answer-return': () => ({ action: 'resubmit' }),
  'limit-approval': () => ({ action: 'approve' }),
  'report-publish': (v) => ({ action: 'publish', values: { finalMessages: v.finalMessages } }),
  'vendor-screening': (v, note) => {
    const isClear = v.result === 'Clear';
    return {
      action: isClear ? 'clear' : 'possible_match',
      values: {
        listsChecked: v.checks,
        ...(isClear ? { nextScreening: dayFromToday(365) } : { matchDetails: `${v.result}: ${v.matchDetails}` }),
      },
      note: noteWith(note, { 'Lists / tool version': v.listVersion }),
    };
  },
  'screening-decision': (v) => ({
    action: DECISION_ACTION[DECISION[v.decision]],
    values: { decisionReason: v.decisionReason },
  }),
  'screening-close': (v, note) => ({
    action: 'updated',
    values: { nextScreening: v.nextScreening },
    note: noteWith(note, { 'For the Vendor Manager': v.vendorNotes }),
  }),
  'bank-call-back': (v) => ({
    action: 'verified',
    values: { calledNumber: v.calledNumber, contactName: v.contactName, calledAt: new Date(v.calledAt).toISOString() },
  }),
  'gift-review': (v, note) => {
    // Sending a gift back ends the declaration, which the server calls a rejection.
    if (v.assessment.startsWith('Return')) return { action: 'reject', note: noteWith(note, { [v.assessment]: v.comment }) };
    return { action: v.assessment.startsWith('Conflict') ? 'conflict' : 'no_conflict', values: { comment: v.comment } };
  },
  'gift-approval': () => ({ action: 'approve' }),
  'breach-assessment': (v) => ({
    action: 'escalate',
    values: {
      breachRisk: BREACH_RISK[v.breachRisk],
      containment: v.containment,
      recordsAffected: numberOf(v.recordsAffected),
    },
  }),
  'breach-review': (v, note) => ({
    action: v.breachRisk.startsWith('Unlikely') ? 'no_notification' : 'notify',
    note: noteWith(note, { Assessment: v.breachRisk, Containment: v.containment }),
  }),
  'data-protection-close': (v, note, record) => ({
    action: record.serverStep === 'assess' ? 'respond' : 'close',
    values: { outcome: `${v.outcome} (sent on ${v.respondedOn})` },
  }),
  'recommendation-decision': (v) => ({
    action: v.decision.startsWith('Agree') ? 'agree' : 'decline',
    values: { comment: `${v.decision}: ${v.comment}` },
  }),
  'task-acknowledge': (v) => ({ action: 'acknowledge', values: { acknowledgement: v.acknowledgement } }),
  'task-close': (v) => ({ action: 'close_out', values: { workDone: v.workDone } }),
  'task-verify': (v, note) => ({ action: 'verified', note: noteWith(note, { Remarks: v.remarks }) }),
  'escalation-acknowledge': (v) => ({ action: 'acknowledge', values: { acknowledgement: v.acknowledgement } }),
  'escalation-resolve': (v) => ({ action: 'resolve', values: { decision: v.decision, resolution: v.resolution } }),
  'escalation-confirm': () => ({ action: 'confirmed' }),
};

/** Buttons other than the main one. Each needs a reason, which the server keeps as the note. */
const OTHER_ACTION = {
  return: () => ({ action: 'return' }),
  reject: () => ({ action: 'reject' }),
  escalate: (v) => ({ action: 'escalate_further', values: { escalateToId: v.escalateTo } }),
  withdraw: () => ({ action: 'withdraw' }),
  cancel: () => ({ action: 'cancel' }),
};
const REOPEN = { 'escalation-confirm': 'reopen' };

export function stepRequest(formId, { action, note, values }, record) {
  const other = OTHER_ACTION[action];
  if (!other) {
    const request = COMPLETE[formId](values, note, record);
    return given({
      note,
      ...request,
      values: request.values && given(request.values),
      evidence: evidenceOf(values.evidence),
    });
  }
  const request = other(values);
  if (action === 'return' && REOPEN[formId]) request.action = REOPEN[formId];
  return given({ ...request, note: values.reason || note, evidence: evidenceOf(values.evidence) });
}

/** Buttons the server does not offer at this step, so the form can leave them out. */
export function unavailableButtons(formId, serverActions) {
  const offered = new Set(serverActions.map((action) => action.id));
  return Object.keys(OTHER_ACTION).filter((button) => {
    const { action } = OTHER_ACTION[button]({});
    return !offered.has(button === 'return' && REOPEN[formId] ? REOPEN[formId] : action);
  });
}

export const STEP_FORM_IDS = Object.keys(COMPLETE);
