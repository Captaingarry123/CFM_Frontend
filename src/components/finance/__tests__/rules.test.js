import { accountStatus, ageReceivables, amountOf, isCashCallCovered, needsSecondApproval, shortageOf, vesselBudget } from '../rules';
import { FORMS, stepFormOf } from '../forms';
import { CREATE_TILES, DUTIES } from '../roles';
import paymentForms from '../forms/paymentForms';
import payrollForms from '../forms/payrollForms';
import vesselCashForms from '../forms/vesselCashForms';
import { dayFromToday } from '../../risk/rules';
import workflowCatalogue from '../../risk/workflowCatalogue.json';

const euro = { name: 'EUR', balance: 100, usdRate: 1.08, minimum: 100 };

test('accounts are compared in dollars', () => {
  expect(accountStatus(euro).label).toBe('Low');
  expect(accountStatus({ ...euro, minimum: 109 }).label).toBe('Below minimum');
  expect(accountStatus({ ...euro, minimum: 50 }).label).toBe('OK');
  expect(shortageOf(euro, 108, 'wait')).toBe('');
  expect(shortageOf(euro, 109, 'wait')).toContain('wait');
  expect(shortageOf(undefined, 1, 'wait')).toContain('not available');
});

test('exactly the limit needs no second approval, and no limit always does', () => {
  const rules = (limit) => ({ amounts: [{ id: 'x', limit }] });
  expect(needsSecondApproval(rules(1000), 'x', 1000)).toBe(false);
  expect(needsSecondApproval(rules(1000), 'x', 1000.01)).toBe(true);
  expect(needsSecondApproval(rules(null), 'x', 1)).toBe(true);
  expect(needsSecondApproval({ amounts: [] }, 'x', 1)).toBe(true);
});

test('receivables are grouped by days late', () => {
  const due = (offset, amount) => ({ data: { dueDate: dayFromToday(offset), amount } });
  expect(ageReceivables([due(1, 1), due(0, 2), due(-1, 4), due(-30, 8), due(-31, 16), due(-60, 32), due(-61, 64)])).toEqual({
    notDue: 3, upTo30: 12, upTo60: 48, over60: 64,
  });
});

test('a record without an amount is unknown, not zero', () => {
  expect(amountOf({ data: {} })).toBeNull();
  expect(amountOf({ data: { amount: 0 } })).toBe(0);
});

test('a small bank charge does not leave a cash call open', () => {
  expect(isCashCallCovered(98, 100)).toBe(true);
  expect(isCashCallCovered(97.9, 100)).toBe(false);
});

test('a vessel without a budget shows 0% used', () => {
  expect(vesselBudget([])).toMatchObject({ allocated: 0, used: 0 });
});

test('a run is stopped while a payee has an unverified bank change', () => {
  const { validate } = paymentForms['payment-bank-file'];
  expect(validate({}, { record: { vendorsWithOpenBankChange: ['Gulf Engine Spares'] } })).toContain('Gulf Engine Spares');
  expect(validate({}, { record: {} })).toBe('');
});

test('every step done by Finance has a form, and every form on a tile exists', () => {
  const missing = workflowCatalogue.flatMap((workflow) =>
    workflow.steps
      .map((step, index) => ({ step, record: { workflow: workflow.id, step: index } }))
      .filter(({ step, record }) => DUTIES[step.role] && workflow.id !== 'WF-REQ' && !FORMS[stepFormOf(record)])
      .map(({ record }) => record)
  );
  expect(missing).toEqual([]);
  Object.values(CREATE_TILES).flat().forEach(({ form }) => expect(FORMS).toHaveProperty([form]));
});

describe('cash on board', () => {
  const { validate } = vesselCashForms['master-account'];
  const model = (records = [], balance = 1000) => ({
    ofWorkflow: () => records,
    cashOnBoard: () => balance,
    approvalRules: { amounts: [{ id: 'crew-advance', limit: 300 }] },
  });
  const month = {
    vessel: 'MV A', period: '2026-12', advances: [{ name: 'Bosun', rank: '', amount: '300' }], shipExpenses: '100', cashLeft: '600', cashDifference: '',
  };

  test('the count must agree with the lists, or be explained', () => {
    expect(validate(month, { model: model() })).toBe('');
    expect(validate({ ...month, cashLeft: '500' }, { model: model() })).toContain('$600 should be left');
    expect(validate({ ...month, cashLeft: '500', cashDifference: 'Lost' }, { model: model() })).toBe('');
  });

  test('more than was on board, a nameless advance or an unknown balance stops it', () => {
    expect(validate(month, { model: model([], 300) })).toContain('More cash');
    expect(validate({ ...month, advances: [{ name: ' ', amount: '5' }] }, { model: model() })).toContain('name');
    expect(validate(month, { model: { ...model(), cashOnBoard: () => undefined } })).toContain('not known');
  });

  test('a person above the monthly limit needs a reason, also when it is spread over lines', () => {
    const lines = (...amounts) => ({ ...month, cashLeft: String(900 - amounts.reduce((sum, item) => sum + Number(item.amount), 0)), advances: amounts });
    const bosun = (amount, reason) => ({ name: 'Bosun', rank: '', amount, reason });
    expect(validate(lines(bosun('200'), { name: 'bosun ', amount: '150' }), { model: model() })).toContain('company limit of $300');
    expect(validate(lines(bosun('200', 'Emergency'), { name: 'bosun ', amount: '150' }), { model: model() })).toBe('');
    const noLimit = { ...model(), approvalRules: { amounts: [] } };
    expect(validate(lines(bosun('800')), { model: noLimit })).toBe('');
  });

  test('a request above the limit for each crew member needs a reason before the cash is sent', () => {
    const check = vesselCashForms['cash-to-master'].validate;
    const request = { crewAdvances: '6000', crewDrawing: '20', shipCash: '', deliverOn: dayFromToday(3) };
    expect(check(request, { model: model() })).toBe('');
    expect(check({ ...request, crewAdvances: '6001' }, { model: model() })).toContain('$300 for each crew member');
    expect(check({ ...request, crewAdvances: '6001', aboveLimitReason: 'Two months' }, { model: model() })).toBe('');
    expect(check({ ...request, crewDrawing: '' }, { model: model() })).toContain('how many crew');
  });

  test('one account per vessel and month, one open at a time', () => {
    const other = { id: 'MCA-1', vessel: 'MV A', status: 'In Progress', data: { period: '2026-11' } };
    expect(validate(month, { model: model([other]) })).toContain('MCA-1');
    expect(validate(month, { model: model([other]), record: other })).toBe('');
    expect(validate(month, { model: model([{ ...other, status: 'Closed' }]) })).toBe('');
    expect(validate({ ...month, period: '2026-11' }, { model: model([{ ...other, status: 'Closed' }]) })).toContain('already approved');
  });

  test('a wage sheet that differs from the list of the Master goes back to Crewing', () => {
    const check = payrollForms['wage-sheet-check'].validate;
    const record = { vessel: 'MV A', data: { grossPay: 900, deductions: 100, netPay: 800, masterCash: 200, period: '2026-12' } };
    const withAccount = (advancesTotal) => ({ model: { approvedCashAccount: () => advancesTotal && { data: { advancesTotal } } }, record });
    expect(check({}, withAccount(200))).toBe('');
    expect(check({}, withAccount(undefined))).toBe('');
    expect(check({}, withAccount(300))).toContain("the Master's signed list has $300");
  });
});
