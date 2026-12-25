/**
 * What the technical portals say when a form or a decision has nothing behind it yet.
 * It used to be "Record saved to DexCentral". The window stays open, so nobody loses
 * what they typed before they have read the message.
 *
 * Forms with a real one open it instead: see OpenRealForm.jsx.
 */
import { useEffect } from 'react';
import { notSaved, willNotSave } from '../../../features/forms/notSaved';

/** Purchase and bunker orders: spending is approved in a screen of its own. */
const MONEY = /pr-create|purchase-req|spares-req|-po$|bunker|bkr|stem/;

/** Takes the place of the old validateForm: false means the window stays open. */
export function validateForm(formId) {
  notSaved(undefined, MONEY.test(formId) ? 'To ask for money, use Spending Requests in the menu.' : '');
  return false;
}

/** Warns at the first answer typed in an old form. Used once by each technical portal. */
export function useTypingWarning() {
  useEffect(() => {
    const typed = (e) => {
      if (!e.target.closest?.('form[id^="form-"], .rv-modal')) return;
      document.removeEventListener('input', typed);
      willNotSave();
    };
    document.addEventListener('input', typed);
    return () => document.removeEventListener('input', typed);
  }, []);
}
