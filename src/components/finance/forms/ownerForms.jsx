/**
 * Work for the shipowners: cash calls, monthly reports, invoices and budget packs.
 */
import React from 'react';
import { Note } from '../../risk/parts';
import { dayFromToday, formatMoney } from '../../risk/rules';
import { readOnly, reason } from '../../risk/forms/options';
import { CASH_CALL_PARTS, isCashCallCovered, periodAt, totalOf, usdBalance } from '../rules';
import BudgetLines from '../BudgetLines';
import {
  accountOptions, amount, calculation, checklist, choice, date, decide, decisionReason, document, longText,
  optional, periodOptions, returnReason, shown, shownDate, shownMoney, text, vesselAndOwner, vesselAndPeriod, vesselOptions,
} from './fields';

const cashCall = [vesselAndOwner, shownMoney('Total', 'total'), shownDate('Needed by', 'neededBy')];
const vesselAndPack = readOnly('Vessel / type', ({ record }) => `${record.vessel} · ${record.data.packType}`);
const nextYear = () => new Date().getFullYear() + 1;

function cashNeeds({ model }, values) {
  const account = model.vesselAccount(values.vessel);
  const openOrders = model.findVessel(values.vessel)?.openOrders;
  return [
    ['Open POs for this vessel', openOrders === undefined ? '—' : formatMoney(openOrders)],
    ['Vessel account balance', account ? formatMoney(usdBalance(account)) : '—'],
    ['Cash call total', formatMoney(totalOf(values, CASH_CALL_PARTS))],
  ];
}

