/**
 * Forms for the risk register, treatment actions, indicators, loss events and reports.
 *
 * WHY forms are data: every form in the department behaves the same (required
 * fields, reasons, notes, attachments), so FormDialog draws them all and a new
 * form is a new entry here, not a new component.
 *
 * A form has: title, icon, sections of fields, and optionally
 *   workflow   the workflow it starts
 *   lead       one or two sentences on what happens, or (context) => text
 *   initial    (context) => starting values
 *   validate   (values, context) => message, or '' when fine
 *   actions    the buttons; 'submit' is assumed when missing
 *   next       (values, context) => another form to open after saving
 *   keepsReference   the document reference is saved when the record starts
 * A field may have `when`: (context) => false leaves it out.
 * `context` is { model, me, record, item }.
 */
import { dayFromToday, formatDate, formatIndicator, formatMoney, formatMonth, HIGH_RISK_SCORE, isPast, LEVEL_LABEL } from '../rules';
import {
  actionWithOwnerOptions,
  DATA_SOURCES,
  measuredIndicatorOptions,
  readOnly,
  reason,
  reportPeriodOptions,
  RISK_SCALE,
  riskOptions,
  riskOwnerOptions,
  troubledIndicatorOptions,
} from './options';

const riskText = ({ model, record }) =>
  `${record.data.riskId} — ${model.findRisk(record.data.riskId)?.title || ''}`;

const indicatorText = ({ model, record }) => {
  const item = model.findIndicator(record.data.indicatorId);
  return item ? `${item.id} ${item.name}: ${formatIndicator(item)} (${LEVEL_LABEL[item.level]})` : '—';
};

