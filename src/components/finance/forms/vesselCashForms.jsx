/**
 * Cash on board: sending it to the Master, and the account the Master gives of it.
 *
 * WHY two workflows: cash is sent when a vessel needs it, but accounted for every
 * month. The account names each crew member's advance, because that amount is part
 * of their wages and must not be paid again by the bank.
 *
 * TODO(api): vessels have no login of their own yet. Until then the Vessel
 * Accountant enters what the Master sends, with the signed paper as the document.
 */
import React from 'react';
import { dayFromToday, formatMoney, isOpen } from '../../risk/rules';
import { readOnly } from '../../risk/forms/options';
import CrewAdvances from '../CrewAdvances';
import {
  CASH_CURRENCIES, crewCashRule, describeCrewCashRule, describeExcess, earlierAdvances, excessOf, limitPerDelivery,
  usesPortCalls,
} from '../crewCash';
import { cashAccount, isCashOnTheWay, isSameAmount, periodAt, shortageOf, sumOf } from '../rules';
import {
  accountOptions, amount, calculation, checklist, choice, date, decide, decisionReason, document, longText, optional, periodOptions,
  returnReason, shown, shownDate, shownMoney, text, vesselAndPeriod, vesselOptions,
} from './fields';

/** A vessel without a known balance shows "—", not $0. */
const onBoard = (model, vessel) => {
  const balance = model.cashOnBoard(vessel);
  return balance === undefined ? '—' : formatMoney(balance);
};

/* ---------- cash to Master ---------- */

const requested = ({ crewAdvances, shipCash }) => (Number(crewAdvances) || 0) + (Number(shipCash) || 0);
const paidToAgent = ({ agentFee }, record) => Number(record.data.total) + (Number(agentFee) || 0);

/** Asked before the cash is sent, because on board it is too late to refuse it. */
function requestProblem(values, { model }) {
  if (requested(values) <= 0) return 'Enter the amount the Master asks for';
  if (values.deliverOn < dayFromToday()) return 'The delivery date is in the past';
  if (Number(values.crewAdvances) > 0 && !(Number(values.crewDrawing) >= 1)) return 'Enter how many crew members draw cash';
  if (!Number(values.crewAdvances) || values.aboveLimitReason) return '';
  const { amount: limit, per } = limitPerDelivery(crewCashRule(model.approvalRules));
  if (limit === null) return 'Your company has set no limit for cash on board, so every request needs a reason';
  return Number(values.crewAdvances) > values.crewDrawing * limit
    ? `This is more than ${formatMoney(limit)} a ${per} for each crew member — explain why; the Financial Controller will see it`
    : '';
}

const cashNow = ({ model }, { vessel }) => {
  const onTheWay = model.ofWorkflow('WF-CTM').filter((record) => record.vessel === vessel && isCashOnTheWay(record));
  return [
    ['Cash on board now (book)', onBoard(model, vessel)],
    ['Already on the way', formatMoney(sumOf(onTheWay, (record) => record.data.total))],
  ];
};

const request = [
  readOnly('Vessel', ({ record }) => record.vessel),
  shown('Requested by (Master)', 'requestedBy'),
  shownMoney('Amount', 'total'),
  readOnly('Used for', ({ record: { data } }) =>
    `${formatMoney(data.crewAdvances)} crew advances · ${formatMoney(data.shipCash)} ship's expenses`
  ),
  readOnly('For each crew member', ({ model, record: { data } }) => {
    if (!data.crewDrawing) return '—';
    const { amount: limit, per } = limitPerDelivery(crewCashRule(model.approvalRules));
    const each = `${formatMoney(data.crewAdvances / data.crewDrawing)} for ${data.crewDrawing} crew`;
    return limit === null ? each : `${each} (company limit ${formatMoney(limit)} a ${per})`;
  }),
  shown('Why above the limit', 'aboveLimitReason'),
  readOnly('Cash on board now (book)', ({ model, record }) => onBoard(model, record.vessel)),
  readOnly('Port / agent', ({ record: { data } }) => `${data.port} · ${data.portAgent}`),
  shownDate('Delivery on board', 'deliverOn'),
];

/* ---------- the Master's cash account ---------- */

const crewOptions = ({ model }, { vessel }) =>
  model.crewOf(vessel).map(({ id, name, rank }) => ({ value: id, label: `${name} — ${rank}` }));
const asOptions = (list) => () => list.map((item) => ({ value: item, label: item }));
const whenPortCallsCount = ({ model }) => usesPortCalls(crewCashRule(model.approvalRules));

