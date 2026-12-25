/**
 * Business rules of the Risk & Compliance department, as plain functions.
 *
 * WHY: the same rule (when is an indicator red, how is a risk scored, when is a
 * step overdue) is needed by the dashboard, the register, the dialogs and the
 * reports. Keeping the rules here, without React, means every screen shows the
 * same answer and each rule can be tested on its own.
 *
 * The server stays in charge of who owns a record and when it is due. These
 * functions only explain what the server sent.
 */
import { roleLabel } from './roles';
import workflowCatalogue from './workflowCatalogue.json';

const HOUR = 36e5;
const DAY = 24 * HOUR;

export const HIGH_RISK_SCORE = 15;
export const MEDIUM_RISK_SCORE = 8;

/* ---------- formatting ---------- */

export function formatMoney(value, currency = 'USD') {
  const amount = Math.round(Number(value) || 0);
  const unit = currency === 'USD' ? '$' : `${currency} `;
  return `${amount < 0 ? '−' : ''}${unit}${Math.abs(amount).toLocaleString('en-US')}`;
}

export function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function formatTime(value) {
  if (!value) return '—';
  return new Date(value).toLocaleString('en-GB', {
    day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false,
  });
}

/** Calendar date in the user's own time zone, `offset` days from today, as YYYY-MM-DD. */
export function dayFromToday(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export const isPast = (day) => Boolean(day) && day < dayFromToday();
export const isWithinDays = (day, days) => Boolean(day) && day <= dayFromToday(days);

/** "Clear — no hits" becomes "Clear". Long option texts are shortened in tables. */
export const beforeDash = (text) => String(text || '').split(' —')[0];
/** "2026-12" becomes "December 2026"; anything else is shown as it is. */
export const formatMonth = (period) =>
  /^\d{4}-\d{2}$/.test(period || '')
    ? new Date(`${period}-01T00:00:00`).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
    : period;

export const beforeBracket = (text) => String(text || '').split(' (')[0];

/* ---------- workflow records ---------- */

const workflowById = Object.fromEntries(workflowCatalogue.map((w) => [w.id, w]));
export const workflowOf = (record) =>
  workflowById[record.workflow] || { id: record.workflow, name: record.workflow, short: record.workflow, steps: [] };

export const isOpen = (record) => record.status !== 'Closed' && record.status !== 'Rejected';
export const stepLabel = (record) => workflowOf(record).steps[record.step]?.action || '—';
export const isOverdue = (record) =>
  isOpen(record) && Boolean(record.dueAt) && new Date(record.dueAt) < new Date();

/** People are compared by id when both have one: two colleagues can share a name. */
export const isSamePerson = (a, b) => Boolean(a && b) && (a.id && b.id ? a.id === b.id : a.name === b.name);

/**
 * A step waits on a named person, so two people in one position don't both see it
 * as theirs. Only a step the server left open to the position (`anyone`) is shared.
 */
export function isWaitingOn(record, person) {
  const { owner } = record;
  if (!isOpen(record) || !owner) return false;
  if (owner.anyone) return owner.role === person.role;
  return owner.role === person.role && isSamePerson(owner, person);
}

/** Time left on the current step, in the words used by every portal ("4h left", "Overdue 2d"). */
export function timeLeft(record, now = new Date()) {
  if (!isOpen(record) || !record.dueAt) return { label: '—' };
  const hours = Math.round((new Date(record.dueAt) - now) / HOUR);
  const span = Math.abs(hours) > 48 ? `${Math.round(Math.abs(hours) / 24)}d` : `${Math.abs(hours)}h`;
  if (hours < 0) return { label: `Overdue ${span}`, tone: 'danger' };
  return { label: `${span} left`, tone: hours < 8 ? 'warning' : undefined };
}

export function statusOf(record, me) {
  if (record.status === 'Closed') return { label: 'Closed', tone: 'success' };
  if (record.status === 'Rejected') {
    return { label: record.workflow === 'WF-REQ' ? 'Cancelled' : 'Rejected', tone: 'danger' };
  }
  const mine = isWaitingOn(record, me);
  const holder = mine ? 'With me' : `With ${roleLabel(record.owner?.role)}`;
  return {
    label: record.status === 'Returned' ? `Returned · ${holder}` : holder,
    tone: mine ? 'brand' : undefined,
  };
}

/** Last step taken by a person; automatic "skipped" entries are not what readers look for. */
export function lastAction(record) {
  const byPeople = (record.history || []).filter((entry) => entry.role !== 'SYS');
  return byPeople[byPeople.length - 1] || record.history?.[0] || null;
}

/* ---------- indicators ---------- */

const hasValue = (value) => value !== null && value !== undefined;

/**
 * red | amber | green | none. `worseWhen` says which direction is bad for this
 * indicator. Some have no amber limit: they go from green straight to red.
 */
export function indicatorLevel({ value, amber, red, worseWhen }) {
  if (!hasValue(value)) return 'none';
  if (worseWhen === 'lower') {
    if (value <= red) return 'red';
    return hasValue(amber) && value < amber ? 'amber' : 'green';
  }
  if (value >= red) return 'red';
  return hasValue(amber) && value >= amber ? 'amber' : 'green';
}

export const LEVEL_LABEL = { red: 'Red', amber: 'Amber', green: 'Green', none: 'No data' };
export const LEVEL_TONE = { red: 'danger', amber: 'warning', green: 'success', none: undefined };

export function formatReading(value, unit = '') {
  if (!hasValue(value)) return '—';
  return unit === '$' ? formatMoney(value) : `${value}${unit}`;
}
export const formatIndicator = (indicator) => formatReading(indicator.value, indicator.unit);

export function formatLimits(indicator) {
  if (!hasValue(indicator.red)) return '—';
  const { amber, red, unit, worseWhen } = indicator;
  return `${worseWhen === 'lower' ? 'below ' : ''}${formatReading(amber, unit)} / ${formatReading(red, unit)}`;
}

export function describeLimits({ amber, red, unit, worseWhen }) {
  const a = formatReading(amber, unit);
  const r = formatReading(red, unit);
  return worseWhen === 'lower'
    ? `amber below ${a} · red at or below ${r} (lower is worse)`
    : `amber from ${a} · red from ${r}`;
}

/** Change since a snapshot, or null when either side has no value to compare. */
export function changeSince(indicator, snapshot) {
  const before = snapshot?.values?.[indicator.id];
  if (!hasValue(before) || !hasValue(indicator.value)) return null;
  const difference = Math.round((indicator.value - before) * 10) / 10;
  const worse = indicator.worseWhen === 'lower' ? difference < 0 : difference > 0;
  return { difference, worse };
}

export function formatChange(change) {
  if (!change) return '—';
  if (change.difference === 0) return '→ 0';
  return `${change.difference > 0 ? '▲' : '▼'} ${Math.abs(change.difference)}`;
}

/* ---------- risks ---------- */

export function riskLevel(score) {
  if (score >= HIGH_RISK_SCORE) return { label: 'High', tone: 'danger' };
  if (score >= MEDIUM_RISK_SCORE) return { label: 'Medium', tone: 'warning' };
  return { label: 'Low', tone: 'success' };
}

export const scoreOf = ({ likelihood, impact }) => likelihood * impact;
export const formatScore = (position) => `${position.likelihood}×${position.impact} = ${scoreOf(position)}`;

/**
 * Adds the live position to a registered risk.
 *
 * The last review gives the residual position after controls. When an indicator
 * of that risk is red the controls are visibly not holding, so likelihood goes
 * up one step (never above 5) until the indicator recovers or the risk is
 * reviewed again.
 */
export function withLivePosition(risk, indicators, actions) {
  const linked = indicators.filter((indicator) => indicator.riskId === risk.id);
  const count = (level) => linked.filter((indicator) => indicator.level === level).length;
  const residual = risk.review
    ? { likelihood: risk.review.likelihood, impact: risk.review.impact }
    : risk.residual;
  const live = {
    likelihood: Math.min(5, residual.likelihood + (count('red') > 0 ? 1 : 0)),
    impact: residual.impact,
  };
  const own = actions.filter((action) => action.data.riskId === risk.id);
  return {
    ...risk,
    controls: risk.review?.controls || risk.controls,
    residual,
    live,
    score: scoreOf(live),
    indicators: linked,
    redCount: count('red'),
    amberCount: count('amber'),
    hasNoData: linked.length > 0 && count('none') === linked.length,
    actions: own,
    openActions: own.filter(isOpen).length,
  };
}

/* ---------- money ---------- */

const sum = (list, pick) => list.reduce((total, item) => total + (Number(pick(item)) || 0), 0);

/** Totals for "Losses vs Savings". Recorded loss events count net of what was recovered. */
export function moneyPicture(lines, lossEvents) {
  const netLoss = sum(lossEvents, (event) => event.amount) - sum(lossEvents, (event) => event.recovered);
  const all = [
    ...lines,
    {
      id: 'loss-events',
      label: 'Cost of failure — loss events recorded (net of recovery)',
      kind: 'cost',
      amount: -netLoss,
      riskId: 'R07',
      recordIds: null,
    },
  ];
  const costs = all.filter((line) => line.amount < 0);
  const savings = all.filter((line) => line.amount > 0);
  const lost = -sum(costs, (line) => line.amount);
  const saved = sum(savings, (line) => line.amount);
  return { lines: all, costs, savings, lost, saved, net: saved - lost };
}

/* ---------- vendors ---------- */

export const isBlockedVendor = (vendor) => /Suspend|Blacklist/.test(vendor.status);

/** Every vendor is screened at least once a year. A blocked one is not used, so only when a screening is running. */
export const isScreeningDue = (vendor) =>
  Boolean(vendor.openScreening) || (!isBlockedVendor(vendor) && (!vendor.screening?.nextDue || isWithinDays(vendor.screening.nextDue, 30)));

export function vendorTone(status) {
  if (status.startsWith('Approved') || status === 'Screened') return 'success';
  return ['On watch', 'Not screened yet', 'Screening overdue'].includes(status) ? 'warning' : 'danger';
}

/* ---------- data protection ---------- */

/** 72 hours to assess a breach, 30 days to answer a request. */
export const isBreach = (caseType) => /breach/i.test(caseType || '');

/** A source counts as checked when somebody looked at it in the last 30 days. */
export const isCheckRecent = (check, now = Date.now()) =>
  Boolean(check) && now - new Date(check.at).getTime() < 30 * DAY;

/* ---------- purchase orders ---------- */

/** Milestones reached so far; -1 when nothing is done yet. */
export const lastMilestone = (order) =>
  order.milestones.reduce((last, milestone, index) => (milestone.done ? index : last), -1);

/** Groups an open order by where the goods are, for the counters on PO Tracking. */
export function orderPlace(order) {
  const stage = lastMilestone(order);
  if (stage < 2) return 'vendor';
  if (stage === 2) return 'transit';
  return stage < 6 ? 'hub' : 'on-board';
}
export const isOrderLate = (order) =>
  isOpen(order) && orderPlace(order) !== 'on-board' && isPast(order.requiredBy);

/* ---------- approvals ---------- */

/** Without a limit every amount needs approval, which must not read as "$0". */
export const formatLimit = ({ limit, currency }) =>
  hasValue(limit) ? formatMoney(limit, currency) : 'No limit set — every one needs approval';

/**
 * The position that does a workflow step. Who reviews and approves a declaration
 * is set by each company (`approvalRules`); other steps follow the catalogue.
 */
export function positionOfStep(workflow, stepIndex, { gifts }) {
  if (workflow.id === 'WF-GFT' && stepIndex === 1) return gifts.reviewer;
  if (workflow.id === 'WF-GFT' && stepIndex === 2) return gifts.approver;
  return workflow.steps[stepIndex].role;
}
