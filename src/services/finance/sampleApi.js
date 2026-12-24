/**
 * Sample version of financeApi, for development only.
 *
 * WHY: the backend has no finance data yet, but the screens and the hand-overs
 * between the nine positions have to be tried out. This file answers the same
 * calls from the fictional data of the approved prototypes and applies their
 * workflow rules. Purchasing data (vendors, orders, budgets) is that of the risk
 * preview, as both prototypes show the same company.
 *
 * It is loaded only by src/portals/finance/preview.jsx, which App.js mounts in
 * development. It is never part of a production build, nothing is saved, and
 * reloading the page starts again.
 */
import financeData from './sampleData.json';
import companyData from '../risk/sampleData.json';
import { HISTORY, TITLES } from './sampleWording';
import { asOfToday, createSampleWorkflows, fileNames, now, SHARED_RETURN_TO } from '../sample/sampleWorkflows';
import workflowCatalogue from '../../components/risk/workflowCatalogue.json';
import { roleLabel } from '../../components/risk/roles';
import { dayFromToday, formatLimit, isOpen, isOverdue, isPast, isSamePerson, isWaitingOn, positionOfStep } from '../../components/risk/rules';
import { isFormFor } from '../../components/finance/forms';
import {
  FINANCE_DIRECTOR, FINANCIAL_CONTROLLER, VESSEL_ACCOUNTANT, ACCOUNTS_PAYABLE, TREASURY, CREW_PAYROLL, OWNERS_ACCOUNTS,
  BUDGET_ANALYST, ACCOUNTS_ASSISTANT,
} from '../../components/finance/roles';
import {
  BUDGET_PARTS, CASH_CALL_PARTS, cashAccount, findLimit, isBelowMinimum, isCashCallDue, isCashToMasterDue, isInvoiceDue,
  isOpenAccount, isPaymentAtFinance, isWagesDue, needsSecondApproval, STEP, sumOf, totalOf, wagesByBank,
} from '../../components/finance/rules';

const HOUR = 36e5;
const workflows = Object.fromEntries(workflowCatalogue.map((workflow) => [workflow.id, workflow]));

/* ---------- workflow rules of the prototypes ---------- */

/** Where a returned record goes, when that is not simply the previous step. */
const RETURN_TO = {
  ...SHARED_RETURN_TO,
  'WF-PAY': { 3: 0 },
  'WF-OINV': { 2: 0 },
  'WF-BKA': { 3: 0 },
  'WF-CTM': { 3: 1 },
};

const PREFIXES = { 'WF-CPAY': 'CPY', 'WF-CASH': 'CCL', 'WF-OINV': 'OIN' };

function skipReason(state, { workflow, data }, step) {
  const { approvalRules } = state;
  const isEnough = (id, amount) => !needsSecondApproval(approvalRules, id, amount);
  const orLess = (id) => `${formatLimit(findLimit(approvalRules, id))} or less`;
  if (workflow === 'WF-PAY' && step === STEP.paymentAtDirector && isEnough('payment-release', data.total)) {
    return `Run is ${orLess('payment-release')} — Treasury release is enough`;
  }
  if (workflow === 'WF-TRF' && step === 2 && isEnough('fund-transfer', data.amount)) {
    return `${orLess('fund-transfer')} — Financial Controller approval is enough`;
  }
  if (workflow === 'WF-CTM' && step === STEP.cashToMasterDirector && isEnough('cash-to-master', data.total)) {
    return `${orLess('cash-to-master')} — Financial Controller approval is enough`;
  }
  return '';
}

/** "2d" in the catalogue is two days. Steps that wait for a date say so in words. */
const hoursOf = (sla) => (/^\d+d$/.test(sla) ? parseInt(sla, 10) * 24 : 24);

/** The day a step waits for, when that is a date in the record. */
function dayOf({ workflow, step, data }) {
  if (workflow === 'WF-CASH' && step >= STEP.cashCallIssue) return `${data.neededBy}T18:00:00`;
  if (workflow === 'WF-OINV' && step === STEP.invoiceSent) return `${data.dueDate}T18:00:00`;
  if (workflow === 'WF-CPAY' && step === 3) return `${data.payDate}T12:00:00`;
  if (workflow === 'WF-CTM' && step === STEP.cashToMasterReceipt) return `${data.deliverOn}T18:00:00`;
  if (workflow === 'WF-PAY' && step === 4) return `${data.valueDate}T12:00:00`;
  if (workflow === 'WF-TSK' && step === 2) return `${data.dueDate}T18:00:00`;
  return null;
}

