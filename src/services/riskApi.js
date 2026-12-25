/**
 * Risk & Compliance API on the v2 backend.
 *
 * WHY one workspace: an indicator, the risk it belongs to, the actions on that
 * risk and my inbox must agree with each other on screen, so they are loaded
 * together and read as one picture.
 *
 * What the backend does not have yet is listed in NOT_CONNECTED. The screens show
 * those parts as "not connected", never as zero: "0 losses" and "we don't know"
 * are very different answers in a risk report.
 *
 * TODO(api): remove a name from NOT_CONNECTED when its data arrives, and read it
 * in loadWorkspace. src/services/risk/sampleData.json shows the expected shapes.
 */
import { apiV2, v2ErrorMessage } from './v2/apiV2Client';
import { evidenceOf } from './v2/filesApi';
import { isOpen } from '../components/risk/rules';
import RECORD_TITLES from './risk/recordTitles';
import { startData, STARTS, STEP_FORM_IDS, stepIndexOf, stepRequest, unavailableButtons, WORKFLOWS } from './risk/workflowMapping';

const PAGE_SIZE = 200;

const NOT_CONNECTED = [
  'departments', 'supplierPortalUsers', 'money', 'lossEvents', 'snapshots',
  'dataChecks', 'dataSources', 'regulatoryChanges', 'riskLog', 'notes', 'vessels',
];

/** Server role keys of the three positions that have screens here. Other roles are shown by name. */
export const ROLE_CODES = {
  'risk-compliance-manager': 'RISK',
  'risk-analyst': 'RAN',
  'compliance-officer': 'CMP',
};
const roleCode = (key, name) => ROLE_CODES[key] || name || key;

/** Every error leaves here with a message a person can read. */
async function call(request, fallback) {
  try {
    return (await request).data;
  } catch (error) {
    throw new Error(v2ErrorMessage(error, fallback));
  }
}
const read = (url, params) => call(apiV2.get(url, { params }), 'Could not load the risk and compliance data.');

async function loadAll(url) {
  const all = [];
  for (let page = 1; ; page += 1) {
    // eslint-disable-next-line no-await-in-loop -- the next page is only known to exist after this one
    const { items, total } = await read(url, { page, pageSize: PAGE_SIZE });
    all.push(...items);
    if (items.length === 0 || all.length >= total) return all;
  }
}
const loadAllRecords = () => loadAll('/workflow-records');
/** The list that Purchasing keeps. Merged double entries are not in it. */
const loadSuppliers = () => loadAll('/suppliers');

/* ---------- reading ---------- */

const STATUS = { done: 'Closed', rejected: 'Rejected', cancelled: 'Rejected' };

function toRecord(item, personById) {
  const workflow = WORKFLOWS[item.workflow];
  const step = workflow.steps[item.step];
  const form = typeof step.form === 'function' ? step.form(item.data) : step.form;
  return {
    id: item.ref,
    serverId: item.id,
    serverStep: item.step,
    workflow: workflow.id,
    step: step.index,
    form: form || null,
    status: STATUS[item.status] || (step.returned ? 'Returned' : 'In Progress'),
    title: item.title,
    vessel: item.vesselName,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
    dueAt: item.dueAt,
    raisedBy: personById.get(item.raisedBy.id) || { ...item.raisedBy, role: null },
    assignedTo: workflow.assignedToId && personById.get(workflow.assignedToId(item.data)),
    owner: item.owner && {
      role: roleCode(item.owner.role, item.owner.roleName),
      name: item.owner.name || item.owner.roleName,
      // Without a named person, anyone in the position may take the step.
      anyone: !item.owner.userId,
      id: item.owner.userId,
    },
    data: workflow.read(item.data, item),
    documents: [],
    history: [],
  };
}

const spaced = (key) => key.replace(/_/g, ' ').replace(/([A-Z])/g, ' $1').replace(/^./, (first) => first.toUpperCase());
const SHOWN_IN_DETAILS = 'raise';

function historyText(event, labels) {
  const answers = event.action === SHOWN_IN_DETAILS ? [] : Object.entries(event.values || {});
  return [
    labels[event.action] || spaced(event.action),
    ...answers.map(([key, value]) => `${spaced(key)}: ${Array.isArray(value) ? value.join(', ') : value}`),
    event.note && `Notes: ${event.note}`,
  ].filter(Boolean).join(' — ');
}

const toRisk = (risk) => ({
  id: risk.code,
  title: risk.title,
  category: risk.category,
  cause: risk.cause,
  consequence: risk.consequence,
  ownerKey: risk.ownerRole,
  controls: risk.controls,
  inherent: risk.inherent,
  residual: risk.residual,
  isProposed: risk.status === 'proposed',
  nextReview: risk.reviewDue,
});

const toIndicator = (item) => ({
  id: item.code,
  riskId: item.riskCode,
  name: item.name,
  source: item.source,
  unit: item.unit,
  value: item.value,
  amber: item.amber,
  red: item.red,
  worseWhen: item.worseWhen,
  note: item.status === 'proposed' ? 'Proposed — limits not approved yet' : '',
  recordIds: [],
});