const ownerForms = {
  /* ---------- cash calls ---------- */
  'cash-call': {
    title: 'Prepare Cash Call',
    icon: 'fa-hand-holding-dollar',
    workflow: 'WF-CASH',
    route: "Financial Controller approves → Owners' Accounts issues → Treasury confirms receipt",
    lead: 'What the vessel needs next month, so the owner can fund the vessel account in time.',
    keepsReference: true,
    initial: ({ model }) => ({
      neededBy: dayFromToday(20),
      period: periodAt(1),
      managementFee: model.myFleet[0]?.managementFee,
    }),
    sections: [
      {
        title: 'Vessel',
        fields: [
          choice('vessel', 'Vessel', vesselOptions),
          choice('period', 'Period', periodOptions),
          date('neededBy', 'Funds needed by'),
        ],
      },
      {
        title: 'Amounts (USD)',
        fields: [
          amount('crewWages', 'Crew wages & allotments'),
          amount('technical', 'Technical — spares, repairs, services (open POs)'),
          amount('stores', 'Stores, lubricants, provisions'),
          amount('insurance', 'Insurance', optional),
          amount('managementFee', 'Management fee', optional),
          amount('other', 'Other', optional),
          calculation('Total', cashNeeds),
          longText('basis', 'Basis (budget, open POs, payroll)'),
          document('Workings', optional),
        ],
      },
    ],
    validate: (values) => (totalOf(values, CASH_CALL_PARTS) > 0 ? '' : 'The cash call has no amount yet'),
  },

  'cash-call-approval': {
    title: 'Approve Cash Call',
    icon: 'fa-stamp',
    sections: [
      { title: 'Cash call', fields: [...cashCall, shown('Basis', 'basis')] },
      { title: 'Decision', fields: [decisionReason] },
    ],
    actions: decide({ returnTo: 'Vessel Accountant', reject: true, label: 'Approve' }),
  },

  'cash-call-issue': {
    title: 'Issue Cash Call & Chase',
    icon: 'fa-envelope',
    sections: [
      { title: 'Cash call', fields: cashCall },
      {
        title: 'Issue',
        fields: [
          date('issuedOn', 'Issued to owner on'),
          text('sentTo', 'Sent to', { placeholder: 'Owner finance contact' }),
          document('Cash call letter'),
          longText('chaseNotes', 'Chase notes', optional),
          returnReason,
        ],
      },
    ],
    actions: decide({ returnTo: 'Financial Controller', label: 'Issued — wait for funds' }),
  },

  'cash-call-receipt': {
    title: 'Confirm Funds Received',
    icon: 'fa-sack-dollar',
    initial: ({ model, record }) => ({
      receivedOn: dayFromToday(),
      amountReceived: record.data.total,
      receivedInto: model.vesselAccount(record.vessel)?.id,
    }),
    sections: [
      { title: 'Cash call', fields: cashCall },
      {
        title: 'Receipt',
        fields: [
          amount('amountReceived', 'Amount received USD'),
          date('receivedOn', 'Received on'),
          choice('receivedInto', 'Into account', accountOptions),
          text('bankReference', 'Bank reference'),
          reason('Reason (return to chase again)', 'return'),
        ],
      },
    ],
    validate: ({ amountReceived }, { record }) =>
      isCashCallCovered(amountReceived, record.data.total)
        ? ''
        : 'Less than the cash call — use "Short — back to Owners\' Accounts" to keep chasing',
    actions: [
      { id: 'return', label: "Short — back to Owners' Accounts" },
      { id: 'submit', label: 'Confirm received', primary: true },
    ],
  },

  /* ---------- owners' monthly report ---------- */
  'owner-report': {
    title: "Prepare Owners' Monthly Report",
    icon: 'fa-file-invoice',
    workflow: 'WF-OWR',
    route: 'Financial Controller reviews → Finance Director sends',
    keepsReference: true,
    initial: () => ({ period: periodAt(-1) }),
    sections: [
      {
        title: 'Report',
        fields: [
          choice('vessel', 'Vessel', vesselOptions),
          choice('period', 'Period', periodOptions),
          {
            type: 'content',
            name: 'budget',
            label: 'Budget vs actual (Technical budget, live)',
            render: (context, { vessel }) => (vessel ? <BudgetLines vessel={vessel} /> : <Note>Select a vessel</Note>),
          },
          longText('varianceNotes', 'Variance explanations (agreed with Technical)'),
          longText('cashPosition', 'Cash position and open cash calls'),
          document('Report pack'),
        ],
      },
    ],
  },

  'owner-report-review': {
    title: "Review Owners' Report",
    icon: 'fa-magnifying-glass',
    sections: [
      {
        title: 'Report',
        fields: [vesselAndPeriod, shown('Variance explanations', 'varianceNotes'), shown('Cash', 'cashPosition')],
      },
      {
        title: 'Review',
        fields: [checklist('reportChecks', ['Actuals agree to the ledger', 'Variances explained with Technical']), returnReason],
      },
    ],
    actions: decide({ returnTo: 'Vessel Accountant', label: 'Reviewed' }),
  },

  'owner-report-send': {
    title: 'Approve & Send to Owner',
    icon: 'fa-paper-plane',
    initial: () => ({ sentOn: dayFromToday() }),
    sections: [
      { title: 'Report', fields: [vesselAndPeriod, shown('Owner', 'owner'), shown('Variance explanations', 'varianceNotes')] },
      { title: 'Send', fields: [date('sentOn', 'Sent on'), longText('coverNote', 'Cover note to owner'), returnReason] },
    ],
    actions: decide({ returnTo: 'Financial Controller', label: 'Approve & send' }),
  },

  /* ---------- owner invoices ---------- */
  'owner-invoice': {
    title: 'Raise Owner Invoice',
    icon: 'fa-file-invoice-dollar',
    workflow: 'WF-OINV',
    route: 'Financial Controller approves → sent → Treasury confirms payment',
    keepsReference: true,
    initial: ({ model }) => ({
      dueDate: dayFromToday(30),
      invoiceType: 'Management fee',
      amount: model.fleet[0]?.managementFee,
      period: periodAt(0),
    }),
    sections: [
      {
        title: 'Invoice',
        fields: [
          choice('vessel', 'Vessel', vesselOptions),
          choice('invoiceType', 'Type', [
            'Management fee',
            'Crew handling fee',
            'Recharge — travel / agency',
            'Recharge — superintendent attendance',
            'Recharge — other',
          ]),
          choice('period', 'Period', periodOptions),
          amount('amount', 'Amount USD'),
          date('dueDate', 'Due date'),
          longText('description', 'Description'),
          document('Supporting documents', optional),
        ],
      },
    ],
  },

  'owner-invoice-approval': {
    title: 'Approve Owner Invoice',
    icon: 'fa-stamp',
    sections: [
      {
        title: 'Invoice',
        fields: [
          vesselAndOwner,
          shown('Type', 'invoiceType'),
          shownMoney('Amount', 'amount'),
          shownDate('Due', 'dueDate'),
          shown('Description', 'description'),
        ],
      },
      {
        title: 'Decision',
        fields: [checklist('invoiceChecks', ['Agrees to the management agreement / recharge evidence']), decisionReason],
      },
    ],
    actions: decide({ returnTo: "Owners' Accounts", reject: true, label: 'Approve & send' }),
  },

  'owner-invoice-receipt': {
    title: 'Confirm Owner Payment',
    icon: 'fa-sack-dollar',
    initial: () => ({ receivedOn: dayFromToday() }),
    sections: [
      { title: 'Invoice', fields: [vesselAndOwner, shownMoney('Amount', 'amount'), shownDate('Due', 'dueDate')] },
      {
        title: 'Receipt',
        fields: [
          date('receivedOn', 'Received on'),
          choice('receivedInto', 'Into account', accountOptions),
          text('bankReference', 'Bank reference'),
        ],
      },
    ],
    actions: decide({ label: 'Confirm received' }),
  },

  /* ---------- budget and forecast packs ---------- */
  'budget-pack': {
    title: 'Prepare Budget / Forecast Pack',
    icon: 'fa-chart-pie',
    workflow: 'WF-FBP',
    route: 'Vessel Accountant checks → Finance Director sends to owner',
    lead: "The vessel OPEX budget belongs to Technical — quote the Technical Director's approval. Finance adds crew, insurance and fees and consolidates.",
    keepsReference: true,
    sections: [
      {
        title: 'Pack',
        fields: [
          choice('vessel', 'Vessel', vesselOptions),
          choice('packType', 'Type', () => [`Annual budget FY${nextYear()}`, 'Quarterly reforecast', 'Dry-dock budget']),
          text('technicalReference', 'Technical budget reference (approved by Technical Director)'),
          amount('opex', 'OPEX (Technical) USD'),
          amount('crewCosts', 'Crew costs USD'),
          amount('insurance', 'Insurance USD'),
          amount('managementFee', 'Management fee USD'),
          longText('assumptions', 'Assumptions'),
          document('Budget pack'),
        ],
      },
    ],
  },

  'budget-pack-check': {
    title: 'Check Vessel Figures',
    icon: 'fa-magnifying-glass',
    sections: [
      {
        title: 'Pack',
        fields: [
          vesselAndPack,
          shown('Technical reference', 'technicalReference'),
          shownMoney('Total', 'total'),
          shown('Assumptions', 'assumptions'),
        ],
      },
      {
        title: 'Check',
        fields: [
          checklist('packChecks', ['Agrees to actual run-rate and open commitments', 'Crew costs agree to the crew plan']),
          returnReason,
        ],
      },
    ],
    actions: decide({ returnTo: 'Budget Analyst', label: 'Checked' }),
  },

  'budget-pack-send': {
    title: 'Approve & Send Budget Pack',
    icon: 'fa-paper-plane',
    initial: () => ({ sentOn: dayFromToday() }),
    sections: [
      { title: 'Pack', fields: [vesselAndPack, shown('Owner', 'owner'), shownMoney('Total', 'total')] },
      { title: 'Send', fields: [date('sentOn', 'Sent on'), decisionReason] },
    ],
    // Goes back one step, as in the workflow: the accountant who checked the figures.
    actions: decide({ returnTo: 'Vessel Accountant', reject: true, label: 'Approve & send' }),
  },
};

export default ownerForms;
