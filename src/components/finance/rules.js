/**
 * Business rules of the Finance department, as plain functions.
 *
 * WHY: the same question (is there enough money, how late is this owner, what is
 * a record worth) is asked by forms, screens and the sample data. One answer here
 * keeps them equal. The server checks every rule again before money moves.
 */
import { dayFromToday, formatMoney, isOpen } from '../risk/rules';

export const sumOf = (list, read) => list.reduce((total, item) => total + (Number(read(item)) || 0), 0);

/** Payments are shown to the cent, because that is what leaves the bank. */
export const formatExact = (value) =>
  `$${(Number(value) || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/* ---------- records ---------- */

/** What a record is worth in USD, or null for one that is not about an amount. */
export function amountOf({ data }) {
  const amount = data.total ?? data.netPay ?? data.amount;
  return amount === undefined || amount === null || amount === '' ? null : Number(amount);
}

export const formatAmount = (record) => (amountOf(record) === null ? '—' : formatMoney(amountOf(record)));

/** Positions of the steps, as listed in workflowCatalogue.json. */
export const STEP = {
  paymentAtPayables: 3,
  paymentAtDirector: 5,
  wagesReleased: 4,
  cashCallIssue: 2,
  invoiceSent: 2,
  cashToMasterDirector: 2,
  cashToMasterPayment: 3,
  cashToMasterReceipt: 4,
};

/** Paid by Finance, but not yet closed by Purchasing, no longer counts. */
export const isPaymentAtFinance = (record) =>
  record.workflow === 'WF-PAY' && isOpen(record) && record.step >= STEP.paymentAtPayables && record.step <= STEP.paymentAtDirector;

/** Approved cash calls and invoices: money the owners still have to send. */
export const isCashCallDue = (record) => record.workflow === 'WF-CASH' && isOpen(record) && record.step >= STEP.cashCallIssue;
export const isInvoiceDue = (record) => record.workflow === 'WF-OINV' && isOpen(record) && record.step === STEP.invoiceSent;
export const isWagesDue = (record) => record.workflow === 'WF-CPAY' && isOpen(record) && record.step < STEP.wagesReleased;

/**
 * What the bank still has to pay on a wage sheet. Cash drawn on board was already
 * sent to the Master, so paying the full net wages would pay it twice.
 */
export const wagesByBank = ({ netPay, masterCash }) => Number(netPay) - (Number(masterCash) || 0);

/* ---------- cash on board ---------- */

const isCashToMaster = (record) => record.workflow === 'WF-CTM' && isOpen(record);
export const isCashToMasterDue = (record) => isCashToMaster(record) && record.step <= STEP.cashToMasterPayment;
/** Paid to the port agent, but the Master has not signed for it yet. */
export const isCashOnTheWay = (record) => isCashToMaster(record) && record.step === STEP.cashToMasterReceipt;

/** The month on board: what the Master started with, gave out, and should have left. */
export function cashAccount(openingBalance, { advances = [], shipExpenses }) {
  const advancesTotal = sumOf(advances, (line) => line.amount);
  const used = advancesTotal + (Number(shipExpenses) || 0);
  return { advancesTotal, used, expectedCash: Number(openingBalance) - used };
}

/** What one crew member may draw in a month, set by the company, or null when it set none. */
export const crewAdvanceLimit = (approvalRules) => findLimit(approvalRules, 'crew-advance')?.limit ?? null;

/**
 * Advances of people who drew more than the limit this month, all lines of a person
 * together. The cash is already handed out, so it cannot be refused, only explained.
 */
export function advancesAboveLimit(advances, limit) {
  if (limit === null) return [];
  const person = ({ name }) => name.trim().toLowerCase();
  const drawnBy = (line) => sumOf(advances.filter((other) => person(other) === person(line)), ({ amount }) => amount);
  return advances.filter((line) => drawnBy(line) > limit);
}

/** Cash is counted in whole dollars. */
export const isSameAmount = (a, b) => Math.abs(Number(a) - Number(b)) <= 1;

/* ---------- approval limits ---------- */

/** Each company sets its own limits. Without a limit, every amount needs the second approval. */
export const findLimit = (approvalRules, id) => approvalRules.amounts.find((rule) => rule.id === id);
export function needsSecondApproval(approvalRules, id, amount) {
  const limit = findLimit(approvalRules, id)?.limit;
  return limit === null || limit === undefined || Number(amount) > limit;
}

/* ---------- bank accounts ---------- */

export const isOpenAccount = (account) => !account.closed;
export const usdBalance = (account) => account.balance * account.usdRate;
export const isBelowMinimum = (account) => usdBalance(account) < account.minimum;

const NEARLY_LOW = 1.3;

export function accountStatus(account) {
  if (isBelowMinimum(account)) return { label: 'Below minimum', tone: 'danger' };
  if (usdBalance(account) < account.minimum * NEARLY_LOW) return { label: 'Low', tone: 'warning' };
  return { label: 'OK', tone: 'success' };
}

/** Why this account cannot pay this amount, or '' when it can. `advice` says what to do about it. */
export function shortageOf(account, amount, advice) {
  if (!account) return 'This account is not available any more. Choose another one.';
  if (usdBalance(account) >= Number(amount)) return '';
  return `Not enough funds in ${account.name} (${formatMoney(usdBalance(account))}) — ${advice}`;
}

/* ---------- owners ---------- */

const DAY = 24 * 36e5;
const daysLate = (day) => Math.round((new Date(dayFromToday()) - new Date(day)) / DAY);

/** Open owner invoices by how late they are. */
export function ageReceivables(invoices) {
  const between = (from, to) =>
    sumOf(invoices.filter(({ data }) => daysLate(data.dueDate) > from && daysLate(data.dueDate) <= to), (record) => record.data.amount);
  return {
    notDue: between(-Infinity, 0),
    upTo30: between(0, 30),
    upTo60: between(30, 60),
    over60: between(60, Infinity),
  };
}

/* ---------- forms ---------- */

export const CASH_CALL_PARTS = ['crewWages', 'technical', 'stores', 'insurance', 'managementFee', 'other'];
export const BUDGET_PARTS = ['opex', 'crewCosts', 'insurance', 'managementFee'];
export const totalOf = (values, parts) => sumOf(parts, (part) => values[part]);

/** Banks keep a little of an international transfer, so a cash call counts as paid from 98%. */
export const isCashCallCovered = (received, total) => Number(received) >= Number(total) * 0.98;

/** Months a finance form can be about: last month to two months ahead, as YYYY-MM. */
export function periodAt(offset) {
  const today = new Date();
  const month = new Date(today.getFullYear(), today.getMonth() + offset, 1);
  return `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, '0')}`;
}

/** Budget lines of one vessel added up. `used` is the share spent or committed. */
export function vesselBudget(lines) {
  const allocated = sumOf(lines, (line) => line.allocated);
  const actual = sumOf(lines, (line) => line.actual);
  const committed = sumOf(lines, (line) => line.committed);
  return {
    allocated,
    actual,
    committed,
    available: allocated - actual - committed,
    used: allocated ? Math.round(((actual + committed) / allocated) * 100) : 0,
  };
}

export function usedTone(used) {
  if (used >= 100) return 'danger';
  return used >= 80 ? 'warning' : 'success';
}
