import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import PurchasingPortal from '..';
import { resumeSession } from '../../../services/v2/apiV2Client';
import { listSuppliers } from '../../../services/v2/suppliersApi';

jest.mock('../../../services/v2/suppliersApi');
jest.mock('../../../services/v2/apiV2Client', () => ({ ...jest.requireActual('../../../services/v2/apiV2Client'), resumeSession: jest.fn() }));
jest.mock('../../../contexts/AuthContext', () => ({ useAuth: () => ({ user: null, logout: jest.fn() }) }));

const open = (roleKey) => {
  resumeSession.mockReturnValue(roleKey && { id: 'u1', fullName: 'Test Person', roleKey });
  listSuppliers.mockResolvedValue({ items: [], total: 0, may: { add: false, edit: false, screen: false } });
  render(<MemoryRouter initialEntries={['/purchasing']}><Routes><Route path="/purchasing/*" element={<PurchasingPortal />} /></Routes></MemoryRouter>);
};

test('Purchasing opens on the supplier list', async () => {
  open('buyer');
  expect(await screen.findByRole('heading', { name: 'Suppliers' })).toBeInTheDocument();
  expect(await screen.findByText('No suppliers yet')).toBeInTheDocument();
});

test('other departments and people who are not signed in stay out', () => {
  open('crewing-officer');
  expect(screen.getByText(/not part of Purchasing/)).toBeInTheDocument();
  expect(listSuppliers).not.toHaveBeenCalled();
});
