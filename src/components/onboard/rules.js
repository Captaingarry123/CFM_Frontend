/**
 * Safety and stock rules of the on-board portals, as plain functions.
 *
 * WHY here: the same rule (may this permit be issued, is this medicine usable, is
 * this rest compliant) decides what a form accepts, what a table shows and what a
 * dashboard counts. Without React each rule can be tested on its own. The server
 * must check them again; a screen can be bypassed.
 */
import { dayFromToday, isPast, isWithinDays } from '../risk/rules';

const HOUR = 36e5;
const DAY = 24 * HOUR;
export const EXPIRES_SOON_DAYS = 60;

/** Adds days to a calendar date without letting a time zone or summer time move it. */
export const addDays = (day, days) => new Date(Date.parse(`${day}T12:00:00Z`) + days * DAY).toISOString().slice(0, 10);

/* ---------- things that are checked regularly ---------- */

const DAYS_BETWEEN = { Weekly: 7, Monthly: 30, '2-monthly': 60, Quarterly: 90 };
export const nextDueOf = ({ lastDone, frequency }) => addDays(lastDone, DAYS_BETWEEN[frequency]);

export function dueState(day) {
  if (isPast(day)) return { label: 'Overdue', tone: 'danger' };
  return isWithinDays(day, 2) ? { label: 'Due', tone: 'warning' } : { label: 'OK', tone: 'success' };
}

/** A failed check counts for more than its date: the equipment stays out of use until it passes. */
export const checkState = (item) =>
  item.lastResult === 'Fail' ? { label: 'Failed', tone: 'danger' } : dueState(nextDueOf(item));
export const needsCheck = (item) => checkState(item).label !== 'OK';

/* ---------- permits to work ---------- */

export const HOT_WORK = 'Hot work';
export const ENCLOSED_SPACE = 'Enclosed space entry';
export const PERMIT_TYPES = [HOT_WORK, ENCLOSED_SPACE, 'Work at height / overside', 'Work on pressure systems / isolation (LOTO)'];
export const PERMIT_STEP = { request: 0, check: 1, sign: 2, work: 3, close: 4 };
const LONGEST_PERMIT_HOURS = 12;

export function permitTimeProblem({ validFrom, validTo }) {
  const hours = (new Date(validTo) - new Date(validFrom)) / HOUR;
  if (hours <= 0) return 'The end must be after the start';
  if (hours > LONGEST_PERMIT_HOURS) return 'A permit is valid for 12 hours at most. Request a new one for the next shift';
  return new Date(validTo) < new Date() ? 'The end of the permit has already passed' : '';
}

/**
 * Limits for the gas test. The general ones come from the approved prototype. For
 * entering an enclosed space IMO asks for more: 20.9% oxygen and carbon dioxide
 * below 0.5% (MSC.581(110), section 7.4).
 */
const GENERAL_OXYGEN = { min: 19.5, max: 23.5 };
const ENTRY_OXYGEN = { min: 20.9, max: 23.5 };
export const oxygenLimits = (permitType) => (permitType === ENCLOSED_SPACE ? ENTRY_OXYGEN : GENERAL_OXYGEN);

export function gasProblem(permitType, { oxygen, flammable, h2s, co, co2 }) {
  const { min, max } = oxygenLimits(permitType);
  if (!(Number(oxygen) >= min && Number(oxygen) <= max)) {
    return `Oxygen ${oxygen}% is outside ${min}–${max}%. Do not issue. Ventilate and test again`;
  }
  if (!(Number(flammable) < 1)) return `Flammable gas ${flammable}% LEL. It must be below 1%. Do not issue`;
  if (!(Number(h2s) < 5)) return 'H2S is at or above 5 ppm. Do not issue';
  if (!(Number(co) < 25)) return 'CO is at or above 25 ppm. Do not issue';
  if (permitType === ENCLOSED_SPACE && !(Number(co2) < 0.5)) return 'CO2 is at or above 0.5%. Do not issue';
  return '';
}

/** What the permit allows at this moment, in the words people on board use. */
export function permitState({ status, step, data }) {
  if (status === 'Closed') return { label: 'Closed', tone: 'success' };
  if (status === 'Rejected') return { label: 'Declined', tone: 'danger' };
  if (step === PERMIT_STEP.request) return { label: 'Returned, no work allowed', tone: 'warning' };
  if (step === PERMIT_STEP.check) return { label: 'Requested, no work allowed', tone: 'warning' };
  if (step === PERMIT_STEP.sign) return { label: 'Waiting for signature, no work allowed', tone: 'warning' };
  if (step === PERMIT_STEP.close) return { label: 'Work completed', tone: 'brand' };
  const now = new Date();
  if (new Date(data.validTo) < now) return { label: 'Expired, stop work', tone: 'danger' };
  if (new Date(data.validFrom) > now) return { label: 'Issued, not started yet', tone: 'brand' };
  return { label: 'Issued', tone: 'success' };
}
/** Issued and not past its end: the only state in which gas may be handed out. */
export const isPermitActive = (record) => record.workflow === 'WF-PTW' && permitState(record).label.startsWith('Issued');

/* ---------- gas detectors ---------- */

