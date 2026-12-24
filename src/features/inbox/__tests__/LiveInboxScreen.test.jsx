import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import LiveInboxScreen from '../LiveInboxScreen';
import { SIGNED_OUT_EVENT, clearSession, setSession } from '../../../services/v2/apiV2Client';
import { actOnWorkflowRecord, getInbox, getWorkflowRecord, listInvolvedForms, listWorkflowRecords } from '../../../services/v2/inboxApi';
import { getMe } from '../../../services/v2/clientAdminApi';
import { REFRESH_MS } from '../useLiveInbox';

jest.mock('../../../services/v2/inboxApi');
jest.mock('../../../services/v2/clientAdminApi');

const task = {
  id: 'r1', ref: 'RSK-TSK-26-000001', workflowName: 'Task', step: 'do', stepLabel: 'Do and close out', status: 'open',
  title: 'Check the crane certificate', raisedBy: { id: 'u2', name: 'Anna Lee' }, owner: { userId: 'u1', name: 'Ben Roy' },
  dueAt: null, overdue: false, createdAt: '2026-12-20T00:00:00Z',
};
const detail = {
  ...task,
  data: { task: 'Look at crane 2' },
  history: [{ action: 'raise', by: { name: 'Anna Lee' }, at: '2026-12-20T00:00:00Z', values: { task: 'Look at crane 2' }, evidence: [] }],
  myActions: [{ id: 'close_out', label: 'Close out', needsNote: false, needsEvidence: false, fields: ['workDone'] }],
};

beforeEach(() => {
  getMe.mockResolvedValue({ roleName: 'Port Captain' });
  getInbox.mockResolvedValue({ waitingForMe: [task], waitingForms: [], raisedByMe: [], counts: { waiting: 1, overdue: 0 } });
  listWorkflowRecords.mockResolvedValue([]);
  listInvolvedForms.mockResolvedValue([]);
  getWorkflowRecord.mockResolvedValue(detail);
  setSession('token', { id: 'u1', fullName: 'Ben Roy' });
});
afterEach(() => {
  jest.useRealTimers();
  clearSession();
});

test('asks for the new login when nobody is signed in, and loads nothing', () => {
  clearSession();
  getInbox.mockClear();
  render(<LiveInboxScreen />);
  expect(screen.getByLabelText('Email')).toBeInTheDocument();
  expect(getInbox).not.toHaveBeenCalled();
});

test('shows whose inbox it is and what is waiting', async () => {
  render(<LiveInboxScreen />);
  expect(await screen.findByText('Check the crane certificate')).toBeInTheDocument();
  expect(await screen.findByText('Signed in as Ben Roy, Port Captain')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Waiting on me' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Act RSK-TSK-26-000001' })).toBeInTheDocument();
});

test('shows what is with others and what is finished, and the inbox still opens without them', async () => {
  listWorkflowRecords.mockImplementation(async (status) => ({
    open: [task, { ...task, id: 'r2', ref: 'RSK-TSK-26-000002', title: 'Order new ropes', owner: { name: 'Carla Diaz' } }],
    done: [{ ...task, id: 'r3', ref: 'RSK-TSK-26-000003', title: 'Paint the hatch', status: 'done' }],
  }[status] || []));
  const { unmount } = render(<LiveInboxScreen />);
  expect(await screen.findByText('Order new ropes')).toBeInTheDocument();
  expect(await screen.findByText('Paint the hatch')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'In progress with other people (1)' })).toBeInTheDocument();
  unmount();
  listWorkflowRecords.mockRejectedValue(new Error('offline'));
  render(<LiveInboxScreen />);
  expect(await screen.findByText('Check the crane certificate')).toBeInTheDocument();
});

test('a step is sent with its answers and the thread shows the result', async () => {
  actOnWorkflowRecord.mockResolvedValue({
    ...detail, step: 'verify', stepLabel: 'Verify and close', myActions: [], owner: { name: 'Anna Lee' },
    history: [...detail.history, { action: 'close_out', by: { name: 'Ben Roy' }, at: '2026-12-21T00:00:00Z', values: { workDone: 'Certificate is valid' }, evidence: [] }],
  });
  render(<LiveInboxScreen />);
  fireEvent.click(await screen.findByRole('button', { name: 'RSK-TSK-26-000001' }));
  fireEvent.click(await screen.findByRole('button', { name: 'Close out' }));
  expect(screen.getByRole('button', { name: 'Confirm' })).toBeDisabled();
  fireEvent.change(screen.getByLabelText('What was done'), { target: { value: 'Certificate is valid' } });
  fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));
  expect(await screen.findByText('Certificate is valid')).toBeInTheDocument();
  expect(actOnWorkflowRecord).toHaveBeenCalledWith('r1', { action: 'close_out', values: { workDone: 'Certificate is valid' } });
  expect(screen.queryByRole('button', { name: 'Close out' })).not.toBeInTheDocument();
});

test('asks again by itself, and stops when the screen closes', async () => {
  jest.useFakeTimers();
  getInbox.mockClear();
  const { unmount } = render(<LiveInboxScreen />);
  await act(async () => { jest.advanceTimersByTime(REFRESH_MS); });
  expect(getInbox).toHaveBeenCalledTimes(2);
  unmount();
  jest.advanceTimersByTime(REFRESH_MS * 2);
  expect(getInbox).toHaveBeenCalledTimes(2);
});

test('goes back to the sign-in when the server ends the session', async () => {
  render(<LiveInboxScreen />);
  await screen.findByText('Check the crane certificate');
  act(() => { window.dispatchEvent(new CustomEvent(SIGNED_OUT_EVENT)); });
  expect(await screen.findByLabelText('Password')).toBeInTheDocument();
  expect(screen.queryByText('Check the crane certificate')).not.toBeInTheDocument();
});

test('a portal with the new login hides the second sign-out', async () => {
  render(<LiveInboxScreen showSignOut={false} />);
  await screen.findByText('Check the crane certificate');
  expect(screen.queryByRole('button', { name: 'Sign out of inbox' })).not.toBeInTheDocument();
});
