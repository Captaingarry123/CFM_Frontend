import React from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import FormRecordsScreen from '../FormRecordsScreen';
import { FORM_DIALOGS, formSent, onOpenForm } from '../formDialogs';
import { summaryOf } from '../formRules';
import { isExample, isShown, shipRecords } from '../../../pages/vessel/crewPortals/shared/shipRecords';
import { clearSession, setSession } from '../../../services/v2/apiV2Client';
import { listFormRecords, listFormTemplates } from '../../../services/v2/formsApi';

jest.mock('../../../services/v2/formsApi');

const record = {
  id: 'r1', reference: 'TST-CO-GRE-26-0001', status: 'submitted', values: { operation: 'Incinerated' }, template: { title: 'Garbage record entry' },
  vessel: { name: 'MV Test' }, createdBy: { name: 'Ben Roy' }, submittedAt: '2026-12-20T10:00:00Z', waitingOn: { roleKey: 'master', roleName: 'Master' },
};
const garbage = { id: 't1', starterKey: 'garbage-record-entry', title: 'Garbage record entry' };

beforeEach(() => {
  jest.resetAllMocks();
  listFormRecords.mockResolvedValue({ items: [record], total: 1 });
  listFormTemplates.mockImplementation(async (params) => ({ items: params?.startable ? [garbage] : [garbage, { id: 't2', starterKey: 'garbage-handover-receipt', title: 'Receipt' }] }));
  setSession('token', { id: 'u1', fullName: 'Ben Roy' });
});
afterEach(clearSession);

test('asks for sent records of its own forms only, and shows what each is about', async () => {
  render(<FormRecordsScreen title="Garbage records" forms={['garbage', 'garbageReceipt']} />);
  expect(await screen.findByText('Incinerated')).toBeInTheDocument();
  expect(listFormRecords).toHaveBeenCalledWith(expect.objectContaining({ starterKeys: 'garbage-record-entry,garbage-handover-receipt', sent: 'true' }));
  expect(screen.getByText('Waiting: Master')).toBeInTheDocument();
});

test('has a button only for the forms this position fills in, and loads again when one was sent', async () => {
  const opened = jest.fn();
  const stop = onOpenForm(opened);
  render(<FormRecordsScreen title="Garbage records" forms={['garbage', 'garbageReceipt']} />);
  fireEvent.click(await screen.findByRole('button', { name: 'Garbage record entry' }));
  expect(opened).toHaveBeenCalledWith('garbage');
  expect(screen.queryByRole('button', { name: 'Garbage handover receipt' })).not.toBeInTheDocument();
  const calls = listFormRecords.mock.calls.length;
  act(() => formSent());
  await waitFor(() => expect(listFormRecords.mock.calls.length).toBeGreaterThan(calls));
  stop();
});

test('says when the company has not added a form, and never shows a failed list as empty', async () => {
  listFormTemplates.mockResolvedValue({ items: [] });
  listFormRecords.mockRejectedValue(new Error('offline'));
  render(<FormRecordsScreen title="Garbage records" forms={['garbage']} />);
  expect(await screen.findByText(/Not in your company's forms library yet: Garbage record entry/)).toBeInTheDocument();
  expect(await screen.findByRole('alert')).toHaveTextContent('Cannot reach the server');
  expect(screen.queryByText(/No records yet/)).not.toBeInTheDocument();
});

test('ship screens name real forms, and every other screen is marked as an example', () => {
  ['s-ptw', 's-marpol', 's-resthours', 's-haccp', 's-safety', 's-ism', 's-lsa', 's-meetings', 's-taskreport'].forEach((id) => {
    const { forms } = shipRecords('chief-engineer', id);
    forms.forEach((name) => expect(FORM_DIALOGS).toHaveProperty(name));
    expect(isExample('chief-engineer', id)).toBe(false);
  });
  expect(shipRecords('chief-engineer', 's-marpol').forms).toContain('oilRecord');
  expect(shipRecords('bosun', 's-marpol').forms).not.toContain('oilRecord');
  expect(shipRecords('master', 's-marpol')).toBeUndefined(); // it has a service of its own
  expect(isExample('master', 's-marpol')).toBe(false);
  expect(isExample('master', 's-dashboard')).toBe(false);
  expect(isExample('master', 's-musterlist')).toBe(true);
});

test('a real crew login gets working screens only, the demo login gets all', () => {
  expect(isShown('master', 's-musterlist', { crewMember: 'Asha Rao' })).toBe(false);
  expect(isShown('master', 's-musterlist', null)).toBe(false);
  expect(isShown('master', 's-musterlist', { demoLogin: true })).toBe(true);
  ['s-dashboard', 's-inbox', 's-ptw', 's-medical'].forEach((id) => expect(isShown('master', id, {})).toBe(true));
});

test('a summary takes the most telling answer', () => {
  expect(summaryOf({ location: 'Deck', title: 'Winch' })).toBe('Winch');
  expect(summaryOf({ items: [] })).toBe('—');
});
