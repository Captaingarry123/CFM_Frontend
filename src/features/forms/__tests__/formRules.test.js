/**
 * The forms hub rules: states read as words, history lines name the people,
 * half-filled drafts save cleanly, and fields keep their sections in order.
 */
import { cleanValues, groupBySection, historyLabel, hubTabs, statusShort, statusText } from '../formRules';
import { valueText } from '../FieldInput';

test('states are words, with who the form waits on', () => {
  const waiting = { status: 'under_review', waitingOn: { roleKey: 'master', roleName: 'Master', step: 1, of: 2 } };
  expect(statusText(waiting)).toBe('Waiting for Master (step 1 of 2)');
  expect(statusShort(waiting)).toBe('Waiting: Master');
  expect(statusText({ status: 'returned' })).toBe('Returned to the author');
  expect(statusText({ status: 'void', voidReason: 'Started by mistake' })).toBe('Cancelled: Started by mistake');
  expect(statusShort({ status: 'draft' })).toBe('Draft');
});

test('history lines say who it went to and what was raised', () => {
  expect(historyLabel({ action: 'forwarded', forwardedTo: 'Anna Lee' })).toBe('Forwarded to Anna Lee');
  expect(historyLabel({ action: 'raised', linkedRecord: { reference: 'QHS-NCR-26-000004' } })).toBe('Raised QHS-NCR-26-000004');
  expect(historyLabel({ action: 'returned' })).toBe('Returned to author');
});

test('a half-filled draft drops blank answers', () => {
  expect(cleanValues({
    port: 'Rotterdam', berth: '', qty: 0, ok: false,
    checks: { 'Area cleared': 'yes', 'Fire watch posted': '' },
    garbage: [{ category: 'A Plastics', quantityM3: 1 }, { category: '', quantityM3: '' }],
    empty: [],
  })).toEqual({
    port: 'Rotterdam', qty: 0, ok: false,
    checks: { 'Area cleared': 'yes' },
    garbage: [{ category: 'A Plastics', quantityM3: 1 }],
  });
});

test('fields stay in form order within their sections', () => {
  const groups = groupBySection([
    { key: 'a', section: '1. Event' }, { key: 'b', section: '1. Event' }, { key: 'c', section: '2. Action' },
  ]);
  expect(groups.map(([t, f]) => [t, f.map((x) => x.key)])).toEqual([['1. Event', ['a', 'b']], ['2. Action', ['c']]]);
});

test('tabs: vessel forms by category, office forms by department', () => {
  const t = [
    { side: 'vessel', category: 'Safety', departmentCode: 'VSL' },
    { side: 'vessel', category: 'Environment', departmentCode: 'VSL' },
    { side: 'office', category: 'Audit', departmentCode: 'QHS' },
  ];
  expect(hubTabs(t, 'vessel')).toEqual(['Environment', 'Safety']);
  expect(hubTabs(t, 'office')).toEqual(['QHS']);
});

test('read-only values print plainly', () => {
  expect(valueText({ type: 'yesno' }, false)).toBe('No');
  expect(valueText({ type: 'number', unit: '% LEL' }, 4)).toBe('4 % LEL');
  expect(valueText({ type: 'multiselect' }, ['Helmet', 'Gloves'])).toBe('Helmet, Gloves');
  expect(valueText({ type: 'text' }, '')).toBe('—');
});
