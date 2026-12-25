/**
 * The forms a button in any portal can open, by name, and the way to open them.
 *
 * WHY one name covers the ship's and the office's version: the server only offers a
 * login the forms its position fills in, so "incident" is the ship's report on board
 * and the office's report ashore. With more than one left, the person chooses.
 *
 * WHY an event: many older screens build their buttons from plain text, outside React
 * state. They call openForm('permit'); FormDialogHost in App.js shows the dialog.
 */
export const FORM_DIALOGS = {
  incident: { title: 'Report an incident or near miss', starterKeys: ['incident-report-office', 'incident-report', 'near-miss'] },
  drill: { title: 'Record an emergency drill', starterKeys: ['drill-observed-office', 'drill-report'] },
  inspection: { title: 'Record a PSC, vetting or flag inspection', starterKeys: ['inspection-record'] },
  circular: { title: 'Issue a safety circular', starterKeys: ['safety-circular'] },
  permit: {
    title: 'Permit to work',
    starterKeys: ['permit-hot-work', 'permit-enclosed-space', 'permit-general'],
    refused: 'The officer in charge of the work fills in the permit. The Master approves it in the Live Inbox.',
  },
  noon: { title: 'Noon report', starterKeys: ['noon-report', 'engine-noon-report'] },
  oilRecord: { title: 'Oil record entry', starterKeys: ['oil-record-entry'] },
  log: { title: 'Log entry', starterKeys: ['log-entry'] },
  workOrder: { title: 'Work order', starterKeys: ['work-order'] },
  requisition: { title: 'Requisition for stores and spares', starterKeys: ['stores-requisition'] },
  training: { title: 'Training record', starterKeys: ['training-record'] },
  appraisal: { title: 'Crew appraisal', starterKeys: ['crew-appraisal'] },
  risk: { title: 'Risk assessment', starterKeys: ['risk-assessment-ship'] },
  temperature: { title: 'Food storage temperatures', starterKeys: ['temperature-log'] },
  certificate: { title: 'Renewed certificate', starterKeys: ['certificate-renewal'] },
  complaint: { title: 'Onboard complaint', starterKeys: ['onboard-complaint'] },
  toolbox: { title: 'Toolbox talk', starterKeys: ['toolbox-talk'] },
  defect: { title: 'Report a defect', starterKeys: ['defect-report-office', 'defect-report'] },
  nonConformity: { title: 'Raise a non-conformity', starterKeys: ['non-conformity', 'non-conformity-vessel'] },
  jobOrder: { title: 'Create a job order', starterKeys: ['technical-job-order'] },
  rootCause: { title: 'Root cause analysis', starterKeys: ['root-cause-analysis'] },
};

/** What a form needs besides its own questions. vesselLabel: the vessel may stay empty. */
export const FORM_EXTRAS = {
  'drill-observed-office': {
    note: "This is the office's record. The ship still files its own drill report, which is the one an inspector asks for.",
  },
  'safety-circular': {
    note: 'It goes to the ships when it is approved, and each Master signs that it was read on board.',
    vesselLabel: 'Only for this vessel (leave empty for all ships)',
    fleet: true,
  },
  'non-conformity': { vesselLabel: 'Vessel (leave empty if it is about the office)' },
  'root-cause-analysis': { vesselLabel: 'Vessel (leave empty if it is about the office)' },
  'oil-record-entry': {
    note: 'This does not replace the Oil Record Book. An electronic record can only be the official book after the flag state approves it. Until then, write and sign every operation in the book on board.',
  },
  'log-entry': { note: 'This does not replace the official log book on board.' },
};

const OPEN_FORM = 'dexcentral:open-form';

export const openForm = (name) => window.dispatchEvent(new CustomEvent(OPEN_FORM, { detail: name }));

/** Calls back with the name of a form to open. Returns the way to stop. */
export function onOpenForm(callback) {
  const listen = (e) => FORM_DIALOGS[e.detail] && callback(e.detail);
  window.addEventListener(OPEN_FORM, listen);
  return () => window.removeEventListener(OPEN_FORM, listen);
}