const riskForms = {
  /* ---------- treatment actions ---------- */
  'treatment-action': {
    title: 'Assign Risk Treatment Action',
    icon: 'fa-shield-halved',
    workflow: 'WF-RTA',
    route: 'Owner implements with evidence → Risk & Compliance verifies',
    lead: ({ model }) =>
      model.isLive
        ? "The action goes to the Live Inbox of everyone in the owner's position. It waits there if nobody has a login for that position yet."
        : "The action goes to the risk owner's Live Inbox in their portal. Owners in the QHSE, Technical or Crewing portals are recorded here on their behalf (those portals are not connected yet).",
    initial: () => ({ dueDate: dayFromToday(14), priority: 'High' }),
    sections: [
      {
        title: 'Risk',
        fields: [
          { name: 'riskId', label: 'Risk', type: 'select', options: riskOptions, required: true },
          { name: 'indicatorId', label: 'Indicator that triggered it', type: 'select', options: troubledIndicatorOptions, required: true },
        ],
      },
      {
        title: 'Action',
        fields: [
          { name: 'action', label: 'Action required', type: 'textarea', required: true },
          { name: 'ownerKey', label: 'Risk owner', type: 'select', options: riskOwnerOptions, required: true },
          { name: 'dueDate', label: 'Due date', type: 'date', required: true },
          { name: 'measure', label: 'How we will know it worked', type: 'textarea', required: true },
          { name: 'priority', label: 'Priority', type: 'select', options: ['High', 'Medium', 'Low'], required: true },
        ],
      },
    ],
  },

  'treatment-result': {
    title: 'Implement Risk Action',
    icon: 'fa-screwdriver-wrench',
    sections: [
      {
        title: 'Action',
        fields: [
          readOnly('Risk', riskText),
          readOnly('Indicator', indicatorText),
          readOnly('Action required', ({ record }) => record.data.action),
          readOnly('How we will know it worked', ({ record }) => record.data.measure),
          readOnly('Due', ({ record }) => `${formatDate(record.data.dueDate)}${isPast(record.data.dueDate) ? ' — overdue' : ''}`),
        ],
      },
      {
        title: 'What was done',
        fields: [
          {
            name: 'result',
            label: 'Result',
            type: 'select',
            options: ['Implemented', 'Partially implemented — more time needed', 'Not possible — alternative proposed'],
            required: true,
          },
          { name: 'workDone', label: 'What was done', type: 'textarea', required: true },
          { name: 'evidence', label: 'Evidence (procedure, report, photo, email)', type: 'files', required: true },
          { name: 'newDate', label: 'New target date (if partial)', type: 'date' },
          reason('Reason (return / escalate)', 'return', 'escalate'),
        ],
      },
    ],
    validate: (values) =>
      values.result.startsWith('Partially') && !values.newDate ? 'Give the new target date' : '',
    actions: [
      { id: 'escalate', label: 'Escalate' },
      { id: 'return', label: 'Return to Risk & Compliance' },
      { id: 'submit', label: 'Submit with evidence', primary: true },
    ],
  },

  'treatment-check': {
    title: 'Verify Risk Action',
    icon: 'fa-clipboard-check',
    sections: [
      {
        title: 'Action',
        fields: [
          readOnly('Risk', riskText),
          readOnly('Indicator now', indicatorText),
          readOnly('Owner result', ({ record }) => record.data.result),
          readOnly('What was done', ({ record }) => record.data.workDone),
        ],
      },
      {
        title: 'Verification',
        fields: [
          {
            name: 'effective',
            label: 'Effective?',
            type: 'select',
            options: ['Effective — close', 'Not yet effective — monitor and close', 'Not effective — back to owner'],
            required: true,
          },
          reason('Reason (return to owner)', 'return'),
        ],
      },
    ],
    validate: (values) =>
      values.effective.startsWith('Not effective') ? 'Use "Return to owner" so the owner acts again' : '',
    actions: [
      { id: 'return', label: 'Return to owner' },
      { id: 'submit', label: 'Close action', primary: true },
    ],
  },

  'chase-owner': {
    title: 'Chase Action Owner',
    icon: 'fa-bell',
    lead: "Record the follow-up on the action's history. If the owner agrees a new date, it replaces the due date.",
    sections: [
      {
        title: 'Follow-up',
        fields: [
          { name: 'actionId', label: 'Action', type: 'select', options: actionWithOwnerOptions, required: true },
          { name: 'channel', label: 'Channel', type: 'select', options: ['Email', 'Phone', 'Meeting', 'Teams / chat'], required: true },
          { name: 'message', label: 'What was said', type: 'textarea', required: true },
          { name: 'newDate', label: 'New agreed due date', type: 'date' },
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Record follow-up', primary: true }],
  },

  /* ---------- risk register ---------- */
  'risk-review': {
    title: 'Review Risk',
    icon: 'fa-scale-balanced',
    lead: 'Re-score the residual risk after controls. Likelihood and impact are 1 (lowest) to 5 (highest).',
    initial: () => ({ nextReview: dayFromToday(90) }),
    sections: [
      {
        title: 'Risk',
        fields: [
          { name: 'riskId', label: 'Risk', type: 'select', options: riskOptions, required: true },
          { name: 'likelihood', label: 'Residual likelihood (1–5)', type: 'select', options: RISK_SCALE, required: true },
          { name: 'impact', label: 'Residual impact (1–5)', type: 'select', options: RISK_SCALE, required: true },
          { name: 'controls', label: 'Controls in place (update)', type: 'textarea' },
          { name: 'rationale', label: 'Rationale', type: 'textarea', required: true },
          { name: 'nextReview', label: 'Next review', type: 'date', required: true },
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Save review', primary: true }],
  },

  'risk-acceptance': {
    title: 'Accept Risk',
    icon: 'fa-handshake',
    lead: "Accept a risk at its current level (no further action). High risks (15 or more) need the Managing Director's approval reference.",
    initial: () => ({ validUntil: dayFromToday(180) }),
    sections: [
      {
        title: 'Acceptance',
        fields: [
          { name: 'riskId', label: 'Risk', type: 'select', options: riskOptions, required: true },
          { name: 'rationale', label: 'Why accept (cost of further control vs benefit)', type: 'textarea', required: true },
          { name: 'approvalReference', label: 'MD approval reference (needed for High risks)', type: 'text' },
          { name: 'validUntil', label: 'Valid until', type: 'date', required: true },
          { name: 'evidence', label: 'Approval email / minutes', type: 'files' },
        ],
      },
    ],
    validate: (values, { model }) =>
      model.findRisk(values.riskId)?.score >= HIGH_RISK_SCORE && !values.approvalReference
        ? "This is a High risk — the Managing Director's approval reference is required"
        : '',
    actions: [{ id: 'submit', label: 'Accept risk', primary: true }],
  },

  /* ---------- indicators ---------- */
  'limit-change': {
    title: 'Propose Indicator Limit Change',
    icon: 'fa-sliders',
    workflow: 'WF-KCH',
    route: 'Risk & Compliance Manager approves',
    lead: 'Change when an indicator turns amber or red. The Risk & Compliance Manager approves before it takes effect.',
    sections: [
      {
        title: 'Indicator',
        fields: [
          { name: 'indicatorId', label: 'Indicator', type: 'select', options: measuredIndicatorOptions, required: true },
          { name: 'amber', label: 'New amber limit', type: 'number', required: true },
          { name: 'red', label: 'New red limit', type: 'number', required: true },
          { name: 'rationale', label: 'Reason (history, benchmark, risk appetite)', type: 'textarea', required: true },
          { name: 'evidence', label: 'Supporting analysis', type: 'files' },
        ],
      },
    ],
    validate: ({ indicatorId, amber, red }, { model }) => {
      const lowerIsWorse = model.findIndicator(indicatorId)?.worseWhen === 'lower';
      if (lowerIsWorse) {
        return Number(red) >= Number(amber) ? 'For this indicator (lower is worse), red must be below amber' : '';
      }
      return Number(red) <= Number(amber) ? 'For this indicator, red must be higher than amber' : '';
    },
  },

  'limit-approval': {
    title: 'Approve Indicator Limit',
    icon: 'fa-stamp',
    sections: [
      {
        title: 'Proposal',
        fields: [
          readOnly('Indicator', indicatorText),
          readOnly('New limits', ({ record }) => `amber ${record.data.amber ?? '—'} / red ${record.data.red}`),
          readOnly('Reason', ({ record }) => record.data.rationale),
        ],
      },
      { title: 'Decision', fields: [reason('Reason (return / reject)', 'return', 'reject')] },
    ],
    actions: [
      { id: 'return', label: 'Return to analyst' },
      { id: 'reject', label: 'Reject' },
      { id: 'approve', label: 'Approve', primary: true },
    ],
  },

  snapshot: {
    title: 'Take Indicator Snapshot',
    icon: 'fa-camera',
    lead: "Saves today's value of every indicator so trends show month on month.",
    initial: () => ({ label: new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) }),
    sections: [{ title: 'Snapshot', fields: [{ name: 'label', label: 'Label', type: 'text', required: true }] }],
    actions: [{ id: 'submit', label: 'Save snapshot', primary: true }],
  },

  'data-check': {
    title: 'Data Quality Check',
    icon: 'fa-clipboard-check',
    lead: 'Check that a data source is complete and up to date before the monthly report.',
    sections: [
      {
        title: 'Check',
        fields: [
          { name: 'source', label: 'Source', type: 'select', options: DATA_SOURCES, required: true },
          {
            name: 'result',
            label: 'Result',
            type: 'select',
            options: [
              'OK — complete and current',
              'Stale — not updated recently',
              'Gaps — missing records or fields',
              'Wrong — values do not match source',
              'Not connected',
            ],
            required: true,
          },
          { name: 'recordsChecked', label: 'Records checked', type: 'number', required: true },
          { name: 'issues', label: 'Issues found', type: 'textarea', required: true },
          { name: 'fixFrom', label: 'Fix requested from', type: 'text' },
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Save check', primary: true }],
  },

  /* ---------- loss events ---------- */
  'loss-event': {
    title: 'Record Loss Event',
    icon: 'fa-sack-xmark',
    lead: 'Losses and near-losses that happened — fraud attempts, off-hire, claims, fines. They feed the losses-vs-savings picture and the risk scores.',
    initial: () => ({ date: dayFromToday(), recovered: '0' }),
    sections: [
      {
        title: 'Event',
        fields: [
          { name: 'date', label: 'Date', type: 'date', required: true },
          {
            name: 'type',
            label: 'Type',
            type: 'select',
            options: [
              'Fraud attempt (stopped)',
              'Fraud (loss)',
              'Off-hire / delay',
              'Claim / cargo or equipment damage',
              'Fine / penalty',
              'Stock loss',
              'Other',
            ],
            required: true,
          },
          { name: 'vessel', label: 'Vessel (if any)', type: 'select', options: ({ model }) => model.vessels },
          { name: 'amount', label: 'Loss USD', type: 'number', required: true },
          { name: 'recovered', label: 'Recovered USD (insurance, vendor credit)', type: 'number' },
          { name: 'riskId', label: 'Risk', type: 'select', options: riskOptions, required: true },
          { name: 'description', label: 'What happened', type: 'textarea', required: true },
          { name: 'evidence', label: 'Evidence', type: 'files' },
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Record', primary: true }],
  },

  'loss-update': {
    title: 'Update Loss Event',
    icon: 'fa-sack-xmark',
    lead: 'Record recovery (insurance, vendor credit) and close the event when settled.',
    initial: ({ item }) => ({
      recovered: String(item.recovered || 0),
      status: item.status === 'Open' ? 'Open — recovery in progress' : item.status,
    }),
    sections: [
      {
        title: 'Event',
        fields: [
          readOnly('Event', ({ item }) => `${formatDate(item.date)} ${item.type} — ${formatMoney(item.amount)}`),
          { name: 'recovered', label: 'Total recovered USD', type: 'number', required: true },
          {
            name: 'status',
            label: 'Status',
            type: 'select',
            options: [
              'Open — recovery in progress',
              'Closed — fully recovered',
              'Closed — partly recovered / written off',
            ],
            required: true,
          },
          { name: 'update', label: 'Update', type: 'textarea', required: true },
          { name: 'evidence', label: 'Evidence (claim, credit note)', type: 'files' },
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Save update', primary: true }],
  },

  /* ---------- monthly report ---------- */
  'report-draft': {
    title: 'Prepare Monthly Risk Report',
    icon: 'fa-file-lines',
    workflow: 'WF-RRP',
    route: 'Risk & Compliance Manager reviews and publishes',
    lead: 'Draft the report for the MD. The figures are taken live when it is published.',
    sections: [
      {
        title: 'Draft',
        fields: [
          { name: 'period', label: 'Period', type: 'select', options: reportPeriodOptions, required: true },
          { name: 'keyMessages', label: 'Key messages (draft)', type: 'textarea', required: true },
          { name: 'changes', label: 'What changed since last month', type: 'textarea', required: true },
          { name: 'overdueActions', label: 'Overdue actions and owners', type: 'textarea' },
          { name: 'evidence', label: 'Supporting workings', type: 'files' },
        ],
      },
    ],
  },

  'report-publish': {
    title: 'Review & Publish Risk Report',
    icon: 'fa-paper-plane',
    sections: [
      {
        title: 'Draft',
        fields: [
          readOnly('Period', ({ record }) => formatMonth(record.data.period)),
          readOnly('Analyst draft', ({ record }) => record.data.keyMessages),
          readOnly('Changes since last month', ({ record }) => record.data.changes),
        ],
      },
      {
        title: 'Final',
        fields: [
          { name: 'finalMessages', label: 'Final key messages to the MD', type: 'textarea', required: true },
          reason('Reason (return to analyst)', 'return'),
        ],
      },
    ],
    actions: [
      { id: 'return', label: 'Return to analyst' },
      { id: 'approve', label: 'Publish', primary: true },
    ],
    // Publishing hands the Managing Director a document, so open it straight away.
    printsReport: (values, { record }) => ({ period: record.data.period, keyMessages: values.finalMessages }),
  },

  'report-build': {
    title: 'Monthly Risk Report',
    icon: 'fa-file-lines',
    lead: 'Builds the risk report for the Managing Director from live data. Opens in a new tab to print or save as PDF.',
    sections: [
      {
        title: 'Report',
        fields: [
          { name: 'period', label: 'Period', type: 'select', options: reportPeriodOptions, required: true },
          { name: 'keyMessages', label: 'Key messages for the MD', type: 'textarea', required: true },
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Build report', primary: true }],
    printsReport: (values) => values,
  },
};

export default riskForms;
