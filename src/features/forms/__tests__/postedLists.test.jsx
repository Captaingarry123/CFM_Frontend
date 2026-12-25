import React from 'react';
import { render, screen } from '@testing-library/react';
import FormRecordsScreen from '../FormRecordsScreen';
import { answersOfLast, inForce } from '../postedLists';
import { shipRecords } from '../../../pages/vessel/crewPortals/shared/shipRecords';
import { clearSession, setSession } from '../../../services/v2/apiV2Client';
import { getFormRecord, listFormRecords, listFormTemplates } from '../../../services/v2/formsApi';

jest.mock('../../../services/v2/formsApi');

const list = (id, validFrom, more = {}) => ({
  id, reference: `TST-MUS-${id}`, status: 'closed', closedAt: `${validFrom}T08:00:00Z`, submittedAt: `${validFrom}T07:00:00Z`, createdBy: { name: 'Ben Roy' },
  vessel: { id: 'v1', name: 'MV Test' }, template: { starterKey: 'muster-list', title: 'Muster list' },
  values: { validFrom, alarm: `Alarm of ${id}`, covered: { Doors: 'yes' }, people: [{ name: 'Asha Rao' }] }, ...more,
});

beforeEach(() => {
  jest.resetAllMocks();
  listFormTemplates.mockResolvedValue({ items: [] });
  setSession('token', { id: 'u1', fullName: 'Asha Rao' });
});
afterEach(clearSession);

test('the list in force is the newest accepted one that has started, for each ship', () => {
  const records = [
    list('OLD', '2026-11-01'), list('NOW', '2026-12-01'), list('NEXT', '2027-01-05'), list('SENT', '2026-12-10', { status: 'submitted' }),
    list('OTHER', '2026-10-01', { vessel: { id: 'v2' } }),
  ];
  expect(inForce(records, '2026-12-25').map((r) => r.id)).toEqual(['NOW', 'OTHER']);
  expect(inForce([], '2026-12-25')).toEqual([]);
  // Night orders of the night before last are not shown as orders any more.
  const night = (id, validFrom) => list(id, validFrom, { template: { starterKey: 'night-orders' } });
  expect(inForce([night('N1', '2026-12-23')], '2026-12-25')).toEqual([]);
  expect(inForce([night('N1', '2026-12-23'), night('N2', '2026-12-24')], '2026-12-25').map((r) => r.id)).toEqual(['N2']);
});

test('a menu ends after a week and a work plan after its day, but the next menu still starts from it', async () => {
  const of = (starterKey, validFrom, values = {}) => list(starterKey, validFrom, { template: { starterKey }, values: { validFrom, ...values } });
  const both = [of('weekly-menu', '2026-12-19'), of('work-plan-deck', '2026-12-25')];
  expect(inForce(both, '2026-12-25').map((r) => r.id)).toEqual(['weekly-menu', 'work-plan-deck']);
  expect(inForce(both, '2026-12-26')).toEqual([]);
  listFormRecords.mockResolvedValue({ items: [of('weekly-menu', '2020-01-01', { persons: 22, days: [{ date: '2020-01-01', lunch: 'Fish' }] })] });
  expect((await answersOfLast('weekly-menu', 'v1')).answers).toEqual({ persons: 22, days: [{ lunch: 'Fish' }] });
});

test('a new list starts from the last one of the same ship, without its date and checks', async () => {
  listFormRecords.mockResolvedValue({ items: [list('OLD', '2026-11-01'), list('NOW', '2026-12-01')] });
  const last = await answersOfLast('muster-list', 'v1');
  expect(last.reference).toBe('TST-MUS-NOW');
  expect(last.answers).toEqual({ alarm: 'Alarm of NOW', people: [{ name: 'Asha Rao' }] });
  expect(await answersOfLast('muster-list', 'v2')).toBeNull();
});

test('the muster list page shows the list in force in full, or says there is none', async () => {
  const record = list('NOW', '2026-12-01');
  listFormRecords.mockResolvedValue({ items: [record], total: 1 });
  getFormRecord.mockResolvedValue({ ...record, fields: [{ key: 'alarm', label: 'Alarm', type: 'textarea' }] });
  const { unmount } = render(<FormRecordsScreen {...shipRecords('cook-steward', 's-emergency')} />);
  expect(await screen.findByText('Alarm of NOW')).toBeInTheDocument();
  unmount();
  listFormRecords.mockResolvedValue({ items: [], total: 0 });
  render(<FormRecordsScreen {...shipRecords('cook-steward', 's-emergency')} />);
  expect(await screen.findByText(/Nothing is here for this ship/)).toBeInTheDocument();
});
