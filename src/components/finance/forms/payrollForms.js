/**
 * Crew payroll. The wage sheet is prepared and approved in the Crewing portal;
 * here it is checked, approved, funded and confirmed as paid.
 */
import { dayFromToday, formatMoney } from '../../risk/rules';
import { readOnly, reason } from '../../risk/forms/options';
import { shortageOf } from '../rules';
import {
  accountOptions, checklist, choice, date, decide, decisionReason, document, longText, optional, returnReason,
  shown, shownDate, shownMoney, text, vesselAndPeriod,
} from './fields';

const netPayable = shownMoney('Net payable', 'netPay');
const crew = shown('Crew', 'crewCount');
const payDate = shownDate('Pay date', 'payDate');

/** One dollar is left for rounding. */
const totalsAgree = ({ grossPay, deductions, netPay }) => Math.abs(grossPay - deductions - netPay) <= 1;

const payrollForms = {
  'wage-sheet-check': {
    title: 'Check Wage Sheet',
    icon: 'fa-users-line',
    lead: 'Wage sheet from Crewing. Check it against contracts / CBA, hours records and allotment instructions.',
    sections: [
      {
        title: 'Wage sheet',
        fields: [
          vesselAndPeriod,
          crew,
          readOnly('Gross (basic + OT + leave)', ({ record: { data } }) =>
            `${formatMoney(data.grossPay)} (basic ${formatMoney(data.basicWages)}, OT ${formatMoney(data.overtime)}, leave ${formatMoney(data.leavePay)})`
          ),
          shownMoney('Deductions', 'deductions'),
          netPayable,
          readOnly("Of which allotments / master's cash", ({ record: { data } }) =>
            `${formatMoney(data.allotments)} allotments · ${formatMoney(data.masterCash)} master's cash`
          ),
          payDate,
          shown('Approved in Crewing by', 'approvedInCrewing'),
          shown('Crewing notes', 'crewingNotes'),
        ],
      },
      {
        title: 'Payroll check',
        fields: [
          checklist('wageChecks', [
            'Wage scales agree with contracts / CBA',
            'Overtime agrees with the hours records',
            'Allotment accounts unchanged — or changes verified by Compliance',
            'Totals agree (gross − deductions = net)',
          ]),
          longText('differences', 'Differences found', optional),
          reason('Reason (return to Crewing)', 'return'),
        ],
      },
    ],
    validate: (values, { record }) =>
      totalsAgree(record.data) ? '' : 'Totals do not agree — return the wage sheet to Crewing',
    actions: decide({ returnTo: 'Crewing', label: 'Send to Financial Controller' }),
  },

  'payroll-approval': {
    title: 'Approve Crew Payroll',
    icon: 'fa-stamp',
    sections: [
      { title: 'Payroll', fields: [vesselAndPeriod, crew, netPayable, shown('Payroll check', 'differences')] },
      {
        title: 'Decision',
        fields: [checklist('payrollBudgetCheck', ['Within the crew wages budget, or variance explained']), decisionReason],
      },
    ],
    actions: decide({ returnTo: 'Payroll', reject: true, label: 'Approve payroll' }),
  },

  'wages-release': {
    title: 'Fund & Release Wages',
    icon: 'fa-vault',
    lead: 'Pay wages and allotments from the vessel account (owner funds).',
    initial: ({ model, record }) => ({ payFrom: model.vesselAccount(record.vessel)?.id }),
    sections: [
      { title: 'Payroll', fields: [vesselAndPeriod, netPayable, payDate] },
      {
        title: 'Release',
        fields: [
          choice('payFrom', 'Pay from', accountOptions),
          text('bankFileReference', 'Allotment / wage bank file reference'),
          document('Bank file'),
          returnReason,
        ],
      },
    ],
    validate: ({ payFrom }, { model, record }) =>
      shortageOf(model.findAccount(payFrom), record.data.netPay, 'call cash from the owner or transfer funds first'),
    actions: decide({ returnTo: 'Financial Controller', label: 'Release wages' }),
  },

  'wages-paid': {
    title: 'Confirm Crew Paid',
    icon: 'fa-file-circle-check',
    initial: () => ({ paidOn: dayFromToday() }),
    sections: [
      { title: 'Payroll', fields: [vesselAndPeriod, shown('Released', 'bankFileReference')] },
      {
        title: 'Confirmation',
        fields: [
          date('paidOn', 'Paid on'),
          choice('payslips', 'Payslips', ['Sent to every crew member', 'Sent to the Master for distribution']),
          document('Bank confirmation'),
        ],
      },
    ],
    actions: decide({ label: 'Close' }),
  },
};

export default payrollForms;
