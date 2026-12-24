/** Bank accounts, transfers between them, expense claims and petty cash. */
import { dayFromToday, formatMoney } from '../../risk/rules';
import { readOnly } from '../../risk/forms/options';
import { roleLabel } from '../../risk/roles';
import { needsSecondApproval, shortageOf, usdBalance } from '../rules';
import { FINANCE_DIRECTOR, FINANCIAL_CONTROLLER } from '../roles';
import {
  accountOptions, amount, calculation, checklist, choice, date, decide, decisionReason, document, longText, optional,
  returnReason, shown, shownAccount, shownMoney, text, vesselOptions,
} from './fields';

const NEW_ACCOUNT = 'Open new account';
const NEW_MINIMUM = 'Change minimum balance';
const isNewAccount = ({ changeType }) => changeType === NEW_ACCOUNT;

const change = [
  shown('Type', 'changeType'),
  shownAccount('Account', 'accountId'),
  shown('New', 'newAccount'),
];
const newMinimum = readOnly('New minimum', ({ record }) => record.data.newMinimum && formatMoney(record.data.newMinimum));

function accountChangeProblem(values) {
  if (isNewAccount(values)) return values.newAccount ? '' : 'Give the new account name and bank';
  if (!values.accountId) return 'Choose the account to change';
  return values.changeType === NEW_MINIMUM && !values.newMinimum ? 'Give the new minimum balance' : '';
}

const transfer = [
  shownAccount('From', 'fromAccount'),
  shownAccount('To', 'toAccount'),
  shownMoney('Amount', 'amount'),
  shown('Purpose', 'purpose'),
];

function transferPreview({ model }, values) {
  const balanceOf = (id) => (model.findAccount(id) ? formatMoney(usdBalance(model.findAccount(id))) : '—');
  const needsDirector = needsSecondApproval(model.approvalRules, 'fund-transfer', values.amount);
  return [
    ['From balance', balanceOf(values.fromAccount)],
    ['To balance', balanceOf(values.toAccount)],
    ['Approval', [FINANCIAL_CONTROLLER, ...(needsDirector ? [FINANCE_DIRECTOR] : [])].map(roleLabel).join(' + ')],
  ];
}

const hasFunds = ({ fromAccount, amount: wanted }, { model }) =>
  shortageOf(model.findAccount(fromAccount), wanted, 'choose another account or a smaller amount');

const topUpAmount = shownMoney('Amount', 'amount');
const enoughToPay = ({ payFrom }, { model, record }) =>
  shortageOf(model.findAccount(payFrom), record.data.amount, 'transfer funds first');

