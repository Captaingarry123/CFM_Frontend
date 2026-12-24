/**
 * Risk & Compliance API.
 *
 * WHY one workspace call: an indicator, the risk it belongs to, the actions on
 * that risk and my inbox must agree with each other on screen. Loading them
 * separately would let one screen show a red indicator next to an old score.
 * Large read-only lists from other departments are loaded only when opened.
 *
 * TODO(api): these endpoints do not exist in the backend yet. Until they do, the
 * portals show "could not load" rather than invented figures. The expected
 * answers are described here so the backend can be built against them:
 *
 *   GET  /risk/workspace
 *        { me: { role, name }, people, vessels, risks, riskOwners, indicators,
 *          records, snapshots, lossEvents, dataChecks, regulatoryChanges,
 *          publishedReports, riskLog, notes, money, vendors,
 *          supplierPortalUsers, dataSources, approvalRules }
 *        approvalRules are set per company, never in this code:
 *          gifts    { limit, reviewer, approver, approverForOwn }  (position codes)
 *          amounts  [{ id, what, limit, within, above }]
 *        A record is { id, workflow, step, status, title, raisedBy, owner, dueAt,
 *        updatedAt, data, history }. The server decides `owner` and `dueAt`.
 *   GET  /risk/departments/:name    purchaseOrders | budgets | stock | payables | qhse
 *   POST /risk/forms/:formId        { recordId, itemId, action, note, values }  ->  { message }
 *        The server must check that the signed-in user owns the step, and must
 *        refuse a decision on the user's own declaration whatever the rules say.
 */
import { api } from '../utils/api';

const answerOf = (response) => response.data?.data ?? response.data;

export const loadWorkspace = () => api.get('/risk/workspace').then(answerOf);

export const loadDepartment = (name) => api.get(`/risk/departments/${name}`).then(answerOf);

const isFileList = (value) => Array.isArray(value) && value[0] instanceof File;

/** Attachments need multipart; everything else travels as JSON in the `payload` part. */
export function submitForm(formId, { values, ...request }) {
  const files = Object.entries(values).filter(([, value]) => isFileList(value));
  const plain = Object.fromEntries(Object.entries(values).filter(([, value]) => !isFileList(value)));
  const payload = { ...request, values: plain };
  const url = `/risk/forms/${formId}`;
  if (files.length === 0) return api.post(url, payload).then(answerOf);

  const body = new FormData();
  body.append('payload', JSON.stringify(payload));
  files.forEach(([field, list]) => list.forEach((file) => body.append(field, file)));
  return api.post(url, body, { headers: { 'Content-Type': 'multipart/form-data' } }).then(answerOf);
}

const riskApi = { loadWorkspace, loadDepartment, submitForm };
export default riskApi;
