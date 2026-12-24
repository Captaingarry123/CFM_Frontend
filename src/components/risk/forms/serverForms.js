/**
 * Forms for steps that only the server has.
 *
 * WHY: the prototype let the sender fill in the whole first form again when a
 * record came back, had no bank call-back details and no assessment before a
 * breach goes to the manager. The server keeps the first answers as they were
 * given and records these steps on their own, so each needs its own form.
 * See riskForms.js for how a form is described.
 */
import { formatDate } from '../rules';
import { readOnly, reason, riskOptions, riskOwnerOptions } from './options';
import { BREACH_RISKS } from '../../../services/risk/workflowMapping';

const serverForms = {
  'answer-return': {
    title: 'Answer & Resubmit',
    icon: 'fa-reply',
    lead: 'Your first answers stay as they were. Put the correction or the missing information in the notes below; the next person sees them.',
    sections: [
      {
        title: 'Record',
        fields: [readOnly('Subject', ({ record }) => record.title), reason('Reason (withdraw)', 'withdraw')],
      },
    ],
    actions: [
      { id: 'withdraw', label: 'Withdraw' },
      { id: 'submit', label: 'Resubmit', primary: true },
    ],
  },

  'treatment-resend': {
    title: 'Action Returned by Owner',
    icon: 'fa-shield-halved',
    lead: 'Change the owner, the action or the date and send it again, or cancel it.',
    sections: [
      {
        title: 'Action',
        fields: [
          { name: 'action', label: 'Action required', type: 'textarea', required: true },
          { name: 'ownerKey', label: 'Risk owner', type: 'select', options: riskOwnerOptions, required: true },
          { name: 'dueDate', label: 'Due date', type: 'date', required: true },
          reason('Reason (cancel)', 'cancel'),
        ],
      },
    ],
    actions: [
      { id: 'cancel', label: 'Cancel the action' },
      { id: 'submit', label: 'Send again', primary: true },
    ],
  },

  'breach-assessment': {
    title: 'Assess Data Breach',
    icon: 'fa-user-lock',
    lead: 'The Risk & Compliance Manager decides on notification. The authority must be told within 72 hours of discovery.',
    sections: [
      {
        title: 'Breach',
        fields: [
          readOnly('Case', ({ record }) => record.data.subject),
          readOnly('What happened', ({ record }) => record.data.description),
          readOnly('Discovered on', ({ record }) => formatDate(record.data.receivedOn)),
        ],
      },
      {
        title: 'Assessment',
        fields: [
          { name: 'breachRisk', label: 'Risk to the people affected', type: 'select', options: BREACH_RISKS, required: true },
          { name: 'recordsAffected', label: 'Records affected', type: 'number' },
          { name: 'containment', label: 'Containment done', type: 'textarea', required: true },
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Send to the Risk & Compliance Manager', primary: true }],
  },

  'bank-call-back': {
    title: 'Verify Bank Details by Call-back',
    icon: 'fa-building-columns',
    lead: 'Call a number you already had on file. A number given together with the new bank details may belong to the fraudster.',
    sections: [
      {
        title: 'Change',
        fields: [
          readOnly('Party', ({ record }) => record.data.vendorName),
          readOnly('New account', ({ record }) => record.data.documentNumber),
          readOnly('Requested by', ({ record }) => record.raisedBy.name),
        ],
      },
      {
        title: 'Call-back',
        fields: [
          { name: 'calledNumber', label: 'Number called (from our own records)', type: 'tel', maxLength: 40, required: true },
          { name: 'contactName', label: 'Person who confirmed', type: 'text', required: true },
          { name: 'calledAt', label: 'Called at', type: 'datetime-local', required: true },
          reason('Reason (reject)', 'reject'),
        ],
      },
    ],
    validate: ({ calledAt }) => (new Date(calledAt) > new Date() ? 'The call cannot be in the future' : ''),
    actions: [
      { id: 'reject', label: 'Reject' },
      { id: 'submit', label: 'Verified by call-back', primary: true },
    ],
  },

  /* ---------- risk register ---------- */
  'risk-approval': {
    title: 'Approve Proposed Risk',
    icon: 'fa-stamp',
    lead: 'Confirms that this risk, its owner and its scores belong in the company register.',
    sections: [
      {
        title: 'Risk',
        fields: [
          { name: 'riskId', label: 'Risk', type: 'select', options: riskOptions, required: true },
          { name: 'rationale', label: 'Reason', type: 'textarea', required: true },
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Approve', primary: true }],
  },

  'register-start': {
    title: 'Load the Starter Register',
    icon: 'fa-list-check',
    lead: 'Fills the empty register with a set of common shipping risks and indicators. They are a starting point: review the owners, scores and limits for your company.',
    sections: [],
    actions: [{ id: 'submit', label: 'Load', primary: true }],
  },
};

export default serverForms;
