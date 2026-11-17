import React from 'react';
import { act, render, screen, fireEvent, within } from '@testing-library/react';
import { LiveInboxScreen } from '../components/LiveInboxScreen';
import { DataService } from '../shared/services/DataService';
import { seedInitialStore } from '../shared/mocks/seed';
import { L1_FORMS } from '../portals/l1_assistant/forms';

beforeEach(() => { DataService.store = seedInitialStore(); });
const show = () => {
  const props = { currentRole: 'SA', onAct: jest.fn(), onShowTrail: jest.fn(), onToast: jest.fn() };
  render(<LiveInboxScreen {...props} />);
  return props;
};

test('all HTML inbox sections are visible together without pagination or filter tabs', () => {
  show();
  ['Waiting on me records', 'My records in progress', 'With other QHSE portals', 'With roles that have no portal', 'My completed records'].forEach((name) => {
    expect(screen.getByRole('region', { name })).toBeTruthy();
  });
  expect(screen.queryByRole('tablist')).toBeNull();
  expect(screen.queryByRole('navigation', { name: 'Table pagination' })).toBeNull();
  const waiting = screen.getByRole('region', { name: 'Waiting on me records' });
  expect(within(waiting).getByRole('button', { name: 'DRL-2026-113' })).toBeTruthy();
  expect(within(waiting).getByRole('columnheader', { name: 'My step' })).toBeTruthy();
  expect(screen.getByText('Closed by flow')).toBeTruthy();
});

test('in-progress and completed searches are independent and searches do not hide waiting records', () => {
  DataService.store.recs = [
    { id: 'OPEN-1', wf: 'WF-DRILL', idx: 2, title: 'Fire drill', by: 'SA', status: 'In Progress', vessel: 'Alpha', data: {}, hist: [['SA', 'Scheduled drill', '28 Apr']] },
    { id: 'DONE-1', title: 'Certificate filed', by: 'SA', status: 'Closed', vessel: 'Beta', data: {}, hist: [['SA', 'Filed certificate', '27 Apr']] },
  ];
  show();
  fireEvent.change(screen.getByRole('textbox', { name: 'Search my in-progress records' }), { target: { value: 'unmatched' } });
  const progress = screen.getByRole('region', { name: 'My records in progress' });
  const completed = screen.getByRole('region', { name: 'My completed records' });
  expect(within(progress).queryByRole('button', { name: 'OPEN-1' })).toBeNull();
  expect(within(completed).getByRole('button', { name: 'DONE-1' })).toBeTruthy();
  fireEvent.change(screen.getByRole('textbox', { name: 'Search my in-progress records' }), { target: { value: 'Alpha' } });
  expect(within(progress).getByRole('button', { name: 'OPEN-1' })).toBeTruthy();
  fireEvent.change(screen.getByRole('textbox', { name: 'Search my completed records' }), { target: { value: 'unmatched' } });
  expect(within(completed).queryByRole('button', { name: 'DONE-1' })).toBeNull();
});

test('Act and View route to the correct reference and closing a filing step refreshes the sections', () => {
  const props = show();
  const waiting = screen.getByRole('region', { name: 'Waiting on me records' });
  const row = within(waiting).getByRole('button', { name: 'DRL-2026-113' }).closest('tr');
  fireEvent.click(within(row).getByRole('button', { name: 'Act' }));
  expect(props.onAct).toHaveBeenCalledWith('DRL-2026-113');
  fireEvent.click(within(row).getByRole('button', { name: 'DRL-2026-113' }));
  expect(props.onShowTrail).toHaveBeenCalledWith('DRL-2026-113');
  act(() => { DataService.act('DRL-2026-113', 'close', 'Close', { next_due: '2026-05-24' }); });
  expect(within(waiting).queryByRole('button', { name: 'DRL-2026-113' })).toBeNull();
  expect(within(screen.getByRole('region', { name: 'My completed records' })).getByRole('button', { name: 'DRL-2026-113' })).toBeTruthy();
});

test('drafts remain private and resumable without entering workflow sections', () => {
  DataService.store.recs = [];
  const mine = DataService.saveDraft(L1_FORMS['m-escalate'], { subj: 'My draft' });
  DataService.saveDraft(L1_FORMS['m-escalate'], { subj: 'Other private draft' }, 'FSO');
  const props = show();
  expect(screen.queryByText('Other private draft')).toBeNull();
  const drafts = screen.getByRole('region', { name: 'My draft records' });
  fireEvent.click(within(drafts).getByRole('button', { name: 'Resume draft' }));
  expect(props.onAct).toHaveBeenCalledWith(mine.id);
  expect(within(screen.getByRole('region', { name: 'Waiting on me records' })).getByText('Nothing waiting on you')).toBeTruthy();
});

test('only external-role rows offer simulation', () => {
  DataService.store.recs = [{ id: 'BUD-FIN', wf: 'WF-BUD', idx: 9, title: 'Pay invoice', by: 'FSO', status: 'In Progress', vessel: 'Alpha', data: {}, hist: [] }];
  const props = show();
  const external = screen.getByRole('region', { name: 'With roles that have no portal' });
  fireEvent.click(within(external).getByRole('button', { name: 'Simulate' }));
  expect(DataService.getRecord('BUD-FIN').status).toBe('Closed');
  expect(props.onToast).toHaveBeenCalledWith(expect.stringContaining('Closed'));
  expect(within(external).queryByRole('button', { name: 'Simulate' })).toBeNull();
});
