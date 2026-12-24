/**
 * Supplier payment runs. Purchasing prepares and approves a run; Finance pays it:
 * Accounts Payable makes the bank file, Treasury releases it as second signatory
 * and, above the company limit, the Finance Director approves the release.
 */
import React from 'react';
import { RecordTable } from '../../risk/parts';
import { textColumn } from '../../risk/recordColumns';
import { readOnly } from '../../risk/forms/options';
import { formatDate, formatMoney } from '../../risk/rules';
import { formatExact, shortageOf, usdBalance } from '../rules';
import { checklist, decide, decisionReason, document, returnReason, shown, text } from './fields';

const INVOICE_COLUMNS = [
  { key: 'recordId', label: 'Ref' },
  { key: 'vendor', label: 'Vendor' },
  { key: 'invoice', label: 'Invoice' },
  textColumn('due', 'Due', (line) => formatDate(line.due)),
  textColumn('amount', 'Amount', (line) => formatExact(line.amount), { align: 'right' }),
];

const invoices = {
  type: 'content',
  name: 'invoices',
  label: 'Invoices',
  render: ({ record }) => (
    <RecordTable title={`Invoices ${record.id}`} rows={record.data.lines} rowKey={(line) => line.recordId} columns={INVOICE_COLUMNS} />
  ),
};
const total = readOnly('Total', ({ record }) => formatExact(record.data.total));
const dateAndBank = readOnly(
  'Value date / bank',
  ({ model, record }) => `${formatDate(record.data.valueDate)} · ${model.accountName(record.data.payFrom)}`
);
const balance = readOnly('Balance in paying account', ({ model, record }) => {
  const account = model.findAccount(record.data.payFrom);
  if (!account) return '—';
  const enough = usdBalance(account) >= record.data.total;
  return `${formatMoney(usdBalance(account))} in ${account.name}${enough ? '' : ' — NOT ENOUGH'}`;
});

const isFunded = (values, { model, record }) =>
  shortageOf(model.findAccount(record.data.payFrom), record.data.total, 'transfer funds first');

/** The server works this out: a vendor's new bank details must be verified before they are paid. */
const waitingVendors = (record) => record.vendorsWithOpenBankChange || [];

const paymentForms = {
  'payment-bank-file': {
    title: 'Prepare Bank File & Check Payees',
    icon: 'fa-file-export',
    lead: 'Accounts Payable: payees must match the vendor master. A vendor whose bank-detail change is still waiting for Compliance cannot be paid.',
    sections: [
      {
        title: 'Run',
        fields: [
          invoices,
          total,
          dateAndBank,
          readOnly('Bank-detail changes waiting for Compliance', ({ record }) =>
            waitingVendors(record).length ? `BLOCKED: ${waitingVendors(record).join(', ')}` : 'None'
          ),
        ],
      },
      {
        title: 'Accounts Payable',
        fields: [
          checklist('payeeChecks', [
            'Payee names and accounts match the vendor master',
            'No duplicate payment (same vendor, invoice number, amount)',
            'Withholding tax / bank charges set correctly',
          ]),
          text('bankFileReference', 'Bank file reference', { placeholder: 'e.g. DBS-IDEAL-20261224-01' }),
          document('Bank file (upload)'),
          returnReason,
        ],
      },
    ],
    validate: (values, { record }) =>
      waitingVendors(record).length
        ? `Payment blocked — bank-detail change for ${waitingVendors(record).join(', ')} is waiting for Compliance verification`
        : '',
    actions: decide({ returnTo: 'Invoice Controller', label: 'Send to Treasury' }),
  },

  'payment-release': {
    title: 'Release Payment (Treasury)',
    icon: 'fa-vault',
    lead: 'Second signatory. Funds must be available in the paying account.',
    sections: [
      { title: 'Run', fields: [invoices, total, dateAndBank, balance, shown('Bank file', 'bankFileReference')] },
      {
        title: 'Release',
        fields: [
          checklist('releaseChecks', [
            'Funds available in the paying account',
            'Bank file agrees to the approved run (count and total)',
            'No payee is suspended, blacklisted or sanctioned',
          ]),
          text('releaseReference', 'Bank release reference'),
          decisionReason,
        ],
      },
    ],
    validate: isFunded,
    actions: decide({ returnTo: 'Accounts Payable', reject: true, label: 'Release payment' }),
  },

  'payment-release-approval': {
    title: 'Approve Release (Finance Director)',
    icon: 'fa-stamp',
    sections: [
      { title: 'Run', fields: [invoices, total, shown('Treasury release', 'releaseReference'), balance] },
      { title: 'Decision', fields: [decisionReason] },
    ],
    // The balance can change between the release by Treasury and this approval.
    validate: isFunded,
    actions: decide({ returnTo: 'Treasury', reject: true, label: 'Approve release' }),
  },
};

export default paymentForms;
