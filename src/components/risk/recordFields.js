/**
 * Names and formats for the details of a record.
 *
 * WHY a table: a record of any workflow is shown by the same window. Listing the
 * known details here keeps the order and the wording the same everywhere, and a
 * new detail is one line.
 */
import { roleLabel } from './roles';
import { formatDate, formatMoney, formatMonth, formatTime } from './rules';

const DETAILS = [
  ['subject', 'Subject'],
  ['task', 'Task'],
  ['why', 'Why'],
  ['caseType', 'Type'],
  ['declarationType', 'Type'],
  ['party', 'Party'],
  ['value', 'Value', (value, model, data) => formatMoney(value, data.currency)],
  ['date', 'Date', formatDate],
  ['vendorName', 'Vendor'],
  ['partyType', 'Kind of party'],
  ['documentType', 'Document'],
  ['documentNumber', 'Number'],
  ['issuedOn', 'Issued on', formatDate],
  ['validUntil', 'Valid until', formatDate],
  ['vendorNote', 'Vendor notes'],
  ['about', 'Item'],
  ['riskId', 'Risk', (id, model) => `${id} — ${model.findRisk(id)?.title || ''}`],
  ['indicatorId', 'Indicator', (id, model) => `${id} — ${model.findIndicator(id)?.name || ''}`],
  ['ownerKey', 'Risk owner', (key, model) => model.ownerOfRisk(key).label],
  ['action', 'Action required'],
  ['measure', 'How we will know it worked'],
  ['recommendation', 'What should be done'],
  ['evidenceText', 'Why'],
  ['urgency', 'Urgency'],
  ['amber', 'New amber limit'],
  ['red', 'New red limit'],
  ['rationale', 'Reason'],
  ['trigger', 'Reason'],
  ['checks', 'Checked', (list) => list.join(', ')],
  ['listVersion', 'Lists / tool version'],
  ['result', 'Result'],
  ['matchDetails', 'Match details'],
  ['receivedOn', 'Received / discovered on', formatDate],
  ['peopleAffected', 'People affected'],
  ['description', 'Description'],
  ['openBusiness', 'Open RFQs / POs'],
  ['period', 'Period', formatMonth],
  ['keyMessages', 'Key messages (draft)'],
  ['changes', 'What changed since last month'],
  ['overdueActions', 'Overdue actions and owners'],
  ['finalMessages', 'Final key messages'],
  ['dueDate', 'Due', formatDate],
  ['priority', 'Priority'],
  ['relatedRecord', 'Related'],
  ['details', 'Details'],
  ['instructions', 'Instructions'],
  ['workDone', 'What was done'],
  ['newDate', 'New target date', formatDate],
  ['effective', 'Effective?'],
  ['timesChased', 'Times chased'],
  ['assessment', 'Assessment'],
  ['comment', 'Comment'],
  ['breachRisk', 'Risk to the people affected'],
  ['containment', 'Containment done'],
  ['recordsAffected', 'Records affected'],
  ['calledNumber', 'Number called'],
  ['contactName', 'Confirmed by'],
  ['calledAt', 'Called at', formatTime],
  ['decision', 'Decision'],
  ['decisionReason', 'Decision reason'],
  ['resolution', 'Resolution'],
  ['nextScreening', 'Next screening', formatDate],
  ['vendorNotes', 'Notes for the Vendor Manager'],
  ['respondedOn', 'Response sent on', formatDate],
  ['outcome', 'Outcome'],
  ['country', 'Country'],
  ['categories', 'Categories', (list) => list.join(', ')],
  ['businessCase', 'Business case'],
];

const personText = (person) => person && `${person.name} — ${roleLabel(person.role)}`;

export function recordFields(record, model) {
  // Records of other departments come with their details already in words.
  if (record.facts) return record.facts.map(({ label, value }) => [label, value]);
  return [
    ['From', personText(record.raisedBy)],
    ['To', personText(record.assignedTo)],
    ...DETAILS.map(([name, label, format]) => {
      const value = record.data[name];
      if (value === undefined || value === null || value === '') return [label, null];
      return [label, format ? format(value, model, record.data) : value];
    }),
  ];
}
