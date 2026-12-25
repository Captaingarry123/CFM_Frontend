import {
  durationText, hoursStopped, offHireBody, offHireProblems, periodText, reportBody, reportProblems, reportViews,
  spendingBody, spendingProblems, totalText,
} from '../managementRules';

test('periods read as words', () => {
  expect([periodText('2026-11'), periodText('2026-W51'), periodText('2026-Q4')]).toEqual(['November 2026', 'Week 51, 2026', 'Quarter 4, 2026']);
});

test('missing reports come first, and only lists with reports are shown', () => {
  const row = (relation, status, title) => ({ relation, status, title });
  const views = reportViews([row('copy', 'received', 'A'), row('copy', 'missing', 'B'), row('send', 'due', 'C')]);
  expect(views.map((v) => [v.id, v.rows.map((r) => r.title)])).toEqual([['send', ['C']], ['copy', ['B', 'A']]]);
});

test('a figure nobody typed is sent as not known, never as 0', () => {
  const report = { reportKey: 'technical-monthly', title: 'Technical report', figures: [{ key: 'a' }, { key: 'b' }, { key: 'c' }] };
  const body = reportBody(report, { period: '2026-11', rating: 'on-track', headline: ' All well ', problems: '', figures: { a: '0', b: '' } });
  expect(body).toEqual({
    workflow: 'DRP',
    title: 'Technical report: November 2026',
    data: { reportKey: 'technical-monthly', period: '2026-11', rating: 'on-track', headline: 'All well', figures: { a: 0, b: null, c: null } },
  });
});

test('a report that is not on track must name its problems', () => {
  const v = { period: '2026-11', rating: 'critical', headline: 'Main engine down' };
  expect(reportProblems(v)).toEqual(['Problems']);
  expect(reportProblems({ ...v, rating: 'on-track' })).toEqual([]);
});

test('a spending request needs a clear answer on the budget and the supplier', () => {
  const v = { title: 'Crankshaft', kind: 'repair', amount: '1500.5', currency: 'usd', reason: 'Cracked', ifNotApproved: 'Vessel stops' };
  expect(spendingProblems(v)).toEqual(['Supplier, or Not chosen yet', 'In the budget']);
  expect(spendingProblems({ ...v, inBudget: false, supplier: { id: 's1' } })).toEqual([]);
  expect(spendingProblems({ ...v, inBudget: false, supplier: null })).toEqual([]);
  expect(spendingBody({ ...v, inBudget: false, supplier: null, vesselId: '' })).toMatchObject({ workflow: 'MAR', title: 'Crankshaft', data: { amount: 1500.5, inBudget: false, supplierId: null } });
  expect(spendingBody({ ...v, inBudget: false, supplier: { id: 's1', name: 'Alfa' } }).data).not.toHaveProperty('supplier');
  expect(spendingBody({ ...v, inBudget: false, supplier: { id: 's1', name: 'Alfa' } }).data.supplierId).toBe('s1');
});

test('different currencies are not added up', () => {
  const r = (currency, amount) => ({ data: { currency, amount } });
  expect(totalText([r('USD', 1000), r('EUR', 5), r('USD', 1)])).toBe('USD 1,001 + EUR 5');
  expect(totalText([])).toBe('—');
});

test('off-hire time runs until back in service, or until now', () => {
  const now = Date.parse('2026-12-03T12:00:00Z');
  expect(hoursStopped({ data: { startedAt: '2026-12-01T00:00:00Z', endedAt: '2026-12-02T06:00:00Z' } }, now)).toBe(30);
  expect(durationText(hoursStopped({ data: { startedAt: '2026-12-01T00:00:00Z' } }, now))).toBe('2 d 12 h');
});

test('a stop cannot start in the future, and is sent with its time zone', () => {
  const v = { vesselId: 'v', eventType: 'off-hire', cause: 'machinery-breakdown', startedAt: '2026-12-01T08:00', place: 'Singapore', description: 'No start air', charterersInformed: true };
  expect(offHireProblems(v, Date.parse('2026-11-30T00:00:00Z'))).toHaveLength(1);
  expect(offHireProblems(v, Date.parse('2026-12-05T00:00:00Z'))).toEqual([]);
  expect(offHireBody(v)).toMatchObject({ title: 'Off-hire: machinery breakdown', vesselId: 'v', data: { startedAt: new Date('2026-12-01T08:00').toISOString() } });
  expect(offHireBody(v).data).not.toHaveProperty('vesselId');
});
