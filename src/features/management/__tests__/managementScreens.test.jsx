import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as api from '../../../services/v2/managementApi';
import { listSuppliers } from '../../../services/v2/suppliersApi';
import { resumeSession } from '../../../services/v2/apiV2Client';
import { DepartmentReportsScreen, OffHireScreen, SpendingRequestsScreen } from '..';

jest.mock('../../../services/v2/managementApi');
jest.mock('../../../services/v2/suppliersApi');
jest.mock('../../../services/v2/apiV2Client', () => ({
  ...jest.requireActual('../../../services/v2/apiV2Client'),
  resumeSession: jest.fn(),
}));

const signIn = (roleKey) => resumeSession.mockReturnValue({ id: 'u1', fullName: 'Test Person', roleKey });
const item = (over) => ({
  id: 'x', title: 'Technical report', period: '2026-11', dueAt: '2026-12-05T00:00:00Z', status: 'missing', relation: 'copy',
  from: { roleName: 'Technical Director', names: ['A. Person'] }, to: { roleName: 'Managing Director' }, record: null, ...over,
});

beforeEach(() => {
  jest.clearAllMocks();
  listSuppliers.mockResolvedValue({ items: [{ id: 's1', name: 'Nordic Service A/S', countryName: 'Denmark', statusText: 'Screened', usable: true }], may: { add: true } });
  api.getMyVessels.mockResolvedValue({ items: [{ id: 'v1', code: 'AUR', name: 'MV Aurora' }] });
});

test('asks for the new login before it shows anything', () => {
  resumeSession.mockReturnValue(null);
  render(<DepartmentReportsScreen />);
  expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  expect(api.getDepartmentReports).not.toHaveBeenCalled();
});

test('the Fleet Director sees that a report did not come, and from whom', async () => {
  signIn('fleet-director');
  api.getDepartmentReports.mockResolvedValue({ items: [item()], mine: [] });
  render(<DepartmentReportsScreen />);
  expect(await screen.findByText('Technical Director: A. Person')).toBeInTheDocument();
  expect(screen.getByText('November 2026')).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /^write/i })).not.toBeInTheDocument();
});

test('a report is sent with only the figures that were typed', async () => {
  signIn('tech-director');
  const mine = [{ reportKey: 'technical-monthly', title: 'Technical report', periods: ['2026-11'], figures: [{ key: 'offHire', label: 'Off-hire hours' }, { key: 'defects', label: 'Open defects' }] }];
  api.getDepartmentReports.mockResolvedValue({ items: [item({ relation: 'send' })], mine });
  api.raiseRecord.mockResolvedValue({ ref: 'DRP-1' });
  render(<DepartmentReportsScreen />);
  fireEvent.click(await screen.findByRole('button', { name: 'Write technical report' }));
  expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled();
  fireEvent.click(screen.getByRole('button', { name: 'On track' }));
  fireEvent.change(screen.getByLabelText(/^Main message/), { target: { value: 'All well' } });
  fireEvent.change(screen.getByLabelText('Open defects'), { target: { value: '4' } });
  fireEvent.click(screen.getByRole('button', { name: 'Send' }));
  await waitFor(() => expect(api.raiseRecord).toHaveBeenCalledTimes(1));
  expect(api.raiseRecord.mock.calls[0][0].data.figures).toEqual({ offHire: null, defects: 4 });
  await waitFor(() => expect(screen.queryByRole('button', { name: 'Send' })).not.toBeInTheDocument());
});

test('a list that cannot be loaded says so and shows no empty table', async () => {
  signIn('ops-manager');
  api.listRecords.mockRejectedValue(new Error('x'));
  render(<OffHireScreen />);
  expect(await screen.findByRole('alert')).toBeInTheDocument();
  expect(screen.queryByText('No vessels in this list')).not.toBeInTheDocument();
});