function dueAtOf(record) {
  const day = dayOf(record);
  if (day) return new Date(day).toISOString();
  return new Date(Date.now() + hoursOf(workflows[record.workflow].steps[record.step].sla) * HOUR).toISOString();
}

/* ---------- people ---------- */

const asPerson = ({ id, role, name }) => ({ id, role, name });

/** Somebody in Finance by position, or in another department by name only. */
function personIn(state, role) {
  const colleague = state.people.find((person) => person.role === role);
  if (colleague) return asPerson(colleague);
  const other = companyData.people.find((person) => person.role === role) || companyData.riskOwners.find((owner) => owner.key === role);
  return { id: role, role, name: other?.name || roleLabel(role) };
}

const personById = (state, id) => {
  const colleague = state.people.find((person) => person.id === id);
  return colleague ? asPerson(colleague) : personIn(state, id);
};

/** Vessel accountants share the fleet, so the vessel decides which of them it is. */
function vesselAccountant(state, vessel) {
  const group = state.fleet.find((item) => item.vessel === vessel)?.fleetGroup;
  const accountant = state.people.find((person) => person.role === VESSEL_ACCOUNTANT && person.fleetGroups.includes(group));
  return accountant ? asPerson(accountant) : personIn(state, VESSEL_ACCOUNTANT);
}

function ownerOfStep(state, record) {
  const position = positionOfStep(workflows[record.workflow], record.step, state.approvalRules);
  if (position === 'ASSIGNEE' || position === 'ESCTO') return record.assignedTo;
  if (position === 'ASSIGNER' || position === 'RAISER') return record.raisedBy;
  if (record.step === 0) return record.raisedBy;
  if (position === VESSEL_ACCOUNTANT) return vesselAccountant(state, record.vessel);
  const holder = personIn(state, position);
  // Nobody approves their own claim: that of the Financial Controller goes to the Finance Director.
  if (record.workflow === 'WF-EXP' && position === FINANCIAL_CONTROLLER && record.data.claimant?.trim() === holder.name) {
    return personIn(state, FINANCE_DIRECTOR);
  }
  return holder;
}

const superiorOf = (state, me) =>
  personIn(state, { [FINANCE_DIRECTOR]: 'MD', [FINANCIAL_CONTROLLER]: FINANCE_DIRECTOR }[me.role] || FINANCIAL_CONTROLLER);

/** Who work can be given to, and who an escalation can go to. */
function colleaguesOf(state, me) {
  const others = state.people.filter((person) => person.id !== me.id);
  const isLead = [FINANCE_DIRECTOR, FINANCIAL_CONTROLLER].includes(me.role);
  const isAbove = {
    [FINANCE_DIRECTOR]: ['MD'],
    [FINANCIAL_CONTROLLER]: [FINANCE_DIRECTOR],
  }[me.role] || [FINANCIAL_CONTROLLER, FINANCE_DIRECTOR];
  return {
    assignees: isLead ? others.map(asPerson) : [],
    escalationTargets: isAbove.map((role) => personIn(state, role)),
  };
}

/* ---------- starting a record ---------- */

const accountOf = (state, id) => state.accounts.find((account) => account.id === id);
const cashOnBoard = (state, vessel) => state.vesselCash.find((item) => item.vessel === vessel);
const chosenPerson = (values) => values.assignee || values.escalateTo;

