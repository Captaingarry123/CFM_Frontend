/**
 * Finance API on the v2 backend.
 *
 * WHY one workspace: a payment, the account it leaves, the owner it is recovered
 * from and my inbox must agree with each other on screen, so they are loaded
 * together, as for Risk & Compliance (see riskApi.js).
 *
 * TODO(api): the backend has no finance endpoints yet. Until it does, the portals
 * say so after sign-in. What the screens expect:
 *
 *   GET  /finance/workspace
 *     me, people, assignees, escalationTargets, approvalRules, records, fleet,
 *     accounts, movements, pettyCash, vesselCash, crew, vendors, indicators (see buildFinanceModel),
 *     totals   { paymentsAtFinance, paymentsValue, payrollOpen, cashCallsOpen,
 *                cashCallsOverdue, ownerInvoices, dueOut, expectedIn } for all of
 *              Finance, because a position does not receive every record
 *     missing  names of data that is not connected, e.g. ['vendors', 'departments']
 *   GET  /finance/departments/:name      'budgets' or 'payables', rows or null
 *   GET  /finance/wage-sheets?period=    for Crewing: { items: [{ id, vessel, period, step, status, returnReason, owner }],
 *                                        loans: [{ crewId, openLoan, signOffOn }] }, everybody with an open loan or a
 *                                        sign-off date. openLoan is carriedOver less loanDeducted on the sheets of
 *                                        earlier months; signOffOn comes from the sign-off record, or is null
 *   POST /finance/wage-sheets            from Crewing, see payroll/wageSheets.js; a returned sheet is sent again the same way
 *   POST /finance/forms/:formId          { recordId, action, note, values } -> { message }
 *
 * The server decides, not these screens: who may see and approve what, that nobody
 * approves their own request, the company's approval limits, that an account has
 * the money, and that a vendor with an unverified bank change is not paid.
 * src/services/finance/sampleApi.js answers the same calls with sample data.
 *
 * These calls say what the screens need, not how the server must be built.
 * The workflow engine (/workflow-records, /inbox, /admin/approval-rules) will carry
 * finance too; map its answers to this shape here, as riskApi.js does, and the
 * screens do not change.
 */
import { apiV2, v2ErrorMessage } from './v2/apiV2Client';
import { isFormFor } from '../components/finance/forms';

const NOT_BUILT = 'Finance is not connected to the server yet. The screens are ready and fill in once it is.';

/** Every error leaves here with a message a person can read. */
async function call(request, fallback) {
  try {
    return (await request).data;
  } catch (error) {
    throw new Error(error.response?.status === 404 ? NOT_BUILT : v2ErrorMessage(error, fallback));
  }
}

export async function loadWorkspace() {
  const workspace = await call(apiV2.get('/finance/workspace'), 'Could not load the finance data.');
  // Uploading files is not connected anywhere yet; a form keeps the name of the document instead.
  return { ...workspace, isLive: true, loadedAt: new Date().toISOString(), missing: [...(workspace.missing || []), 'files'] };
}

export const loadDepartment = (name) => call(apiV2.get(`/finance/departments/${name}`), 'Could not load this list.');

/** `request` is { record, action, note, values }. */
export const submitForm = (formId, { record, action, note, values }) =>
  call(apiV2.post(`/finance/forms/${formId}`, { recordId: record?.id, action, note, values }), 'Could not save.');

/** For the Crewing portal: the wage sheets it sent, and sending one. The server adds up the approved records again. */
export async function loadWageSheets(period) {
  const { items, loans = [] } = await call(
    apiV2.get('/finance/wage-sheets', { params: { period } }),
    'Could not load the wage sheets sent to Finance.'
  );
  return { items, loans };
}
export const sendWageSheet = (sheet) => call(apiV2.post('/finance/wage-sheets', sheet), 'Could not send the wage sheet to Finance.');

const financeApi = { loadWorkspace, refreshWorkspace: loadWorkspace, loadDepartment, submitForm, supportsForm: isFormFor };
export default financeApi;
