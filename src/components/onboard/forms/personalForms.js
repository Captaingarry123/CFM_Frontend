/** What every crew member does for themselves: hours of rest, certificates, muster duties and settings. */
import { dayFromToday, formatDate, isPast } from '../../risk/rules';
import { readOnly } from '../../risk/forms/options';
import { calculation, choice, date, document, longText, optional, text } from '../../risk/forms/fields';
import { restOf } from '../rules';

const time = (name, label, extra) => text(name, label, { type: 'time', ...extra });

const personalForms = {
  'rest-hours': {
    title: 'Record Hours of Rest',
    icon: 'fa-bed',
    lead: 'MLC 2006 / STCW: at least 10 hours of rest in any 24 hours, in at most two periods, one of them at least 6 hours; at least 77 hours in any 7 days. Recording a day again corrects it.',
    initial: () => ({ date: dayFromToday() }),
    sections: [
      {
        fields: [
          date('date', 'Date'),
          calculation('Check', (context, values) => {
            const { hours, longest, isCompliant } = restOf(values);
            return [
              ['Total rest', `${hours.toFixed(1)} h`],
              ['Longest period', `${longest.toFixed(1)} h`],
              ['Result', isCompliant ? 'Compliant' : 'Not compliant'],
            ];
          }),
          time('from1', 'Rest period 1 — from'),
          time('to1', 'Rest period 1 — to'),
          time('from2', 'Rest period 2 — from', optional),
          time('to2', 'Rest period 2 — to', optional),
          longText('why', 'Reason if not compliant (emergency, drill, port)', optional),
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Save', primary: true }],
    validate: (values) => {
      const { isCompliant, overlap } = restOf(values);
      if (values.date > dayFromToday()) return 'The date is in the future';
      if (Boolean(values.from2) !== Boolean(values.to2)) return 'Fill in both times of rest period 2';
      if (overlap) return 'The two rest periods overlap';
      return !isCompliant && !values.why.trim() ? 'Not compliant. Give the reason; it is reported to the Master' : '';
    },
  },

  'certificate-renewal': {
    title: 'Send Renewed Certificate',
    icon: 'fa-upload',
    keepsReference: true,
    lead: 'The old date stays until Crewing has verified the original at the next port.',
    sections: [
      {
        fields: [
          readOnly('Certificate', ({ item }) => item.name),
          readOnly('Expiry now', ({ item }) => formatDate(item.expiresOn)),
          date('expiresOn', 'New expiry date'),
          document('Scan of the certificate'),
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Send to Crewing', primary: true }],
    validate: ({ expiresOn }) => (isPast(expiresOn) ? 'This certificate has already expired' : ''),
  },

  'duties-read': {
    title: 'Emergency Duties',
    icon: 'fa-check',
    lead: 'By confirming you state that you have read your duties on the muster list and know your station.',
    sections: [{ fields: [readOnly('Duties', ({ model }) => `${model.personal.emergencyDuties.length} on the muster list`)] }],
    actions: [{ id: 'submit', label: 'I have read my duties', primary: true }],
  },

  settings: {
    title: 'Settings',
    icon: 'fa-gear',
    initial: ({ model }) => model.personal.preferences,
    sections: [
      {
        fields: [
          choice('alerts', 'Alerts', ['Sound + banner', 'Banner only', 'Off (not recommended)']),
          choice('language', 'Language', ['English', 'Filipino', 'Hindi', 'Russian'], {
            hint: 'Kept for when the portal is translated. It is in English today.',
          }),
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Save', primary: true }],
  },
};

export default personalForms;
