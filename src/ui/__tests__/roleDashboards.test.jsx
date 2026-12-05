import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { ROLE_DASHBOARDS, SCOPES } from '../dashboard/roleDashboards';
import RoleDashboard from '../dashboard/RoleDashboard';
import { getDashboardSummary } from '../../services/dashboardApi';

jest.mock('../../services/dashboardApi', () => ({ getDashboardSummary: jest.fn() }));

test.each(Object.entries(ROLE_DASHBOARDS))('%s dashboard stays within the limits', (id, d) => {
  expect(d.title).toBeTruthy();
  expect(Object.keys(SCOPES)).toContain(d.scope);
  expect(d.stats.length).toBeGreaterThan(0);
  expect(d.stats.length).toBeLessThanOrEqual(6);
  expect(d.sections.length).toBeLessThanOrEqual(2);
  const ids = d.stats.map(([mid]) => mid);
  expect(new Set(ids).size).toBe(ids.length);
});

test('RoleDashboard shows the role numbers from the API and "—" for missing ones', async () => {
  getDashboardSummary.mockResolvedValue({
    data: { data: { stats: { 'crew.onboard': 42 }, actions: [{ id: 'a1', title: 'Confirm sign-on', severity: 'high' }] } },
  });
  render(<RoleDashboard role="crewing-officer" />);
  await waitFor(() => expect(screen.getByText('42')).toBeInTheDocument());
  expect(screen.getByText('Relief overdue').nextSibling).toHaveTextContent('—');
  expect(screen.getByText('Confirm sign-on')).toBeInTheDocument();
  expect(getDashboardSummary).toHaveBeenCalledWith(); // role never sent: the server uses the session
});

test('ship ranks share the ship dashboard', () => {
  const { getRoleDashboard } = require('../dashboard/roleDashboards');
  expect(getRoleDashboard('master')).toBe(ROLE_DASHBOARDS.ship);
  expect(getRoleDashboard('chief-engineer')).toBe(ROLE_DASHBOARDS.ship);
  expect(getRoleDashboard('bosun')).toBe(ROLE_DASHBOARDS['ship-crew']);
});