/** Reading each sensor must give on its test gas, and how far it may be off. */
export const TEST_GAS = [
  { name: 'oxygen', label: 'O2 reading on 20.9% gas', expected: 20.9, tolerance: 0.5 },
  { name: 'flammable', label: 'LEL reading on 50% LEL gas', expected: 50, tolerance: 5 },
  { name: 'h2s', label: 'H2S reading on 25 ppm gas', expected: 25, tolerance: 3 },
  { name: 'co', label: 'CO reading on 100 ppm gas', expected: 100, tolerance: 10 },
];
export const passesTestGas = (readings) =>
  TEST_GAS.every(({ name, expected, tolerance }) => Math.abs(Number(readings[name]) - expected) <= tolerance + 1e-9);
/** One that failed must not test a space, however recently it was calibrated before. */
export const isDetectorUsable = (detector) => !['Failed', 'Overdue'].includes(checkState(detector).label);

/* ---------- medicines ---------- */

const total = (batches) => batches.reduce((sum, { quantity }) => sum + quantity, 0);
export const stockOf = ({ batches }) => total(batches);
/** Expired stock is still in the chest until it is disposed of, but nobody may be given it. */
export const usableStock = ({ batches }) => total(batches.filter(({ expiresOn }) => !isPast(expiresOn)));
export const firstExpiry = ({ batches }) =>
  batches.filter(({ quantity }) => quantity > 0).map(({ expiresOn }) => expiresOn).sort()[0];

export function medicineProblems(medicine) {
  const inStock = medicine.batches.filter(({ quantity }) => quantity > 0);
  const expired = inStock.some(({ expiresOn }) => isPast(expiresOn));
  const expiring = inStock.some(({ expiresOn }) => !isPast(expiresOn) && isWithinDays(expiresOn, EXPIRES_SOON_DAYS));
  return [
    expired && 'Expired stock',
    usableStock(medicine) < medicine.minimum && 'Below minimum',
    expiring && 'Expires soon',
  ].filter(Boolean);
}

export function medicineState(medicine) {
  const problems = medicineProblems(medicine);
  if (!problems.length) return { label: 'OK', tone: 'success' };
  return { label: problems.join(', '), tone: problems[0] === 'Expires soon' ? 'warning' : 'danger' };
}

/** Batches after giving out `quantity`, first expiring first. Expired stock is never touched. */
export function takeFromStock(batches, quantity) {
  let left = quantity;
  const byExpiry = [...batches].sort((a, b) => a.expiresOn.localeCompare(b.expiresOn));
  return byExpiry
    .map((batch) => {
      if (isPast(batch.expiresOn)) return batch;
      const taken = Math.min(batch.quantity, left);
      left -= taken;
      return { ...batch, quantity: batch.quantity - taken };
    })
    .filter((batch) => batch.quantity > 0);
}

/* ---------- certificates ---------- */

export function expiryState({ expiresOn, renewal }) {
  if (renewal) return { label: 'Renewal sent, Crewing verifies', tone: 'brand' };
  if (!expiresOn) return { label: 'No expiry' };
  if (isPast(expiresOn)) return { label: 'Expired', tone: 'danger' };
  return isWithinDays(expiresOn, EXPIRES_SOON_DAYS) ? { label: 'Expires soon', tone: 'warning' } : { label: 'Valid', tone: 'success' };
}

/* ---------- hours of rest (MLC 2006 / STCW) ---------- */

const MINUTES_IN_DAY = 1440;
const minutesOf = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

/** Start and end in minutes. A period that ends "before" it starts runs past midnight. */
function periodOf(from, to) {
  if (!from || !to || from === to) return null;
  const start = minutesOf(from);
  const end = minutesOf(to);
  return { start, end: end < start ? end + MINUTES_IN_DAY : end };
}

const overlaps = (a, b) =>
  [-MINUTES_IN_DAY, 0, MINUTES_IN_DAY].some((shift) => a.start < b.end + shift && b.start + shift < a.end);

/** At least 10 hours of rest in 24, in at most two periods, one of them at least 6 hours. */
export function restOf({ from1, to1, from2, to2 }) {
  const periods = [periodOf(from1, to1), periodOf(from2, to2)].filter(Boolean);
  const lengths = periods.map(({ start, end }) => (end - start) / 60);
  const hours = lengths.reduce((sum, length) => sum + length, 0);
  const longest = Math.max(0, ...lengths);
  return { hours, longest, isCompliant: hours >= 10 && longest >= 6, overlap: periods.length === 2 && overlaps(...periods) };
}

export const WEEKLY_REST_HOURS = 77;
/** The last seven days. With days missing the total proves nothing, so it says how many there are. */
export function weeklyRest(entries) {
  const recent = entries.filter(({ date }) => date > dayFromToday(-7) && date <= dayFromToday());
  const hours = recent.reduce((sum, entry) => sum + entry.hours, 0);
  return { hours, days: recent.length, isShort: recent.length === 7 && hours < WEEKLY_REST_HOURS };
}

/* ---------- welding and hygiene ---------- */

export const OVEN = { min: 120, max: 150 };
export const isOvenInRange = (temperature) => Number(temperature) >= OVEN.min && Number(temperature) <= OVEN.max;

export const CHLORINE = { min: 0.2, max: 0.5 };
export const isChlorineInRange = (value) => value !== '' && Number(value) >= CHLORINE.min && Number(value) <= CHLORINE.max;
