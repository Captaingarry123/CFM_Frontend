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
  'modal-noon-report': 'noon', 'modal-record-training': 'training', 'm-newptw': 'permit', 'm-newra': 'risk',
  'm-newinc': 'incident', 'm-newdef': 'defect', 'm-record-temp': 'temperature',
};

/** Screens that keep example data, where a real form still does part of the job: screen id to form name. */
const SCREEN_FORMS = { 's-inventory': 'temperature', 's-stores': 'requisition', 's-spareparts': 'requisition', 's-engstores': 'requisition' };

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
  else notSaved(modal ? undefined : SCREEN_FORMS[screen]);
}

/** Tells once per visit to a screen, at the first answer typed. Returns the way to stop. */
export function warnBeforeTyping(screen) {
  if (SAVES_ITSELF.includes(screen)) return undefined;
  const typed = (e) => {
    const portal = e.target.closest?.('.crew-portal');
    if (!portal || e.target.closest('[data-saves]') || !e.target.closest('.form-group, .fi')) return;
    document.removeEventListener('input', typed);
    willNotSave(SCREEN_FORMS[screen]);
  };
  document.addEventListener('input', typed);
  return () => document.removeEventListener('input', typed);
}
