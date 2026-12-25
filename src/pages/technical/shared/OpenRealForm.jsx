/** In place of a form that kept nothing: a button to the form that saves. */
import React from 'react';
import { FORM_DIALOGS, openForm } from '../../../features/forms/formDialogs';

/** name: a key of FORM_DIALOGS. */
export default function OpenRealForm({ name, label, className = 'btn btn-p btn-ts' }) {
  return (
    <button type="button" className={className} onClick={() => openForm(name)}>
      {label || FORM_DIALOGS[name].title}
    </button>
  );
}