const ADVANCE_COLUMNS = [
  { name: 'crewId', label: 'Crew member', options: crewOptions },
  { name: 'date', label: 'Date', type: 'date' },
  { name: 'amount', label: 'Amount', type: 'number' },
  { name: 'currency', label: 'Currency', options: asOptions(CASH_CURRENCIES), start: 'USD' },
  { name: 'rate', label: 'Rate for 1 USD', type: 'number' },
  { name: 'port', label: 'Port (empty at sea)', type: 'text', when: whenPortCallsCount },
  { name: 'arrivedOn', label: 'Arrived on', type: 'date', when: whenPortCallsCount },
  { name: 'reason', label: 'Reason above the limit', type: 'text' },
];

function monthOnBoard({ model }, values) {
  const opening = model.cashOnBoard(values.vessel);
  if (opening === undefined) return [['Cash on board before (book)', '—']];
  const { advancesTotal, expectedCash } = cashAccount(opening, values);
  return [
    ['Cash on board before (book)', formatMoney(opening)],
    ['Crew advances', formatMoney(advancesTotal)],
    ['Cash that should be left', formatMoney(expectedCash)],
  ];
}

/** What is missing on the first line that is not complete, or ''. */
function advanceProblem(advances, crew, period) {
  const problems = advances.map((line, index) => {
    const row = `Advance ${index + 1}`;
    if (!crew.some(({ id }) => id === line.crewId)) return `${row}: choose a crew member of this vessel`;
    if (!line.date?.startsWith(period)) return `${row}: the date is not in this month`;
    if (!(Number(line.amount) > 0)) return `${row}: enter the amount`;
    if (line.currency !== 'USD' && !(Number(line.rate) > 0)) return `${row}: enter the exchange rate, it must be on the wage account`;
    if (Boolean(line.port?.trim()) !== Boolean(line.arrivedOn)) return `${row}: a port call needs the port and the arrival date`;
    return '';
  });
  return problems.find(Boolean) || '';
}

function cashAccountProblem(values, { model, record }) {
  const { vessel, period, advances, cashLeft, cashDifference } = values;
  const others = model.ofWorkflow('WF-MCA').filter((other) => other.vessel === vessel && other.id !== record?.id);
  const waiting = others.find(isOpen);
  if (waiting) return `${waiting.id} of this vessel is still open. It sets the cash this account starts with, so finish it first.`;
  if (others.some((other) => other.status === 'Closed' && other.data.period === period)) {
    return 'The cash account of this vessel for this month is already approved';
  }
  const crew = model.crewOf(vessel);
  const incomplete = advanceProblem(advances, crew, period);
  if (incomplete) return incomplete;
  const named = advances.map((line) => ({ ...line, name: crew.find(({ id }) => id === line.crewId).name }));
  const unexplained = excessOf(named, crewCashRule(model.approvalRules), earlierAdvances(model.ofWorkflow('WF-MCA'), period, record?.id)).find(({ reason }) => !reason);
  if (unexplained) return `${describeExcess(unexplained)} — give the reason on that line`;

  const opening = model.cashOnBoard(vessel);
  if (opening === undefined) return 'The cash on board of this vessel is not known yet, so this month has no starting balance';
  const { expectedCash } = cashAccount(opening, values);
  if (expectedCash < 0) {
    return 'More cash was used than the book says was on board. Confirm the last cash to Master first, or check the list.';
  }
  if (!isSameAmount(cashLeft, expectedCash) && !cashDifference) {
    return `The Master counted ${formatMoney(cashLeft)}, but ${formatMoney(expectedCash)} should be left — explain why; the Financial Controller will see it`;
  }
  return '';
}

