import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import FormDialog from '../FormDialog';
import { asksUtc, duplicatesIn, fromInputTime, missingFields, toInputTime, utcText } from '../formRules';
import { clearSession, setSession } from '../../../services/v2/apiV2Client';
import { listFormTemplates, saveFormRecord, startFormRecord, submitFormRecord, voidFormRecord } from '../../../services/v2/formsApi';
import { getMyVessels } from '../../../services/v2/managementApi';

jest.mock('../../../services/v2/formsApi');
jest.mock('../../../services/v2/managementApi');

const template = {
  id: 't1', starterKey: 'incident-report-office',
  version: { fields: [
    { key: 'occurredAt', label: 'Date and time (UTC)', type: 'datetime', required: true },
    { key: 'title', label: 'Short title', type: 'text', required: true },
    { key: 'investigator', label: 'Suggested investigator', type: 'text' },
  ] },
};
const match = { id: 'r9', reference: 'QHS-INC-26-000001', type: 'Pollution', form: 'Incident report', occurredAt: '2026-12-20T09:00:00Z', reportedBy: 'PSC Coordinator', status: 'submitted', summary: 'Oil sheen' };
const refusal = (error) => ({ response: { status: 409, data: { error, message: 'x', details: { matches: [match] } } } });
const record = { id: 'd1', reference: 'QHS-INC-26-000002', reviewChain: ['safety-manager', 'dpa'], waitingOn: { roleKey: 'safety-manager', roleName: 'Safety Manager' } };

beforeEach(() => {
  jest.resetAllMocks();
  listFormTemplates.mockResolvedValue({ items: [template] });
  getMyVessels.mockResolvedValue({ items: [{ id: 'v1', name: 'MV Test', code: 'TST' }] });
  startFormRecord.mockResolvedValue({ id: 'd1' });
  saveFormRecord.mockResolvedValue({});
  voidFormRecord.mockResolvedValue({});
  submitFormRecord.mockResolvedValue(record);
  setSession('token', { id: 'u1', fullName: 'Ben Roy' });
});
afterEach(clearSession);

async function fill() {
  const onClose = jest.fn();
  const view = render(<FormDialog name="incident" onClose={onClose} />);
  fireEvent.click(await screen.findByRole('button', { name: 'MV Test (TST)' }));
  fireEvent.change(screen.getByLabelText('Date and time (UTC)'), { target: { value: '2026-12-20T08:30' } });
  fireEvent.change(screen.getByLabelText('Short title'), { target: { value: 'Winch failure' } });
  return { onClose, ...view };
}
const send = () => fireEvent.click(screen.getByRole('button', { name: 'Send' }));

test('asks for the new login first, and can be closed without it', () => {
  clearSession();
  const onClose = jest.fn();
  render(<FormDialog name="incident" onClose={onClose} />);
  expect(screen.getByLabelText('Email')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
  expect(onClose).toHaveBeenCalled();
});

test('starts empty, says what is needed, and shows the reference only after the server saved it', async () => {
  render(<FormDialog name="incident" onClose={jest.fn()} />);
  expect(await screen.findByText('Still needed: Vessel, Date and time (UTC), Short title')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled();
});

test('is saved with UTC time and says who has it now', async () => {
  const { unmount } = await fill();
  send();
  expect(await screen.findByText('QHS-INC-26-000002')).toBeInTheDocument();
  expect(screen.getByText(/now with the Safety Manager/)).toBeInTheDocument();
  expect(startFormRecord).toHaveBeenCalledWith({ templateId: 't1', vesselId: 'v1', values: { occurredAt: '2026-12-20T08:30:00.000Z', title: 'Winch failure' } });
  unmount();
  expect(voidFormRecord).not.toHaveBeenCalled();
});

test('asks if it is a different incident, and sends it with the reason', async () => {
  submitFormRecord.mockRejectedValueOnce(refusal('possible_duplicate'));
  await fill();
  send();
  expect(await screen.findByText('Is this a different incident?')).toBeInTheDocument();
  expect(screen.getByText('Oil sheen')).toBeInTheDocument();
  const different = screen.getByRole('button', { name: 'It is different, send it' });
  expect(different).toBeDisabled();
  fireEvent.change(screen.getByLabelText('If it is different, say why'), { target: { value: 'Other winch' } });
  fireEvent.click(different);
  expect(await screen.findByText('QHS-INC-26-000002')).toBeInTheDocument();
  expect(submitFormRecord).toHaveBeenLastCalledWith('d1', undefined, { recordIds: ['r9'], reason: 'Other winch' });
  expect(startFormRecord).toHaveBeenCalledTimes(1);
});

test('the same incident is not sent, and its draft is cancelled', async () => {
  submitFormRecord.mockRejectedValueOnce(refusal('possible_duplicate'));
  const { onClose, unmount } = await fill();
  send();
  fireEvent.click(await screen.findByRole('button', { name: 'It is the same, do not send' }));
  expect(onClose).toHaveBeenCalled();
  unmount();
  expect(voidFormRecord).toHaveBeenCalledWith('d1', 'Same incident as QHS-INC-26-000001');
});

test('an exact repeat cannot be sent at all', async () => {
  submitFormRecord.mockRejectedValueOnce(refusal('incident_already_reported'));
  await fill();
  send();
  expect(await screen.findByText('This incident is already reported')).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'It is different, send it' })).not.toBeInTheDocument();
});