/** The facts the server looks up or adds up itself instead of trusting the form. */
function completeData(state, workflow, values) {
  const data = { ...values };
  const vessel = state.fleet.find((item) => item.vessel === values.vessel);
  if (vessel && workflow !== 'WF-EXP') data.owner = vessel.owner;
  if (workflow === 'WF-CASH') data.total = totalOf(values, CASH_CALL_PARTS);
  if (workflow === 'WF-FBP') data.total = totalOf(values, BUDGET_PARTS);
  if (workflow === 'WF-CTM') data.total = totalOf(values, ['crewAdvances', 'shipCash']);
  if (workflow === 'WF-MCA') {
    data.advances = values.advances.map((line) => {
      const person = state.crew.find(({ id }) => id === line.crewId);
      return { ...line, name: person?.name ?? line.name, rank: person?.rank ?? line.rank };
    });
    const { advancesTotal, used, expectedCash } = cashAccount(cashOnBoard(state, values.vessel).balance, values);
    Object.assign(data, { openingBalance: cashOnBoard(state, values.vessel).balance, advancesTotal, total: used, expectedCash });
  }
  if (workflow === 'WF-BKA') data.accountName = accountOf(state, values.accountId)?.name;
  if (workflow === 'WF-TRF') {
    data.fromAccountName = accountOf(state, values.fromAccount).name;
    data.toAccountName = accountOf(state, values.toAccount).name;
  }
  if (chosenPerson(values)) data.assignedName = personById(state, chosenPerson(values)).name;
  return data;
}

const STARTS = {
  'cash-call': 'WF-CASH',
  'owner-report': 'WF-OWR',
  'owner-invoice': 'WF-OINV',
  'bank-account-change': 'WF-BKA',
  transfer: 'WF-TRF',
  'budget-pack': 'WF-FBP',
  'expense-claim': 'WF-EXP',
  'petty-cash': 'WF-PCR',
  'cash-to-master': 'WF-CTM',
  'master-account': 'WF-MCA',
  journal: 'WF-JNL',
  'month-end': 'WF-MEC',
  task: 'WF-TSK',
  escalation: 'WF-ESC',
  'gift-declaration': 'WF-GFT',
  'vendor-request': 'WF-VEN',
};

const { start, act } = createSampleWorkflows({
  workflows,
  titles: TITLES,
  history: HISTORY,
  prefixes: PREFIXES,
  returnTo: RETURN_TO,
  skipReason,
  ownerOfStep,
  dueAtOf,
  completeData,
  assigneeOf: (state, values) => (chosenPerson(values) ? personById(state, chosenPerson(values)) : undefined),
  superiorOf,
});

/* ---------- money that moves when a step is finished ---------- */

function post(state, me, record, { accountId, direction, amount, description }) {
  const account = accountOf(state, accountId);
  const inCurrency = Number(amount) / account.usdRate;
  const change = direction === 'in' ? inCurrency : -inCurrency;
  account.balance = Math.round((account.balance + change) * 100) / 100;
  state.movements.unshift({
    id: `MOV-${state.movements.length + 1}`,
    at: now(),
    accountId,
    direction,
    amount: Number(amount),
    recordId: record.id,
    description,
    by: me.name,
  });
}

function payRun(state, me, record) {
  if (record.step <= STEP.paymentAtDirector) return; // still waits for the Finance Director
  post(state, me, record, {
    accountId: record.data.payFrom, direction: 'out', amount: record.data.total, description: 'Supplier payment run',
  });
}

function moveTransfer(state, me, record) {
  if (isOpen(record)) return; // still waits for the Finance Director
  const { fromAccount, toAccount, amount } = record.data;
  post(state, me, record, {
    accountId: fromAccount, direction: 'out', amount, description: `Transfer to ${accountOf(state, toAccount).name}`,
  });
  post(state, me, record, {
    accountId: toAccount, direction: 'in', amount, description: `Transfer from ${accountOf(state, fromAccount).name}`,
  });
}

function changeAccount(state, me, { data }) {
  if (data.changeType === 'Open new account') {
    state.accounts.push({
      id: `BK-${String(state.accounts.length + 1).padStart(2, '0')}`,
      name: data.newAccount,
      type: 'Company operating',
      currency: 'USD',
      balance: 0,
      usdRate: 1,
      minimum: Number(data.newMinimum) || 0,
      vessel: null,
    });
    return;
  }
  const account = accountOf(state, data.accountId);
  if (data.changeType === 'Change minimum balance') account.minimum = Number(data.newMinimum);
  if (data.changeType === 'Close account') account.closed = true;
}

