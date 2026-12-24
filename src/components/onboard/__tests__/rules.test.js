/** The safety and stock rules of the on-board portals. */
import {
  checkState, ENCLOSED_SPACE, gasProblem, HOT_WORK, isDetectorUsable, medicineProblems, passesTestGas, permitState,
  permitTimeProblem, restOf, takeFromStock, usableStock, weeklyRest,
} from '../rules';
import { dayFromToday } from '../../risk/rules';

const CLEAN_AIR = { oxygen: '20.9', flammable: '0', h2s: '0', co: '0', co2: '0.04' };
// One clock reading for all: two readings a millisecond apart would make 12 hours longer than 12 hours.
const NOW = Date.now();
const at = (hours) => new Date(NOW + hours * 36e5).toISOString();

test('clean air passes, and every gas can stop the permit', () => {
  expect(gasProblem(HOT_WORK, CLEAN_AIR)).toBe('');
  expect(gasProblem(HOT_WORK, { ...CLEAN_AIR, oxygen: '19.4' })).toMatch(/Oxygen/);
  expect(gasProblem(HOT_WORK, { ...CLEAN_AIR, oxygen: '23.6' })).toMatch(/Oxygen/);
  expect(gasProblem(HOT_WORK, { ...CLEAN_AIR, flammable: '1' })).toMatch(/LEL/);
  expect(gasProblem(HOT_WORK, { ...CLEAN_AIR, h2s: '5' })).toMatch(/H2S/);
  expect(gasProblem(HOT_WORK, { ...CLEAN_AIR, co: '25' })).toMatch(/CO/);
  expect(gasProblem(HOT_WORK, { ...CLEAN_AIR, oxygen: 'x' })).toMatch(/Oxygen/);
});

test('an enclosed space needs 20.9% oxygen and little carbon dioxide', () => {
  expect(gasProblem(ENCLOSED_SPACE, CLEAN_AIR)).toBe('');
  expect(gasProblem(ENCLOSED_SPACE, { ...CLEAN_AIR, oxygen: '20.8' })).toMatch(/Oxygen/);
  expect(gasProblem(ENCLOSED_SPACE, { ...CLEAN_AIR, co2: '0.5' })).toMatch(/CO2/);
});

test('a permit lasts 12 hours at most and says when it has expired', () => {
  expect(permitTimeProblem({ validFrom: at(0), validTo: at(12) })).toBe('');
  expect(permitTimeProblem({ validFrom: at(0), validTo: at(12.1) })).toMatch(/12 hours/);
  expect(permitTimeProblem({ validFrom: at(2), validTo: at(1) })).toMatch(/after the start/);
  const issued = (from, to) => permitState({ status: 'In Progress', step: 3, data: { validFrom: at(from), validTo: at(to) } }).label;
  expect(issued(-1, 1)).toBe('Issued');
  expect(issued(-3, -1)).toBe('Expired, stop work');
  expect(issued(1, 3)).toBe('Issued, not started yet');
  expect(permitState({ status: 'In Progress', step: 2, data: {} }).label).toMatch(/no work allowed/);
});

test('a detector that failed is out of use, whatever its date says', () => {
  expect(isDetectorUsable({ lastDone: dayFromToday(), frequency: 'Monthly', lastResult: 'Pass' })).toBe(true);
  expect(isDetectorUsable({ lastDone: dayFromToday(), frequency: 'Monthly', lastResult: 'Fail' })).toBe(false);
  expect(checkState({ lastDone: dayFromToday(-31), frequency: 'Monthly' }).label).toBe('Overdue');
  expect(passesTestGas({ oxygen: '20.4', flammable: '55', h2s: '22', co: '110' })).toBe(true);
  expect(passesTestGas({ oxygen: '20.3', flammable: '50', h2s: '25', co: '100' })).toBe(false);
});

test('expired medicine is not usable and is never given out', () => {
  const batches = [
    { batch: 'old', quantity: 10, expiresOn: dayFromToday(-1) },
    { batch: 'late', quantity: 10, expiresOn: dayFromToday(300) },
    { batch: 'soon', quantity: 4, expiresOn: dayFromToday(30) },
  ];
  expect(usableStock({ batches })).toBe(14);
  expect(medicineProblems({ batches, minimum: 15 })).toEqual(['Expired stock', 'Below minimum', 'Expires soon']);
  expect(takeFromStock(batches, 6).map(({ batch, quantity }) => [batch, quantity])).toEqual([['old', 10], ['late', 8]]);
});

test('rest needs 10 hours, one period of 6, and may run past midnight', () => {
  expect(restOf({ from1: '22:00', to1: '04:00', from2: '12:00', to2: '16:00' })).toMatchObject({ hours: 10, isCompliant: true });
  expect(restOf({ from1: '22:00', to1: '03:00', from2: '12:00', to2: '17:00' })).toMatchObject({ hours: 10, isCompliant: false });
  expect(restOf({ from1: '22:00', to1: '04:00', from2: '03:00', to2: '08:00' }).overlap).toBe(true);
  expect(restOf({ from1: '22:00', to1: '04:00' }).isCompliant).toBe(false);
});

test('a week is called short only when all seven days are recorded', () => {
  const days = (count) => Array.from({ length: count }, (_, index) => ({ date: dayFromToday(-index), hours: 10 }));
  expect(weeklyRest(days(6))).toMatchObject({ days: 6, isShort: false });
  expect(weeklyRest(days(9))).toMatchObject({ days: 7, hours: 70, isShort: true });
});