const vesselCashForms = {
  'cash-to-master': {
    title: 'Cash to Master',
    icon: 'fa-ship',
    workflow: 'WF-CTM',
    lead: "The Master's request for cash on board. The port agent delivers it and the Master signs for it.",
    route: 'Financial Controller → Treasury pays the port agent → Master signs',
    keepsReference: true,
    sections: [
      {
        title: 'Request',
        fields: [
          choice('vessel', 'Vessel', vesselOptions),
          text('requestedBy', 'Requested by (name of the Master)'),
          calculation('Cash on board', cashNow),
          amount('crewAdvances', 'For crew advances USD'),
          amount('crewDrawing', 'How many crew members draw cash', optional),
          amount('shipCash', "For ship's expenses USD", optional),
          longText('aboveLimitReason', 'If it is above the company limit for each crew member: why', optional),
          longText('denominations', 'Notes wanted (denominations)', optional),
          document("Master's request"),
        ],
      },
      {
        title: 'Delivery',
        fields: [text('port', 'Port'), text('portAgent', 'Port agent'), date('deliverOn', 'Delivery on board')],
      },
    ],
    validate: requestProblem,
  },

  'cash-to-master-approval': {
    title: 'Approve Cash to Master',
    icon: 'fa-stamp',
    sections: [{ title: 'Request', fields: request }, { title: 'Decision', fields: [decisionReason] }],
    actions: decide({ returnTo: 'Vessel Accountant', reject: true, label: 'Approve' }),
  },

  'cash-to-master-second-approval': {
    title: 'Approve Cash to Master (Finance Director)',
    icon: 'fa-stamp',
    sections: [{ title: 'Request', fields: request }, { title: 'Decision', fields: [decisionReason] }],
    actions: decide({ returnTo: 'Financial Controller', reject: true, label: 'Approve' }),
  },

  'cash-to-master-payment': {
    title: 'Pay the Port Agent',
    icon: 'fa-vault',
    lead: 'Pay from the vessel account (owner funds). The agent hands the cash to the Master.',
    initial: ({ model, record }) => ({ payFrom: model.vesselAccount(record.vessel)?.id, paidOn: dayFromToday() }),
    sections: [
      { title: 'Request', fields: request },
      {
        title: 'Payment',
        fields: [
          choice('payFrom', 'Pay from', accountOptions),
          amount('agentFee', "Agent's fee USD", optional),
          calculation('To pay', ({ record }, values) => [['Cash and fee', formatMoney(paidToAgent(values, record))]]),
          checklist('agentChecks', [
            'Agent is appointed for this port call',
            "Agent's bank details checked by call-back, not from an email",
          ]),
          text('agentReference', 'Bank reference'),
          date('paidOn', 'Paid on'),
          returnReason,
        ],
      },
    ],
    validate: (values, { model, record }) =>
      shortageOf(model.findAccount(values.payFrom), paidToAgent(values, record), 'call cash from the owner or transfer funds first'),
    actions: decide({ returnTo: 'Financial Controller', label: 'Paid' }),
  },

  'cash-to-master-receipt': {
    title: "Confirm the Master's Receipt",
    icon: 'fa-file-signature',
    lead: 'Only with the receipt signed by the Master. The amount is added to the cash on board.',
    initial: ({ record }) => ({ cashReceived: record.data.total, signedOn: dayFromToday() }),
    sections: [
      { title: 'Request', fields: [...request, shown('Payment to the agent', 'agentReference')] },
      {
        title: 'Receipt',
        fields: [
          amount('cashReceived', 'Cash received on board USD'),
          date('signedOn', 'Signed by the Master on'),
          longText('receiptDifference', 'If the Master received a different amount: why', optional),
          document("Master's signed receipt"),
        ],
      },
    ],
    validate: ({ cashReceived, receiptDifference }, { record }) =>
      isSameAmount(cashReceived, record.data.total) || receiptDifference
        ? ''
        : `The agent was paid for ${formatMoney(record.data.total)} — explain the difference`,
    actions: decide({ label: 'Confirm & close' }),
  },

  'master-account': {
    title: "Master's Cash Account",
    icon: 'fa-wallet',
    workflow: 'WF-MCA',
    lead: 'From the papers the Master sends every month: the list signed by the crew, the vouchers and the cash count.',
    route: 'Financial Controller → Payroll checks the advances',
    keepsReference: true,
    initial: () => ({ period: periodAt(0) }),
    sections: [
      {
        title: 'Month',
        fields: [choice('vessel', 'Vessel', vesselOptions), choice('period', 'Period', () => periodOptions().slice(0, 2))],
      },
      {
        title: 'Cash given out',
        fields: [
          readOnly('Company limit for each crew member', ({ model }) => describeCrewCashRule(crewCashRule(model.approvalRules))),
          { name: 'advances', label: 'Advances to the crew, as signed on board', type: 'lines', columns: ADVANCE_COLUMNS, addLabel: 'Add crew member' },
          amount('shipExpenses', "Ship's expenses USD (vouchers)", optional),
          text('expenseNotes', "What the ship's expenses were", optional),
        ],
      },
      {
        title: 'Cash count',
        fields: [
          calculation('This month', monthOnBoard),
          amount('cashLeft', 'Cash counted by the Master USD'),
          longText('cashDifference', 'If the count differs: why', optional),
          document('Signed list, vouchers and cash count'),
        ],
      },
    ],
    validate: cashAccountProblem,
  },

  'master-account-approval': {
    title: "Approve Master's Cash Account",
    icon: 'fa-stamp',
    sections: [
      {
        title: 'Month',
        fields: [
          vesselAndPeriod,
          shownMoney('Cash on board before', 'openingBalance'),
          {
            type: 'content',
            name: 'signedAdvances',
            label: 'Advances to the crew',
            render: ({ record }) => <CrewAdvances account={record} />,
          },
          shownMoney("Ship's expenses", 'shipExpenses'),
          shown("What the ship's expenses were", 'expenseNotes'),
          shownMoney('Cash that should be left', 'expectedCash'),
          shownMoney('Cash counted by the Master', 'cashLeft'),
          shown('Why the count differs', 'cashDifference'),
        ],
      },
      { title: 'Decision', fields: [returnReason] },
    ],
    actions: decide({ returnTo: 'Vessel Accountant', label: 'Approve & close' }),
  },
};

export default vesselCashForms;
