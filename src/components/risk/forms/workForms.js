/**
 * Forms every position shares: recommendations, tasks, escalations, notes and
 * new vendor requests. See riskForms.js for how a form is described.
 */
import { formatDate } from '../rules';
import { roleLabel, RISK_MANAGER } from '../roles';
import { readOnly, reason, riskOptions, riskOwnerOptions } from './options';

const PRIORITIES = ['Normal', 'High', 'Critical'];

const personOption = ({ role, name }) => ({ value: role, label: `${name} — ${roleLabel(role)}` });

/** Only the Risk & Compliance Manager assigns work: to the team and to owners who have an inbox. */
export const assigneeOptions = ({ model, me }) =>
  me.role === RISK_MANAGER
    ? [
        ...model.people.filter((person) => person.role !== me.role).map(personOption),
        ...model.riskOwners.filter((owner) => owner.hasInbox).map((owner) => ({ value: owner.key, label: owner.label })),
      ]
    : [];

/** One level up: the team escalates to its manager, the manager to the directors. */
const escalationOptions = ({ model, me }) =>
  me.role === RISK_MANAGER
    ? model.riskOwners.filter((owner) => ['HOP', 'MD'].includes(owner.key)).map((owner) => ({ value: owner.key, label: owner.label }))
    : model.people.filter((person) => person.role === RISK_MANAGER).map(personOption);

const shown = (label, name) => readOnly(label, ({ record }) => record.data[name]);

