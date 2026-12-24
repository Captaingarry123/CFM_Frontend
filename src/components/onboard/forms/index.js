/** All on-board forms by id, which form completes which workflow step, and who may use which form. */
import permitForms from './permitForms';
import jobForms from './jobForms';
import safetyForms from './safetyForms';
import storeForms from './storeForms';
import medicalForms from './medicalForms';
import personalForms from './personalForms';
import { FITTER, MEDIC, SAFETY_OFFICER, WELDER } from '../roles';

export const FORMS = { ...permitForms, ...jobForms, ...safetyForms, ...storeForms, ...medicalForms, ...personalForms };

/** One entry per step. Step 0 is the starting form, reused when a record is returned to its sender. */
const STEP_FORMS = {
  'WF-PTW': ['permit-request', 'permit-issue', 'permit-hand-back', 'permit-close'],
  'WF-JOB': [null, 'job-start', 'job-complete', null],
  'WF-HAZ': ['hazard-report', 'hazard-action', 'hazard-close'],
  'WF-INJ': [null, 'injury-acknowledge'],
  'WF-MED': ['consultation', 'medical-follow-up'],
  'WF-RST': ['medicine-restock', null],
  'WF-QHS': ['qhse-report', null, null],
};

/** The server may name the form itself (`record.form`), as for the other departments. */
export const stepFormOf = (record) =>
  record.form === undefined ? STEP_FORMS[record.workflow]?.[record.step] || null : record.form;

const EVERYBODY = ['hazard-report', 'qhse-report', ...Object.keys(personalForms)];
const WORKSHOP = ['permit-request', 'permit-hand-back', ...Object.keys(jobForms)];

/**
 * The Safety Officer cannot request a permit: they issue it, and nobody checks
 * their own work.
 */
const FORMS_OF = {
  [FITTER]: [...EVERYBODY, ...WORKSHOP, 'equipment-check'],
  [WELDER]: [...EVERYBODY, ...WORKSHOP, ...Object.keys(storeForms)],
  [SAFETY_OFFICER]: [
    ...EVERYBODY,
    'permit-issue', 'permit-close', 'permit-stop',
    'hazard-action', 'hazard-close', 'injury-acknowledge', 'equipment-check', 'detector-calibration',
  ],
  [MEDIC]: [...EVERYBODY, ...Object.keys(medicalForms)],
};

export const isFormFor = (formId, role) => Boolean(FORMS_OF[role]?.includes(formId));
