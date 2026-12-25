/** What the screens get from the v2 backend, and what the backend gets from the forms. */
import riskApi from '../riskApi';
import { apiV2 } from '../v2/apiV2Client';
import { STEP_FORM_IDS, WORKFLOWS } from '../risk/workflowMapping';
import { FORMS } from '../../components/risk/forms';
import { buildModel } from '../../components/risk/model';
import { riskReportSections } from '../../components/risk/riskReport';

const ANALYST = { id: 'u2', fullName: 'Ann Analyst', roleKey: 'risk-analyst', roleName: 'Risk Analyst', departmentCode: 'RSK', level: 3 };
const MANAGER = { id: 'u1', fullName: 'Max Manager', roleKey: 'risk-compliance-manager', roleName: 'Risk & Compliance Manager', departmentCode: 'RSK', level: 2 };
const BUYER = { id: 'u3', fullName: 'Bo Buyer', roleKey: 'purchasing-manager', roleName: 'Purchasing Manager', departmentCode: 'PUR', level: 3 };

const record = (changes) => ({
  id: 'uuid-1', ref: 'RSK-KCH-26-000001', workflow: 'KCH', step: 'approve', status: 'open', outcome: null,
  title: 'Indicator limit', vesselName: null, raisedBy: { id: 'u2', name: 'Ann Analyst' },
  owner: { role: 'risk-compliance-manager', roleName: 'Risk & Compliance Manager', userId: null, name: null },
  dueAt: null, data: { indicatorId: 'K01', amber: 2, red: 9, rationale: 'History' },
  createdAt: '2026-12-01T08:00:00.000Z', updatedAt: '2026-12-01T08:00:00.000Z',
  ...changes,
});

const supplier = (changes) => ({
  id: 's1', name: 'Alfa Pumps', countryName: 'Norway', supplies: 'Pumps', registrationNo: null, contactName: null,
  status: 'new', statusText: 'Not screened yet', usable: true, nextScreening: null, screening: 'RSK-SCR-26-000001', ...changes,
});
const screening = (changes) => record({
  id: 'uuid-9', ref: 'RSK-SCR-26-000001', workflow: 'SCR', step: 'screen', title: 'Screen supplier: Alfa Pumps',
  owner: { role: 'compliance-officer', roleName: 'Compliance Officer', userId: null, name: null },
  data: { partyType: 'vendor', partyName: 'Alfa Pumps', partyRef: 's1', country: 'Norway', trigger: 'new-party' }, ...changes,
});

let answers;
beforeEach(() => {
  answers = {
    '/me': MANAGER,
    '/people': { items: [MANAGER, ANALYST, BUYER] },
    '/risk/risks': {
      items: [{
        code: 'R01', title: 'No spares', category: 'Operations', ownerRole: 'purchasing-manager', ownerRoleName: 'Purchasing Manager',
        inherent: { likelihood: 4, impact: 5 }, residual: { likelihood: 3, impact: 4 }, controls: '', status: 'proposed', reviewDue: null,
      }],
    },
    '/risk/indicators': {
      items: [{ code: 'K01', riskCode: 'R01', name: 'Late', source: 'Purchasing', unit: '', amber: null, red: 3, worseWhen: 'higher', status: 'approved', value: null }],
    },
    '/workflow-records': { items: [record()], total: 1 },
    '/admin/approval-rules': { items: [] },
    '/suppliers': { items: [supplier()], total: 1 },
  };
  jest.spyOn(apiV2, 'get').mockImplementation(async (url) => ({ data: answers[url] }));
  jest.spyOn(apiV2, 'post').mockImplementation(async () => ({ data: record() }));
});
afterEach(() => jest.restoreAllMocks());

const load = async () => buildModel(await riskApi.loadWorkspace());

test('a step open to a position waits on whoever holds it, and on nobody else', async () => {
  expect((await load()).waitingOnMe).toHaveLength(1);
  answers['/me'] = ANALYST;
  expect((await load()).waitingOnMe).toHaveLength(0);
});