const treasuryForms = {
  /* ---------- bank accounts ---------- */
  'bank-account-change': {
    title: 'Request Bank Account Change',
    icon: 'fa-building-columns',
    workflow: 'WF-BKA',
    route: 'Financial Controller → Finance Director (two signatures) → bank',
    keepsReference: true,
    sections: [
      {
        title: 'Change',
        fields: [
          choice('changeType', 'Type', [
            NEW_ACCOUNT,
            'Close account',
            'Change signatories',
            'Change online banking users',
            NEW_MINIMUM,
          ]),
          choice('accountId', 'Account (existing)', accountOptions, { ...optional, hint: 'Leave empty for a new account' }),
          text('newAccount', 'New account name / bank (if opening)', optional),
          amount('newMinimum', 'New minimum balance USD (if changing)', optional),
          longText('why', 'Reason'),
          document('Bank forms / board resolution'),
        ],
      },
    ],
    validate: accountChangeProblem,
  },

  'bank-account-review': {
    title: 'Review Bank Account Change',
    icon: 'fa-magnifying-glass',
    sections: [
      { title: 'Change', fields: [...change, newMinimum, shown('Reason', 'why')] },
      { title: 'Review', fields: [decisionReason] },
    ],
    actions: decide({ returnTo: 'Treasury', reject: true, label: 'Sign (1 of 2)' }),
  },

  'bank-account-approval': {
    title: 'Approve Bank Account Change',
    icon: 'fa-stamp',
    sections: [
      // The prototype leaves the new minimum out here, but the second signature is for that figure.
      { title: 'Change', fields: [...change, newMinimum, shown('Reason', 'why')] },
      { title: 'Decision', fields: [decisionReason] },
    ],
    actions: decide({ returnTo: 'Financial Controller', reject: true, label: 'Sign (2 of 2)' }),
  },

  'bank-account-confirmation': {
    title: 'Confirm with Bank',
    icon: 'fa-check',
    initial: () => ({ confirmedOn: dayFromToday() }),
    sections: [
      { title: 'Change', fields: change },
      { title: 'Bank', fields: [date('confirmedOn', 'Bank confirmation date'), document('Bank confirmation')] },
    ],
    actions: decide({ label: 'Update & close' }),
  },

  /* ---------- transfers ---------- */
  transfer: {
    title: 'Request Fund Transfer',
    icon: 'fa-right-left',
    workflow: 'WF-TRF',
    route: 'Financial Controller (+ Finance Director above the company limit)',
    initial: () => ({ valueDate: dayFromToday(1) }),
    sections: [
      {
        title: 'Transfer',
        fields: [
          choice('fromAccount', 'From', accountOptions),
          choice('toAccount', 'To', accountOptions),
          amount('amount', 'Amount USD'),
          date('valueDate', 'Value date'),
          longText('purpose', 'Purpose'),
          calculation('Balances', transferPreview),
        ],
      },
    ],
    validate: (values, context) =>
      values.fromAccount === values.toAccount ? 'From and To must be different' : hasFunds(values, context),
  },

  'transfer-approval': {
    title: 'Approve Transfer',
    icon: 'fa-stamp',
    sections: [
      { title: 'Transfer', fields: transfer },
      { title: 'Decision', fields: [decisionReason] },
    ],
    // The balance can have changed since the transfer was requested.
    validate: (values, { model, record }) => hasFunds(record.data, { model }),
    actions: decide({ returnTo: 'Treasury', reject: true, label: 'Approve' }),
  },

  'transfer-second-approval': {
    title: 'Approve Transfer (above the company limit)',
    icon: 'fa-stamp',
    sections: [
      { title: 'Transfer', fields: transfer },
      { title: 'Decision', fields: [decisionReason] },
    ],
    validate: (values, { model, record }) => hasFunds(record.data, { model }),
    actions: decide({ returnTo: 'Financial Controller', reject: true, label: 'Approve' }),
  },

  /* ---------- expense claims ---------- */
  'expense-claim': {
    title: 'Register Expense Claim',
    icon: 'fa-receipt',
    workflow: 'WF-EXP',
    route: 'Financial Controller approves → Accounts Payable pays',
    keepsReference: true,
    initial: () => ({ date: dayFromToday() }),
    sections: [
      {
        title: 'Claim',
        fields: [
          text('claimant', 'Claimant'),
          choice('department', 'Department', [
            'Crewing (crew travel / medical)',
            'Technical',
            'QHSE',
            'Operations',
            'Purchasing',
            'Finance',
            'Other',
          ]),
          choice('claimType', 'Type', [
            'Crew travel (joining / repatriation)',
            'Crew medical',
            'Staff travel',
            'Port / agency cash',
            'Other',
          ]),
          choice('vessel', 'Vessel (if any)', vesselOptions, optional),
          amount('amount', 'Amount USD'),
          date('date', 'Date'),
          longText('description', 'Description'),
          document('Receipts'),
          checklist('receiptChecks', ['Receipts attached for every item', 'Within the travel / expense policy']),
        ],
      },
    ],
  },

  'expense-approval': {
    title: 'Approve Expense Claim',
    icon: 'fa-stamp',
    sections: [
      {
        title: 'Claim',
        fields: [
          shown('Claimant', 'claimant'),
          shown('Type', 'claimType'),
          shownMoney('Amount', 'amount'),
          shown('Description', 'description'),
        ],
      },
      { title: 'Decision', fields: [decisionReason] },
    ],
    actions: decide({ returnTo: 'Accounts Assistant', reject: true, label: 'Approve' }),
  },

  'expense-payment': {
    title: 'Pay Expense Claim',
    icon: 'fa-money-bill-transfer',
    initial: () => ({ paidOn: dayFromToday() }),
    sections: [
      { title: 'Claim', fields: [shown('Claimant', 'claimant'), shownMoney('Amount', 'amount')] },
      {
        title: 'Payment',
        fields: [
          choice('payFrom', 'Pay from', accountOptions),
          date('paidOn', 'Paid on'),
          text('paymentReference', 'Payment reference'),
          returnReason,
        ],
      },
    ],
    validate: enoughToPay,
    actions: decide({ returnTo: 'Financial Controller', label: 'Paid' }),
  },

  /* ---------- petty cash ---------- */
  'petty-cash': {
    title: 'Request Petty Cash Top-up',
    icon: 'fa-coins',
    workflow: 'WF-PCR',
    route: 'Financial Controller → Treasury',
    keepsReference: true,
    initial: ({ model: { pettyCash } }) => ({
      countedCash: pettyCash.balance,
      amount: Math.max(0, pettyCash.float - pettyCash.balance),
    }),
    sections: [
      {
        title: 'Top-up',
        fields: [
          amount('countedCash', 'Cash on hand now (counted)'),
          amount('amount', 'Top-up amount USD'),
          longText('vouchers', 'Vouchers since last top-up'),
          longText('countDifference', 'If the count differs from the book balance: why', optional),
          document('Vouchers (scan)'),
        ],
      },
    ],
    validate: ({ countedCash, countDifference }, { model: { pettyCash } }) =>
      Math.abs(countedCash - pettyCash.balance) > 1 && !countDifference
        ? `Counted cash (${formatMoney(countedCash)}) differs from the book balance (${formatMoney(pettyCash.balance)}) — explain why; the Financial Controller will see it`
        : '',
  },

  'petty-cash-approval': {
    title: 'Approve Petty Cash Top-up',
    icon: 'fa-stamp',
    sections: [
      {
        title: 'Top-up',
        fields: [
          topUpAmount,
          shownMoney('Cash counted', 'countedCash'),
          shown('Vouchers', 'vouchers'),
          shown('Difference from the book balance', 'countDifference'),
        ],
      },
      { title: 'Decision', fields: [decisionReason] },
    ],
    actions: decide({ returnTo: 'Accounts Assistant', reject: true, label: 'Approve' }),
  },

  'petty-cash-release': {
    title: 'Release Petty Cash',
    icon: 'fa-coins',
    sections: [
      { title: 'Top-up', fields: [topUpAmount] },
      {
        title: 'Release',
        fields: [choice('payFrom', 'From account', accountOptions), text('reference', 'Withdrawal reference')],
      },
    ],
    validate: enoughToPay,
    actions: decide({ label: 'Release' }),
  },
};

export default treasuryForms;
