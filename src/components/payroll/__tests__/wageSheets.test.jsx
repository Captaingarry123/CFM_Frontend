/** From wage records to one sheet per vessel, and sending it to Finance. */
import React from 'react';
import '@testing-library/jest-dom';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { wagesByBank } from '../../finance/rules';
import { CARRIED_OVER, monthOf, wageSheetsOf } from '../wageSheets';
import WageSheetsToFinance from '../WageSheetsToFinance';

jest.mock('../../../utils/api', () => ({ api: { get: jest.fn(), post: jest.fn() } }));

const wage = (values) => ({
  id: 'W1', vesselName: 'MV A', crewMember: 'Bosun', currency: 'USD', gross: 1000, deductions: 250, status: 'approved',
  deductionLines: [{ type: 'Union', amount: 50 }, { type: 'Cash advance on board', amount: 200 }], allotmentAmount: 400, ...values,
});
const cook = (values) => wage({ id: 'W2', crewMember: 'Cook', ...values });

test('cash drawn on board is shown on its own, not hidden in the deductions', () => {
  const [{ sheet, problem }] = wageSheetsOf([wage(), cook()], '2026-12');
  expect(problem).toBe('');
  expect(sheet).toMatchObject({ crewCount: 2, grossPay: 2000, deductions: 100, netPay: 1900, masterCash: 400, allotments: 800, carriedOver: 0 });
});

test('cash above the wages left after the allotment is carried to next month', () => {
  // 1000 wages, 50 union and 900 allotment leave 50 for the 200 drawn in cash.
  const [{ sheet, problem }] = wageSheetsOf([wage({ allotmentAmount: 900 }), cook()], '2026-12');
  expect(problem).toBe('');
  expect(sheet).toMatchObject({ carriedOver: 150, crew: [{ name: 'Bosun', carriedOver: 150 }, { name: 'Cook', carriedOver: 0 }] });
  // The bank still owes the allotment of 900 and the 750 of the Cook, all of it.
  expect(wagesByBank(sheet)).toBe(1650);
  const [next] = wageSheetsOf([wage({ deductions: 150, deductionLines: [{ type: CARRIED_OVER, amount: 150 }] })], '2027-01');
  expect(next.sheet).toMatchObject({ masterCash: 0, deductions: 150 });
});

test('a sheet is held back until it is complete', () => {
  const problem = (...records) => wageSheetsOf(records, '2026-12')[0].problem;
  expect(problem(wage(), cook({ status: 'pending_approval' }))).toContain('1 not approved');
  expect(problem(wage(), cook({ status: 'paid' }))).toContain('already marked as paid');
  expect(problem(wage(), wage({ id: 'W3' }))).toContain('twice');
  expect(problem(wage(), cook({ status: 'rejected' }))).toBe('');
  expect(problem(wage({ currency: 'EUR' }))).toContain('USD');
  expect(problem(wage({ deductions: 1001, deductionLines: [] }))).toContain('more than the wages');
  expect(problem(wage({ allotmentAmount: 951 }))).toContain('more than the wages');
});

test('months are read from every way they were written', () => {
  expect(monthOf('2026-12-31')).toBe('2026-12');
  expect(monthOf('December 2026')).toBe('2026-12');
});

const api = (changes) => ({
  loadWageRecords: async () => [wage()],
  loadWageSheets: async () => [],
  sendWageSheet: jest.fn(async () => ({ message: 'CPY-1 sent' })),
  ...changes,
});

test('a ready sheet is sent with its pay date', async () => {
  const connected = api();
  render(<WageSheetsToFinance api={connected} />);
  fireEvent.click(await screen.findByRole('button', { name: 'Send to Finance' }));
  const dialog = within(screen.getByRole('dialog'));
  fireEvent.click(dialog.getByRole('button', { name: 'Send to Finance' }));
  expect(dialog.getByRole('alert')).toHaveTextContent('pay date');
  fireEvent.change(dialog.getByLabelText(/Pay date/), { target: { value: '2026-12-30' } });
  fireEvent.click(dialog.getByRole('button', { name: 'Send to Finance' }));
  expect(await screen.findByText('CPY-1 sent')).toBeInTheDocument();
  expect(connected.sendWageSheet).toHaveBeenCalledWith(expect.objectContaining({ vessel: 'MV A', payDate: '2026-12-30', netPay: 950 }));
});

test('nothing can be sent while Finance is not connected', async () => {
  render(<WageSheetsToFinance api={api({ loadWageSheets: async () => { throw new Error('Finance is not connected.'); } })} />);
  expect(await screen.findByRole('button', { name: 'Send to Finance' })).toBeDisabled();
  expect(screen.getByText(/Wage sheets cannot be sent yet/)).toBeInTheDocument();
});
