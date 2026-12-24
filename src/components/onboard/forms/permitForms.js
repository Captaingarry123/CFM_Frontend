/**
 * Permit to work: request, gas test and issue, hand back, close, and stop work.
 *
 * WHY the forms refuse and do not warn: a permit that can be issued on a bad gas
 * test or an uncalibrated detector is worse than no permit.
 */
import { formatTime } from '../../risk/rules';
import { readOnly, reason } from '../../risk/forms/options';
import { amount, checklist, choice, longText, optional, shown, text } from '../../risk/forms/fields';
import { handBackChecks, issueChecks } from '../checklists';
import {
  checkState, ENCLOSED_SPACE, gasProblem, isDetectorUsable, oxygenLimits, PERMIT_STEP, PERMIT_TYPES, permitTimeProblem,
} from '../rules';
import { crewOptions, todayAt } from './options';

const permitType = ({ record }) => record.data.permitType;
const isEntry = (context) => permitType(context) === ENCLOSED_SPACE;
const oxygenRange = (context) => {
  const { min, max } = oxygenLimits(permitType(context));
  return `${min}–${max}%`;
};

const AUTHORISERS = ['Chief Engineer', 'Master'];
const detectorOptions = ({ model }) =>
  model.detectors.map((detector) => ({
    value: detector.id,
    label: `${detector.id} — ${detector.name} (calibration: ${checkState(detector).label})`,
  }));

function issueProblem(values, context) {
  const { record, model } = context;
  const detector = model.detectors.find(({ id }) => id === values.detectorId);
  if (!isDetectorUsable(detector)) return `${detector.id} is not calibrated. Use another detector or calibrate it first`;
  if (permitTimeProblem(record.data)) return 'The time of this permit has passed. Return it, so that a new time is requested';
  return gasProblem(record.data.permitType, values);
}

const permitForms = {
  'permit-request': {
    title: 'Request Permit to Work',
    icon: 'fa-file-signature',
    workflow: 'WF-PTW',
    ownNotes: true,
    lead: 'Goes to the Safety Officer, who tests the atmosphere, checks the safety measures and records the authorisation. Do not start work until the permit shows "Issued".',
    initial: () => ({ validFrom: todayAt('08:00'), validTo: todayAt('17:00') }),
    sections: [
      {
        title: 'Work',
        fields: [
          choice('permitType', 'Permit type', PERMIT_TYPES),
          text('job', 'Job'),
          text('location', 'Exact location'),
          text('method', 'Method / tools'),
          text('validFrom', 'Start', { type: 'datetime-local' }),
          text('validTo', 'End (12 hours at most)', { type: 'datetime-local' }),
        ],
      },
      {
        title: 'Safety measures',
        fields: [
          choice('watch', 'Fire / standby watch', crewOptions),
          text('riskAssessment', 'Risk assessment / JSA reference', optional),
          longText('isolations', 'Isolations & preparations'),
          checklist('requestChecks', [
            'Area cleared of combustibles (hot work) or ventilated (enclosed space)',
            'Team briefed (toolbox talk)',
            'Correct PPE available',
          ]),
          longText('correction', 'What you corrected', { when: ({ record }) => Boolean(record) }),
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Send to the Safety Officer', primary: true }],
    validate: (values, { me }) =>
      permitTimeProblem(values) || (values.watch === me.id ? 'The watch must be somebody else than the person who does the work' : ''),
  },

  'permit-issue': {
    title: 'Safety Checks & Issue',
    icon: 'fa-shield-halved',
    ownNotes: true,
    lead: (context) =>
      `Limits: O2 ${oxygenRange(context)}, LEL below 1%, H2S below 5 ppm, CO below 25 ppm${isEntry(context) ? ', CO2 below 0.5%' : ''}. Outside them the permit cannot be issued.`,
    sections: [
      {
        title: 'Requested',
        fields: [
          shown('Permit type', 'permitType'),
          shown('Location', 'location'),
          shown('Job', 'job'),
          shown('Method / tools', 'method'),
          readOnly('Valid', ({ record: { data } }) => `${formatTime(data.validFrom)} – ${formatTime(data.validTo)}`),
          readOnly('Fire / standby watch', ({ model, record }) => model.nameOfCrew(record.data.watch)),
          shown('Isolations & preparations', 'isolations'),
        ],
      },
      {
        title: 'Gas test',
        fields: [
          amount('oxygen', 'O2 %'),
          amount('flammable', 'LEL %'),
          amount('h2s', 'H2S ppm'),
          amount('co', 'CO ppm'),
          amount('co2', 'CO2 %', { when: isEntry }),
          choice('detectorId', 'Gas detector used', detectorOptions),
        ],
      },
      {
        title: 'Checks and authorisation',
        fields: [
          { ...checklist('issueChecks'), options: (context) => issueChecks(permitType(context)) },
          choice('authorisedBy', 'Authorised by', AUTHORISERS),
          longText('conditions', 'Special conditions', optional),
          reason('Reason (return / decline)', 'return', 'reject'),
        ],
      },
    ],
    actions: [
      { id: 'return', label: 'Return for information' },
      { id: 'reject', label: 'Decline' },
      { id: 'submit', label: 'Issue permit', primary: true },
    ],
    validate: issueProblem,
  },

  'permit-hand-back': {
    title: 'Hand Back Permit',
    icon: 'fa-flag-checkered',
    ownNotes: true,
    sections: [
      {
        fields: [
          longText('workDone', 'Work completed'),
          { ...checklist('handBackChecks'), options: (context) => handBackChecks(permitType(context)) },
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Hand back to the Safety Officer', primary: true }],
  },

  'permit-close': {
    title: 'Inspect & Close Permit',
    icon: 'fa-lock',
    ownNotes: true,
    sections: [
      {
        fields: [
          shown('Work completed', 'workDone'),
          longText('inspection', 'Inspection of the area'),
          checklist('closeChecks', [
            'Area safe and clean',
            'Isolations removed / systems restored (with responsible officer)',
            'Fire detection restored (if isolated)',
          ]),
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Close permit', primary: true }],
  },

  /** Not a step of its own: the Safety Officer may stop work that waits on somebody else. */
  'permit-stop': {
    title: 'Stop Work',
    icon: 'fa-hand',
    ownNotes: true,
    lead: 'The permit goes back to the requester at once. Work may start again only after a new request, a new gas test and a new issue.',
    sections: [
      { fields: [shown('Location', 'location'), longText('stopReason', 'Reason (e.g. gas alarm, weather, unsafe act)')] },
    ],
    actions: [{ id: 'submit', label: 'Stop work', primary: true }],
  },
};

export const canStopPermit = (record) =>
  record.workflow === 'WF-PTW' && record.step === PERMIT_STEP.work && record.status !== 'Closed' && record.status !== 'Rejected';

export default permitForms;
