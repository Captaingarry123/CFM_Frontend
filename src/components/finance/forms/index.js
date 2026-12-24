/** All finance forms by id, and which form completes which workflow step. */
import paymentForms from './paymentForms';
import payrollForms from './payrollForms';
import ownerForms from './ownerForms';
import treasuryForms from './treasuryForms';
import ledgerForms from './ledgerForms';
import vesselCashForms from './vesselCashForms';
import { FORMS as SHARED_FORMS, stepFormOf as sharedStepFormOf } from '../../risk/forms';
import workflowCatalogue from '../../risk/workflowCatalogue.json';
import { ACCOUNTS_PAYABLE, FINANCE_DIRECTOR, FINANCIAL_CONTROLLER } from '../roles';

const financeForms = { ...paymentForms, ...payrollForms, ...ownerForms, ...treasuryForms, ...ledgerForms, ...vesselCashForms };

/** Tasks, escalations, declarations and vendor requests use the same forms in every department. */
const FORMS_FROM_RISK = [
  'task', 'task-acknowledge', 'task-close', 'task-verify',
  'escalation', 'escalation-acknowledge', 'escalation-resolve', 'escalation-confirm',
  'gift-declaration', 'vendor-request',
];

export const FORMS = {
  ...Object.fromEntries(FORMS_FROM_RISK.map((id) => [id, SHARED_FORMS[id]])),
  ...financeForms,
};

/** One entry per step. Step 0 is the starting form, reused when a record is returned to its sender. */
const STEP_FORMS = {
  // Purchasing prepares, approves and closes the run in its own portals.
  'WF-PAY': [null, null, null, 'payment-bank-file', 'payment-release', 'payment-release-approval', null],
  // Step 0 is done in the Crewing portal.
  'WF-CPAY': [null, 'wage-sheet-check', 'payroll-approval', 'wages-release', 'wages-paid'],
  'WF-CASH': ['cash-call', 'cash-call-approval', 'cash-call-issue', 'cash-call-receipt'],
  'WF-OWR': ['owner-report', 'owner-report-review', 'owner-report-send'],
  'WF-OINV': ['owner-invoice', 'owner-invoice-approval', 'owner-invoice-receipt'],
  'WF-BKA': ['bank-account-change', 'bank-account-review', 'bank-account-approval', 'bank-account-confirmation'],
  'WF-TRF': ['transfer', 'transfer-approval', 'transfer-second-approval'],
  'WF-FBP': ['budget-pack', 'budget-pack-check', 'budget-pack-send'],
  'WF-EXP': ['expense-claim', 'expense-approval', 'expense-payment'],
  'WF-PCR': ['petty-cash', 'petty-cash-approval', 'petty-cash-release'],
  'WF-CTM': [
    'cash-to-master', 'cash-to-master-approval', 'cash-to-master-second-approval', 'cash-to-master-payment', 'cash-to-master-receipt',
  ],
  'WF-MCA': ['master-account', 'master-account-approval'],
  'WF-JNL': ['journal', 'journal-approval'],
  'WF-MEC': ['month-end', 'month-end-vessels', 'month-end-payables', 'month-end-banks', 'month-end-close', 'month-end-sign-off'],
};

/** The form that starts a workflow, for the "new" button of its screen. */
export const startingFormOf = (workflow) => STEP_FORMS[workflow]?.[0];

export function stepFormOf(record) {
  const steps = STEP_FORMS[record.workflow];
  if (!steps) return sharedStepFormOf(record);
  return record.form === undefined ? steps[record.step] || null : record.form;
}

/** Which position may start what. The forms of later steps are only offered to the person the step waits on. */
const STARTED_BY = {
  task: [FINANCE_DIRECTOR, FINANCIAL_CONTROLLER],
  'vendor-request': [ACCOUNTS_PAYABLE],
  ...Object.fromEntries(
    Object.entries(STEP_FORMS)
      .filter(([, forms]) => forms[0])
      .map(([id, forms]) => [forms[0], [workflowCatalogue.find((workflow) => workflow.id === id).steps[0].role]])
  ),
};

export const isFormFor = (formId, role) => formId in FORMS && (!STARTED_BY[formId] || STARTED_BY[formId].includes(role));
