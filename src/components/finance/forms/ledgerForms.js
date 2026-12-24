/** Journals, and the month-end close that goes from team to team. */
import { dayFromToday } from '../../risk/rules';
import { readOnly } from '../../risk/forms/options';
import { periodAt } from '../rules';
import {
  amount, checklist, choice, date, decide, decisionReason, document, longText, optional, periodOptions,
  returnReason, shown, shownMoney, shownPeriod, text, vesselAndPeriod, vesselOptions,
} from './fields';

const instructions = shown('Instructions', 'instructions');

const ledgerForms = {
  journal: {
    title: 'Raise Journal / Accrual',
    icon: 'fa-book',
    workflow: 'WF-JNL',
    route: 'Financial Controller approves & posts',
    keepsReference: true,
    sections: [
      {
        title: 'Journal',
        fields: [
          choice('journalType', 'Type', [
            'Accrual — goods received not invoiced',
            'Accrual — crew wages',
            'Prepayment — insurance',
            'Reclassification',
            'Correction',
          ]),
          choice('vessel', 'Vessel', vesselOptions),
          choice('period', 'Period', periodOptions),
          amount('amount', 'Amount USD'),
          text('debit', 'Debit account'),
          text('credit', 'Credit account'),
          longText('why', 'Reason'),
          document('Workings', optional),
        ],
      },
    ],
  },

  'journal-approval': {
    title: 'Approve Journal',
    icon: 'fa-stamp',
    sections: [
      {
        title: 'Journal',
        fields: [
          shown('Type', 'journalType'),
          vesselAndPeriod,
          shownMoney('Amount', 'amount'),
          readOnly('Debit / credit', ({ record: { data } }) => `Dr ${data.debit} / Cr ${data.credit}`),
          shown('Reason', 'why'),
        ],
      },
      { title: 'Decision', fields: [decisionReason] },
    ],
    actions: decide({ returnTo: 'Vessel Accountant', reject: true, label: 'Approve & post' }),
  },

  /* ---------- month-end close ---------- */
  'month-end': {
    title: 'Open Month-End Close',
    icon: 'fa-calendar-check',
    workflow: 'WF-MEC',
    route: 'Vessel accounts → Payables → Treasury → Controller → Director',
    initial: () => ({ period: periodAt(-1), deadline: dayFromToday(5) }),
    sections: [
      {
        title: 'Period',
        fields: [
          choice('period', 'Period', periodOptions),
          date('deadline', 'Close deadline'),
          longText('instructions', 'Instructions to the team'),
        ],
      },
    ],
  },

  'month-end-vessels': {
    title: 'Vessel Accruals & Reconciliations',
    icon: 'fa-ship',
    sections: [
      { title: 'Period', fields: [shownPeriod, instructions] },
      {
        title: 'Vessel accounts',
        fields: [
          checklist('vesselChecks', [
            'Accruals posted (goods received not invoiced, crew wages)',
            'Vessel accounts reconciled to bank',
            "Owners' cash calls recorded",
          ]),
          longText('vesselOpenItems', 'Open items', optional),
          document('Reconciliations'),
        ],
      },
    ],
    actions: decide({ label: 'Done' }),
  },

  'month-end-payables': {
    title: 'Payables Cut-off',
    icon: 'fa-file-invoice',
    sections: [
      { title: 'Period', fields: [shownPeriod] },
      {
        title: 'Payables',
        fields: [
          checklist('payablesChecks', [
            'All released invoices posted',
            'Vendor statements reconciled',
            'Unpaid invoices listed',
          ]),
          longText('payablesOpenItems', 'Open items', optional),
          returnReason,
        ],
      },
    ],
    actions: decide({ returnTo: 'Vessel Accountant', label: 'Done' }),
  },

  'month-end-banks': {
    title: 'Bank Reconciliations',
    icon: 'fa-building-columns',
    sections: [
      { title: 'Period', fields: [shownPeriod, readOnly('Accounts', ({ model }) => `${model.openAccounts.length} accounts`)] },
      {
        title: 'Treasury',
        fields: [
          checklist('bankChecks', ['Every account reconciled to the bank statement', 'Unreconciled items explained']),
          document('Reconciliations'),
          returnReason,
        ],
      },
    ],
    actions: decide({ returnTo: 'Accounts Payable', label: 'Done' }),
  },

  'month-end-close': {
    title: 'Review & Close Period',
    icon: 'fa-lock',
    sections: [
      {
        title: 'Period',
        fields: [
          shownPeriod,
          shown('Vessel open items', 'vesselOpenItems'),
          shown('Payables open items', 'payablesOpenItems'),
        ],
      },
      {
        title: 'Close',
        fields: [
          document('Management accounts'),
          longText('summary', 'Summary for the Finance Director'),
          returnReason,
        ],
      },
    ],
    actions: decide({ returnTo: 'Treasury', label: 'Close period' }),
  },

  'month-end-sign-off': {
    title: 'Sign Off Month',
    icon: 'fa-signature',
    sections: [
      { title: 'Period', fields: [shownPeriod, shown('Summary', 'summary')] },
      { title: 'Decision', fields: [returnReason] },
    ],
    actions: decide({ returnTo: 'Financial Controller', label: 'Sign off' }),
  },
};

export default ledgerForms;
