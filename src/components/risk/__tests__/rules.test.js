import { indicatorLevel, isPast, isWithinDays, dayFromToday, riskLevel } from '../rules';

test('an indicator turns amber and red exactly at its limits, in the direction that is worse', () => {
  const rising = { amber: 5, red: 10, worseWhen: 'higher' };
  const level = (value, limits) => indicatorLevel({ value, ...limits });
  expect(['green', 'amber', 'red']).toEqual([level(4, rising), level(5, rising), level(10, rising)]);
  expect(level(null, rising)).toBe('none');
});

test('a risk is medium from 8 and high from 15', () => {
  const levels = [7, 8, 14, 15].map((score) => JSON.stringify(riskLevel(score)));
  expect(levels[0]).not.toBe(levels[1]);
  expect(levels[1]).toBe(levels[2]);
  expect(levels[2]).not.toBe(levels[3]);
});

test('something due today is not overdue yet', () => {
  expect(isPast(dayFromToday(0))).toBe(false);
  expect(isPast(dayFromToday(-1))).toBe(true);
  expect(isPast(undefined)).toBe(false);
  expect(isWithinDays(dayFromToday(7), 7)).toBe(true);
  expect(isWithinDays(dayFromToday(8), 7)).toBe(false);
});
