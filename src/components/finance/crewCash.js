/**
 * The company limit on the cash one crew member draws on board.
 *
 * WHY it never refuses: crew agreements give the right to draw wages that are
 * already earned, and the Master's list reaches the office when the cash is gone.
 * Above the limit the screens ask for a reason and show it to the Financial
 * Controller. Cash above the earned wages is a loan; see payroll/wageSheets.js.
 *
 * Each company sets approvalRules.crewCash:
 *   basis         'month' (the default), 'portCall' or 'both'
 *   perMonth      USD, or null: every advance then needs a reason
 *   perPortCall   USD, or null, only read when port calls count
 */
import { formatMoney } from '../risk/rules';

const DEFAULT_RULE = { basis: 'month', perMonth: null, perPortCall: null };
export const CASH_CURRENCIES = ['USD', 'EUR', 'GBP', 'SGD', 'AED', 'INR', 'PHP', 'CNY', 'JPY', 'KRW'];

export const crewCashRule = (approvalRules) => ({ ...DEFAULT_RULE, ...approvalRules.crewCash });
const usesMonths = ({ basis }) => basis !== 'portCall';
export const usesPortCalls = ({ basis }) => basis !== 'month';

/** What was paid out in another currency counts in USD, at the rate kept with the advance. */
export const usdOf = ({ amount, currency = 'USD', rate }) =>
  currency === 'USD' ? Number(amount) || 0 : (Number(amount) || 0) / (Number(rate) || Infinity);
const totalUsd = (lines) => lines.reduce((total, line) => total + usdOf(line), 0);

/** The limits in the form of the other approval limits, for Settings & Access. */
export function crewCashRows(approvalRules) {
  const rule = crewCashRule(approvalRules);
  const row = (id, per, limit) => ({
    id,
    what: `Cash on board for each crew member, a ${per}`,
    limit,
    currency: 'USD',
    within: 'MASTER',
    above: 'Master, with a reason (own advance: Financial Controller)',
  });
  return [
    ...(usesMonths(rule) ? [row('crew-cash-month', 'month', rule.perMonth)] : []),
    ...(usesPortCalls(rule) ? [row('crew-cash-port-call', 'port call', rule.perPortCall)] : []),
  ];
}

export function describeCrewCashRule(rule) {
  const words = (limit, per) => (limit === null ? `no amount set a ${per}, so every advance needs a reason` : `${formatMoney(limit)} a ${per}`);
  return [
    ...(usesMonths(rule) ? [words(rule.perMonth, 'month')] : []),
    ...(usesPortCalls(rule) ? [words(rule.perPortCall, 'port call')] : []),
  ].join(' and ');
}

/** One delivery of cash is measured against the month, or against the port call when only that counts. */
export const limitPerDelivery = (rule) =>
  usesMonths(rule) ? { amount: rule.perMonth, per: 'month' } : { amount: rule.perPortCall, per: 'port call' };

/* ---------- who is above the limit ---------- */

function groupBy(list, keyOf) {
  const groups = new Map();
  list.forEach((item) => groups.set(keyOf(item), [...(groups.get(keyOf(item)) || []), item]));
  return [...groups.values()];
}

/** The same month on other vessels, so that a transfer does not start a new limit. */
export const earlierAdvances = (accounts, period, exceptId) =>
  accounts
    .filter((account) => account.id !== exceptId && account.status !== 'Rejected' && account.data.period === period)
    .flatMap((account) => account.data.advances);

/**
 * Everybody above a limit: { name, rank, per, drawn, limit, where, reason }.
 * One reason is enough for all advances that together pass the limit. Without an
 * amount every advance is listed on its own. Cash given at sea has no port call.
 */
export function excessOf(advances, rule, elsewhere = []) {
  const check = (groups, limit, per, more = () => 0) =>
    (limit === null ? groups.flat().map((line) => [line]) : groups)
      .map((lines) => ({ lines, drawn: totalUsd(lines) + more(lines[0]) }))
      .filter(({ drawn }) => limit === null || drawn > limit)
      .map(({ lines, drawn }) => ({
        name: lines[0].name,
        rank: lines[0].rank,
        per,
        limit,
        drawn,
        where: per === 'port call' ? lines[0].port : '',
        reason: lines.map((line) => line.reason?.trim()).filter(Boolean).join('; '),
      }));

  const byPerson = groupBy(advances, (line) => line.crewId);
  const byPortCall = groupBy(
    advances.filter((line) => line.port?.trim()),
    (line) => [line.crewId, line.port.trim().toLowerCase(), line.arrivedOn].join('|')
  );
  const drawnElsewhere = ({ crewId }) => totalUsd(elsewhere.filter((line) => line.crewId === crewId));
  return [
    ...(usesMonths(rule) ? check(byPerson, rule.perMonth, 'month', drawnElsewhere) : []),
    ...(usesPortCalls(rule) ? check(byPortCall, rule.perPortCall, 'port call') : []),
  ];
}

export function describeExcess({ name, drawn, limit, per, where }) {
  if (limit === null) return `${name} drew ${formatMoney(drawn)} and your company has set no limit a ${per}`;
  return `${name} drew ${formatMoney(drawn)}${where ? ` in ${where}` : ''}, the company limit is ${formatMoney(limit)} a ${per}`;
}

/** Nobody approves their own advance, so that of the Master is decided by the office. */
export const isMaster = ({ rank }) => /^(master|captain)$/i.test(rank?.trim() || '');

/* ---------- wage sheet against the list of the Master ---------- */

/** The first person whose cash differs between the wage sheet and the signed list, or undefined. */
export function cashDifference(crew, advances) {
  const isSame = (a, b) => Math.abs(a - b) <= 1;
  const matches = (person, line) => (person.crewId && line.crewId ? person.crewId === line.crewId : person.name === line.name);
  const onList = (person) => totalUsd(advances.filter((line) => matches(person, line)));
  const different = crew
    .map((person) => ({ name: person.name, onSheet: person.masterCash, onList: onList(person) }))
    .find((person) => !isSame(person.onSheet, person.onList));
  if (different) return different;
  const missing = advances.find((line) => !crew.some((person) => matches(person, line)));
  return missing && { name: missing.name, onSheet: 0, onList: totalUsd([missing]) };
}
