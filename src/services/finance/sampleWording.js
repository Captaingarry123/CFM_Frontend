/** What the sample data writes: titles of new records and the line each step leaves in the history. */
import { beforeDash, formatDate, formatMoney, formatMonth } from '../../components/risk/rules';

const withPeriod = (text, v) => `${text} — ${v.vessel} ${formatMonth(v.period)}`;

export const TITLES = {
  'WF-CASH': (v) => withPeriod('Cash call', v),
  'WF-OWR': (v) => withPeriod("Owners' report", v),
  'WF-OINV': (v) => withPeriod(v.invoiceType, v),
  'WF-BKA': (v) => `${v.changeType} — ${v.newAccount || v.accountName}`,
  'WF-TRF': (v) => `Transfer ${formatMoney(v.amount)} → ${beforeDash(v.toAccountName)}`,
  'WF-FBP': (v) => `${v.packType} — ${v.vessel}`,
  'WF-EXP': (v) => `${v.claimType} — ${v.claimant}`,
  'WF-PCR': (v) => `Petty cash top-up ${formatMoney(v.amount)}`,
  'WF-CPAY': (v) => `Crew payroll ${formatMonth(v.period)} — ${v.vessel} (${v.crewCount} crew)`,
  'WF-CTM': (v) => `Cash to Master ${formatMoney(v.total)} — ${v.vessel}`,
  'WF-MCA': (v) => withPeriod("Master's cash account", v),
  'WF-JNL': (v) => withPeriod(v.journalType, v),
  'WF-MEC': (v) => `Month-end close — ${formatMonth(v.period)}`,
  'WF-VEN': (v) => `New vendor: ${v.vendorName}`,
  'WF-TSK': (v) => v.task,
  'WF-ESC': (v) => v.subject,
  'WF-GFT': (v) => `${v.declarationType} — ${v.party} (${formatMoney(v.value)})`,
};

/** `v` is the submitted form, `d` the whole record. */
export const HISTORY = {
  'payment-bank-file': (v, d) => `Bank file ${v.bankFileReference} prepared — ${formatMoney(d.total)}`,
  'payment-release': (v) => `Released by Treasury — ref ${v.releaseReference}`,
  'payment-release-approval': () => 'Release approved by the Finance Director',

  'wage-sheet': () => 'Wage sheet submitted from the Crewing portal',
  'wage-sheet-check': (v) => `Wage sheet checked${v.differences ? ` — ${v.differences}` : ''}`,
  'payroll-approval': () => 'Payroll approved',
  'wages-release': (v) => `Wages released — ref ${v.bankFileReference}`,
  'wages-paid': (v) => `Crew paid ${formatDate(v.paidOn)} — ${v.payslips}`,

  'cash-call': (v) => `Cash call prepared — ${v.vessel} ${formatMonth(v.period)}, due ${formatDate(v.neededBy)}`,
  'cash-call-approval': () => 'Cash call approved',
  'cash-call-issue': (v, d) => `Issued to ${d.owner} on ${formatDate(v.issuedOn)}`,
  'cash-call-receipt': (v) => `Funds received ${formatMoney(v.amountReceived)} on ${formatDate(v.receivedOn)}`,
  'owner-report': (v) => `Owners' report prepared — ${v.vessel} ${formatMonth(v.period)}`,
  'owner-report-review': () => 'Reviewed',
  'owner-report-send': (v, d) => `Sent to ${d.owner} on ${formatDate(v.sentOn)}`,
  'owner-invoice': (v, d) => `${v.invoiceType} ${formatMoney(v.amount)} raised to ${d.owner}`,
  'owner-invoice-approval': (v, d) => `Approved and sent to ${d.owner}`,
  'owner-invoice-receipt': (v) => `Paid by owner ${formatDate(v.receivedOn)} — ${v.bankReference}`,
  'budget-pack': (v) => `${v.packType} prepared — Technical ref ${v.technicalReference}`,
  'budget-pack-check': () => 'Vessel figures checked',
  'budget-pack-send': (v, d) => `Sent to ${d.owner} ${formatDate(v.sentOn)}`,

  'bank-account-change': (v) => `${v.changeType} requested — ${v.why}`,
  'bank-account-review': () => 'Reviewed — first signature',
  'bank-account-approval': () => 'Approved — second signature',
  'bank-account-confirmation': (v) => `Bank confirmed ${formatDate(v.confirmedOn)}`,
  transfer: (v, d) => `Transfer requested ${formatMoney(v.amount)} from ${d.fromAccountName} to ${d.toAccountName}`,
  'transfer-approval': () => 'Transfer approved',
  'transfer-second-approval': () => 'Transfer approved by the Finance Director',
  'expense-claim': (v) => `Claim registered ${formatMoney(v.amount)} — ${v.description}`,
  'expense-approval': () => 'Claim approved',
  'expense-payment': (v) => `Paid ${formatDate(v.paidOn)} — ${v.paymentReference}`,
  'petty-cash': (v) => `Top-up requested ${formatMoney(v.amount)} (counted ${formatMoney(v.countedCash)})`,
  'petty-cash-approval': () => 'Approved',
  'petty-cash-release': (v) => `Cash released — ${v.reference}`,

  'cash-to-master': (v, d) => `${v.requestedBy} asked for ${formatMoney(d.total)}, delivery ${formatDate(v.deliverOn)} at ${v.port}`,
  'cash-to-master-approval': () => 'Approved',
  'cash-to-master-second-approval': () => 'Approved by the Finance Director',
  'cash-to-master-payment': (v, d) => `${d.portAgent} paid ${formatDate(v.paidOn)} — ${v.agentReference}`,
  'cash-to-master-receipt': (v) =>
    `Master signed for ${formatMoney(v.cashReceived)} on ${formatDate(v.signedOn)}${v.receiptDifference ? ` — ${v.receiptDifference}` : ''}`,
  'master-account': (v, d) => `Cash account entered — advances ${formatMoney(d.advancesTotal)}, counted ${formatMoney(v.cashLeft)}`,
  'master-account-approval': () => 'Cash account approved',

  journal: (v) => `Journal raised ${formatMoney(v.amount)}: Dr ${v.debit} / Cr ${v.credit}`,
  'journal-approval': () => 'Approved & posted',
  'month-end': (v) => `Month-end opened for ${formatMonth(v.period)}, deadline ${formatDate(v.deadline)}`,
  'month-end-vessels': () => 'Vessel accounts done',
  'month-end-payables': () => 'Payables cut-off done',
  'month-end-banks': () => 'Bank reconciliations done',
  'month-end-close': (v) => `Period closed — ${v.summary}`,
  'month-end-sign-off': () => 'Month signed off',

  'gift-declaration': (v) => `Declared: ${v.declarationType} from ${v.party}, ${formatMoney(v.value)} — ${v.description}`,
  'vendor-request': (v) => `New vendor requested: ${v.vendorName} (${v.categories.join(', ')})`,
  task: (v, d) => `Task assigned to ${d.assignedName}, due ${formatDate(v.dueDate)}`,
  'task-acknowledge': (v) => `Acknowledged${v.acknowledgement ? `: ${v.acknowledgement}` : ''}`,
  'task-close': (v) => `Closed out: ${v.workDone}`,
  'task-verify': () => 'Verified & closed',
  escalation: (v, d) => `Escalated to ${d.assignedName}: ${v.why}`,
  'escalation-acknowledge': (v) => `Acknowledged${v.acknowledgement ? `: ${v.acknowledgement}` : ''}`,
  'escalation-resolve': (v) => `Resolved — ${v.decision}: ${v.resolution}`,
  'escalation-confirm': () => 'Verified & closed',
};
