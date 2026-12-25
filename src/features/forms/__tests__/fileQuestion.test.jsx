import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import FieldInput from '../FieldInput';
import FormDialog from '../FormDialog';
import FormsLibraryScreen from '../FormsLibraryScreen';
import RecordView from '../RecordView';
import { summaryOf } from '../formRules';
import { shipRecords } from '../../../pages/vessel/crewPortals/shared/shipRecords';
import { clearSession, setSession } from '../../../services/v2/apiV2Client';
import {
  getFormRecord, getStarterLibrary, installStarterForms, listFormTemplates, startFormRecord, submitFormRecord,
} from '../../../services/v2/formsApi';
import { getMyVessels } from '../../../services/v2/managementApi';
import { downloadFile, uploadFile } from '../../../services/v2/filesApi';

jest.mock('../../../services/v2/formsApi');
jest.mock('../../../services/v2/managementApi');
jest.mock('../../../services/v2/filesApi', () => ({ ...jest.requireActual('../../../services/v2/filesApi'), uploadFile: jest.fn(), downloadFile: jest.fn() }));

const scan = { key: 'scan', label: 'Scan of the certificate', type: 'file', required: true };

beforeEach(() => {
  jest.resetAllMocks();
  getMyVessels.mockResolvedValue({ items: [{ id: 'v1', name: 'MV Test', code: 'TST' }] });
  setSession('token', { id: 'u1', fullName: 'Ben Roy' });
});
afterEach(clearSession);

test('a form with a file waits for the upload, then sends the file with the answers', async () => {
  let arrive;
  uploadFile.mockReturnValue(new Promise((resolve) => { arrive = resolve; }));
  listFormTemplates.mockResolvedValue({ items: [{ id: 't1', starterKey: 'certificate-renewal', version: { fields: [scan, { key: 'remarks', label: 'Remarks', type: 'text' }] } }] });
  startFormRecord.mockResolvedValue({ id: 'd1' });
  submitFormRecord.mockResolvedValue({ id: 'd1', reference: 'TST-CRT-1' });
  render(<FormDialog name="certificate" onClose={jest.fn()} />);
  fireEvent.click(await screen.findByRole('button', { name: 'MV Test (TST)' }));
  expect(screen.getByText('Still needed: Scan of the certificate')).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Scan of the certificate'), { target: { files: [new File(['%PDF'], 'stcw.pdf', { type: 'application/pdf' })] } });
  expect(await screen.findByRole('button', { name: 'Uploading…' })).toBeDisabled();
  arrive({ id: 'f1', name: 'stcw.pdf' });
  await waitFor(() => expect(screen.getByRole('button', { name: 'Send' })).toBeEnabled());
  fireEvent.click(screen.getByRole('button', { name: 'Send' }));
  await waitFor(() => expect(startFormRecord).toHaveBeenCalledWith({ templateId: 't1', vesselId: 'v1', values: { scan: [{ fileId: 'f1', name: 'stcw.pdf' }] } }));
  expect(await screen.findByText('TST-CRT-1')).toBeInTheDocument();
});

test('a reviewer opens the file from the record', async () => {
  getFormRecord.mockResolvedValue({
    id: 'r1', reference: 'TST-CRT-1', status: 'submitted', createdBy: { name: 'Asha Rao' }, createdAt: '2026-12-20T08:00:00Z',
    template: { title: 'Renewed crew certificate', category: 'Crew', code: 'CRT' }, templateVersion: { number: 2 },
    fields: [scan], values: { scan: [{ fileId: 'f1', name: 'stcw.pdf', sha256: 'ab' }] }, history: [], canReview: true,
  });
  render(<RecordView recordId="r1" onClose={jest.fn()} />);
  fireEvent.click(await screen.findByRole('button', { name: 'stcw.pdf' }));
  expect(downloadFile).toHaveBeenCalledWith('f1', 'stcw.pdf');
});

test('the library offers an update for a form DexCentral improved', async () => {
  getStarterLibrary.mockResolvedValue({ items: [
    { key: 'certificate-renewal', side: 'vessel', category: 'Crew', code: 'CRT', title: 'Renewed crew certificate', basis: 'sms', installed: true, update: true },
  ] });
  listFormTemplates.mockResolvedValue({ items: [] });
  installStarterForms.mockResolvedValue({ installed: [], updated: ['certificate-renewal'] });
  render(<FormsLibraryScreen />);
  fireEvent.click(await screen.findByRole('button', { name: 'Update' }));
  expect(installStarterForms).toHaveBeenCalledWith(['certificate-renewal']);
  expect(screen.getByText(/a form your company changed is never updated/)).toBeInTheDocument();
  await waitFor(() => expect(getStarterLibrary).toHaveBeenCalledTimes(2));
});

test('voyage and cargo screens show records for every rank that has them', () => {
  ['master', 'chief-officer', 'second-officer', 'third-officer'].forEach((portal) => {
    expect(shipRecords(portal, 's-voyage').forms).toEqual(['voyagePlan']);
    expect(shipRecords(portal, 's-cargo').forms).toEqual(['cargoPlan', 'cargoLog']);
  });
  expect(summaryOf({ voyageNumber: '26-114', toPort: 'Mumbai' })).toBe('Mumbai');
});

test('a number question shows its unit while it is typed', () => {
  render(<FieldInput field={{ key: 'sulphur', label: 'Sulphur', type: 'number', unit: '% m/m', required: true }} onChange={jest.fn()} />);
  expect(screen.getByText(/Sulphur \(% m\/m\)/)).toBeInTheDocument();
});
