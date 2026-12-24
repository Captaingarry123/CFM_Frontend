/** The Welder's stores: gas cylinders, welding consumables and the electrode oven. */
import { readOnly } from '../../risk/forms/options';
import { amount, checklist, choice, document, longText, optional, text } from '../../risk/forms/fields';
import { isOpen } from '../../risk/rules';
import { isOvenInRange, OVEN } from '../rules';

const permitOptions = ({ model }) => model.activeHotWork.map(({ id, location }) => ({ value: id, label: `${id} — ${location}` }));
const jobOptions = ({ model }) =>
  model
    .ofWorkflow('WF-JOB')
    .filter((record) => isOpen(record) && model.isMine(record))
    .map(({ id, title }) => ({ value: id, label: `${id} — ${title}` }));

const cylinder = readOnly('Cylinder', ({ item }) => `${item.id} — ${item.gas}`);
const consumable = readOnly('Consumable', ({ item }) => `${item.id} — ${item.quantity} ${item.unit} in stock`);
const quantity = amount('quantity', 'Quantity');
const quantityProblem = (values) => (Number(values.quantity) > 0 ? '' : 'Enter a quantity');

const storeForms = {
  'cylinder-issue': {
    title: 'Issue Gas Cylinder to a Job',
    icon: 'fa-arrow-right',
    lead: 'Only for work with an issued hot work permit.',
    sections: [
      {
        fields: [
          cylinder,
          choice('permitId', 'Hot work permit', permitOptions, { hint: 'Empty when no hot work permit is issued at this moment' }),
          checklist('checks', ['Flashback arrestors fitted', 'Cylinder secured upright at the work place', 'Hoses checked']),
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Issue', primary: true }],
  },
  'cylinder-return': {
    title: 'Return Gas Cylinder',
    icon: 'fa-rotate-left',
    sections: [{ fields: [cylinder, choice('condition', 'Condition', ['Empty', 'Part full'])] }],
    actions: [{ id: 'submit', label: 'Return to the gas store', primary: true }],
  },
  'cylinder-receive': {
    title: 'Receive Gas Cylinder',
    icon: 'fa-truck-ramp-box',
    keepsReference: true,
    sections: [
      {
        fields: [
          text('cylinderId', 'Cylinder ID'),
          choice('gas', 'Gas', ['Oxygen', 'Acetylene', 'Argon', 'CO2 (welding)']),
          document('Supplier certificate'),
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Add to the register', primary: true }],
    validate: ({ cylinderId }, { model }) =>
      model.cylinders.some(({ id }) => id === cylinderId.trim()) ? 'This cylinder is already in the register' : '',
  },

  'consumable-issue': {
    title: 'Issue Consumable',
    icon: 'fa-arrow-right',
    sections: [{ fields: [consumable, quantity, choice('jobId', 'Job', jobOptions)] }],
    actions: [{ id: 'submit', label: 'Issue', primary: true }],
    validate: (values, { item }) =>
      quantityProblem(values) || (Number(values.quantity) > item.quantity ? 'There is not enough in stock' : ''),
  },
  'consumable-receive': {
    title: 'Receive Consumable',
    icon: 'fa-box',
    sections: [{ fields: [consumable, quantity] }],
    actions: [{ id: 'submit', label: 'Add to stock', primary: true }],
    validate: quantityProblem,
  },

  'oven-reading': {
    title: 'Electrode Oven Temperature',
    icon: 'fa-temperature-half',
    lead: `Low-hydrogen electrodes (E7018) are held at ${OVEN.min}–${OVEN.max} °C after baking. Outside that range, bake them again before use.`,
    sections: [
      {
        fields: [
          choice('oven', 'Oven', ['Holding oven — workshop', 'Quiver (portable)']),
          amount('temperature', 'Temperature °C'),
          longText('action', 'Action if out of range', { ...optional, placeholder: 'e.g. baked again at 350 °C for 1 hour' }),
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Save reading', primary: true }],
    validate: ({ temperature, action }) =>
      isOvenInRange(temperature) || action.trim() ? '' : 'Out of range. Say what you did with the electrodes',
  },
};

export default storeForms;
