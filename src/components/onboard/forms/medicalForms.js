/**
 * The Medic's forms. What is written here is confidential: the only thing that
 * leaves it is a notice with fitness for duty, made by the server.
 */
import { formatDate, isPast } from '../../risk/rules';
import { readOnly } from '../../risk/forms/options';
import { amount, checklist, choice, date, document, longText, optional, shown, text } from '../../risk/forms/fields';
import { HYGIENE_CHECKS } from '../checklists';
import { CHLORINE, EXPIRES_SOON_DAYS, isChlorineInRange, medicineProblems, stockOf, usableStock } from '../rules';
import { crewOptions, FIT, FITNESS, YES_NO } from './options';

const HYGIENE_FAIL = 'Fail — action needed';
const POTABLE_WATER = 'Potable water';

const medicineOptions = ({ model }) =>
  model.medicines.map((medicine) => ({
    value: medicine.id,
    label: `${medicine.id} — ${medicine.name} (${usableStock(medicine)} ${medicine.unit})`,
  }));
const batchOptions = ({ item }) =>
  item.batches.map(({ batch, quantity, expiresOn }) => ({
    value: batch,
    label: `${batch}: ${quantity} ${item.unit}, ${isPast(expiresOn) ? 'EXPIRED' : 'expires'} ${formatDate(expiresOn)}`,
  }));
const medicine = readOnly('Medicine', ({ item }) => `${item.id} — ${item.name}: ${stockOf(item)} ${item.unit} in the chest`);

const fitnessProblem = ({ fitness, days }) => (fitness !== FIT && !(Number(days) > 0) ? 'Give the number of days' : '');
const dayInPast = (day) => (day && isPast(day) ? 'The follow-up date is in the past' : '');

/** Expired stock, too little stock and controlled drugs without a witness stop the consultation. */
function medicinesProblem({ medicines, witness, patient }, { model, me }) {
  const isListedTwice = medicines.some(({ medicineId }, index) => medicines.findIndex((line) => line.medicineId === medicineId) !== index);
  if (isListedTwice) return 'A medicine is listed twice. Put it on one line';
  for (const { medicineId, quantity } of medicines) {
    const given = model.medicines.find(({ id }) => id === medicineId);
    if (!given) return 'Choose the medicine on every line, or remove the line';
    if (!(Number(quantity) > 0)) return `Give the quantity of ${given.name}`;
    if (Number(quantity) > usableStock(given)) return `Not enough usable ${given.name} in the chest (${usableStock(given)} ${given.unit})`;
    if (given.isControlled && !witness) return `${given.name} is a controlled drug. A witness is required`;
    if (given.isControlled && [patient, me.id].includes(witness)) return 'The witness must be somebody else than the patient and you';
  }
  return '';
}

/** Enough to be at twice the minimum again, as in the medical chest list of the prototype. */
const restockList = (medicines) =>
  medicines
    .filter((item) => medicineProblems(item).length)
    .map((item) => `${item.name}: ${Math.max(item.minimum * 2 - usableStock(item), item.minimum)} ${item.unit}`)
    .join('; ');

