import { addDays, certificateGroup, dueLines, equipmentOf, intervalText, jobType, nextCode, placeEquipment, planBody, today, withConflicts } from '../live/liveRules';

const catalogue = [
  ['G', '6', '', 'Main engine'], ['S', '601', '', 'Diesel engines'],
  ['I', '601.01', '', 'Main engine'], ['I', '701.01', '', 'FO pump'], ['I', '701.01', '', 'Purifier'],
];
const own = (id, code, name, status = 'active') => ({ id, code, name, status });

test('the equipment of the ship is put where it belongs in the tree', () => {
  const { rows, unitsOf } = placeEquipment(catalogue, [
    own('a', '601.01', 'main engine'), own('b', '601.01.1', 'Main engine port'), own('c', '601.02', 'Turning gear'),
    own('d', '601.02.1', 'Turning gear motor'), own('e', '601.03', 'Old engine', 'retired'),
  ]);
  expect(rows.map((r) => r[1])).toEqual(['601.02']);
  expect(unitsOf['601.01'].map((e) => e.id)).toEqual(['b']);
  expect(unitsOf['601.02'].map((e) => e.id)).toEqual(['d']);
});

test('the next code counts one level only', () => {
  const codes = ['601.01', '601.02', '601.02.1', '601.02.7', '60.09'];
  expect(nextCode('601', codes)).toBe('601.03');
  expect(nextCode('601.02', codes)).toBe('601.02.08');
  expect(nextCode('602', codes)).toBe('602.01');
  expect(nextCode('', codes)).toBe('');
});

test('two items with one code are told apart by name', () => {
  const equipment = [own('p', '701.01', 'Purifier')];
  expect(equipmentOf({ level: 'I', code: '701.01', name: 'Purifier' }, equipment).ref).toEqual({ id: 'p' });
  expect(equipmentOf({ level: 'I', code: '701.01', name: 'FO pump' }, equipment).ref).toEqual({ code: '701.01', name: 'FO pump' });
  expect(equipmentOf({ level: 'S', code: '601', name: 'Diesel engines' }, equipment)).toBeNull();
});

test('dates are of the ship, and run over the end of a year', () => {
  expect(today(new Date(2026, 11, 5, 23, 59))).toBe('2026-12-05');
  expect(addDays('2026-12-30', 3)).toBe('2027-01-02');
});

test('a job by hours says how many are left, or over, or that nobody read the counter', () => {
  const job = { dueOn: null, dueHours: 500, expectedOn: null, state: 'due' };
  expect(dueLines({ ...job, hoursLeft: 40 })[0]).toMatch(/40 h left/);
  expect(dueLines({ ...job, hoursLeft: -12 })[0]).toMatch(/12 h over/);
  expect(dueLines({ ...job, hoursLeft: null })[0]).toMatch(/no reading/);
  expect(intervalText({ everyCount: 1, everyUnit: 'months', everyHours: 250 })).toBe('1 month or 250 h');
});

test('a plan without an interval by hours does not send hours', () => {
  const body = planBody({ task: ' Clean ', procedure: '', everyCount: '3', everyUnit: 'months', everyHours: '', department: 'engine', roleKey: 'oiler', priority: 'C', statutory: false, regulation: '', estHours: '', parts: '', lastDoneOn: '2026-12-01', lastDoneHours: '77', taskCode: '' });
  expect(body).toMatchObject({ task: 'Clean', everyCount: 3, everyHours: null, lastDoneHours: null, estHours: null });
});

test('jobs keep the type names of the existing screens', () => {
  const planned = (count, unit, hours) => jobType({ kind: 'planned', interval: { count, unit, hours } });
  expect(planned(1, 'days', null)).toBe('daily');
  expect(planned(3, 'months', null)).toBe('quarterly');
  expect(planned(1, 'years', null)).toBe('annual');
  expect(planned(null, null, 4000)).toBe('4000h');
  expect(jobType({ kind: 'corrective', interval: null })).toBe('corrective');
});

test('jobs in one dry dock lane conflict when their days overlap', () => {
  const item = (id, lane, start, days) => ({ id, lane, start, days });
  const flags = (...items) => withConflicts(items).map((i) => i.conflict);
  expect(flags(item(1, 'Floor', 1, 5), item(2, 'Floor', 5, 2), item(3, 'Deck', 5, 2))).toEqual([true, true, false]);
  expect(flags(item(1, 'Floor', 1, 5), item(2, 'Floor', 6, 2), item(3, null, null, null))).toEqual([false, false, false]);
});

test('each certificate goes to one of the four tables', () => {
  const groups = { 'Class certificate, hull': 'Class', 'Maritime Labour Certificate': 'Statutory', 'Minimum Safe Manning Document': 'Statutory', 'Cargo Ship Safety Radio Certificate': 'Safety', 'P&I certificate of entry': 'Insurance' };
  Object.entries(groups).forEach(([name, group]) => expect([name, certificateGroup(name)]).toEqual([name, group]));
});
