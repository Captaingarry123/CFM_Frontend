/** Names and formats for the details of a finance record, in the order they are shown. */
import { recordFields as sharedRecordFields } from '../risk/recordFields';
import { formatDate, formatMoney, formatMonth } from '../risk/rules';
import { roleLabel } from '../risk/roles';
import { usdOf } from './crewCash';
import { formatExact } from './rules';

const accountName = (id, model) => model.accountName(id);
const list = (values) => [].concat(values).join(', ');

const DETAILS = [
  ['owner', 'Owner'],
  ['period', 'Period', formatMonth],
  ['invoiceType', 'Type'],
  ['packType', 'Type'],
  ['changeType', 'Type'],
  ['journalType', 'Type'],
  ['claimant', 'Claimant'],
  ['department', 'Department'],
  ['claimType', 'Type'],

  // payment runs
  ['total', 'Total', formatExact],
  ['valueDate', 'Value date', formatDate],

  // crew payroll
  ['crewCount', 'Crew'],
  ['basicWages', 'Basic wages', formatMoney],
  ['allowances', 'Allowances', formatMoney],
  ['overtime', 'Overtime', formatMoney],
  ['leavePay', 'Leave pay', formatMoney],
  ['grossPay', 'Gross', formatMoney],
  ['deductions', 'Deductions', formatMoney],
  ['netPay', 'Net payable', formatMoney],
  ['allotments', 'Allotments', formatMoney],
  ['masterCash', 'Cash drawn on board', formatMoney],
  ['carriedOver', 'Cash above earned wages (new loan)', formatMoney],
  ['loanDeducted', 'Earlier loans, taken out of this pay', formatMoney],
  ['loanUnpaid', 'Loans the final pay does not cover', formatMoney],
  ['payDate', 'Pay date', formatDate],
  ['approvedInCrewing', 'Approved in Crewing by'],
  ['crewingNotes', 'Crewing notes'],
  ['differences', 'Differences found'],

  // cash calls and budget packs
  ['neededBy', 'Funds needed by', formatDate],
  ['technicalReference', 'Technical budget reference'],
  ['crewWages', 'Crew wages & allotments', formatMoney],
  ['technical', 'Technical', formatMoney],
  ['stores', 'Stores, lubricants, provisions', formatMoney],
  ['opex', 'OPEX (Technical)', formatMoney],
  ['crewCosts', 'Crew costs', formatMoney],
  ['insurance', 'Insurance', formatMoney],
  ['managementFee', 'Management fee', formatMoney],
  ['other', 'Other', formatMoney],
  ['basis', 'Basis'],
  ['assumptions', 'Assumptions'],
  ['issuedOn', 'Issued on', formatDate],
  ['sentTo', 'Sent to'],
  ['chaseNotes', 'Chase notes'],

  // owners' reports and invoices
  ['varianceNotes', 'Variance explanations'],
  ['cashPosition', 'Cash position and open cash calls'],
  ['sentOn', 'Sent on', formatDate],
  ['coverNote', 'Cover note'],

  // bank accounts, transfers, claims, petty cash, journals
  ['accountId', 'Account', accountName],
  ['newAccount', 'New account'],
  ['newMinimum', 'New minimum balance', formatMoney],
  ['fromAccount', 'From account', accountName],
  ['toAccount', 'To account', accountName],
  ['amount', 'Amount', formatMoney],
  ['date', 'Date', formatDate],
  ['dueDate', 'Due', formatDate],
  ['purpose', 'Purpose'],
  ['countedCash', 'Cash counted', formatMoney],
  ['countDifference', 'Difference from the book balance'],
  ['vouchers', 'Vouchers'],
  ['debit', 'Debit account'],
  ['credit', 'Credit account'],
  ['description', 'Description'],
  ['why', 'Reason'],

  // cash to Master and the Master's cash account
  ['requestedBy', 'Requested by (Master)'],
  ['crewAdvances', 'For crew advances', formatMoney],
  ['crewDrawing', 'Crew members drawing cash'],
  ['aboveLimitReason', 'Why above the limit'],
  ['shipCash', "For ship's expenses", formatMoney],
  ['port', 'Port'],
  ['portAgent', 'Port agent'],
  ['deliverOn', 'Delivery on board', formatDate],
  ['denominations', 'Notes wanted'],
  ['openingBalance', 'Cash on board before', formatMoney],
  ['advances', 'Crew advances', (lines) => lines.map((line) => `${line.name} ${formatMoney(usdOf(line))}${line.reason ? ` (${line.reason})` : ''}`).join(', ')],
  ['advancesTotal', 'Crew advances in total', formatMoney],
  ['shipExpenses', "Ship's expenses", formatMoney],
  ['expenseNotes', "What the ship's expenses were"],
  ['expectedCash', 'Cash that should be left', formatMoney],
  ['cashLeft', 'Cash counted by the Master', formatMoney],
  ['cashDifference', 'Why the count differs'],
  ['agentFee', "Agent's fee", formatMoney],
  ['agentReference', 'Payment to the agent'],
  ['cashReceived', 'Cash received on board', formatMoney],
  ['signedOn', 'Signed by the Master on', formatDate],
  ['receiptDifference', 'Why the Master received a different amount'],

  // month-end close
  ['deadline', 'Close deadline', formatDate],
  ['instructions', 'Instructions'],
  ['vesselOpenItems', 'Vessel open items'],
  ['payablesOpenItems', 'Payables open items'],
  ['summary', 'Summary for the Finance Director'],

  // how it was paid or received
  ['payFrom', 'Pay from', accountName],
  ['bankFileReference', 'Bank file reference'],
  ['releaseReference', 'Bank release reference'],
  ['amountReceived', 'Amount received', formatMoney],
  ['receivedOn', 'Received on', formatDate],
  ['receivedInto', 'Received into', accountName],
  ['bankReference', 'Bank reference'],
  ['paidOn', 'Paid on', formatDate],
  ['paymentReference', 'Payment reference'],
  ['reference', 'Withdrawal reference'],
  ['payslips', 'Payslips'],
  ['confirmedOn', 'Confirmed by the bank on', formatDate],

  // what was ticked at each step
  ['payeeChecks', 'Checked by Accounts Payable', list],
  ['releaseChecks', 'Checked by Treasury', list],
  ['wageChecks', 'Checked by Payroll', list],
  ['payrollBudgetCheck', 'Checked against the budget', list],
  ['loanCheck', 'Cash above earned wages', list],
  ['reportChecks', 'Checked in the review', list],
  ['invoiceChecks', 'Checked at approval', list],
  ['packChecks', 'Checked by the Vessel Accountant', list],
  ['agentChecks', 'Checked before paying the agent', list],
  ['receiptChecks', 'Checked by the Accounts Assistant', list],
  ['vesselChecks', 'Vessel accounts', list],
  ['payablesChecks', 'Payables', list],
  ['bankChecks', 'Bank reconciliations', list],
];

const FINANCE_WORKFLOWS = new Set([
  'WF-PAY', 'WF-CPAY', 'WF-CASH', 'WF-OWR', 'WF-OINV', 'WF-BKA', 'WF-TRF', 'WF-FBP', 'WF-EXP', 'WF-PCR', 'WF-CTM',
  'WF-MCA', 'WF-JNL', 'WF-MEC',
]);

export function recordFields(record, model) {
  if (!FINANCE_WORKFLOWS.has(record.workflow)) return sharedRecordFields(record, model);
  const known = DETAILS.filter(([name]) => ![undefined, null, ''].includes(record.data[name]));
  return [
    ['Vessel', record.vessel],
    ['From', record.raisedBy && `${record.raisedBy.name} — ${roleLabel(record.raisedBy.role)}`],
    ...known.map(([name, label, format]) => [label, format ? format(record.data[name], model) : record.data[name]]),
  ];
}
