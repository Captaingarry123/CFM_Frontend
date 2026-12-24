/** The position the server gives decides which portal opens. */
import React from 'react';
import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { apiV2, SIGNED_OUT_EVENT } from '../../../services/v2/apiV2Client';
import RiskCompliancePortal from '..';

jest.mock('../createRiskPortal', () => ({ createRiskPortal: ({ portalId }) => () => `portal ${portalId}` }));

const open = () =>
  render(
    <MemoryRouter initialEntries={['/risk-compliance']}>
      <Routes><Route path="/risk-compliance/*" element={<RiskCompliancePortal />} /></Routes>
    </MemoryRouter>
  );

const signInAs = (roleKey, refusal) => {
  const answer = { data: { token: 'a.b.c', user: { id: 'u1', fullName: 'Asha Rao', roleKey } } };
  jest.spyOn(apiV2, 'post').mockImplementation(() => (refusal ? Promise.reject(refusal) : Promise.resolve(answer)));
  open();
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'a@example.com' } });
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret' } });
  fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
};

afterEach(() => {
  window.sessionStorage.clear();
  jest.restoreAllMocks();
});

test('a compliance officer gets their own portal, and an ended session returns to sign-in', async () => {
  signInAs('compliance-officer');
  expect(await screen.findByText('portal compliance-officer')).toBeInTheDocument();
  fireEvent(window, new CustomEvent(SIGNED_OUT_EVENT));
  expect(await screen.findByText(/Your session has ended/)).toBeInTheDocument();
});

test('another position is told that it has no access', async () => {
  signInAs('env-compliance-officer');
  expect(await screen.findByRole('heading', { name: 'No access' })).toBeInTheDocument();
});

test('a wrong password does not say whether the email exists', async () => {
  signInAs('risk-analyst', { response: { status: 401, data: { message: 'No such user' } } });
  expect(await screen.findByRole('alert')).toHaveTextContent(/^Email or password is wrong/);
});
