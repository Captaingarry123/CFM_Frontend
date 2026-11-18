import React from 'react';
import { act, render, screen, fireEvent, within } from '@testing-library/react';
import { DashboardScreen } from '../components/DashboardScreen';
import { DataService } from '../shared/services/DataService';
import { seedInitialStore } from '../shared/mocks/seed';

beforeEach(() => { DataService.store = seedInitialStore(); });

test('dashboard shows reference KPI values and inline AI guidance', () => {
  render(<DashboardScreen onNavigate={jest.fn()} />);
  expect(within(screen.getByRole('region', { name: 'Acknowledgements to chase' })).getByText('2')).toBeTruthy();
  expect(within(screen.getByRole('region', { name: 'Drill register updates' })).getByText('1')).toBeTruthy();
  expect(within(screen.getByRole('region', { name: 'Certificates ≤ 30 days' })).getByText('3')).toBeTruthy();
  expect(screen.getByText('1 already expired')).toBeTruthy();
  expect(screen.getByRole('note', { name: 'DexCentral AI' }).textContent).toContain('MV Crystal Bay and MT Global Horizon');
  expect(screen.queryByText('DexCentral AI Safety Insight')).toBeNull();
  expect(screen.queryByText('Paper records to enter')).toBeNull();
  expect(screen.queryByRole('navigation', { name: 'Table pagination' })).toBeNull();
});

test('Today includes the HTML bulletin task, evaluated drill and expired certificate with correct destinations', () => {
  const onNavigate = jest.fn();
  render(<DashboardScreen onNavigate={onNavigate} />);
  const today = screen.getByRole('region', { name: 'Today' });
  fireEvent.click(within(today).getByRole('button', { name: /Chase SB-2026-014 — 2 vessels \(TSK-2026-086\)/ }));
  expect(onNavigate).toHaveBeenLastCalledWith('acks');
  expect(within(today).getByText('Assigned by Safety Manager · Acknowledged · due Apr 30')).toBeTruthy();
  fireEvent.click(within(today).getByRole('button', { name: /File DRL-2026-113 in drill register/ }));
  expect(onNavigate).toHaveBeenLastCalledWith('dreg');
  fireEvent.click(within(today).getByRole('button', { name: /Galley extinguisher service — MV Crystal Bay expired/ }));
  expect(onNavigate).toHaveBeenLastCalledWith('certs');
});

test('filing and drill counts update when the evaluated drill is filed', () => {
  render(<DashboardScreen onNavigate={jest.fn()} />);
  const before = Number(within(screen.getByRole('region', { name: 'Vessel reports to file' })).getByText(/^\d+$/).textContent);
  act(() => { DataService.act('DRL-2026-113', 'close', 'Close', { next_due: '2026-05-24' }); });
  expect(within(screen.getByRole('region', { name: 'Drill register updates' })).getByText('0')).toBeTruthy();
  expect(within(screen.getByRole('region', { name: 'Vessel reports to file' })).getByText(String(before - 1))).toBeTruthy();
  expect(screen.queryByRole('button', { name: /File DRL-2026-113/ })).toBeNull();
});

test('expiry count is dynamic and empty stores render a useful state', () => {
  DataService.store.certs.push({ id: 'CERT-NEW', cert: 'EPIRB', vessel: 'Test vessel', status: 'Expired' });
  render(<DashboardScreen onNavigate={jest.fn()} />);
  expect(screen.getByText('2 already expired')).toBeTruthy();
  act(() => { DataService.store = { recs: [], certs: [] }; DataService.notify(); });
  expect(screen.getByText('No actions requiring attention today')).toBeTruthy();
  expect(screen.getByRole('note', { name: 'DexCentral AI' }).textContent).toContain('No certificate alerts.');
});