const AFTER_STEP = {
  'payment-release': payRun,
  'payment-release-approval': payRun,
  'transfer-approval': moveTransfer,
  'transfer-second-approval': moveTransfer,
  'bank-account-confirmation': changeAccount,
  'wages-release': (state, me, record) =>
    post(state, me, record, {
      accountId: record.data.payFrom, direction: 'out', amount: wagesByBank(record.data), description: `Crew wages & allotments — ${record.vessel}`,
    }),
  'cash-call-receipt': (state, me, record) =>
    post(state, me, record, {
      accountId: record.data.receivedInto, direction: 'in', amount: record.data.amountReceived, description: `Cash call from ${record.data.owner}`,
    }),
  'owner-invoice-receipt': (state, me, record) =>
    post(state, me, record, {
      accountId: record.data.receivedInto, direction: 'in', amount: record.data.amount, description: `${record.data.invoiceType} — ${record.data.owner}`,
    }),
  'expense-payment': (state, me, record) =>
    post(state, me, record, {
      accountId: record.data.payFrom, direction: 'out', amount: record.data.amount, description: `Expense claim — ${record.data.claimant}`,
    }),
  'cash-to-master-payment': (state, me, record) => {
    const { payFrom, total, agentFee, portAgent } = record.data;
    post(state, me, record, {
      accountId: payFrom, direction: 'out', amount: Number(total) + (Number(agentFee) || 0), description: `Cash to Master ${record.vessel} — ${portAgent}`,
    });
  },
  'cash-to-master-receipt': (state, me, { vessel, data }) => {
    cashOnBoard(state, vessel).balance += Number(data.cashReceived);
  },
  // Corrects the book by the difference that was counted: cash can have arrived since the account was entered.
  'master-account-approval': (state, me, { vessel, data }) => {
    const cash = cashOnBoard(state, vessel);
    cash.balance += Number(data.cashLeft) - data.openingBalance;
    cash.countedOn = dayFromToday();
  },
  'petty-cash-release': (state, me, record) => {
    const { payFrom, amount, countedCash } = record.data;
    post(state, me, record, { accountId: payFrom, direction: 'out', amount, description: 'Petty cash top-up' });
    state.pettyCash.balance = Number(countedCash) + Number(amount);
  },
};

/* ---------- what a position receives ---------- */

const EVERYTHING = [
  'WF-CPAY', 'WF-CASH', 'WF-OWR', 'WF-OINV', 'WF-BKA', 'WF-TRF', 'WF-FBP', 'WF-EXP', 'WF-PCR', 'WF-CTM', 'WF-MCA', 'WF-JNL',
  'WF-MEC',
];
const WORKFLOWS_OF = {
  [FINANCE_DIRECTOR]: EVERYTHING,
  [FINANCIAL_CONTROLLER]: EVERYTHING,
  [VESSEL_ACCOUNTANT]: ['WF-CASH', 'WF-OWR', 'WF-FBP', 'WF-JNL', 'WF-MEC', 'WF-CPAY', 'WF-CTM', 'WF-MCA'],
  [ACCOUNTS_PAYABLE]: ['WF-EXP', 'WF-MEC'],
  [TREASURY]: ['WF-CPAY', 'WF-CASH', 'WF-OINV', 'WF-BKA', 'WF-TRF', 'WF-PCR', 'WF-CTM', 'WF-MEC'],
  [CREW_PAYROLL]: ['WF-CPAY', 'WF-MCA'],
  [OWNERS_ACCOUNTS]: ['WF-CASH', 'WF-OINV'],
  [BUDGET_ANALYST]: ['WF-FBP', 'WF-OWR'],
  [ACCOUNTS_ASSISTANT]: ['WF-EXP', 'WF-PCR'],
};
const SEES_PURCHASE_ORDERS = [FINANCE_DIRECTOR, FINANCIAL_CONTROLLER, ACCOUNTS_PAYABLE, VESSEL_ACCOUNTANT, BUDGET_ANALYST];

function mayRead(state, me, record) {
  const { workflow } = record;
  const isMine = isSamePerson(record.raisedBy, me) || isSamePerson(record.assignedTo, me);
  if (['WF-TSK', 'WF-ESC', 'WF-GFT', 'WF-VEN'].includes(workflow)) return isMine;
  if (workflow === 'WF-PAY') return me.role !== ACCOUNTS_ASSISTANT;
  if (workflow === 'WF-REQ') {
    return SEES_PURCHASE_ORDERS.includes(me.role) && record.facts.some(({ label }) => label === 'PO');
  }
  if (!WORKFLOWS_OF[me.role].includes(workflow)) return false;
  // A vessel accountant works for the owners of their own fleet groups.
  if (me.role !== VESSEL_ACCOUNTANT || !record.vessel) return true;
  return isMine || isSamePerson(vesselAccountant(state, record.vessel), me);
}

