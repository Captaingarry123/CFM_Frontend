import React from 'react';
import { act, render, screen, fireEvent, within } from '@testing-library/react';
import { SchedRoot } from "../components/SchedRoot";
import { DataService } from "../shared/services/DataService";
import { seedInitialStore } from "../shared/mocks/seed";
import { buildReferencePortal } from "../shared/mocks/referencePortal";

beforeEach(() => { DataService.store = seedInitialStore(); });
const show = () => {
  const callbacks = { onAct: jest.fn(), onShowTrail: jest.fn() };
  render(<SchedRoot kinds={['WF-TBT', 'WF-MTG']} paginate={false} currentRole="SA" {...callbacks} />);
  return callbacks;
};

test('training displays all reference talks and meetings in one table without pagination', () => {
  show();
  const records = buildReferencePortal().recs.filter((record) => ['WF-TBT', 'WF-MTG'].includes(record.wf));
  records.forEach((record) => expect(screen.getByText(record.id)).toBeTruthy());
  expect(screen.queryByRole('navigation', { name: 'Table pagination' })).toBeNull();
  expect(screen.queryByText(/Showing .* entries/)).toBeNull();
  expect(screen.queryByText('Overdue')).toBeNull();
  const row = screen.getByText('TBT-2026-064').closest('tr');
  expect(within(row).getByText('MV Crystal Bay')).toBeTruthy();
  expect(within(row).getByText('2026-04-26')).toBeTruthy();
  expect(screen.queryByRole('button', { name: /Enter Meeting|Enter Toolbox/ })).toBeNull();
});

test('filing actions route only assigned records and closing a training entry refreshes its row', () => {
  const callbacks = show();
  const row = screen.getByText('TBT-2026-063').closest('tr');
  fireEvent.click(within(row).getByRole('button', { name: 'Act' }));
  expect(callbacks.onAct).toHaveBeenCalledWith('TBT-2026-063');
  const vesselRow = screen.getByText('TBT-2026-065').closest('tr');
  fireEvent.click(within(vesselRow).getByRole('button', { name: 'View' }));
  expect(callbacks.onShowTrail).toHaveBeenCalledWith('TBT-2026-065');
  act(() => { DataService.act('TBT-2026-063', 'close', 'Close', { crew_records_updated: 'Yes — all attendees' }); });
  const updated = screen.getByText('TBT-2026-063').closest('tr');
  expect(within(updated).getByText('Closed')).toBeTruthy();
  expect(within(updated).queryByRole('button', { name: 'Act' })).toBeNull();
});

test('draft schedules are excluded from the activity table and KPI totals', () => {
  DataService.store.recs = [{ id: 'TBT-DRAFT', wf: 'WF-TBT', status: 'Draft', by: 'SA', idx: 0, data: {}, hist: [] }];
  show();
  expect(screen.queryByText('TBT-DRAFT')).toBeNull();
  expect(screen.getByText('No records')).toBeTruthy();
});
