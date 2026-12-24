/** Unsafe conditions, injury notices, QHSE reports, regular equipment checks and gas detectors. */
import { dayFromToday } from '../../risk/rules';
import { readOnly } from '../../risk/forms/options';
import { amount, choice, date, document, longText, optional, shown, shownDate, text } from '../../risk/forms/fields';
import { checklistOf } from '../checklists';
import { QHSE_REPORTS } from '../roles';
import { TEST_GAS } from '../rules';
import { crewOptions } from './options';

const FAIL = 'Fail — defect found';
const isWorkRelated = ({ record }) => record.data.workRelated === 'Yes';

const safetyForms = {
  'hazard-report': {
    title: 'Report Unsafe Condition',
    icon: 'fa-triangle-exclamation',
    workflow: 'WF-HAZ',
    lead: 'For hazards that must be fixed on board. Report incidents and near misses under QHSE Reports.',
    sections: [
      {
        fields: [
          text('what', 'What is unsafe'),
          text('location', 'Location'),
          choice('severity', 'Severity', ['Low', 'Medium', 'High — stop work']),
          longText('suggestion', 'Suggested fix', optional),
          document('Photo', optional),
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Send to the Safety Officer', primary: true }],
  },

  'hazard-action': {
    title: 'Act on Unsafe Condition',
    icon: 'fa-screwdriver-wrench',
    ownNotes: true,
    initial: () => ({ targetOn: dayFromToday(2) }),
    sections: [
      { title: 'Reported', fields: [shown('What is unsafe', 'what'), shown('Location', 'location'), shown('Severity', 'severity'), shown('Suggested fix', 'suggestion')] },
      {
        title: 'Order the action',
        fields: [
          longText('action', 'Action taken / ordered', { required: false, requiredFor: ['submit'] }),
          choice('actionBy', 'By whom', crewOptions, { required: false, requiredFor: ['submit'] }),
          date('targetOn', 'Target date', { required: false, requiredFor: ['submit'] }),
        ],
      },
      {
        title: 'Or close it now',
        fields: [longText('verification', 'How you verified that it is fixed', { required: false, requiredFor: ['close'] })],
      },
    ],
    actions: [
      { id: 'close', label: 'Already fixed — close' },
      { id: 'submit', label: 'Order the action', primary: true },
    ],
  },

  'hazard-close': {
    title: 'Verify & Close',
    icon: 'fa-check',
    ownNotes: true,
    sections: [
      {
        fields: [
          shown('What is unsafe', 'what'),
          shown('Action', 'action'),
          readOnly('By whom', ({ model, record }) => model.nameOfCrew(record.data.actionBy)),
          shownDate('Target date', 'targetOn'),
          longText('verification', 'How you verified that it is fixed'),
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Close', primary: true }],
  },

  'injury-acknowledge': {
    title: 'Acknowledge Injury Notice',
    icon: 'fa-check',
    ownNotes: true,
    lead: 'Medical details stay with the Medic. A work-related injury must also be reported as an incident under QHSE Reports.',
    sections: [
      {
        fields: [
          shown('Crew member', 'patientName'),
          shown('Fitness for duty', 'fitness'),
          shown('Work-related', 'workRelated'),
          shown('Days', 'days'),
          text('qhseReference', 'QHSE incident reference', { when: isWorkRelated }),
          longText('followUp', 'Follow-up (duties, toolbox talk, risk assessment review)'),
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Acknowledge', primary: true }],
  },

  'qhse-report': {
    title: 'QHSE Report',
    icon: 'fa-shield-halved',
    workflow: 'WF-QHS',
    lead: 'Goes to the Master, who reviews it and sends it to the office. A safety concern to the DPA goes straight to the DPA.',
    initial: () => ({ happenedOn: dayFromToday() }),
    sections: [
      {
        fields: [
          choice('reportType', 'Report', ({ me }) => QHSE_REPORTS[me.role]),
          date('happenedOn', 'Date'),
          text('location', 'Place on board'),
          text('people', 'People involved', optional),
          longText('description', 'What happened / what was done'),
          longText('actionTaken', 'Action taken / result'),
          text('about', 'About (record reference)', optional),
          document('Photos and documents', optional),
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Send report', primary: true }],
    validate: ({ happenedOn }) => (happenedOn > dayFromToday() ? 'The date is in the future' : ''),
  },

  'equipment-check': {
    title: 'Equipment Check',
    icon: 'fa-clipboard-check',
    keepsReference: true,
    sections: [
      {
        fields: [
          readOnly('Equipment', ({ item }) => `${item.id} — ${item.name}`),
          choice('result', 'Result', ['Pass', FAIL]),
          { name: 'ticked', label: 'Checklist', type: 'checks', options: ({ item }) => checklistOf(item) },
          longText('findings', 'Findings / defect', { ...optional, hint: 'Required when the check failed' }),
          document('Photo', optional),
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Save check', primary: true }],
    validate: ({ result, ticked, findings }, { item }) => {
      if (result === FAIL) return findings.trim() ? '' : 'Describe the defect';
      return ticked.length < checklistOf(item).length ? 'Not every point is ticked. Record it as failed and describe the defect' : '';
    },
  },

  'detector-calibration': {
    title: 'Calibration / Bump Test',
    icon: 'fa-gauge',
    lead: 'A detector that fails or is out of calibration cannot be used for the gas test of a permit.',
    sections: [
      {
        fields: [
          readOnly('Detector', ({ item }) => `${item.id} — ${item.name}`),
          text('gasCertificate', 'Calibration gas certificate no.'),
          ...TEST_GAS.map(({ name, label }) => amount(name, label)),
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Save calibration', primary: true }],
  },
};

export default safetyForms;