/** Vendors in a payment run whose new bank details nobody has verified yet. */
function withBankChanges(state, record) {
  if (record.workflow !== 'WF-PAY') return record;
  const waiting = state.bankChanges.filter(isOpen).map(({ data }) => data.vendorName);
  const vendors = [...new Set(record.data.lines.map((line) => line.vendor))];
  return { ...record, vendorsWithOpenBankChange: vendors.filter((name) => waiting.includes(name)) };
}

function totalsOf({ records }) {
  const open = (workflow) => records.filter((record) => record.workflow === workflow && isOpen(record));
  const payments = records.filter(isPaymentAtFinance);
  const paymentsValue = sumOf(payments, (record) => record.data.total);
  return {
    paymentsAtFinance: payments.length,
    paymentsValue,
    payrollOpen: open('WF-CPAY').length,
    cashCallsOpen: open('WF-CASH').length,
    cashCallsOverdue: open('WF-CASH').filter(isOverdue).length,
    ownerInvoices: sumOf(open('WF-OINV'), (record) => record.data.amount),
    dueOut:
      paymentsValue +
      sumOf(records.filter(isWagesDue), (record) => wagesByBank(record.data)) +
      sumOf(records.filter(isCashToMasterDue), (record) => record.data.total),
    expectedIn:
      sumOf(records.filter(isCashCallDue), (record) => record.data.total) +
      sumOf(records.filter(isInvoiceDue), (record) => record.data.amount),
  };
}

/** The figures Finance gives to Risk & Compliance, with the limits of the prototype. */
function indicatorsOf(state) {
  const lateCalls = state.records.filter((record) => isCashCallDue(record) && isPast(record.data.neededBy));
  const lateInvoices = state.records.filter((record) => isInvoiceDue(record) && isPast(record.data.dueDate));
  const lateWages = state.records.filter((record) => isWagesDue(record) && isPast(record.data.payDate));
  const lowAccounts = state.accounts.filter((account) => isOpenAccount(account) && isBelowMinimum(account));
  const indicator = (id, name, value, amber, red, unit = '') => ({ id, name, value, amber, red, unit, worseWhen: 'higher' });
  return [
    companyData.indicators.find(({ id }) => id === 'K16'), // supplier payments overdue
    indicator('K45', 'Cash calls overdue from owners', lateCalls.length, 1, 3),
    indicator('K46', 'Owner invoices overdue (value)', sumOf(lateInvoices, (record) => record.data.amount), 20000, 60000, '$'),
    indicator('K47', 'Bank / vessel accounts below minimum balance', lowAccounts.length, 1, 3),
    indicator('K48', 'Crew payroll past pay date and not released', lateWages.length, 1, 1),
  ];
}

/* ---------- the calls ---------- */

/** A requisition that is ready to be paid waits for the next run, not for a person. */
const waitsForPaymentRun = (record) =>
  record.owner?.role === 'FIN' ? { ...record, owner: { role: 'PAYQ', name: 'Next payment run' } } : record;

function freshState(approvalRules) {
  const { approvalRules: financeLimits, crewCash, ...finance } = asOfToday(financeData);
  const company = asOfToday(companyData);
  const orders = company.departments.purchaseOrders.filter(isOpen);
  return {
    ...finance,
    fleet: finance.fleet.map((item) => ({
      ...item,
      openOrders: sumOf(orders.filter(({ vessel }) => vessel === item.vessel), (order) => order.value),
    })),
    approvalRules: approvalRules || {
      ...company.approvalRules,
      amounts: [...company.approvalRules.amounts, ...financeLimits],
      crewCash,
    },
    records: [...finance.records, ...company.records.filter(({ workflow }) => workflow === 'WF-REQ').map(waitsForPaymentRun)],
    bankChanges: company.records.filter(({ workflow, data }) => workflow === 'WF-SDU' && /Bank/.test(data.documentType)),
    vendors: company.vendors,
    departments: { budgets: company.departments.budgets, payables: company.departments.payables },
  };
}

const describeMove = (record, label) =>
  record.owner
    ? `${record.id} — ${label} → now with ${record.owner.name} (${roleLabel(record.owner.role)})`
    : `${record.id} — ${label} → ${record.status.toLowerCase()}`;

