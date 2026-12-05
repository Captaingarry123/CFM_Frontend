import React from 'react';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import RankProfileView from '../RankProfileView';

jest.mock('../../../contexts/AuthContext', () => ({
  useAuth: () => ({
    user: { staffName: 'Asha Rao', assignedVessels: ['v1', 'v2', 'v3'] },
    setUser: jest.fn(),
    checkAuthStatus: jest.fn(),
  }),
}));
jest.mock('../../../utils/api', () => ({ api: { post: jest.fn() } }));

const renderView = (props) => render(
  <MemoryRouter>
    <RankProfileView portalName="Crewing Superintendent" loginRole="crewing-superintendent" chips={['HR / Crewing']} {...props} />
  </MemoryRouter>
);

test('shows the signed-in user and static stat tiles', () => {
  renderView({ stats: [{ value: 340, label: 'Managed Crew', icon: 'fa-solid fa-users' }] });
  expect(screen.getAllByText('Asha Rao').length).toBeGreaterThan(0);
  expect(screen.getByText('Managed Crew')).toBeInTheDocument();
});

test('accepts stats as a function of the user', () => {
  renderView({ stats: (user) => [{ value: user.assignedVessels.length, label: 'Assigned Vessels', icon: 'fa-solid fa-ship' }] });
  expect(screen.getByText('Assigned Vessels')).toBeInTheDocument();
  expect(screen.getAllByText('3').length).toBeGreaterThan(0);
});