test('what the backend does not have is a dash, never a zero', async () => {
  const model = await load();
  expect(model.figure('money', '$0')).toBe('—');
  expect(model.figure('indicatorValues', 0)).toBe('—');
  const headings = riskReportSections(model, { keyMessages: 'All fine' }).filter((s) => /Not connected yet/.test(s.text)).map((s) => s.heading);
  expect(headings).toEqual(['Indicators in red', 'Money: cost of failure vs savings', 'Data coverage']);
});

test('without a company limit the gift limit stays empty', async () => {
  expect((await load()).approvalRules.gifts.limit).toBeNull();
});

test('all pages of records are read', async () => {
  const pages = [[record()], [record({ id: 'uuid-2', ref: 'RSK-KCH-26-000002' })]];
  apiV2.get.mockImplementation(async (url, { params }) => ({
    data: url === '/workflow-records' ? { items: pages[params.page - 1], total: 2 } : answers[url],
  }));
  expect((await load()).records).toHaveLength(2);
});

test('the regular refresh asks for the records only', async () => {
  const workspace = await riskApi.loadWorkspace();
  apiV2.get.mockClear();
  answers['/workflow-records'] = { items: [], total: 0 };
  expect((await riskApi.refreshWorkspace(workspace)).records).toEqual([]);
  expect(apiV2.get).toHaveBeenCalledTimes(1);
});

test('a full record says why it came back and which buttons the server refuses', async () => {
  const [listed] = (await load()).records;
  answers['/workflow-records/uuid-1'] = {
    ...record(),
    myActions: [{ id: 'approve', label: 'Approve' }, { id: 'reject', label: 'Reject' }],
    whyNotMine: null,
    history: [
      { action: 'raise', fromStep: null, by: { name: 'Ann Analyst', role: 'risk-analyst' }, note: null, values: {}, evidence: [], at: '2026-12-01T08:00:00.000Z' },
      { action: 'return', fromStep: 'approve', by: { name: 'Max Manager', role: 'risk-compliance-manager' }, note: 'Explain why', values: {}, evidence: [], at: '2026-12-02T08:00:00.000Z' },
    ],
  };
  const full = await riskApi.loadRecord(listed);
  expect(full).toMatchObject({ status: 'Returned', returnReason: 'Explain why' });
  expect(full.hiddenButtons).toContain('return');
  expect(full.hiddenButtons).not.toContain('reject');
});

test('returning sends the reason as the note and none of the other answers', async () => {
  const [listed] = (await load()).records;
  await riskApi.submitForm('limit-approval', { record: listed, action: 'return', values: { ...listed.data, reason: 'Explain why' } });
  expect(apiV2.post).toHaveBeenCalledWith('/workflow-records/uuid-1/actions', { action: 'return', note: 'Explain why' });
});

test('a screening whose result is refused is reported as partly saved, so that it is not started twice', async () => {
  apiV2.post.mockResolvedValueOnce({ data: record({ ref: 'RSK-SCR-26-000001' }) }).mockRejectedValueOnce({ response: { data: { message: 'No' } } });
  const values = { partyType: 'Vendor', partyName: 'Alpha', trigger: 'New vendor', result: 'Clear', checks: ['PEP'] };
  await expect(riskApi.submitForm('vendor-screening', { action: 'submit', values })).rejects.toMatchObject({ isPartlySaved: true });
});

test('a supplier of Purchasing shows its running screening and is due', async () => {
  answers['/workflow-records'] = { items: [screening()], total: 1 };
  const { vendors, vendorsDue } = await load();
  expect(vendors[0]).toMatchObject({ name: 'Alfa Pumps', country: 'Norway', status: 'Not screened yet', openScreening: { id: 'RSK-SCR-26-000001' } });
  expect(vendorsDue).toHaveLength(1);
});

