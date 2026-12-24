/** The hand-overs between the three positions. The server has to follow the same rules. */
import { createSampleApi } from '../sampleApi';

let manager;
let analyst;
let officer;

beforeEach(() => {
  const apiFor = createSampleApi();
  manager = apiFor('RISK');
  analyst = apiFor('RAN');
  officer = apiFor('CMP');
});

const recordFrom = async (api, id) => (await api.loadWorkspace()).records.find((record) => record.id === id);
const newest = async (api, workflow) =>
  (await api.loadWorkspace()).records.find((record) => record.workflow === workflow);

const declareGift = async (value) => {
  await analyst.submitForm('gift-declaration', {
    values: { declarationType: 'Gift received', party: 'Vendor A', value, description: 'Dinner' },
  });
  return newest(officer, 'WF-GFT');
};

const reviewGift = (record) =>
  officer.submitForm('gift-review', {
    recordId: record.id,
    action: 'submit',
    note: 'Checked',
    values: { assessment: 'Acceptable', comment: 'Fine' },
  });

test('a small gift closes after the compliance review', async () => {
  const gift = await declareGift('100');
  expect(gift.owner.role).toBe('CMP');
  await reviewGift(gift);
  expect((await recordFrom(manager, gift.id)).status).toBe('Closed');
});

test('a gift above the limit goes on to the Risk & Compliance Manager', async () => {
  const gift = await declareGift('251');
  await reviewGift(gift);
  const reviewed = await recordFrom(manager, gift.id);
  expect(reviewed.status).toBe('In Progress');
  expect(reviewed.owner.role).toBe('RISK');
});

test('an approved limit change alters the indicator, a rejected one does not', async () => {
  const before = (await analyst.loadWorkspace()).indicators[0];
  const propose = async () => {
    await analyst.submitForm('limit-change', {
      values: { indicatorId: before.id, amber: '77', red: '99', rationale: 'Better fit' },
    });
    return newest(manager, 'WF-KCH');
  };
  const current = async () => (await analyst.loadWorkspace()).indicators.find((item) => item.id === before.id);

  await manager.submitForm('limit-approval', { recordId: (await propose()).id, action: 'reject', values: { reason: 'No' } });
  expect((await current()).red).toBe(before.red);

  await manager.submitForm('limit-approval', { recordId: (await propose()).id, action: 'submit', note: 'Agreed', values: {} });
  expect(await current()).toMatchObject({ amber: 77, red: 99 });
});

test('a returned draft goes back to its author with the reason', async () => {
  await analyst.submitForm('report-draft', { values: { period: 'This month' } });
  const draft = await newest(manager, 'WF-RRP');
  await manager.submitForm('report-publish', { recordId: draft.id, action: 'return', values: { reason: 'Add R01' } });
  const returned = await recordFrom(analyst, draft.id);
  expect(returned).toMatchObject({ status: 'Returned', returnReason: 'Add R01', step: 0 });
  expect(returned.owner.role).toBe('RAN');
});

test('a position cannot complete a step that belongs to another', async () => {
  const gift = await declareGift('500');
  await expect(
    analyst.submitForm('gift-review', { recordId: gift.id, action: 'submit', values: {} })
  ).rejects.toThrow('changed in another portal');
});

test('a clear screening needs no decision and renews the vendor for a year', async () => {
  const [vendor] = (await officer.loadWorkspace()).vendors;
  await officer.submitForm('vendor-screening', {
    values: { vendorId: vendor.id, trigger: 'Annual re-screening', result: 'Clear' },
  });
  const workspace = await officer.loadWorkspace();
  const updated = workspace.vendors.find((item) => item.id === vendor.id);
  expect(updated.screening.result).toBe('Clear');
  const daysAhead = (new Date(updated.screening.nextDue) - Date.now()) / 864e5;
  expect(daysAhead).toBeGreaterThan(360);
  const screening = workspace.records.find((record) => record.workflow === 'WF-SCR');
  expect(screening.history.some((entry) => entry.text.startsWith('Skipped'))).toBe(true);
});
