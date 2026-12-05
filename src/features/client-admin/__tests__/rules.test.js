/**
 * The small rules the admin screens depend on: which action a vessel selection
 * allows, when an edit needs a reason, how history describes a change, and how
 * v2 errors read.
 */
import { selectionAction } from '../VesselHubScreen';
import { accessChanged, roleOptions } from '../UsersScreen';
import { describeChange } from '../HistoryPanel';
import { currentAssignments } from '../LeaveCoverScreen';
import { v2ErrorMessage } from '../../../services/v2/apiV2Client';
import { dayStart, toDay } from '../../../services/v2/clientAdminApi';

const owned = (id) => ({ id, owners: { CRW: { owner: { userId: 'u1', name: 'A' }, cover: null } } });
const free = (id) => ({ id, owners: { CRW: { owner: null, cover: null } } });

test('vessel selection: unowned → assign, owned → transfer, mixed → neither', () => {
  expect(selectionAction([], 'CRW')).toBe('none');
  expect(selectionAction([free('1'), free('2')], 'CRW')).toBe('assign');
  expect(selectionAction([owned('1'), owned('2')], 'CRW')).toBe('transfer');
  expect(selectionAction([owned('1'), free('2')], 'CRW')).toBe('mixed');
  // Ownership is per area: a crewing owner does not make it owned for Technical.
  expect(selectionAction([owned('1')], 'TEC')).toBe('assign');
});

test('a reason is needed only for role, status or access date changes', () => {
  const user = { roleKey: 'crewing-officer', status: 'active', accessValidFrom: '2026-01-01T00:00:00.000Z', accessValidUntil: null };
  const form = { roleKey: 'crewing-officer', status: 'active', accessValidFrom: '2026-01-01', accessValidUntil: '' };
  expect(accessChanged(user, form)).toBe(false);
  expect(accessChanged(user, { ...form, status: 'suspended' })).toBe(true);
  expect(accessChanged(user, { ...form, roleKey: 'crew-supt' })).toBe(true);
  expect(accessChanged(user, { ...form, accessValidUntil: '2026-06-30' })).toBe(true);
});

test('role options read "Department — Role"', () => {
  const ref = { departments: [{ code: 'CRW', name: 'HR & Crewing' }], roles: [{ key: 'crewing-officer', departmentCode: 'CRW', name: 'Crewing Officer' }] };
  expect(roleOptions(ref)).toEqual([{ value: 'crewing-officer', label: 'HR & Crewing — Crewing Officer' }]);
  expect(roleOptions(null)).toEqual([]);
});

test('history lists only the fields that changed', () => {
  expect(describeChange(null, { a: 1 })).toBe('Created');
  expect(describeChange({ status: 'active', name: 'X', updatedAt: '1' }, { status: 'suspended', name: 'X', updatedAt: '2' }))
    .toBe('status: active → suspended');
  expect(describeChange({ accessValidUntil: null }, { accessValidUntil: '2026-06-30' })).toBe('accessValidUntil: — → 2026-06-30');
});

test('leave cover shows only live and upcoming assignments', () => {
  const now = new Date('2026-06-01T00:00:00Z');
  const rows = [
    { id: 'live', endedAt: null, validUntil: null },
    { id: 'ended', endedAt: '2026-05-01T00:00:00Z', validUntil: null },
    { id: 'expired', endedAt: null, validUntil: '2026-05-31T00:00:00Z' },
    { id: 'future-end', endedAt: null, validUntil: '2026-07-01T00:00:00Z' },
  ];
  expect(currentAssignments(rows, now).map((r) => r.id)).toEqual(['live', 'future-end']);
});

test('v2 errors list field problems and the request reference', () => {
  const err = { response: { status: 400, data: { message: 'Some fields are missing or invalid', details: [{ field: 'imo', message: 'IMO number must be 7 digits' }], requestId: 'abcdef123456' } } };
  expect(v2ErrorMessage(err)).toBe('Some fields are missing or invalid: imo: IMO number must be 7 digits (ref abcdef12)');
  expect(v2ErrorMessage({})).toMatch(/Cannot reach the server/);
});

test('date inputs map to the start of the day in UTC and back', () => {
  expect(dayStart('2026-03-15')).toBe('2026-03-15T00:00:00.000Z');
  expect(dayStart('')).toBeNull();
  expect(toDay('2026-03-15T00:00:00.000Z')).toBe('2026-03-15');
});
