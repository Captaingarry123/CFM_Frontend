/** Real logins get real records, the demo login gets the examples, and a job is closed the way the server asks. */
import React from 'react';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import TechDexPms from '../TechDexPms';
import * as api from '../../../../services/v2/maintenanceApi';
import { getMyVessels } from '../../../../services/v2/formsApi';
import { resumeSession } from '../../../../services/v2/apiV2Client';

jest.mock('../../../../services/v2/maintenanceApi');
jest.mock('../../../../services/v2/formsApi');
jest.mock('../../../../services/v2/apiV2Client', () => ({ ...jest.requireActual('../../../../services/v2/apiV2Client'), resumeSession: jest.fn() }));
jest.mock('../../../../contexts/AuthContext', () => ({ useAuth: () => ({ user: null, logout: jest.fn() }) }));

const none = { overdue: 0, due: 0, postponed: 0, scheduled: 0, awaiting_verification: 0 };
const summary = {
  vesselId: 'v1', open: { ...none, overdue: 1 }, mine: none, statutory: none, departments: [], figures: {}, regulations: [], equipment: 1, plans: 1,
  rights: { aboard: true, technicalAshore: false, planDepartments: ['deck'] }, ranks: [{ key: 'bosun', name: 'Bosun' }], policy: { secondPersonVerifies: false, deferralNeedsApproval: false, nameFromLogin: false },
};
const job = {
  id: 'j1', ref: 'JOB-1', kind: 'planned', title: 'Grease the windlass', equipment: { id: 'e1', code: '431.01', name: 'Windlass', totalHours: 900, counterHours: 900 },
  department: 'deck', roleName: 'Bosun', priority: 'C', statutory: false, state: 'overdue', dueOn: null, dueHours: 850, hoursLeft: -50, expectedOn: null, interval: { count: null, unit: null, hours: 100 },
  done: null, files: [], may: { closeOut: true, noteProgress: true, postpone: true, cancel: false },
};
const draw = () => render(<MemoryRouter><TechDexPms /></MemoryRouter>);

beforeEach(() => {
  window.matchMedia = () => ({ matches: false }); // the toasts ask for it, jsdom has none
  sessionStorage.clear();
  resumeSession.mockReturnValue({ id: 'u1', fullName: 'Asha Rao' });
  getMyVessels.mockResolvedValue({ items: [{ id: 'v1', name: 'MV Real' }] });
  api.getMaintenanceSummary.mockResolvedValue(summary);
  api.listAllEquipment.mockResolvedValue([]);
  api.listJobs.mockResolvedValue({ items: [job], total: 1, page: 1, pageSize: 25, counts: {} });
  api.getJob.mockResolvedValue(job);
  api.takeJobStep.mockResolvedValue({});
});

test('a real login sees the jobs of the ship, and closes one with the hours the server needs', async () => {
  draw();
  fireEvent.click(await screen.findByRole('button', { name: 'Open JOB-1' }));
  const save = await screen.findByRole('button', { name: 'Close out job' });
  const type = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
  type(/Crew name/, 'J. Halvorsen');
  type(/Crew UID/, 'SEA-4471');
  type(/Work performed/, 'Greased all points');
  type(/Result/, 'Completed');
  fireEvent.click(screen.getByLabelText(/I confirm the work/));
  expect(save).toBeDisabled(); // no hours yet
  type(/Counter showed/, '905');
  type(/Disposition/, 'defer');
  expect(save).toBeDisabled(); // completed and deferred do not go together
  type(/Disposition/, 'close');
  fireEvent.click(save);
  await waitFor(() => expect(api.takeJobStep).toHaveBeenCalledWith('j1', 'close-out', expect.objectContaining({
    counterHours: 905, findings: 'Greased all points', crewName: 'J. Halvorsen', crewNo: 'SEA-4471', confirmed: true, disposition: 'close', result: 'good' })));
});

test('a refusal of the server is shown, and nothing typed is lost', async () => {
  api.takeJobStep.mockRejectedValue({ response: { data: { message: 'The counter cannot go back' } } });
  draw();
  fireEvent.click(await screen.findByRole('button', { name: 'Open JOB-1' }));
  fireEvent.click(await screen.findByRole('button', { name: 'Details and other steps' }));
  fireEvent.click(await screen.findByRole('button', { name: 'Not finished yet' }));
  fireEvent.change(screen.getByLabelText(/what it waits for/), { target: { value: 'Waiting for grease' } });
  fireEvent.click(screen.getByRole('button', { name: 'Save note' }));
  expect(await screen.findByRole('alert')).toHaveTextContent('The counter cannot go back');
  expect(screen.getByLabelText(/what it waits for/)).toHaveValue('Waiting for grease');
});

test('without a login it asks for one, and without a ship it says so', async () => {
  resumeSession.mockReturnValue(null);
  const { unmount } = draw();
  expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  unmount();
  resumeSession.mockReturnValue({ id: 'u1', fullName: 'Asha Rao' });
  getMyVessels.mockResolvedValue({ items: [] });
  draw();
  expect(await screen.findByText(/not signed on to a ship/)).toBeInTheDocument();
});

test('the examples are for the demo login only', async () => {
  sessionStorage.setItem('crewPortalSession', JSON.stringify({ demoLogin: true }));
  const { container } = draw();
  await waitFor(() => expect(within(container).queryByText(/Signed in as/)).toBeNull());
  expect(getMyVessels).not.toHaveBeenCalled();
});
