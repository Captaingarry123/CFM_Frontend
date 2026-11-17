import React from 'react';
import { act, render, screen, fireEvent, within, waitFor } from '@testing-library/react';
import { BulletinAcknowledgementsScreen } from "../components/BulletinAcknowledgementsScreen";
import { FormModal } from "../components/FormModal";
import { DataService } from "../shared/services/DataService";
import { seedInitialStore } from "../shared/mocks/seed";
import { L1_FORMS } from "../portals/l1_assistant/forms";

beforeEach(() => { DataService.store = seedInitialStore(); });

test('bulletins have View actions, issued dates and the reference acknowledgement counts', () => {
  const onShowTrail = jest.fn(), onOpenForm = jest.fn();
  render(<BulletinAcknowledgementsScreen onShowTrail={onShowTrail} onOpenForm={onOpenForm} />);
  const row = screen.getByText('SB-2026-014').closest('tr');
  expect(within(row).getByText('Apr 23')).toBeTruthy();
  expect(within(row).getByText('3 / 5')).toBeTruthy();
  expect(within(row).getByText('Day 5')).toBeTruthy();
  fireEvent.click(within(row).getByRole('button', { name: 'View' }));
  expect(onShowTrail).toHaveBeenCalledWith('SB-2026-014');
  fireEvent.click(within(row).getByRole('button', { name: 'Chase' }));
  expect(onOpenForm).toHaveBeenCalledWith('f-ack-chase', 'SB-2026-014');
  const closed = screen.getByText('SB-2026-013').closest('tr');
  expect(within(closed).getByText('5 / 5')).toBeTruthy();
  expect(within(closed).getByRole('button', { name: 'View' })).toBeTruthy();
  const approval = screen.getByText('SB-2026-015').closest('tr');
  expect(within(approval).getByText('Waiting on Safety Manager')).toBeTruthy();
  expect(within(approval).queryByText('Closed')).toBeNull();
});

test('acknowledgement updates refresh counts and show waiting on the Safety Manager after escalation', () => {
  render(<BulletinAcknowledgementsScreen onShowTrail={jest.fn()} onOpenForm={jest.fn()} />);
  const rec = DataService.getRecord('SB-2026-014');
  act(() => { DataService.act(rec.id, 'send', 'Escalate to Safety Manager', {
    acknowledgements: DataService.bulletinSummary(rec).vessels.map((vessel) => [vessel, vessel === 'MT Global Horizon' ? 'No' : 'Yes', '']),
  }); });
  const row = screen.getByText(rec.id).closest('tr');
  expect(within(row).getByText('4 / 5')).toBeTruthy();
  expect(within(row).getByText('MT Global Horizon')).toBeTruthy();
  expect(within(row).getByText('Waiting on Safety Manager')).toBeTruthy();
  expect(within(row).queryByRole('button', { name: 'Chase' })).toBeNull();
  expect(within(row).getByRole('button', { name: 'View' })).toBeTruthy();
});

test('chase form preserves per-vessel results and remarks and sends to the Safety Manager', async () => {
  render(<FormModal formConfig={L1_FORMS['f-ack-chase']} recordId="SB-2026-014" onClose={jest.fn()} onToast={jest.fn()} />);
  expect(screen.getByLabelText('MV Oceanic Pride result').value).toBe('Yes');
  expect(screen.getByLabelText('MV Crystal Bay result').value).toBe('No');
  fireEvent.change(screen.getByLabelText('MV Crystal Bay result'), { target: { value: 'Yes' } });
  fireEvent.change(screen.getByLabelText('MV Crystal Bay remarks'), { target: { value: 'Master confirmed receipt' } });
  fireEvent.click(screen.getByRole('button', { name: 'Escalate to Safety Manager' }));
  await waitFor(() => expect(DataService.roleAt(DataService.getRecord('SB-2026-014'))).toBe('SM'));
  const record = DataService.getRecord('SB-2026-014');
  expect(record.data.acknowledgements).toContainEqual(['MV Crystal Bay', 'Yes', 'Master confirmed receipt']);
  expect(record.data.missing).toEqual(['MT Global Horizon']);
});
