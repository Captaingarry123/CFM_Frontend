import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ContractsScreen, { stagesNeedingAction } from '../ContractsScreen';
import { validateContract, toPayload } from '../ContractForm';
import * as api from '../../../services/contractsApi';

jest.mock('../../../services/contractsApi');
jest.mock('react-hot-toast', () => ({ __esModule: true, default: { success: jest.fn(), error: jest.fn() } }));

const doc = {
  id: 'c1', ref: 'CT-0001', kind: 'contract', crewName: 'Sample Crew', rank: 'AB', vesselName: 'Sample Vessel', stage: 'supt_review',
  history: [{ action: 'submit', label: 'Submit for check', toStage: 'supt_review', by: { name: 'Officer One', role: 'Crewing Officer' }, at: '2026-12-08T05:00:00Z' }],
};

beforeEach(() => {
  api.listContracts.mockResolvedValue({ items: [doc], total: 1 });
  api.getContract.mockResolvedValue(doc);
  api.contractAction.mockResolvedValue({ ...doc, stage: 'draft' });
  api.contractsErrorMessage.mockImplementation((e, f) => f);
});

test('each role sees its own work queue', () => {
  expect(stagesNeedingAction('crewing-officer').sort()).toEqual(['draft', 'with_crew']);
  expect(stagesNeedingAction('crew-supt')).toEqual(['supt_review']);
  expect(stagesNeedingAction('crewing-manager')).toEqual(['manager_approval']);
  expect(stagesNeedingAction('hr-director')).toEqual([]);
});

test('Superintendent opens a document, sees the history, and must give a reason to return it', async () => {
  render(<ContractsScreen role="crew-supt" />);
  await waitFor(() => expect(api.listContracts).toHaveBeenCalledWith(expect.objectContaining({ stage: 'supt_review', page: 1, pageSize: 25 })));
  fireEvent.click(await screen.findByText('Sample Crew'));
  expect(await screen.findByText('Officer One')).toBeInTheDocument();
  expect(screen.queryByText('New draft')).not.toBeInTheDocument();

  fireEvent.click(screen.getByText('Return for changes'));
  fireEvent.click(screen.getByText('Confirm return for changes'));
  expect(await screen.findByRole('alert')).toHaveTextContent(/reason/);
  expect(api.contractAction).not.toHaveBeenCalled();

  fireEvent.change(screen.getByRole('textbox', { name: /Reason/ }), { target: { value: 'Wage below CBA scale' } });
  fireEvent.click(screen.getByText('Confirm return for changes'));
  await waitFor(() => expect(api.contractAction).toHaveBeenCalledWith('c1', 'return', 'Wage below CBA scale'));
});

test('HR Director can view but has no actions and no "Needs my action" tab', async () => {
  render(<ContractsScreen role="hr-director" />);
  fireEvent.click(await screen.findByText('Sample Crew'));
  await screen.findByText('Officer One');
  expect(screen.queryByText('Return for changes')).not.toBeInTheDocument();
  expect(screen.queryByText('Needs my action')).not.toBeInTheDocument();
});

test('draft validation', () => {
  const ok = { crewId: 'x', rank: 'AB', vesselId: 'v1', startDate: '2026-12-10', durationMonths: '9', wage: '1500' };
  expect(validateContract(ok)).toBe('');
  expect(validateContract({ ...ok, durationMonths: '12' })).toMatch(/less than 12 months/);
  expect(validateContract({ ...ok, wage: '0' })).toMatch(/wage/);
  expect(validateContract({ ...ok, crewId: '' })).toMatch(/Crew member/);
});

test('payload uses ids and numbers, and an edit cannot change crew or document type', () => {
  const v = { kind: 'contract', crewId: 'c-uuid', vesselId: 'v-uuid', rank: 'AB', startDate: '2026-12-20', durationMonths: '9', wage: '1500.5', currency: 'USD', joiningPort: '', agreement: ' ', notes: '' };
  expect(toPayload(v, false)).toMatchObject({ kind: 'contract', crewId: 'c-uuid', vesselId: 'v-uuid', durationMonths: 9, wage: 1500.5, joiningPort: null, agreement: null });
  const edit = toPayload(v, true);
  expect(edit.crewId).toBeUndefined();
  expect(edit.kind).toBeUndefined();
});
