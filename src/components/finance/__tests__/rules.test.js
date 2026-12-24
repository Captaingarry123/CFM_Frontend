import { accountStatus, ageReceivables, amountOf, isCashCallCovered, needsSecondApproval, shortageOf, vesselBudget, wagesByBank } from '../rules';
import { crewCashRule } from '../crewCash';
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
  const crew = [{ id: 'c1', name: 'Bosun', rank: 'Bosun' }, { id: 'c2', name: 'Cook', rank: 'Cook' }];
  const model = ({ records = [], balance = 1000, crewCash = { basis: 'month', perMonth: 300 } } = {}) => ({
    ofWorkflow: () => records,
    cashOnBoard: () => balance,
    crewOf: () => crew,
    approvalRules: { amounts: [], crewCash },
  });
  const advance = (amount, more) => ({ crewId: 'c1', date: '2026-12-05', amount: String(amount), currency: 'USD', rate: '', reason: '', ...more });
  const month = { vessel: 'MV A', period: '2026-12', advances: [advance(300)], shipExpenses: '100', cashLeft: '600', cashDifference: '' };
  const withLines = (...advances) => ({ ...month, advances, cashDifference: 'Explained' });

  test('the count must agree with the lists, or be explained', () => {
    expect(validate(month, { model: model() })).toBe('');
    expect(validate({ ...month, cashLeft: '500' }, { model: model() })).toContain('$600 should be left');
    expect(validate({ ...month, cashLeft: '500', cashDifference: 'Lost' }, { model: model() })).toBe('');
    expect(validate(month, { model: model({ balance: 300 }) })).toContain('More cash');
    expect(validate(month, { model: { ...model(), cashOnBoard: () => undefined } })).toContain('not known');
  });

  test('every advance names a crew member of the vessel, a day of the month and an exchange rate', () => {
    const problem = (more) => validate(withLines(advance(10, more)), { model: model() });
    expect(problem({ crewId: 'c9' })).toContain('crew member of this vessel');
    expect(problem({ date: '2026-11-30' })).toContain('not in this month');
    expect(problem({ amount: '' })).toContain('amount');
    expect(problem({ currency: 'EUR' })).toContain('exchange rate');
    expect(problem({ currency: 'EUR', rate: '0.9' })).toBe('');
    expect(problem({ port: 'Busan' })).toContain('arrival date');
  });

  test('a limit a month counts all advances of a person, also on another vessel', () => {
    const lines = withLines(advance(200), advance(100));
    expect(validate(lines, { model: model() })).toBe('');
    const other = { id: 'MCA-1', vessel: 'MV B', status: 'Closed', data: { period: '2026-12', advances: [advance(50)] } };
    expect(validate(lines, { model: model({ records: [other] }) })).toContain('Bosun drew $350, the company limit is $300 a month');
    expect(validate(withLines(advance(200, { reason: 'Emergency' }), advance(150)), { model: model() })).toBe('');
  });

  test('a limit a port call starts again in the next port, and does not count cash given at sea', () => {
    const port = (amount, name, arrivedOn) => advance(amount, { port: name, arrivedOn });
    const crewCash = { basis: 'portCall', perPortCall: 200 };
    const check = (...lines) => validate(withLines(...lines), { model: model({ crewCash }) });
    expect(check(port(200, 'Busan', '2026-12-04'), port(200, 'Osaka', '2026-12-08'), advance(250))).toBe('');
    expect(check(port(150, 'Busan', '2026-12-04'), port(100, 'busan ', '2026-12-04'))).toContain('$200 a port call');
    expect(validate(withLines(port(200, 'Busan', '2026-12-04'), port(200, 'Osaka', '2026-12-08')), {
      model: model({ crewCash: { basis: 'both', perMonth: 300, perPortCall: 200 } }),
    })).toContain('$300 a month');
  });

  test('without an amount every advance needs its own reason', () => {
    const unset = { model: model({ crewCash: undefined }) };
    expect(crewCashRule({})).toMatchObject({ basis: 'month', perMonth: null });
    expect(validate(withLines(advance(5, { reason: 'Shore leave' }), advance(5)), { model: { ...unset.model, approvalRules: { amounts: [] } } })).toContain('no limit');
  });

  test('a request above the limit for each crew member needs a reason before the cash is sent', () => {
    const check = vesselCashForms['cash-to-master'].validate;
    const request = { crewAdvances: '6000', crewDrawing: '20', shipCash: '', deliverOn: dayFromToday(3) };
    expect(check(request, { model: model() })).toBe('');
    expect(check({ ...request, crewAdvances: '6001' }, { model: model() })).toContain('$300 a month for each crew member');
    expect(check({ ...request, crewAdvances: '6001', aboveLimitReason: 'Two months' }, { model: model() })).toBe('');
    expect(check({ ...request, crewDrawing: '' }, { model: model() })).toContain('how many crew');
  });

  test('one account per vessel and month, one open at a time', () => {
    const other = { id: 'MCA-1', vessel: 'MV A', status: 'In Progress', data: { period: '2026-11', advances: [] } };
    const closed = model({ records: [{ ...other, status: 'Closed' }] });
    expect(validate(month, { model: model({ records: [other] }) })).toContain('MCA-1');
    expect(validate(month, { model: model({ records: [other] }), record: other })).toBe('');
    expect(validate(month, { model: closed })).toBe('');
    expect(validate({ ...month, period: '2026-11' }, { model: closed })).toContain('already approved');
  });

  test('a wage sheet that differs from the list of the Master goes back to Crewing', () => {
    const check = payrollForms['wage-sheet-check'].validate;
    const data = { grossPay: 900, deductions: 100, netPay: 800, masterCash: 200, period: '2026-12' };
    const against = (account, more) => check({}, {
      model: { approvedCashAccount: () => account && { data: account } }, record: { vessel: 'MV A', data: { ...data, ...more } },
    });
    expect(against(undefined)).toBe('');
    expect(against({ advancesTotal: 200, advances: [] })).toBe('');
    expect(against({ advancesTotal: 300, advances: [] })).toContain("the Master's signed list has $300");
    // The totals agree, but the cash is on the wages of the wrong person.
    const sheetCrew = [{ crewId: 'c1', name: 'Bosun', masterCash: 200 }, { crewId: 'c2', name: 'Cook', masterCash: 0 }];
    const account = { advancesTotal: 200, advances: [advance(200, { crewId: 'c2' })] };
    expect(against(account, { crew: sheetCrew })).toContain('Bosun: the wage sheet has $200');
  });

  test('cash above the wages of one person does not reduce the pay of the others', () => {
    expect(wagesByBank({ netPay: 1000, masterCash: 300, carriedOver: 100 })).toBe(800);
  });
});
