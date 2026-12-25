/**
 * The honest answer of a button that has nothing behind it yet.
 *
 * WHY: these buttons used to say "saved successfully" while nothing was kept. On a ship
 * that is a false record. When the real form exists, the message opens it.
 */
import React from 'react';
import toast from 'react-hot-toast';
import { FORM_DIALOGS, openForm } from './formDialogs';

const SECONDS = 1000;

function show(text, formName, id) {
  const form = FORM_DIALOGS[formName];
  toast((t) => (
    <span role="alert" className="!text-sm">
      {text}{' '}
      {form ? (
        <button type="button" className="!text-sm font-semibold underline" onClick={() => { toast.dismiss(t.id); openForm(formName); }}>
          Open the form that saves: {form.title}
        </button>
      ) : null}
    </span>
  ), { id, duration: 10 * SECONDS });
}

/** formName: a key of FORM_DIALOGS that does the same job, if there is one. hint: where else to go. */
export const notSaved = (formName, hint = '') =>
  show(`Not saved. This page is not connected yet, so nothing was sent or kept. ${hint}`.trim(), formName, 'not-saved');

/** Shown when somebody starts to type, so the work is not lost at the end. */
export const willNotSave = (formName) => show('This page does not save what you type.', formName, 'will-not-save');

/** Emergency and alarm buttons: silence could cost a life. */
export const nobodyAlerted = () =>
  show("Nobody was alerted. This button is not connected. Raise the ship's alarm, and call the company's emergency number by phone.", undefined, 'nobody-alerted');

/** Decisions on the sample rows of older screens. */
export const sampleItem = () =>
  show('Nothing was saved or sent: this row is an example, not a real record. Real items wait for you in your Live Inbox.', undefined, 'sample-item');