const medicalForms = {
  consultation: {
    title: 'New Consultation',
    icon: 'fa-user-doctor',
    workflow: 'WF-MED',
    lead: "Ship Captain's Medical Guide / WHO International Medical Guide for Ships. Ask for radio medical advice (TMAS) when in doubt.",
    initial: () => ({ workRelated: 'No' }),
    sections: [
      {
        title: 'Patient',
        fields: [
          choice('patient', 'Patient', crewOptions),
          text('complaint', 'Presenting complaint'),
          text('bloodPressure', 'BP', { placeholder: '120/80' }),
          amount('pulse', 'Pulse /min'),
          amount('temperature', 'Temp °C'),
          amount('spo2', 'SpO2 %'),
        ],
      },
      {
        title: 'Care',
        fields: [
          longText('assessment', 'Assessment'),
          longText('treatment', 'Treatment'),
          {
            name: 'medicines',
            label: 'Medicines given',
            type: 'lines',
            addLabel: 'Add medicine',
            columns: [
              { name: 'medicineId', label: 'Medicine', options: medicineOptions },
              { name: 'quantity', label: 'Quantity', type: 'number' },
            ],
          },
          choice('witness', 'Witness (controlled drugs)', crewOptions, optional),
        ],
      },
      {
        title: 'Fitness for duty',
        fields: [
          choice('fitness', 'Fitness for duty', FITNESS),
          amount('days', 'Days (light duty / unfit)', optional),
          choice('workRelated', 'Work-related injury / illness', YES_NO),
          date('followUpOn', 'Follow-up date', optional),
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Save consultation', primary: true }],
    validate: (values, context) => medicinesProblem(values, context) || fitnessProblem(values) || dayInPast(values.followUpOn),
  },

  'medical-follow-up': {
    title: 'Follow-up',
    icon: 'fa-notes-medical',
    ownNotes: true,
    lead: 'Without a next follow-up date the consultation is closed. The Safety Officer is told when the fitness for duty changes.',
    sections: [
      {
        fields: [
          shown('Patient', 'patientName'),
          shown('Complaint', 'complaint'),
          longText('findings', 'Findings & treatment'),
          choice('fitness', 'Fitness for duty now', FITNESS),
          amount('days', 'Days (light duty / unfit)', optional),
          date('nextFollowUpOn', 'Next follow-up', optional),
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Save follow-up', primary: true }],
    validate: (values) => {
      if (fitnessProblem(values) || dayInPast(values.nextFollowUpOn)) return fitnessProblem(values) || dayInPast(values.nextFollowUpOn);
      return values.fitness !== FIT && !values.nextFollowUpOn ? 'Not fully fit yet: give the date of the next follow-up' : '';
    },
  },

  'radio-advice': {
    title: 'Radio Medical Advice (TMAS)',
    icon: 'fa-tower-broadcast',
    lead: 'If MEDEVAC is recommended, the Master informs the company.',
    initial: () => ({ medevac: 'No' }),
    sections: [
      {
        fields: [
          choice('patient', 'Patient', crewOptions),
          choice('centre', 'TMAS centre', [
            'TMAS — Italy (CIRM)',
            'TMAS — France (CCMM)',
            'TMAS — USA (contracted provider)',
            'Company medical adviser',
          ]),
          longText('advice', 'Advice received'),
          choice('medevac', 'MEDEVAC recommended', YES_NO),
          checklist('checks', ['Master informed']),
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Log the call', primary: true }],
  },

  'medicine-receive': {
    title: 'Receive Medicine',
    icon: 'fa-box',
    sections: [
      { fields: [medicine, amount('quantity', 'Quantity'), text('batch', 'Batch'), date('expiresOn', 'Expiry of this batch')] },
    ],
    actions: [{ id: 'submit', label: 'Add to the chest', primary: true }],
    validate: ({ quantity, batch, expiresOn }, { item }) => {
      if (!(Number(quantity) > 0)) return 'Enter a quantity';
      if (isPast(expiresOn)) return 'This batch has already expired';
      const known = item.batches.find((entry) => entry.batch === batch.trim());
      return known && known.expiresOn !== expiresOn ? `Batch ${known.batch} is in the chest with expiry ${formatDate(known.expiresOn)}` : '';
    },
  },
  'medicine-remove': {
    title: 'Dispose / Adjust Medicine',
    icon: 'fa-trash',
    sections: [
      {
        fields: [
          medicine,
          choice('batch', 'Batch', batchOptions),
          amount('quantity', 'Quantity removed'),
          choice('why', 'Reason', ['Expired — disposed', 'Damaged', 'Count correction']),
          choice('witness', 'Witness', crewOptions, { when: ({ item }) => item.isControlled, hint: 'Required for controlled drugs' }),
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Remove from the chest', primary: true }],
    validate: ({ quantity, batch, witness }, { item, me }) => {
      if (!(Number(quantity) > 0)) return 'Enter a quantity';
      if (witness === me.id) return 'The witness must be somebody else than you';
      return Number(quantity) > item.batches.find((entry) => entry.batch === batch).quantity ? 'This is more than the batch has' : '';
    },
  },
  'medicine-restock': {
    title: 'Medicine Restock Request',
    icon: 'fa-kit-medical',
    workflow: 'WF-RST',
    lead: 'Goes to the Master, who requisitions it in TechDex PMS. Requisitions only come from there.',
    initial: ({ model }) => ({
      items: restockList(model.medicines),
      why: `Below minimum, expired or expiring within ${EXPIRES_SOON_DAYS} days (medical chest list of the flag State)`,
    }),
    sections: [{ fields: [longText('items', 'Items'), longText('why', 'Reason')] }],
    actions: [{ id: 'submit', label: 'Send to the Master', primary: true }],
  },
  /** Not a step of the Medic: the request waits for the Master, but the Medic sees the parcel arrive. */
  'medicine-restock-received': {
    title: 'Restock Received',
    icon: 'fa-box',
    ownNotes: true,
    lead: 'Also use "Receive" on each medicine, so that the stock and the expiry dates are right.',
    sections: [{ fields: [shown('Requested', 'items'), longText('received', 'What was received')] }],
    actions: [{ id: 'submit', label: 'Close request', primary: true }],
  },

  'medical-certificate': {
    title: 'New Medical Certificate',
    icon: 'fa-heart-pulse',
    keepsReference: true,
    lead: 'Issued ashore by an approved doctor (MLC / STCW). The old date stays until Crewing has verified the original.',
    sections: [
      {
        fields: [
          readOnly('Crew member', ({ item }) => `${item.name} — ${item.rank}`),
          date('expiresOn', 'New expiry'),
          text('issuer', 'Issuing doctor / clinic'),
          document('Scan'),
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Send to Crewing', primary: true }],
    validate: ({ expiresOn }) => (isPast(expiresOn) ? 'This certificate has already expired' : ''),
  },

  'hygiene-inspection': {
    title: 'Hygiene / Sanitation Inspection',
    icon: 'fa-broom',
    lead: `Weekly with the Chief Cook (MLC Reg. 3.2 / 4.1). Free chlorine in potable water: ${CHLORINE.min}–${CHLORINE.max} mg/l.`,
    initial: () => ({ informSafetyOfficer: 'No' }),
    sections: [
      {
        fields: [
          choice('area', 'Area', ['Galley', 'Provision stores & cold rooms', 'Accommodation & toilets', POTABLE_WATER, 'Hospital']),
          amount('chlorine', 'Free chlorine mg/l (potable water)', optional),
          { name: 'ticked', label: 'Checklist', type: 'checks', options: HYGIENE_CHECKS },
          choice('result', 'Result', ['Pass', HYGIENE_FAIL]),
          choice('informSafetyOfficer', 'Report it to the Safety Officer as unsafe', YES_NO),
          longText('findings', 'Findings', { ...optional, hint: 'Required when the inspection failed or the Safety Officer is told' }),
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Save inspection', primary: true }],
    validate: ({ area, chlorine, result, findings, informSafetyOfficer }) => {
      if (area === POTABLE_WATER && chlorine === '') return 'Enter the free chlorine of the potable water';
      if (area === POTABLE_WATER && result === 'Pass' && !isChlorineInRange(chlorine)) {
        return `Free chlorine is outside ${CHLORINE.min}–${CHLORINE.max} mg/l. Record it as failed`;
      }
      return (result === HYGIENE_FAIL || informSafetyOfficer === 'Yes') && !findings.trim() ? 'Describe the findings' : '';
    },
  },
};

export default medicalForms;
