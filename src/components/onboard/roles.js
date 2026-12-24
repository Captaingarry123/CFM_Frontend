/**
 * The four on-board positions of this workspace: their codes, duties, and which
 * QHSE reports each may send. The words for the codes are in risk/roles.js, with
 * those of every other department.
 */
export const FITTER = 'FTR';
export const WELDER = 'WLD';
export const SAFETY_OFFICER = 'SO';
export const MEDIC = 'MED';

/** They sign permits to work. Their own portals are in pages/vessel/crewPortals. */
export const CHIEF_ENGINEER = 'CE';
export const MASTER = 'MASTER';
export const PERMIT_SIGNERS = [CHIEF_ENGINEER, MASTER];

/** Shown on Settings. */
export const DUTIES = {
  [FITTER]: [
    "Does the jobs of the 2nd Engineer's work orders and reports hours, material and measurements",
    'Requests permits to work and hands them back when the work is done',
    'Checks the workshop equipment every week or month',
    'Reports unsafe conditions to the Safety Officer',
  ],
  [WELDER]: [
    "Does the welding jobs of the 2nd Engineer's work orders",
    'Requests hot work permits and hands them back when the work is done',
    'Keeps the gas cylinder register, the welding consumables and the electrode oven log',
    'Reports unsafe conditions to the Safety Officer',
  ],
  [SAFETY_OFFICER]: [
    'Tests the atmosphere, sends permits to work for signature, stops work and closes permits',
    'Keeps the gas detectors calibrated',
    'Inspects life-saving and fire-fighting equipment',
    'Follows up unsafe conditions and injury notices',
    'Reports drills, toolbox talks and safety meetings in QHSE',
  ],
  [MEDIC]: [
    'Treats the crew and keeps the confidential medical records',
    'Keeps the medicine chest and the controlled drugs register',
    'Tells the Safety Officer who is fit for duty, without medical details',
    'Watches the medical certificates of the crew',
    'Inspects hygiene with the Chief Cook',
  ],
};

export const DPA_CONCERN = 'Safety concern to the DPA';
const EVERYBODY = ['Incident', 'Near miss', 'Safety observation'];
const WORKSHOP_REPORTS = [...EVERYBODY, 'Job safety analysis', 'Equipment / safety defect', DPA_CONCERN];

/** Who may send which report. Other reports belong to the Master and the officers. */
export const QHSE_REPORTS = {
  [FITTER]: WORKSHOP_REPORTS,
  [WELDER]: WORKSHOP_REPORTS,
  [SAFETY_OFFICER]: [
    'Drill report',
    'Toolbox talk',
    'Safety committee minutes',
    'PPE issue',
    'Risk assessment',
    'Job safety analysis',
    'Equipment / safety defect',
    ...EVERYBODY,
    DPA_CONCERN,
  ],
  [MEDIC]: [...EVERYBODY, DPA_CONCERN],
};
