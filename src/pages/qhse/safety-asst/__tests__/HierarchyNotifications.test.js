import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { HierarchyScreen } from "../components/HierarchyScreen";
import { NotificationsModal } from "../components/NotificationsModal";
import { DataService } from "../shared/services/DataService";

beforeEach(() => { DataService.store = { recs: [], notes: [] }; });

test('hierarchy shows the reporting chain and the current assistant', () => {
  render(<HierarchyScreen assistantName="Current Assistant" />);
  expect(screen.getByText('Capt. James Wilson')).toBeTruthy();
  expect(screen.getByText('David Chen')).toBeTruthy();
  expect(screen.getByText('Ahmad Hassan')).toBeTruthy();
  expect(screen.getByText('Current Assistant')).toBeTruthy();
  expect(screen.getByText('L2 · YOUR SUPERVISOR')).toBeTruthy();
});

test('opening notifications marks only my messages read and a reference opens its audit trail', () => {
  DataService.store.recs = [{ id: 'SB-1' }];
  DataService.store.notes = [
    { id: 'mine', to: ['SA'], ref: 'SB-1', text: 'Chase acknowledgements', time: '28 Apr', read: [] },
    { id: 'other', to: ['FSO'], text: 'Private FSO note', read: [] },
  ];
  const onClose = jest.fn(), onShowTrail = jest.fn();
  render(<NotificationsModal onClose={onClose} onShowTrail={onShowTrail} />);
  expect(screen.getByText('Chase acknowledgements')).toBeTruthy();
  expect(screen.queryByText('Private FSO note')).toBeNull();
  expect(DataService.store.notes[0].read).toEqual(['SA']);
  expect(DataService.store.notes[1].read).toEqual([]);
  fireEvent.click(screen.getByRole('button', { name: 'SB-1' }));
  expect(onClose).toHaveBeenCalled();
  expect(onShowTrail).toHaveBeenCalledWith('SB-1');
});

test('empty notification list is clear', () => {
  render(<NotificationsModal onClose={jest.fn()} onShowTrail={jest.fn()} />);
  expect(screen.getByText('No notifications')).toBeTruthy();
});