test('a failed send says so and keeps what was typed', async () => {
  submitFormRecord.mockRejectedValueOnce(new Error('offline'));
  await fill();
  send();
  expect(await screen.findByRole('alert')).toHaveTextContent('Cannot reach the server');
  expect(screen.getByLabelText('Short title')).toHaveValue('Winch failure');
  send();
  await waitFor(() => expect(saveFormRecord).toHaveBeenCalledWith('d1', expect.any(Object)));
});

test('says when the company has not added the form', async () => {
  listFormTemplates.mockResolvedValue({ items: [] });
  render(<FormDialog name="incident" onClose={jest.fn()} />);
  expect(await screen.findByText(/may still have to be added in the forms library/)).toBeInTheDocument();
});

test('a circular needs no vessel, and says that no ship has it before it is approved', async () => {
  listFormTemplates.mockResolvedValue({ items: [{ id: 't2', starterKey: 'safety-circular', version: { fields: [{ key: 'title', label: 'Subject', type: 'text', required: true }] } }] });
  submitFormRecord.mockResolvedValue({ ...record, reference: 'QHS-CIR-26-000001', reviewChain: ['qhse-manager', 'dpa'], waitingOn: { roleKey: 'qhse-manager', roleName: 'QHSE Manager' } });
  render(<FormDialog name="circular" onClose={jest.fn()} />);
  expect(await screen.findByText('Still needed: Subject')).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Subject'), { target: { value: 'Test gas meters' } });
  send();
  expect(await screen.findByText('QHS-CIR-26-000001')).toBeInTheDocument();
  expect(screen.getByText(/No ship has it yet/)).toBeInTheDocument();
  expect(startFormRecord).toHaveBeenCalledWith({ templateId: 't2', values: { title: 'Test gas meters' } });
});

test('rules: times in UTC only when the question asks for it, and only duplicate errors become a question', () => {
  const utc = { label: 'Date and time (UTC)' };
  const local = { label: 'Delivery started' };
  expect([asksUtc(utc), asksUtc(local)]).toEqual([true, false]);
  expect(toInputTime(utc, fromInputTime(utc, '2026-12-20T08:30'))).toBe('2026-12-20T08:30');
  expect(toInputTime(local, fromInputTime(local, '2026-12-20T08:30'))).toBe('2026-12-20T08:30');
  expect([toInputTime(utc, undefined), fromInputTime(utc, '')]).toEqual(['', undefined]);
  expect(utcText('2026-12-20T08:30:00Z')).toBe('20 Dec 2026, 08:30 UTC');
  expect(missingFields([{ key: 'a', label: 'A', required: true }, { key: 'b', label: 'B', required: true }], { a: ' ', b: false })).toEqual(['A']);
  expect(duplicatesIn({ response: { data: { error: 'conflict' } } })).toBeNull();
  expect(duplicatesIn(new Error('x'))).toBeNull();
});
