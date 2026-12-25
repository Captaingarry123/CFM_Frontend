/** Names and formats for the details of an on-board record, in the order they are shown. */
import { roleLabel } from '../risk/roles';
import { formatDate, formatTime } from '../risk/rules';
import { permitState } from './rules';

const percent = (value) => `${value}%`;
const ppm = (value) => `${value} ppm`;

const DETAILS = [
  // jobs
  ['area', 'Area'],
  ['workOrder', 'PMS work order'],
  ['instructedBy', 'Instructed by'],
  ['hotWork', 'Hot work needed'],
  ['dueOn', 'Due', formatDate],
  ['hours', 'Man-hours'],
  ['material', 'Parts / material used'],
  ['measurements', 'Measurements / clearances'],
  ['outcome', 'Result'],

  // permits
  ['permitType', 'Permit type'],
  ['job', 'Job'],
  ['location', 'Location'],
  ['validFrom', 'Valid from', formatTime],
  ['validTo', 'Valid to', formatTime],
  ['method', 'Method / tools'],
  ['watch', 'Fire / standby watch', (id, model) => model.nameOfCrew(id)],
  ['isolations', 'Isolations & preparations'],
  ['riskAssessment', 'Risk assessment / JSA'],
  ['correction', 'Corrected'],
  ['oxygen', 'O2', percent],
  ['flammable', 'LEL', percent],
  ['h2s', 'H2S', ppm],
  ['co', 'CO', ppm],
  ['co2', 'CO2', percent],
  ['detectorId', 'Gas detector used'],
  ['testedAt', 'Gas test taken', formatTime],
  ['signBy', 'To be signed by', roleLabel],
  ['signature', 'Signed by', ({ name, role, at }) => `${name} (${roleLabel(role)}), ${formatTime(at)}`],
  ['conditions', 'Special conditions'],
  ['workDone', 'Work done'],
  ['inspection', 'Final inspection'],

  // unsafe conditions
  ['severity', 'Severity'],
  ['suggestion', 'Suggested fix'],
  ['action', 'Action'],
  ['actionBy', 'By whom', (id, model) => model.nameOfCrew(id)],
  ['targetOn', 'Target date', formatDate],
  ['verification', 'Verification'],

  // injury notices and consultations
  ['patientName', 'Crew member'],
  ['workRelated', 'Work-related'],
  ['place', 'Where'],
  ['complaint', 'Complaint'],
  ['bloodPressure', 'BP'],
  ['pulse', 'Pulse'],
  ['temperature', 'Temp °C'],
  ['spo2', 'SpO2', percent],
  ['assessment', 'Assessment'],
  ['treatment', 'Treatment'],
  ['medicinesGiven', 'Medicines given'],
  ['fitness', 'Fitness for duty'],
  ['days', 'Days'],
  ['followUpOn', 'Next follow-up', formatDate],
  ['lastFindings', 'Last follow-up'],
  ['followUp', 'Follow-up'],

  // medicine restock and QHSE reports
  ['items', 'Items'],
  ['why', 'Reason'],
  ['received', 'Received'],
  ['reportType', 'Report'],
  ['happenedOn', 'Date', formatDate],
  ['description', 'Description'],
  ['actionTaken', 'Action taken'],
  ['people', 'People involved'],
  ['about', 'About'],
  ['qhseReference', 'QHSE reference'],
  ['note', 'Note'],
];

export function recordFields(record, model) {
  const { data, workflow, raisedBy } = record;
  return [
    ...(workflow === 'WF-PTW' ? [['Permit', permitState(record).label]] : []),
    ['From', raisedBy && `${raisedBy.name} — ${roleLabel(raisedBy.role)}`],
    ...DETAILS.map(([name, label, format]) => {
      const value = data[name];
      if (value === undefined || value === null || value === '') return [label, null];
      return [label, format ? format(value, model) : value];
    }),
  ];
}