/* ---------- the wage sheet Crewing sends ---------- */

/** Not one of the nine positions: Crewing only sends wage sheets and sees where they are. */
const CREWING_OFFICER = { role: 'CREW', name: 'Senior Crewing Officer — M. Reyes' };

function sendWageSheet(state, { note, ...sheet }) {
  const values = { ...sheet, crewingNotes: note, approvedInCrewing: 'Crewing Manager → HR Director' };
  const earlier = state.records.find(
    (record) => record.workflow === 'WF-CPAY' && record.status !== 'Rejected' && record.vessel === sheet.vessel && record.data.period === sheet.period
  );
  if (!earlier) return describeMove(start(state, CREWING_OFFICER, 'wage-sheet', 'WF-CPAY', values), 'sent');
  if (!isWaitingOn(earlier, CREWING_OFFICER)) throw new Error('The wage sheet of this vessel for this month is already at Finance');
  return describeMove(earlier, act(state, CREWING_OFFICER, earlier, 'wage-sheet', 'submit', values));
}

/** What each crew member still owes from the sheets of earlier months, and when they sign off. */
function loansBefore(state, sheets, period) {
  const lines = sheets
    .filter(({ status, data }) => status !== 'Rejected' && data.period < period)
    .flatMap(({ data }) => data.crew || []);
  return state.crew
    .map(({ id, signOffOn = null }) => ({
      crewId: id,
      openLoan: sumOf(lines.filter(({ crewId }) => crewId === id), (line) => line.carriedOver - line.loanDeducted),
      signOffOn,
    }))
    .filter(({ openLoan, signOffOn }) => openLoan > 0 || signOffOn);
}

const crewingApiOf = (state) => ({
  loadWageSheets: async (period) => {
    const sheets = state.records.filter(({ workflow }) => workflow === 'WF-CPAY');
    return {
      items: sheets.map(({ id, vessel, data, step, status, returnReason, owner }) => ({ id, vessel, period: data.period, step, status, returnReason, owner })),
      loans: loansBefore(state, sheets, period),
    };
  },
  sendWageSheet: async (sheet) => ({ message: sendWageSheet(state, sheet) }),
});

/**
 * One set of data shared by all positions, so a step done by one arrives with the
 * next. `approvalRules` replaces the sample company's rules.
 */
export function createSampleApi(approvalRules) {
  const state = freshState(approvalRules);
  const copy = (value) => JSON.parse(JSON.stringify(value));

  /** `personId` picks one of several people in the same position. */
  function apiFor(role, personId) {
    const person = state.people.find((item) => (personId ? item.id === personId : item.role === role));
    const me = { ...asPerson(person), fleetGroups: person.fleetGroups };

    const submit = (formId, { record: shown, action, note, values: submitted }) => {
      const values = fileNames(submitted);
      if (!shown) {
        if (!isFormFor(formId, role)) throw new Error('This belongs to another position');
        return describeMove(start(state, me, formId, STARTS[formId], values, note), 'sent');
      }
      const record = state.records.find((item) => item.id === shown.id);
      if (!record || !isWaitingOn(record, me)) throw new Error('This record was changed in another portal — please reopen it');
      const done = act(state, me, record, formId, action, values, note);
      if (done === 'sent') AFTER_STEP[formId]?.(state, me, record);
      return describeMove(record, done);
    };

    return {
      loadWorkspace: async () => {
        const { capturedAt, departments, bankChanges, ...workspace } = state;
        return copy({
          ...workspace,
          ...colleaguesOf(state, me),
          me,
          records: state.records.filter((record) => mayRead(state, me, record)).map((record) => withBankChanges(state, record)),
          totals: totalsOf(state),
          indicators: indicatorsOf(state),
          loadedAt: now(),
          missing: ['notes'],
        });
      },
      loadDepartment: async (name) => {
        const rows = state.departments[name];
        return copy(name === 'budgets' ? rows.filter(({ fleetGroup }) => me.fleetGroups.includes(fleetGroup)) : rows);
      },
      submitForm: async (formId, request) => ({ message: submit(formId, request) }),
      supportsForm: isFormFor,
    };
  }

  apiFor.crewing = crewingApiOf(state);
  return apiFor;
}
