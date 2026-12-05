/**
 * The client admin panel's sign-in gate: no session → sign-in form; a client
 * admin gets the panel; any other role gets "No admin access"; a 401 anywhere
 * returns to sign-in with a notice.
 */
import React from 'react';
import '@testing-library/jest-dom';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ClientAdminPortal from '..';
import * as adminApi from '../../../../services/v2/clientAdminApi';
import { SIGNED_OUT_EVENT } from '../../../../services/v2/apiV2Client';
import { resetReferenceDataCache } from '../../../../features/client-admin/parts';

jest.mock('../../../../contexts/AuthContext', () => ({ useAuth: () => ({ user: null, logout: jest.fn() }) }));
jest.mock('../../../../utils/portalConfigHelper', () => ({ isSectionPermitted: () => true }));
jest.mock('../../../../components/shared/PortalGlobalSearch', () => () => null);
jest.mock('../../../../components/notifications/NotificationQuickPanel', () => () => null);
jest.mock('../../../../components/notifications/EscalationNotificationsScreen', () => ({ useNotificationUnread: () => null }));
jest.mock('../../../../components/PortalSidebarLogo', () => ({ portalTitle }) => <div>{portalTitle}</div>);
jest.mock('../../../../components/PortalLogoutButton', () => ({ onClick }) => (
  <button type="button" onClick={onClick}>Logout</button>
));
jest.mock('../../../../services/v2/clientAdminApi', () => {
  const actual = jest.requireActual('../../../../services/v2/clientAdminApi');
  return {
    ...actual,
    signIn: jest.fn(),
    signOut: jest.fn(() => Promise.resolve()),
    getReferenceData: jest.fn(),
    listUsers: jest.fn(),
  };
});

const REF = {
  departments: [{ code: 'ADM', name: 'Administration' }, { code: 'CRW', name: 'HR & Crewing' }],
  areas: [{ code: 'CRW', departmentCode: 'CRW', name: 'Crewing' }],
  roles: [
    { key: 'client-admin', departmentCode: 'ADM', name: 'Client Administrator', isClientAdmin: true },
    { key: 'crewing-officer', departmentCode: 'CRW', name: 'Crewing Officer', isClientAdmin: false, assignmentArea: 'CRW' },
  ],
};

const renderPortal = () =>
  render(
    <MemoryRouter initialEntries={['/client-admin']}>
      <Routes>
        <Route path="/client-admin/*" element={<ClientAdminPortal />} />
      </Routes>
    </MemoryRouter>
  );

async function signInAs(roleKey) {
  adminApi.signIn.mockResolvedValue({ id: 'u1', fullName: 'Priya Nair', roleKey });
  renderPortal();
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'p@example.com' } });
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret-password-1' } });
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
  });
}

beforeEach(() => {
  window.sessionStorage.clear();
  resetReferenceDataCache();
  adminApi.getReferenceData.mockResolvedValue(REF);
  adminApi.listUsers.mockResolvedValue({ items: [{ id: 'u2', fullName: 'Ravi Kumar', email: 'r@example.com', roleName: 'Crewing Officer', departmentCode: 'CRW', status: 'active', accessValidFrom: '2026-01-01T00:00:00.000Z', accessValidUntil: null }], total: 1 });
});

test('shows the sign-in form when there is no session', () => {
  renderPortal();
  expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument();
});

test('a client admin gets the panel with the users list', async () => {
  await signInAs('client-admin');
  expect(await screen.findByText('Ravi Kumar')).toBeInTheDocument();
  expect(screen.getByText('Priya Nair')).toBeInTheDocument();
  expect(screen.getByTitle('Vessel Hub')).toBeInTheDocument();
});

test('other roles are told they have no admin access', async () => {
  await signInAs('crewing-officer');
  expect(await screen.findByText('No admin access')).toBeInTheDocument();
  expect(adminApi.listUsers).not.toHaveBeenCalled();
});

test('a wrong password shows one message that does not reveal whether the email exists', async () => {
  adminApi.signIn.mockRejectedValue({ response: { status: 401, data: { error: 'unauthorized' } } });
  renderPortal();
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'p@example.com' } });
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'wrong' } });
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
  });
  expect(screen.getByRole('alert')).toHaveTextContent('Email or password is wrong');
});

test('a 401 anywhere returns to sign-in with a notice', async () => {
  await signInAs('client-admin');
  await screen.findByText('Ravi Kumar');
  act(() => {
    window.dispatchEvent(new CustomEvent(SIGNED_OUT_EVENT));
  });
  expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument();
  expect(screen.getByText('Your session has ended. Please sign in again.')).toBeInTheDocument();
});