const isInUse = (item) => item.status !== 'retired';
const RISK_DEPARTMENT = 'RSK';

/** Anyone who can carry out an action, and owners named in the register who have no login yet. */
function riskOwners(people, risks) {
  const owners = new Map();
  people.forEach((person) => {
    const known = owners.get(person.roleKey);
    const names = known ? `${known.name}, ${person.fullName}` : person.fullName;
    owners.set(person.roleKey, { key: person.roleKey, name: names, label: `${person.roleName} — ${names}`, hasInbox: true });
  });
  risks.filter((risk) => risk.ownerRole && !owners.has(risk.ownerRole)).forEach((risk) => {
    owners.set(risk.ownerRole, {
      key: risk.ownerRole,
      name: risk.ownerRoleName,
      label: `${risk.ownerRoleName} (no login yet)`,
      hasInbox: false,
    });
  });
  return [...owners.values()];
}

const toPerson = (person) => ({
  id: person.id,
  name: person.fullName,
  role: roleCode(person.roleKey, person.roleName),
});

function giftRules(rules) {
  const rule = rules.items.find((item) => item.key === 'gifts');
  return {
    limit: rule?.limitAmount ?? null, // null: this company has not set one, so everything needs approval
    currency: rule?.currency,
    reviewer: 'CMP',
    approver: roleCode(rule?.approverRole || 'risk-compliance-manager'),
    approverForOwn: 'MD',
  };
}

const toPublishedReport = (record) => ({
  id: `REPORT-${record.id}`,
  recordId: record.id,
  at: record.updatedAt,
  by: 'Risk & Compliance Manager',
  period: record.data.period,
  keyMessages: record.data.finalMessages || record.data.keyMessages,
  draftedBy: record.raisedBy.name,
});

const SCREENING = 'WF-SCR';

/** A supplier with its running screening and its last finished one; `own` are all its screenings. */
function toVendor(supplier, own) {
  const last = own
    .filter((record) => record.status === 'Closed')
    .reduce((latest, record) => (latest && latest.updatedAt > record.updatedAt ? latest : record), null);
  return {
    id: supplier.id,
    name: supplier.name,
    categories: supplier.supplies ? [supplier.supplies] : [],
    country: supplier.countryName,
    registrationNo: supplier.registrationNo,
    contactName: supplier.contactName,
    status: supplier.statusText,
    isBlocked: !supplier.usable,
    openScreening: own.find(isOpen) || null,
    screening: { date: last?.updatedAt, result: last?.data.result, decision: last?.data.decision, nextDue: supplier.nextScreening },
  };
}

function vendorsOf(suppliers, records) {
  const screenings = new Map();
  records.filter((record) => record.workflow === SCREENING).forEach((record) => {
    const { partyRef } = record.data;
    screenings.set(partyRef, [...(screenings.get(partyRef) || []), record]);
  });
  return suppliers.map((supplier) => toVendor(supplier, screenings.get(supplier.id) || []));
}

/** Changes whenever a screening starts, moves or ends, which is also when a supplier is added or its status changes. */
const screeningsKey = (records) =>
  records.filter((record) => record.workflow === SCREENING).map((record) => `${record.id} ${record.updatedAt}`).sort().join();

function withRecords(workspace, items, suppliers) {
  const personById = new Map([workspace.me, ...workspace.assignees].map((person) => [person.id, person]));
  const records = items.filter((item) => WORKFLOWS[item.workflow]).map((item) => toRecord(item, personById));
  const isPublished = (record) => record.workflow === 'WF-RRP' && record.status === 'Closed';
  return {
    ...workspace,
    records,
    suppliers,
    vendors: vendorsOf(suppliers, records),
    publishedReports: records.filter(isPublished).map(toPublishedReport),
  };
}

export async function loadWorkspace() {
  const [profile, people, risks, indicators, items, rules, suppliers] = await Promise.all([
    read('/me'),
    read('/people'),
    read('/risk/risks'),
    read('/risk/indicators'),
    loadAllRecords(),
    read('/admin/approval-rules'),
    loadSuppliers(),
  ]);
  const mine = people.items.find((person) => person.id === profile.id);
  const colleagues = people.items.filter((person) => person.id !== profile.id);
  const hasValues = indicators.items.some((item) => item.value !== null);

  const workspace = {
    isLive: true,
    missing: hasValues ? NOT_CONNECTED : [...NOT_CONNECTED, 'indicatorValues'],
    me: { id: profile.id, name: profile.fullName, role: roleCode(profile.roleKey, profile.roleName) },
    people: people.items.filter((person) => person.departmentCode === RISK_DEPARTMENT).map(toPerson),
    assignees: colleagues.map(toPerson),
    // Lower level numbers are more senior; the server only accepts escalations upwards.
    escalationTargets: colleagues.filter((person) => mine && person.level < mine.level).map(toPerson),
    risks: risks.items.filter(isInUse).map(toRisk),
    riskOwners: riskOwners(colleagues, risks.items),
    indicators: indicators.items.filter(isInUse).map(toIndicator),
    approvalRules: { gifts: giftRules(rules), amounts: [] },
    vessels: [], snapshots: [], lossEvents: [], dataChecks: [], regulatoryChanges: [], riskLog: [], notes: {},
    money: [], supplierPortalUsers: [], dataSources: [],
  };
  return withRecords(workspace, items, suppliers);
}

