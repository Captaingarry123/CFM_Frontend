/**
 * What the ship portals do with the forms on their screens.
 *
 * WHY: most of these screens were drawn before there was a backend. Their buttons said
 * "saved successfully" and kept nothing. Until a screen is rebuilt, its buttons open
 * the form that saves, or say plainly that nothing was saved.
 *
 * When a screen gets a real save of its own, mark its container with data-saves.
 */
import { nobodyAlerted, notSaved, willNotSave } from '../../../../features/forms/notSaved';

/** Windows that a real form replaces: window id to form name (features/forms/formDialogs.js). */
export const MODAL_FORMS = {
  // Master
  'modal-noon-report': 'noon', 'modal-issue-ptw': 'permit', 'modal-new-risk': 'risk', 'modal-quick-appraisal': 'appraisal',
  // Master and Second Engineer
  'modal-record-training': 'training',
  // Chief Engineer
  'modal-log-entry': 'log',
  // Second Engineer
  'modal-submit-noon-report': 'noon', 'modal-request-ptw': 'permit', 'modal-new-risk-assessment': 'risk', 'modal-crew-appraisal': 'appraisal',
  'modal-report-incident': 'incident', 'modal-report-ncr': 'nonConformity', 'modal-report-deficiency': 'defect', 'modal-new-requisition': 'requisition',
  'modal-new-work-order': 'workOrder', 'modal-new-orb-entry': 'oilRecord', 'modal-new-log-entry': 'log',
  // ETO
  'modal-eto-record-training': 'training', 'modal-eto-report-ncr': 'nonConformity', 'modal-eto-risk-assessment': 'risk',
  'modal-eto-report-incident': 'incident', 'modal-eto-report-deficiency': 'defect',
  // Third Officer, Third Engineer, Bosun, AB, Cook
  'm-newdrill': 'drill', 'm-newra': 'risk', 'm-newptw': 'permit', 'm-conductfam': 'training', 'm-reportincident': 'incident', 'm-newinc': 'incident',
  'm-newdef': 'defect', 'm-def-report': 'defect', 'm-incident-report': 'incident', 'm-upload-renewal': 'certificate', 'm-record-temp': 'temperature',
};

/** Screens whose own form has a real one: screen id to form name. */
const SCREEN_FORMS = {
  's-ptw': 'permit', 's-permits': 'permit', 's-enclosedspace': 'permit', 's-noon': 'noon', 's-risk': 'risk', 's-riskassess': 'risk',
  's-incidents': 'incident', 's-incident': 'incident', 's-safety': 'incident', 's-drills': 'drill',
  's-deficiency': 'defect', 's-defreport': 'defect', 's-ism': 'nonConformity', 's-workorders': 'workOrder',
  's-requisitions': 'requisition', 's-procure': 'requisition', 's-stores': 'requisition', 's-request': 'requisition',
  's-familiarization': 'training', 's-appraisal': 'appraisal', 's-toolbox': 'toolbox', 's-meetings': 'toolbox',
  's-officiallog': 'log', 's-logbook': 'log', 's-bridgelog': 'log', 's-enginelog': 'log', 's-haccp': 'temperature', 's-inventory': 'temperature',
  's-grievance': 'complaint', 's-certs': 'certificate',
};
/** MARPOL screens hold the Oil Record Book of the engine room; on deck they are about garbage and cargo. */
const formFor = (screen, portal) =>
  (screen === 's-marpol' && portal?.matches('.ce-shell, .se-shell') ? 'oilRecord' : SCREEN_FORMS[screen]);

/** Screens that save through a service of their own. */
const SAVES_ITSELF = ['s-inbox', 's-myprofile', 's-circulars', 's-crewchange', 's-crewmove'];
const BUTTON = 'button, .btn, .tbtn';
/** Buttons that finish a form: the coloured one, or a draft. Not "Close", and not a link to another screen. */
const FINISHES = '.btn-primary, .btn-danger, .btn-success, .tbtn-p, .tbtn-d, .tbtn-g';
const ONLY_CLOSES = /^(×|ok|close|cancel|back|view|print|open|search)\b/i;
const EMERGENCY = /emergency|alarm|sos/i;

/** Answers a click on a button of a form that has nothing behind it. */
export function answerUnsavedClick(target, screen) {
  const button = target.closest?.(BUTTON);
  if (!button || button.hasAttribute('data-action') || target.closest('[data-saves]')) return;
  const modal = button.closest('.modal, .mp-modal-overlay');
  if (!modal && (SAVES_ITSELF.includes(screen) || !button.closest('.form-actions, .rh-form-actions'))) return;
  const label = (button.textContent || '').trim();
  if (ONLY_CLOSES.test(label) || !(button.matches(FINISHES) || /draft/i.test(label))) return;
  const windowId = button.closest('[id^="m-"], [id^="modal-"]')?.id || '';
  if (EMERGENCY.test(windowId) || (screen === 's-emergency' && (modal || button.matches('.btn-danger, .tbtn-d')))) nobodyAlerted();
  else notSaved(modal ? undefined : formFor(screen, button.closest('.crew-portal')));
}

/** Tells once per visit to a screen, at the first answer typed. Returns the way to stop. */
export function warnBeforeTyping(screen) {
  if (SAVES_ITSELF.includes(screen)) return undefined;
  const typed = (e) => {
    const portal = e.target.closest?.('.crew-portal');
    if (!portal || e.target.closest('[data-saves]') || !e.target.closest('.form-group, .fi')) return;
    document.removeEventListener('input', typed);
    willNotSave(formFor(screen, portal));
  };
  document.addEventListener('input', typed);
  return () => document.removeEventListener('input', typed);
}
