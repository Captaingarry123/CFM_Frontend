/**
 * All forms by id, and which form completes which workflow step.
 *
 * WHY two lists: a form can be opened from a button (to start something) or from
 * an inbox (to complete a step). FORMS answers the first, stepFormOf the second.
 */
import riskForms from './riskForms';
import complianceForms from './complianceForms';
import workForms from './workForms';
import serverForms from './serverForms';

export const FORMS = { ...riskForms, ...complianceForms, ...workForms, ...serverForms };

/** One entry per step. Step 0 is the starting form, reused when a record is returned to its sender. */
const STEP_FORMS = {
  'WF-RTA': ['treatment-action', 'treatment-result', 'treatment-check'],
  'WF-KCH': ['limit-change', 'limit-approval'],
  'WF-RRP': ['report-draft', 'report-publish'],
  'WF-SCR': ['vendor-screening', 'screening-decision', 'screening-close'],
  'WF-GFT': ['gift-declaration', 'gift-review', 'gift-approval'],
  'WF-DPR': ['data-protection-case', 'breach-review', 'data-protection-close'],
  'WF-RREC': ['recommendation', 'recommendation-decision'],
  'WF-TSK': ['task', 'task-acknowledge', 'task-close', 'task-verify'],
  'WF-ESC': ['escalation', 'escalation-acknowledge', 'escalation-resolve', 'escalation-confirm'],
  'WF-SDU': [null, 'bank-letter-check'],
};

/** The server may name the form itself (`record.form`), because some of its steps are finer than the prototype's. */
export const stepFormOf = (record) =>
  record.form === undefined ? STEP_FORMS[record.workflow]?.[record.step] || null : record.form;
export { assigneeOptions } from './workForms';
