/** Job cards. The work order itself stays in TechDex PMS, where the 2nd Engineer verifies and closes it. */
import { dayFromToday } from '../../risk/rules';
import { readOnly } from '../../risk/forms/options';
import { amount, choice, date, document, longText, optional, shown, shownDate, text } from '../../risk/forms/fields';
import { HOT_WORK, isPermitActive, permitState } from '../rules';
import { YES_NO } from './options';

/** The latest permit asked for this job, so that nobody starts hot work on an assumption. */
const permitOfJob = ({ model, record }) => {
  const permits = model.ofWorkflow('WF-PTW').filter(({ data }) => data.job === record.data.title);
  return permits.find(isPermitActive) || permits[0];
};
const jobPermit = readOnly('Permit to work', (context) => {
  const permit = permitOfJob(context);
  if (permit) return `${permit.id}: ${permitState(permit).label}`;
  return context.record.data.hotWork === 'Yes' ? `${HOT_WORK}: not requested yet` : 'None requested';
});

const jobForms = {
  'job-record': {
    title: 'Record Job on Instruction of an Engineer',
    icon: 'fa-wrench',
    workflow: 'WF-JOB',
    lead: 'For a job the engineer gave verbally. The 2nd Engineer adds it to TechDex PMS.',
    initial: () => ({ dueOn: dayFromToday(1), hotWork: 'No' }),
    sections: [
      {
        fields: [
          text('title', 'Job'),
          text('area', 'Area'),
          choice('instructedBy', 'Instructed by', ['Chief Engineer', '2nd Engineer', '3rd Engineer']),
          choice('hotWork', 'Hot work needed', YES_NO),
          date('dueOn', 'Due'),
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Record job', primary: true }],
  },

  'job-start': {
    title: 'Start Job',
    icon: 'fa-play',
    ownNotes: true,
    lead: ({ record }) =>
      record.data.hotWork === 'Yes' ? 'This job needs hot work. No cutting, welding or grinding before the permit shows "Issued".' : '',
    sections: [
      {
        fields: [
          shown('Job', 'title'),
          shown('Area', 'area'),
          shown('PMS work order', 'workOrder'),
          shownDate('Due', 'dueOn'),
          jobPermit,
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Start job', primary: true }],
  },

  /** Not a step: the job stays with the same person. */
  'job-progress': {
    title: 'Progress',
    icon: 'fa-pen',
    ownNotes: true,
    sections: [{ fields: [shown('Job', 'title'), longText('progress', 'Progress')] }],
    actions: [{ id: 'submit', label: 'Save', primary: true }],
  },

  'job-complete': {
    title: 'Complete Job',
    icon: 'fa-flag-checkered',
    ownNotes: true,
    lead: 'The 2nd Engineer verifies the job and closes the work order in TechDex PMS.',
    sections: [
      {
        fields: [
          shown('Job', 'title'),
          amount('hours', 'Man-hours'),
          choice('outcome', 'Result', ['Completed as instructed', 'Completed — follow-up needed', 'Not completed — see notes']),
          longText('material', 'Parts / material used'),
          longText('measurements', 'Measurements / clearances', { ...optional, placeholder: 'e.g. sleeve Ø 42.00 mm, run-out 0.02 mm' }),
          longText('note', 'Notes for the 2nd Engineer', optional),
          document('Photos', optional),
        ],
      },
    ],
    actions: [{ id: 'submit', label: 'Complete job', primary: true }],
    validate: ({ hours, outcome, note }) => {
      if (!(Number(hours) > 0)) return 'Enter the man-hours';
      return outcome !== 'Completed as instructed' && !note.trim() ? 'Explain in the notes what is still to be done' : '';
    },
  },
};

export default jobForms;
