/** From wage records to one sheet per vessel, and sending it to Finance. */
import React from 'react';
import '@testing-library/jest-dom';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { wagesByBank } from '../../finance/rules';
import { monthOf, wageSheetsOf } from '../wageSheets';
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

test('cash above the wages left after the allotment is a loan, taken out of the next pay', () => {
  // 1000 wages, 50 union and 900 allotment leave 50 for the 200 drawn in cash.
  const [{ sheet, problem }] = wageSheetsOf([wage({ allotmentAmount: 900 }), cook()], '2026-12');
  expect(problem).toBe('');
  expect(sheet).toMatchObject({ carriedOver: 150, crew: [{ name: 'Bosun', carriedOver: 150 }, { name: 'Cook', carriedOver: 0 }] });
  // The bank still owes the allotment of 900 and the 750 of the Cook, all of it.
  expect(wagesByBank(sheet)).toBe(1650);
  const [next] = wageSheetsOf([wage({ crewMemberId: 'c1' }), cook()], '2027-01', [{ crewId: 'c1', openLoan: 150, signOffOn: null }]);
  expect(next.sheet).toMatchObject({ loanDeducted: 150, deductions: 250, netPay: 1750, carriedOver: 0, loanUnpaid: 0 });
});

test('a loan comes out of the final pay, and what that does not cover is shown', () => {
  // After union, allotment and cash there is 350 left.
  const finalPay = (openLoan, values, signOffOn = '2026-12-20') =>
    wageSheetsOf([wage({ crewMemberId: 'c1', ...values })], '2026-12', [{ crewId: 'c1', openLoan, signOffOn }])[0];
  expect(finalPay(300).sheet).toMatchObject({ loanDeducted: 300, loanUnpaid: 0 });
  const { sheet, problem } = finalPay(500);
  expect(problem).toBe('');
  expect(sheet).toMatchObject({ loanDeducted: 350, loanUnpaid: 150 });
  expect(wagesByBank(sheet)).toBe(400); // the allotment is still paid
  // Cash of the last month that the wages do not cover is owed too.
  expect(finalPay(100, { allotmentAmount: 900 }).sheet).toMatchObject({ loanDeducted: 0, carriedOver: 150, loanUnpaid: 250 });
  // Whoever stays on board pays the rest later.
  expect(finalPay(500, {}, '2027-02-01').sheet).toMatchObject({ loanDeducted: 350, loanUnpaid: 0 });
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
  loadWageSheets: async () => ({ items: [], loans: [] }),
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
