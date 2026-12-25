import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import * as api from '../../../services/v2/suppliersApi';
import { getHistory } from '../../../services/v2/clientAdminApi';
import { SupplierPicker } from '../fields';
import SuppliersScreen from '../SuppliersScreen';

jest.mock('../../../services/v2/suppliersApi');
jest.mock('../../../services/v2/clientAdminApi');

const alfa = {
  id: 's1', name: 'Alfa Pumps', country: 'NO', countryName: 'Norway', supplies: 'Pumps', registrationNo: null, contactName: null, email: null, phone: null,
  status: 'clear', statusText: 'Screened', usable: true, nextScreening: '2027-12-01', screening: null,
};
const blocked = { ...alfa, id: 's2', name: 'Alfa Bunkers', status: 'suspended', statusText: 'Suspended', usable: false };
const refuse = (error, matches) => Object.assign(new Error('409'), { response: { data: { error, details: { matches } } } });
const mayAll = { add: true, edit: true, screen: true };
const answer = (items, may = mayAll) => api.listSuppliers.mockResolvedValue({ items, total: items.length, page: 1, pageSize: 25, may });
const type = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const press = (name) => fireEvent.click(screen.getByRole('button', { name }));

function Picked({ start }) {
  const [value, setValue] = React.useState(start);
  return <><SupplierPicker value={value} onChange={setValue} /><output data-testid="picked">{JSON.stringify(value === undefined ? 'open' : value && value.id)}</output></>;
}
const picked = () => screen.getByTestId('picked').textContent;

beforeEach(() => {
  jest.clearAllMocks();
  answer([alfa, blocked]);
  getHistory.mockResolvedValue({ items: [] });
});

test('a supplier is chosen from the list, never as typed, and a blocked one cannot be', async () => {
  render(<Picked />);
  type(/^Supplier/, 'alfa');
  expect(await screen.findByRole('button', { name: /^Alfa Bunkers/ })).toBeDisabled();
  expect(picked()).toBe('"open"');
  press(/^Alfa Pumps/);
  expect(picked()).toBe('"s1"');
  expect(screen.getByLabelText(/^Supplier/)).toHaveValue('Alfa Pumps');
  press('Not chosen yet');
  expect(picked()).toBe('null');
});

test('a like name is asked about before a new supplier is added', async () => {
  render(<Picked />);
  type(/^Supplier/, 'Alfa Pump');
  fireEvent.click(await screen.findByRole('button', { name: /as a new supplier/ }));
  type(/^Country/, 'swe');
  press('Sweden');
  api.addSupplier.mockRejectedValueOnce(refuse('supplier_similar', [alfa]));
  press('Add supplier');
  expect(await screen.findByText('Is it one of these?')).toBeInTheDocument();
  api.addSupplier.mockResolvedValueOnce({ ...alfa, id: 's3' });
  press('No, it is another company');
  await waitFor(() => expect(picked()).toBe('"s3"'));
  expect(api.addSupplier.mock.calls.map(([body]) => body)).toEqual([
    { name: 'Alfa Pump', country: 'SE' }, { name: 'Alfa Pump', country: 'SE', confirmedNew: true },
  ]);
});

test('an exact double can only be used, not added again', async () => {
  render(<Picked />);
  type(/^Supplier/, 'ALFA PUMPS');
  fireEvent.click(await screen.findByRole('button', { name: /as a new supplier/ }));
  type(/^Country/, 'norw');
  press('Norway');
  api.addSupplier.mockRejectedValueOnce(refuse('supplier_exists', [alfa]));
  press('Add supplier');
  fireEvent.click(await screen.findByRole('button', { name: 'Use this one' }));
  expect(picked()).toBe('"s1"');
});

test('who may not change the list only reads it', async () => {
  answer([alfa], { add: false, edit: false, screen: false });
  render(<SuppliersScreen />);
  fireEvent.click(await screen.findByRole('button', { name: 'Alfa Pumps' }));
  await waitFor(() => expect(getHistory).toHaveBeenCalledWith('supplier', 's1'));
  ['New supplier', 'Change', 'Merge a double entry', 'Ask for a new screening'].forEach((name) =>
    expect(screen.queryByRole('button', { name })).not.toBeInTheDocument());
});

test('a new name warns that the supplier is screened again, and needs a reason', async () => {
  render(<SuppliersScreen />);
  fireEvent.click(await screen.findByRole('button', { name: 'Alfa Pumps' }));
  press('Change');
  type(/^Company name/, 'Beta Pumps');
  expect(screen.getByText(/screen it again/)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Save changes' })).toBeDisabled();
  type(/^Reason/, 'New owner');
  api.updateSupplier.mockResolvedValue({ ...alfa, name: 'Beta Pumps', status: 'new', statusText: 'Not screened yet', screening: 'SCR-2' });
  press('Save changes');
  expect(await screen.findByRole('heading', { name: 'Beta Pumps' })).toBeInTheDocument();
  expect(api.updateSupplier).toHaveBeenCalledWith('s1', { name: 'Beta Pumps', reason: 'New owner' });
  expect(screen.queryByRole('button', { name: 'Ask for a new screening' })).not.toBeInTheDocument();
});

test('a double entry is merged into another one, also into a blocked one', async () => {
  render(<SuppliersScreen />);
  fireEvent.click(await screen.findByRole('button', { name: 'Alfa Pumps' }));
  press('Merge a double entry');
  type(/^Entry that stays/, 'alfa');
  fireEvent.click(await screen.findByRole('button', { name: /^Alfa Bunkers ·/ }));
  type(/^Reason/, 'Same company');
  api.mergeSupplier.mockResolvedValue(blocked);
  press('Merge');
  expect(await screen.findByRole('heading', { name: 'Alfa Bunkers' })).toBeInTheDocument();
  expect(api.mergeSupplier).toHaveBeenCalledWith('s1', 's2', 'Same company');
});
