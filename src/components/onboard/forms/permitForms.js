/**
 * Permit to work: request, gas test and safety checks, signature, hand back, close, and stop work.
 *
 * WHY the forms refuse and do not warn: a permit that can be issued on a bad gas
 * test or an uncalibrated detector is worse than no permit.
 *
 * WHY a PIN: the Safety Officer used to note who had authorised the permit, and
 * anybody could note that. Now the signer proves who they are, in their own portal
 * or on the Safety Officer's computer, which is often where they are standing.
 */
import { roleLabel } from '../../risk/roles';
import { formatTime } from '../../risk/rules';
import { readOnly, reason } from '../../risk/forms/options';
import { amount, checklist, choice, longText, optional, shown, text } from '../../risk/forms/fields';
import { handBackChecks, issueChecks } from '../checklists';
import {
  checkState, ENCLOSED_SPACE, gasProblem, isDetectorUsable, oxygenLimits, PERMIT_STEP, PERMIT_TYPES, permitTimeProblem,
} from '../rules';
import { PERMIT_SIGNERS } from '../roles';
import { crewOptions, todayAt } from './options';

const permitType = ({ record }) => record.data.permitType;
const isEntry = (context) => permitType(context) === ENCLOSED_SPACE;
const oxygenRange = (context) => {
  const { min, max } = oxygenLimits(permitType(context));
  return `${min}–${max}%`;
};

const signerOptions = PERMIT_SIGNERS.map((role) => ({ value: role, label: roleLabel(role) }));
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
  // The watch stands at the work and answers to the signer, so they are two people.
  const watch = model.crew.find(({ id }) => id === record.data.watch);
  if (watch?.rank === roleLabel(values.signBy)) return `The ${watch.rank} is the watch for this work. Choose the other signer`;
  return gasProblem(record.data.permitType, values);
}

const requested = (...more) => [
  shown('Permit type', 'permitType'),
  shown('Location', 'location'),
  shown('Job', 'job'),
  shown('Method / tools', 'method'),
  readOnly('Valid', ({ record: { data } }) => `${formatTime(data.validFrom)} – ${formatTime(data.validTo)}`),
  readOnly('Fire / standby watch', ({ model, record }) => model.nameOfCrew(record.data.watch)),
  shown('Isolations & preparations', 'isolations'),
  ...more,
];
const gasReadings = ({ record: { data } }) =>
  `O2 ${data.oxygen}%, LEL ${data.flammable}%, H2S ${data.h2s} ppm, CO ${data.co} ppm${data.co2 ? `, CO2 ${data.co2}%` : ''}`;

const permitForms = {
  'permit-request': {
    title: 'Request Permit to Work',
    icon: 'fa-file-signature',
    workflow: 'WF-PTW',
    ownNotes: true,
    lead: 'Goes to the Safety Officer, who tests the atmosphere and checks the safety measures. Then the Chief Engineer or the Master signs. Do not start work until the permit shows "Issued".',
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

  'permit-check': {
    title: 'Safety Checks',
    icon: 'fa-shield-halved',
    ownNotes: true,
    lead: (context) =>
      `Limits: O2 ${oxygenRange(context)}, LEL below 1%, H2S below 5 ppm, CO below 25 ppm${isEntry(context) ? ', CO2 below 0.5%' : ''}. Outside them the permit cannot be sent for signature.`,
    sections: [
      {
        title: 'Requested',
        fields: requested(),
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
        title: 'Checks and signer',
        fields: [
          { ...checklist('issueChecks'), options: (context) => issueChecks(permitType(context)) },
          choice('signBy', 'To be signed by', signerOptions),
          longText('conditions', 'Special conditions', optional),
          reason('Reason (return / decline)', 'return', 'reject'),
        ],
      },
    ],
    actions: [
      { id: 'return', label: 'Return for information' },
      { id: 'reject', label: 'Decline' },
      { id: 'submit', label: 'Send for signature', primary: true },
    ],
    validate: issueProblem,
  },

  /** Filled in by the signer, also when the Safety Officer has opened it for them. */
  'permit-sign': {
    title: 'Sign & Issue Permit',
    icon: 'fa-signature',
    ownNotes: true,
    lead: ({ me, record, model }) => {
      const { name, role } = record.owner;
      const who = me.role === role ? 'Your signature issues the permit.' : `${name} (${roleLabel(role)}) types their own PIN here, in person. Never ask for it or type it for them.`;
      return `${who} Work may start as soon as it is signed.${model.samplePin ? ` PIN for the sample data: ${model.samplePin}` : ''}`;
    },
    sections: [
      { title: 'Requested', fields: requested(readOnly('Requested by', ({ record }) => record.raisedBy.name)) },
      {
        title: 'Checked by the Safety Officer',
        fields: [
          readOnly('Gas test', gasReadings),
          readOnly('Gas test taken', ({ record }) => formatTime(record.data.testedAt)),
          shown('Gas detector used', 'detectorId'),
          shown('Special conditions', 'conditions'),
        ],
      },
      {
        title: 'Signature',
        fields: [
          checklist('signChecks', [
            'I have read the permit and the safety checks',
            'The gas test is recent and nothing has changed since',
          ]),
          reason('Reason (return / decline)', 'return', 'reject'),
          text('pin', 'Sign-off PIN', { type: 'password', requiredFor: ['return', 'reject'], hint: 'Your own PIN. It is not stored with the permit.' }),
        ],
      },
    ],
    actions: [
      { id: 'return', label: 'Return to the Safety Officer' },
      { id: 'reject', label: 'Decline' },
      { id: 'submit', label: 'Sign and issue', primary: true },
    ],
    validate: (values, { record }) =>
      permitTimeProblem(record.data) ? 'The time of this permit has passed. Return it, so that a new time is requested' : '',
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

export const canSignPermit = (record) =>
  record.workflow === 'WF-PTW' && record.step === PERMIT_STEP.sign && Boolean(record.owner);

export const canStopPermit = (record) =>
  record.workflow === 'WF-PTW' && record.step === PERMIT_STEP.work && record.status !== 'Closed' && record.status !== 'Rejected';

export default permitForms;
