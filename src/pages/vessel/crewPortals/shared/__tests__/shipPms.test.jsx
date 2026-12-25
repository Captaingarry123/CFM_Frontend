/** The PMS page of a rank portal: examples for the demo login, the ship's own jobs for everybody else. */
import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import TechDexPmsScreen from '../TechDexPmsScreen';
import PortalScreen from '../PortalScreen';
import { isExample } from '../shipRecords';
import * as api from '../../../../../services/v2/maintenanceApi';
import { getMyVessels } from '../../../../../services/v2/formsApi';
import { resumeSession } from '../../../../../services/v2/apiV2Client';

jest.mock('../../../../../services/v2/maintenanceApi');
jest.mock('../../../../../services/v2/formsApi');
jest.mock('../../../../../services/v2/apiV2Client', () => ({ ...jest.requireActual('../../../../../services/v2/apiV2Client'), resumeSession: jest.fn() }));
jest.mock('../../../../../contexts/AuthContext', () => ({ useAuth: () => ({ user: null }) }));

const example = [{ jobId: 'PMS-CO-0310', equipment: 'Winch', task: 'Example', dueDate: '20-Jun-2026', status: 'Overdue' }];
const job = {
  id: 'j1', ref: 'ALFA-CO-PMS-26-0001', kind: 'planned', title: 'Grease the windlass', equipment: { code: '431.01', name: 'Windlass', totalHours: null, counterHours: null }, department: 'deck', roleName: 'Chief Officer',
  priority: 'C', state: 'overdue', dueOn: '2026-12-01', dueHours: null, interval: { count: 1, unit: 'months', hours: null }, files: [], done: null, may: {},
};
const draw = (activeScreen = 's-pms') => render(<PortalScreen id="s-pms" screenId="s-pms" activeScreen={activeScreen}><TechDexPmsScreen jobs={example} /></PortalScreen>);

beforeEach(() => {
  sessionStorage.clear();
  jest.clearAllMocks();
  resumeSession.mockReturnValue({ id: 'u1', fullName: 'Asha Rao' });
  getMyVessels.mockResolvedValue({ items: [{ id: 'v1', name: 'MV Real' }] });
  api.getMaintenanceSummary.mockResolvedValue({ departments: [], ranks: [], policy: {} });
  api.listJobs.mockResolvedValue({ items: [job], total: 1 });
  api.getJob.mockResolvedValue(job);
});

test('real crew get the launch button and their own jobs, and View opens the job', async () => {
  draw();
  expect(screen.getByRole('button', { name: /Launch TechDex PMS/ })).toBeInTheDocument();
  expect(await screen.findByText('ALFA-CO-PMS-26-0001')).toBeInTheDocument();
  expect(screen.queryByText('PMS-CO-0310')).toBeNull();
  expect(api.listJobs).toHaveBeenCalledWith(expect.objectContaining({ vesselId: 'v1', mine: 'true' }));
  fireEvent.click(screen.getByRole('button', { name: 'View' }));
  expect(await screen.findByRole('heading', { name: 'Grease the windlass' })).toBeInTheDocument();
  expect(isExample('chief-officer', 's-pms')).toBe(false);
});

test('a screen that is not open asks the server for nothing', () => {
  draw('s-dash');
  expect(getMyVessels).not.toHaveBeenCalled();
});

test('the demo login keeps the examples', () => {
  sessionStorage.setItem('crewPortalSession', JSON.stringify({ demoLogin: true }));
  draw();
  expect(screen.getByText('PMS-CO-0310')).toBeInTheDocument();
  expect(getMyVessels).not.toHaveBeenCalled();
  expect(isExample('chief-officer', 's-pms')).toBe(true);
});