const workForms = {
  /* ---------- recommendations ---------- */
  recommendation: {
    title: 'Recommend to the Risk & Compliance Manager',
    icon: 'fa-lightbulb',
    workflow: 'WF-RREC',
    route: 'Risk & Compliance Manager decides',
    lead: "Goes to the Risk & Compliance Manager's Live Inbox. If they agree, they assign the treatment action to the risk owner.",
    sections: [
      {
        title: 'About',
        fields: [
          { name: 'about', label: 'Item', type: 'text', required: true },
          { name: 'riskId', label: 'Risk', type: 'select', options: riskOptions, required: true },
        ],
      },
      {
        title: 'Recommendation',
        fields: [
          { name: 'recommendation', label: 'What should be done', type: 'textarea', required: true },
          { name: 'evidenceText', label: 'Why (evidence, figures)', type: 'textarea', required: true },
          { name: 'ownerKey', label: 'Suggested owner', type: 'select', options: riskOwnerOptions, required: true },
          {
            name: 'urgency',
            label: 'Urgency',
            type: 'select',
            options: ['High — this week', 'Medium — this month', 'Low — next review'],
            required: true,
          },
          { name: 'evidence', label: 'Evidence', type: 'files' },
        ],
      },
    ],
  },

  'recommendation-decision': {
    title: 'Decide on Recommendation',
    icon: 'fa-gavel',
    sections: [
      {
        title: 'Recommendation',
        fields: [
          readOnly('From', ({ record }) => record.raisedBy?.name),
          shown('Item', 'about'),
          readOnly('Risk', ({ model, record }) => `${record.data.riskId} — ${model.findRisk(record.data.riskId)?.title || ''}`),
          shown('What should be done', 'recommendation'),
          shown('Why', 'evidenceText'),
          readOnly('Suggested owner', ({ model, record }) => model.ownerOfRisk(record.data.ownerKey).label),
          shown('Urgency', 'urgency'),
        ],
      },
      {
        title: 'Decision',
        fields: [
          {
            name: 'decision',
            label: 'Decision',
            type: 'select',
            options: [
              'Agree — assign a treatment action now',
              'Agree — I will handle it directly',
              'Not needed — keep monitoring',
            ],
            required: true,
          },
          { name: 'comment', label: 'Comment to the sender', type: 'textarea', required: true },
          reason('Reason (return for more information)', 'return'),
        ],
      },
    ],
    actions: [
      { id: 'return', label: 'Return for more information' },
      { id: 'submit', label: 'Decide', primary: true },
    ],
    // Agreeing to act is only half done until the owner has the action, so go straight on to it.
    next: (values, { record: { data } }) =>
      values.decision.startsWith('Agree — assign')
        ? {
            form: 'treatment-action',
            preset: { riskId: data.riskId, action: data.recommendation, ownerKey: data.ownerKey, measure: data.evidenceText },
          }
        : null,
  },

  /* ---------- tasks ---------- */
  task: {
    title: 'Assign Task',
    icon: 'fa-user-plus',
    workflow: 'WF-TSK',
    route: 'Assignee acknowledges within 4h',
    initial: () => ({ priority: 'Normal' }),
    sections: [
      {
        fields: [
          { name: 'task', label: 'Task', type: 'text', required: true },
          { name: 'assignee', label: 'Assign to', type: 'select', options: assigneeOptions, required: true },
          { name: 'relatedRecord', label: 'Related record', type: 'text', placeholder: 'REQ-2026-…' },
          { name: 'dueDate', label: 'Due date', type: 'date', required: true },
          { name: 'priority', label: 'Priority', type: 'select', options: PRIORITIES },
          { name: 'instructions', label: 'Instructions', type: 'textarea' },
        ],
      },
    ],
  },

  'task-acknowledge': {
    title: 'Acknowledge Task',
    icon: 'fa-list-check',
    sections: [
      {
        fields: [
          shown('Task', 'task'),
          readOnly('Due', ({ record }) => formatDate(record.data.dueDate)),
          shown('Instructions', 'instructions'),
          { name: 'acknowledgement', label: 'Comment', type: 'textarea' },
          reason('Reason (return)', 'return'),
        ],
      },
    ],
    actions: [
      { id: 'return', label: 'Return' },
      { id: 'acknowledge', label: 'Acknowledge', primary: true },
    ],
  },

  'task-close': {
    title: 'Close Out Task',
    icon: 'fa-list-check',
    sections: [
      {
        fields: [
          shown('Task', 'task'),
          { name: 'workDone', label: 'What was done', type: 'textarea', required: true },
          { name: 'evidence', label: 'Evidence', type: 'files' },
        ],
      },
    ],
    actions: [{ id: 'closeout', label: 'Close out', primary: true }],
  },

  'task-verify': {
    title: 'Verify & Close Task',
    icon: 'fa-list-check',
    sections: [
      {
        fields: [
          shown('Task', 'task'),
          shown('What was done', 'workDone'),
          { name: 'remarks', label: 'Remarks', type: 'textarea' },
          reason('Reason (reopen)', 'return'),
        ],
      },
    ],
    actions: [
      { id: 'return', label: 'Reopen' },
      { id: 'close', label: 'Close', primary: true },
    ],
  },

  /* ---------- escalations ---------- */
  escalation: {
    title: 'Raise Escalation',
    icon: 'fa-arrow-up-right-from-square',
    workflow: 'WF-ESC',
    route: 'Acknowledge within 4h, resolve within 2 days',
    initial: () => ({ priority: 'Normal' }),
    sections: [
      {
        fields: [
          { name: 'escalateTo', label: 'Escalate to', type: 'select', options: escalationOptions, required: true },
          {
            name: 'why',
            label: 'Why',
            type: 'select',
            options: [
              'Decision above my authority',
              'Vendor not responding / late delivery',
              'Price increase after PO',
              'Vessel-critical delay',
              'Requisition unclear — technical input needed',
              'Other',
            ],
            required: true,
          },
          { name: 'priority', label: 'Priority', type: 'select', options: PRIORITIES },
          { name: 'relatedRecord', label: 'Related record', type: 'text', placeholder: 'REQ-2026-… / PO-2026-…' },
          { name: 'subject', label: 'Subject', type: 'text', required: true },
          { name: 'details', label: 'Details & decision needed', type: 'textarea', required: true },
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Raise', primary: true }],
  },

  'escalation-acknowledge': {
    title: 'Acknowledge Escalation',
    icon: 'fa-arrow-up-right-from-square',
    sections: [
      {
        fields: [
          shown('Subject', 'subject'),
          readOnly('From', ({ record }) => record.raisedBy?.name),
          shown('Details', 'details'),
          { name: 'acknowledgement', label: 'Note', type: 'textarea' },
          reason('Reason (return / escalate further)', 'return', 'escalate'),
        ],
      },
    ],
    actions: [
      { id: 'return', label: 'Return for information' },
      { id: 'escalate', label: 'Escalate further' },
      { id: 'acknowledge', label: 'Acknowledge', primary: true },
    ],
  },

  'escalation-resolve': {
    title: 'Resolve Escalation',
    icon: 'fa-arrow-up-right-from-square',
    sections: [
      {
        fields: [
          shown('Subject', 'subject'),
          shown('Details', 'details'),
          {
            name: 'decision',
            label: 'Decision',
            type: 'select',
            options: ['Approved as requested', 'Approved with changes', 'Not approved', 'Referred to another department'],
            required: true,
          },
          { name: 'resolution', label: 'Resolution', type: 'textarea', required: true },
          reason('Reason (escalate further)', 'escalate'),
        ],
      },
    ],
    actions: [
      { id: 'escalate', label: 'Escalate further' },
      { id: 'approve', label: 'Resolve', primary: true },
    ],
  },

  'escalation-confirm': {
    title: 'Confirm Resolution',
    icon: 'fa-arrow-up-right-from-square',
    sections: [
      {
        fields: [
          shown('Subject', 'subject'),
          shown('Decision', 'decision'),
          shown('Resolution', 'resolution'),
          reason('Reason (reopen)', 'return'),
        ],
      },
    ],
    actions: [
      { id: 'return', label: 'Reopen' },
      { id: 'close', label: 'Confirm & close', primary: true },
    ],
  },

  /* ---------- notes and vendor requests ---------- */
  note: {
    title: 'Add Note',
    icon: 'fa-note-sticky',
    lead: 'Notes stay on the item and are written to the Risk Log with your name.',
    initial: ({ item }) => ({ about: item.about }),
    sections: [
      {
        fields: [
          readOnly('About', ({ item }) => item.about),
          { name: 'text', label: 'Note', type: 'textarea', required: true },
          { name: 'files', label: 'Attachment', type: 'files' },
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Save note', primary: true }],
  },

  'vendor-request': {
    title: 'Request New Vendor',
    icon: 'fa-handshake',
    workflow: 'WF-VEN',
    route: 'Vendor Manager (KYC & sanctions) → Procurement Manager approves',
    lead: 'Only when no approved vendor can supply (category, port, lead time). The Vendor Manager screens the vendor (KYC, sanctions, quality) before the Procurement Manager approves it.',
    sections: [
      {
        title: 'Vendor',
        fields: [
          { name: 'vendorName', label: 'Company name', type: 'text', required: true },
          { name: 'country', label: 'Country', type: 'text', required: true },
          {
            name: 'categories',
            label: 'Categories',
            type: 'checks',
            options: ({ model }) => [...new Set(model.vendors.flatMap((vendor) => vendor.categories))].sort(),
            required: true,
          },
          { name: 'email', label: 'Contact email', type: 'email' },
          { name: 'website', label: 'Website', type: 'text' },
        ],
      },
      {
        title: 'Business case',
        fields: [
          { name: 'businessCase', label: 'Why is a new vendor needed?', type: 'textarea', required: true },
          { name: 'relatedRecord', label: 'Related requisition', type: 'text', placeholder: 'REQ-2026-…' },
          { name: 'annualSpend', label: 'Expected annual spend (USD)', type: 'number' },
          { name: 'evidence', label: 'Company profile / certificates', type: 'files' },
        ],
      },
    ],
  },
};

export default workForms;