test('the Managing Director approves spending but does not ask for it', async () => {
  signIn('md-director');
  api.listRecords.mockResolvedValue({ total: 1, items: [{ id: 'r', ref: 'MAR-1', title: 'Crankshaft', data: { kind: 'repair', amount: 1500, currency: 'USD', inBudget: false }, owner: { roleName: 'Managing Director' } }] });
  render(<SpendingRequestsScreen />);
  expect((await screen.findAllByText('USD 1,500')).length).toBeGreaterThan(0);
  expect(screen.queryByRole('button', { name: /new spending request/i })).not.toBeInTheDocument();
});

test('off-hire is reported for a vessel found by name', async () => {
  signIn('port-captain');
  api.listRecords.mockResolvedValue({ total: 0, items: [] });
  api.raiseRecord.mockResolvedValue({ ref: 'OFH-1' });
  render(<OffHireScreen />);
  fireEvent.click(await screen.findByRole('button', { name: 'Report a stopped vessel' }));
  fireEvent.click(await screen.findByRole('button', { name: 'MV Aurora (AUR)' }));
  ['Off-hire', 'Machinery breakdown', 'Yes'].forEach((name) => fireEvent.click(screen.getByRole('button', { name })));
  fireEvent.change(screen.getByLabelText(/^Stopped at/), { target: { value: '2026-12-01T08:00' } });
  fireEvent.change(screen.getByLabelText('Place'), { target: { value: 'Singapore' } });
  fireEvent.change(screen.getByLabelText('What happened'), { target: { value: 'No start air' } });
  fireEvent.click(screen.getByRole('button', { name: 'Send' }));
  await waitFor(() => expect(api.raiseRecord).toHaveBeenCalledWith(expect.objectContaining({ workflow: 'OFH', vesselId: 'v1' })));
  await waitFor(() => expect(screen.queryByRole('button', { name: 'Send' })).not.toBeInTheDocument());
});

test('a possible split purchase is questioned, and sent once the reason is given', async () => {
  signIn('tech-superintendent');
  api.listRecords.mockResolvedValue({ total: 0, items: [] });
  const similar = [{ ref: 'TEC-MAR-26-000001', title: 'Turbocharger', amount: 6000, status: 'done', raisedAt: '2026-12-10T08:00:00Z', raisedBy: 'Tom Ray' }];
  api.raiseRecord
    .mockRejectedValueOnce({ response: { data: { error: 'possible_split', details: { days: 30, currency: 'USD', total: 11000, similar } } } })
    .mockResolvedValueOnce({ ref: 'TEC-MAR-26-000002' });
  render(<SpendingRequestsScreen />);
  fireEvent.click(await screen.findByRole('button', { name: /new spending request/i }));
  const type = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
  type('What is it for', 'Crane wire');
  ['Repair', 'No'].forEach((name) => fireEvent.click(screen.getByRole('button', { name })));
  type('Amount', '5000');
  expect(screen.getByText(/Still needed: Supplier/)).toBeInTheDocument();
  type(/^Supplier/, 'nord');
  fireEvent.click(await screen.findByRole('button', { name: /^Nordic Service A\/S/ }));
  type('Why it is needed', 'Worn out');
  type('What happens without it', 'No cargo work');
  fireEvent.click(screen.getByRole('button', { name: 'Send' }));

  expect(await screen.findByText(/USD 11,000/)).toBeInTheDocument();
  expect(screen.getByText('TEC-MAR-26-000001')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled();
  type(/^Why it is a separate purchase/, 'Crane, not the engine');
  fireEvent.click(screen.getByRole('button', { name: 'Send' }));
  await waitFor(() => expect(api.raiseRecord).toHaveBeenCalledTimes(2));
  const { data } = api.raiseRecord.mock.calls[1][0];
  expect(data).toMatchObject({ supplierId: 's1', amount: 5000, separateReason: 'Crane, not the engine' });
  expect(data).not.toHaveProperty('similar');
  await waitFor(() => expect(screen.queryByRole('button', { name: 'Send' })).not.toBeInTheDocument());
});
