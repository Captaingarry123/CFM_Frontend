/**
 * Crew payroll. The wage sheet is prepared and approved in the Crewing portal;
 * here it is checked, approved, funded and confirmed as paid.
 */
import React from 'react';
import { dayFromToday, formatMoney } from '../../risk/rules';
import { readOnly, reason } from '../../risk/forms/options';
import { peopleWith } from '../../payroll/wageSheets';
import { Notice } from '../../risk/parts';
import CrewAdvances from '../CrewAdvances';
import { cashDifference } from '../crewCash';
import { isSameAmount, shortageOf, wagesByBank } from '../rules';
import {
  accountOptions, checklist, choice, date, decide, decisionReason, document, longText, optional, returnReason,
  shown, shownDate, shownMoney, text, vesselAndPeriod,
} from './fields';

const netPayable = shownMoney('Net payable', 'netPay');
const crew = shown('Crew', 'crewCount');
const payDate = shownDate('Pay date', 'payDate');

/** One dollar is left for rounding. */
const totalsAgree = ({ grossPay, deductions, netPay }) => isSameAmount(grossPay - deductions, netPay);

const drawnOnBoard = shownMoney('Of which cash drawn on board', 'masterCash');
const payByBank = readOnly('To pay by bank', ({ record }) => formatMoney(wagesByBank(record.data)));
/** Cash above somebody's own wages is a loan. The bank payment of the others stays whole. */
const loans = readOnly('Cash above earned wages (new loan)', ({ record }) => peopleWith(record.data.crew, 'carriedOver') || 'None');
const loansDeducted = readOnly('Earlier loans, taken out of this pay', ({ record }) => peopleWith(record.data.crew, 'loanDeducted') || 'None');
/** After the final pay there are no wages left to take a loan from. */
const loansUnpaid = {
  type: 'content',
  name: 'loansUnpaid',
  label: 'Loans at sign-off',
  when: ({ record }) => record.data.loanUnpaid > 0,
  render: ({ record }) => (
    <Notice tone="warning">
      {`Signs off and still owes: ${peopleWith(record.data.crew, 'loanUnpaid')}. The final pay does not cover it, so decide how it is recovered.`}
    </Notice>
  ),
};
const cashAccountOf = ({ model, record }) => model.approvedCashAccount(record.vessel, record.data.period);

const GROSS_PARTS = [['basicWages', 'basic'], ['allowances', 'allowances'], ['overtime', 'OT'], ['leavePay', 'leave']];
const grossParts = (data) =>
  GROSS_PARTS.filter(([name]) => data[name]).map(([name, label]) => `${label} ${formatMoney(data[name])}`).join(', ');

/** The wage sheet from Crewing and the signed list from the Master must say the same. */
function wageSheetProblem(values, context) {
  const { data } = context.record;
  if (!totalsAgree(data)) return 'Totals do not agree — return the wage sheet to Crewing';
  const account = cashAccountOf(context);
  const person = account && data.crew && cashDifference(data.crew, account.data.advances);
  if (person) {
    return `${person.name}: the wage sheet has ${formatMoney(person.onSheet)} cash drawn on board, the Master's signed list has ${formatMoney(person.onList)} — return the wage sheet to Crewing`;
  }
  if (account && !isSameAmount(account.data.advancesTotal, data.masterCash || 0)) {
    return `The wage sheet has ${formatMoney(data.masterCash || 0)} cash drawn on board, the Master's signed list has ${formatMoney(account.data.advancesTotal)} — return the wage sheet to Crewing`;
  }
  return '';
}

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
            `${formatMoney(data.grossPay)} (${grossParts(data)})`
          ),
          shownMoney('Deductions', 'deductions'),
          netPayable,
          shownMoney('Of which allotments', 'allotments'),
          drawnOnBoard,
          loans,
          loansDeducted,
          payByBank,
          payDate,
          shown('Approved in Crewing by', 'approvedInCrewing'),
          shown('Crewing notes', 'crewingNotes'),
          loansUnpaid,
        ],
      },
      {
        title: "Cash drawn on board (Master's cash account)",
        fields: [
          {
            type: 'content',
            name: 'crewAdvances',
            label: 'Advances the crew signed for',
            render: (context) => <CrewAdvances account={cashAccountOf(context)} />,
          },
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
            "Cash drawn on board agrees with the Master's signed list",
          ]),
          longText('differences', 'Differences found', optional),
          reason('Reason (return to Crewing)', 'return'),
        ],
      },
    ],
    validate: wageSheetProblem,
    actions: decide({ returnTo: 'Crewing', label: 'Send to Financial Controller' }),
  },

  'payroll-approval': {
    title: 'Approve Crew Payroll',
    icon: 'fa-stamp',
    sections: [
      {
        title: 'Payroll',
        fields: [
          vesselAndPeriod, crew, netPayable, drawnOnBoard, loans, loansDeducted, payByBank, shown('Payroll check', 'differences'),
          loansUnpaid,
        ],
      },
      {
        title: 'Decision',
        fields: [
          checklist('payrollBudgetCheck', ['Within the crew wages budget, or variance explained']),
          {
            ...checklist('loanCheck', ['I approve the cash above earned wages as a loan, to be taken out of the next pay']),
            label: 'Cash above earned wages',
            when: ({ record }) => record.data.carriedOver > 0,
          },
          decisionReason,
        ],
      },
    ],
    actions: decide({ returnTo: 'Payroll', reject: true, label: 'Approve payroll' }),
  },

  'wages-release': {
    title: 'Fund & Release Wages',
    icon: 'fa-vault',
    lead: 'Pay wages and allotments from the vessel account (owner funds). Cash the crew drew on board is already paid and is left out.',
    initial: ({ model, record }) => ({ payFrom: model.vesselAccount(record.vessel)?.id }),
    sections: [
      { title: 'Payroll', fields: [vesselAndPeriod, netPayable, drawnOnBoard, payByBank, payDate] },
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
      shortageOf(model.findAccount(payFrom), wagesByBank(record.data), 'call cash from the owner or transfer funds first'),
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
