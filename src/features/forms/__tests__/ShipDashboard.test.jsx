import React from 'react';
import { render, screen } from '@testing-library/react';
import ShipDashboard from '../ShipDashboard';
import { latestSent } from '../formRules';
import { clearSession, setSession } from '../../../services/v2/apiV2Client';
import { listFormRecords } from '../../../services/v2/formsApi';

jest.mock('../../../services/v2/formsApi');

const record = (id, submittedAt, more) => ({
  id, submittedAt, reference: `TST-${id}`, status: 'submitted', values: { title: `About ${id}` }, template: { title: 'Drill report' }, createdBy: { name: 'Ben Roy' }, ...more,
});

beforeEach(() => {
  jest.resetAllMocks();
  setSession('token', { id: 'u1', fullName: 'Asha Rao' });
});
afterEach(clearSession);

test('shows what waits for me, and the newest record that was sent', async () => {
  listFormRecords.mockImplementation(async (p) => {
    if (p.waitingOnMe) return { items: [record('W1', '2026-12-20T10:00:00Z')], total: 1 };
    if (p.starterKeys?.includes('drill-report')) return { items: [record('OLD', '2026-11-01T10:00:00Z'), record('NEW', '2026-12-01T10:00:00Z')], total: 2 };
    if (p.open) return { items: [], total: 37 };
    return { items: [], total: 0 };
  });
  render(<ShipDashboard />);
  expect(await screen.findByText('Drill report, TST-W1')).toBeInTheDocument();
  expect(screen.getByText('37')).toBeInTheDocument();
  expect(screen.getByText('About NEW')).toBeInTheDocument();
  expect(screen.queryByText('About OLD')).not.toBeInTheDocument();
  expect(screen.getAllByText('None found')).toHaveLength(5);
});

test('a failed load never says that nothing waits', async () => {
  listFormRecords.mockRejectedValue(new Error('offline'));
  render(<ShipDashboard />);
  expect(await screen.findByRole('alert')).toHaveTextContent('Cannot reach the server');
  expect(screen.queryByText(/Nothing needs your attention/)).not.toBeInTheDocument();
});

test('the latest of no records is nothing', () => expect(latestSent([])).toBeUndefined());