test('the latest finished screening counts, and a blocked supplier is not due', async () => {
  const done = (id, updatedAt, data) => screening({ id, ref: id, status: 'done', outcome: 'clear', owner: null, updatedAt, data: { ...screening().data, ...data } });
  answers['/workflow-records'] = { items: [done('A', '2026-12-05T08:00:00.000Z', { matchDetails: 'Owner' }), done('B', '2026-11-01T08:00:00.000Z')], total: 2 };
  answers['/suppliers'].items = [supplier({ statusText: 'Suspended', usable: false })];
  const { vendors, vendorsDue } = await load();
  expect(vendors[0]).toMatchObject({ isBlocked: true, openScreening: null, screening: { date: '2026-12-05T08:00:00.000Z', result: 'Possible or true match' } });
  expect(vendorsDue).toHaveLength(0);
});

test('the refresh reads the suppliers again once a screening has changed', async () => {
  const workspace = await riskApi.loadWorkspace();
  answers['/workflow-records'] = { items: [screening()], total: 1 };
  answers['/suppliers'] = { items: [supplier({ name: 'Beta Pumps' })], total: 1 };
  expect((await riskApi.refreshWorkspace(workspace)).vendors[0]).toMatchObject({ name: 'Beta Pumps', openScreening: { id: 'RSK-SCR-26-000001' } });
});

test('a screening started from a vendor carries its entry, and a blocked vendor cannot be cleared', async () => {
  await riskApi.submitForm('vendor-screening', {
    action: 'submit',
    values: { partyType: 'Vendor', partyName: 'Alfa Pumps', partyRef: 's1', trigger: 'Annual re-screening', result: 'Clear', checks: ['PEP'] },
  });
  expect(apiV2.post.mock.calls[0][1].data).toMatchObject({ partyRef: 's1', partyType: 'vendor', trigger: 'annual-rescreen' });
  answers['/suppliers'].items = [supplier({ statusText: 'Blacklisted', usable: false })];
  const model = await load();
  const { validate } = FORMS['vendor-screening'];
  const values = { checks: ['1', '2', '3', '4'], result: 'Clear', partyRef: 's1' };
  expect(validate(values, { model })).toMatch(/blocked/);
  expect(validate({ ...values, partyRef: undefined }, { model })).toBe('');
});

test('only the positions the server accepts are offered a form', () => {
  expect(riskApi.supportsForm('treatment-action', 'RISK')).toBe(true);
  expect(riskApi.supportsForm('treatment-action', 'CMP')).toBe(false);
  expect(riskApi.supportsForm('loss-event', 'RAN')).toBe(false);
});

test('every step on the server has a form that exists and can be sent', () => {
  Object.values(WORKFLOWS).forEach(({ steps }) =>
    Object.values(steps).forEach(({ form }) => {
      const ids = typeof form === 'function' ? [form({ kind: 'breach' }), form({ kind: 'request' })] : [form];
      ids.forEach((id) => {
        expect(FORMS[id]).toBeDefined();
        expect(STEP_FORM_IDS).toContain(id);
      });
    })
  );
});

test('an uploaded report goes with the screening step, or with the record when somebody else screens', async () => {
  const evidence = [{ id: 'f1', name: 'report.pdf' }];
  apiV2.post.mockResolvedValue({ data: record({}) });
  await riskApi.submitForm('vendor-screening', { action: 'submit', values: { partyType: 'Vendor', partyName: 'Alpha', result: 'Clear', checks: ['PEP'], evidence } });
  const [raised, screened] = apiV2.post.mock.calls.map(([, body]) => body);
  expect(raised.evidence).toBeUndefined();
  expect(screened.evidence).toEqual([{ fileId: 'f1' }]);

  apiV2.post.mockClear();
  await riskApi.submitForm('data-protection-case', { action: 'submit', values: { caseType: 'Access request', description: 'Wants a copy', receivedOn: '2026-12-01', evidence } });
  expect(apiV2.post.mock.calls[0][1].evidence).toEqual([{ fileId: 'f1' }]);
});