/**
 * The regular refresh asks only for the records. The rest hardly changes, and the
 * server limits how many requests one office may send per minute. The suppliers
 * are read again only when a screening has changed.
 */
export async function refreshWorkspace(workspace) {
  const refreshed = withRecords(workspace, await loadAllRecords(), workspace.suppliers);
  if (screeningsKey(refreshed.records) === screeningsKey(workspace.records)) return refreshed;
  const suppliers = await loadSuppliers();
  return { ...refreshed, suppliers, vendors: vendorsOf(suppliers, refreshed.records) };
}

/** Adds what the list leaves out: the history, the last return reason and the buttons the server allows. */
export async function loadRecord(record) {
  const detail = await read(`/workflow-records/${record.serverId}`);
  const labels = Object.fromEntries(detail.myActions.map((action) => [action.id, action.label]));
  const last = detail.history[detail.history.length - 1];
  const wasReturned = record.status !== 'Closed' && last.action === 'return';
  const history = detail.history.map((event) => ({
    role: roleCode(event.by.role),
    name: event.by.name,
    at: event.at,
    text: historyText(event, { raise: 'Started', ...labels }),
  }));
  return {
    ...record,
    history,
    status: wasReturned ? 'Returned' : record.status,
    returnReason: last.note,
    // Raising the record is step 1 of every workflow, whatever step the server started at.
    stepsTaken: [0, ...detail.history.map((event) => stepIndexOf(detail.workflow, event.fromStep))],
    documents: detail.history.filter((event) => event.evidence?.length).map((event) => ({
      files: event.evidence.map((file) => file.name),
      links: event.evidence,
      step: labels[event.action] || spaced(event.action),
      by: event.by.name,
      role: roleCode(event.by.role),
      at: event.at,
    })),
    hiddenButtons: unavailableButtons(record.form, detail.myActions),
    blockedReason: detail.whyNotMine,
  };
}

/* ---------- saving ---------- */

const REGISTER_FORMS = {
  'risk-review': (v) =>
    call(
      apiV2.put(`/risk/risks/${v.riskId}`, {
        residual: { likelihood: Number(v.likelihood), impact: Number(v.impact) },
        ...(v.controls ? { controls: v.controls } : {}),
        reviewDue: v.nextReview,
        reason: v.rationale,
      })
    ).then(() => `Review saved for ${v.riskId}`),
  'risk-approval': (v) =>
    call(apiV2.put(`/risk/risks/${v.riskId}`, { status: 'approved', reason: v.rationale })).then(() => `${v.riskId} approved`),
  'register-start': () =>
    call(apiV2.post('/risk/register/load-starter')).then(
      ({ risks, indicators }) => `Starter register loaded: ${risks} risks and ${indicators} indicators`
    ),
  // Nothing is stored: the report is built on screen from what is loaded.
  'report-build': async () => 'Report built',
};

/** Whether the server accepts this form from this position. The server checks it again. */
export function supportsForm(formId, role) {
  if (REGISTER_FORMS[formId]) return role === 'RISK';
  if (STARTS[formId]) return !STARTS[formId].by || STARTS[formId].by.includes(role);
  return STEP_FORM_IDS.includes(formId);
}

const describeMove = (item) =>
  item.owner ? `${item.ref} is now with ${item.owner.name || item.owner.roleName}` : `${item.ref} is ${item.status}`;

const act = (serverId, request) => call(apiV2.post(`/workflow-records/${serverId}/actions`, request), 'Could not save.');

async function start(formId, request) {
  const { workflow, completesFirstStep } = STARTS[formId];
  const { values } = request;
  const title = RECORD_TITLES[WORKFLOWS[workflow].id]({ ...values, vendorName: values.vendorName || values.partyName });
  const created = await call(
    apiV2.post('/workflow-records', {
      workflow,
      title,
      data: startData(formId, values),
      evidence: completesFirstStep ? undefined : evidenceOf(values.evidence), // otherwise it belongs to the step below
    }),
    'Could not save.'
  );
  if (!completesFirstStep) return created;
  try {
    return await act(created.id, stepRequest(formId, request, null));
  } catch (error) {
    throw Object.assign(new Error(`${created.ref} was started, but its result was not saved: ${error.message}. Finish it from your inbox.`), {
      isPartlySaved: true,
    });
  }
}

/** `request` is { record, action, note, values }. */
export async function submitForm(formId, request) {
  if (REGISTER_FORMS[formId]) return { message: await REGISTER_FORMS[formId](request.values) };
  const saved = request.record
    ? await act(request.record.serverId, stepRequest(formId, request, request.record))
    : await start(formId, request);
  return { message: describeMove(saved) };
}

/** No department shares its data yet; null is what the screens show as "not connected". */
export const loadDepartment = async () => null;

const riskApi = { loadWorkspace, refreshWorkspace, loadRecord, loadDepartment, submitForm, supportsForm };
export default riskApi;
