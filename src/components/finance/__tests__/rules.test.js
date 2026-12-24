import { accountStatus, ageReceivables, amountOf, isCashCallCovered, needsSecondApproval, shortageOf, vesselBudget } from '../rules';
import { FORMS, stepFormOf } from '../forms';
import { CREATE_TILES, DUTIES } from '../roles';
import paymentForms from '../forms/paymentForms';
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
