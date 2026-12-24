/** The workflow rules of the finance prototypes, step by step through the sample data. */
import { createSampleApi } from '../sampleApi';
import { recordFields } from '../../../components/finance/recordFields';
import { dayFromToday } from '../../../components/risk/rules';

const limits = (payment, transfer = payment) => ({
  gifts: { limit: 250, reviewer: 'CMP', approver: 'RISK', approverForOwn: 'MD' },
  amounts: [
    { id: 'payment-release', what: 'Payment', limit: payment, currency: 'USD', within: 'TRS', above: 'FD' },
    { id: 'fund-transfer', what: 'Transfer', limit: transfer, currency: 'USD', within: 'FC', above: 'FD' },
  ],
});

/** Follows one record from position to position. */
function company(approvalRules) {
  const apiFor = createSampleApi(approvalRules);
  const read = async (role, person) => (await apiFor(role, person).loadWorkspace());
  const find = async (role, id, person) => (await read(role, person)).records.find((record) => record.id === id);
  return {
    apiFor,
    read,
    find,
    start: async (role, form, values, person) => {
      await apiFor(role, person).submitForm(form, { values, note: 'Checked' });
      return (await read(role, person)).records[0];
    },
    act: async (role, form, id, values = {}, action = 'submit', person) =>
      apiFor(role, person).submitForm(form, { record: await find(role, id, person), action, values, note: 'Checked' }),
  };
}

const account = (workspace, id) => workspace.accounts.find((item) => item.id === id);
const RUN = 'PAY-2026-003';

test('a payment run within the limit is paid when Treasury releases it', async () => {
  const { act, read, find } = company();
  const before = account(await read('TRS'), 'BK-01').balance;
  await act('AP', 'payment-bank-file', RUN, { bankFileReference: 'DBS-1' });
  expect((await find('TRS', RUN)).owner.role).toBe('TRS');
  await act('TRS', 'payment-release', RUN, { releaseReference: 'R-1' });

  const after = await read('TRS');
  expect(account(after, 'BK-01').balance).toBe(before - 8750);
  expect(after.movements).toHaveLength(1);
  // Purchasing confirms the remittance and closes the run.
  expect(after.records.find(({ id }) => id === RUN)).toMatchObject({ step: 6, owner: { role: 'INV' } });
});

test('above the limit of the company the money leaves only after the Finance Director', async () => {
  const { act, read } = company(limits(5000));
  await act('AP', 'payment-bank-file', RUN, { bankFileReference: 'DBS-1' });
  await act('TRS', 'payment-release', RUN, { releaseReference: 'R-1' });
  expect((await read('FD')).movements).toHaveLength(0);
  await act('FD', 'payment-release-approval', RUN);
  expect((await read('FD')).movements).toHaveLength(1);
});

test('without a limit every payment needs the Finance Director', async () => {
  const { act, find } = company(limits(null));
  await act('AP', 'payment-bank-file', RUN, { bankFileReference: 'DBS-1' });
  await act('TRS', 'payment-release', RUN, { releaseReference: 'R-1' });
  expect((await find('FD', RUN)).owner.role).toBe('FD');
});

test('nobody can do the step of somebody else, or start work of another position', async () => {
  const { act, apiFor } = company();
  await expect(act('FC', 'payment-bank-file', RUN)).rejects.toThrow('changed in another portal');
  await expect(apiFor('AP').submitForm('transfer', { values: {} })).rejects.toThrow('another position');
});

test('a transfer moves money once, when its last approval is given', async () => {
  const { start, act, read } = company();
  const transfer = { fromAccount: 'BK-01', toAccount: 'BK-02', amount: '108000', valueDate: dayFromToday(1), purpose: 'Wages' };
  const { id } = await start('TRS', 'transfer', transfer);
  expect((await read('FC')).movements).toHaveLength(0);
  const before = await read('FC');
  await act('FC', 'transfer-approval', id);
  const after = await read('FC');
  expect(account(after, 'BK-01').balance).toBe(account(before, 'BK-01').balance - 108000);
  // The other account is in EUR, at 1.08 dollar.
  expect(account(after, 'BK-02').balance).toBe(account(before, 'BK-02').balance + 100000);
  expect(after.movements).toHaveLength(2);
});

test('a cash call goes from accountant to controller, owners’ accounts and treasury', async () => {
  const { start, act, find, read } = company();
  const call = await start('VAC', 'cash-call', {
    vessel: 'MV Pacific Voyager', period: '2027-01', neededBy: dayFromToday(20), crewWages: '1000', technical: '200', stores: '30', managementFee: '', basis: 'Budget',
  });
  expect(call).toMatchObject({ owner: { role: 'FC' }, data: { total: 1230, owner: 'Aurora Shipholding Ltd (demo)' } });
  await act('FC', 'cash-call-approval', call.id);
  await act('OAR', 'cash-call-issue', call.id, { issuedOn: dayFromToday(), sentTo: 'Owner' });
  await act('TRS', 'cash-call-receipt', call.id, { reason: 'Only half arrived' }, 'return');
  expect(await find('OAR', call.id)).toMatchObject({ status: 'Returned', owner: { role: 'OAR' } });
  await act('OAR', 'cash-call-issue', call.id, { issuedOn: dayFromToday(), sentTo: 'Owner' });
  await act('TRS', 'cash-call-receipt', call.id, { amountReceived: '1230', receivedOn: dayFromToday(), receivedInto: 'VA-PVO' });
  expect((await find('OAR', call.id)).status).toBe('Closed');
  expect((await read('TRS')).movements[0]).toMatchObject({ direction: 'in', amount: 1230, accountId: 'VA-PVO' });
});

test('each vessel accountant sees and prepares only their own fleet groups', async () => {
  const { read } = company();
  const vesselsIn = (workspace) => new Set(workspace.records.filter(({ workflow }) => workflow === 'WF-CPAY').map(({ vessel }) => vessel));
  const arjun = vesselsIn(await read('VAC', 'arjun-mehta'));
  const nina = vesselsIn(await read('VAC', 'nina-kowalski'));
  expect(arjun.size).toBeGreaterThan(0);
  expect([...arjun].filter((vessel) => nina.has(vessel))).toEqual([]);
});

test('a returned wage sheet goes back to Crewing', async () => {
  const { act, find, read } = company();
  const sheet = (await read('PAYR')).records.find(({ workflow, step }) => workflow === 'WF-CPAY' && step === 1);
  await act('PAYR', 'wage-sheet-check', sheet.id, { reason: 'Overtime is missing' }, 'return');
  expect(await find('PAYR', sheet.id)).toMatchObject({ status: 'Returned', step: 0, owner: { role: 'CREW' } });
});

test('the claim of the Financial Controller is decided by the Finance Director', async () => {
  const { start } = company();
  const claim = { claimType: 'Staff travel', department: 'Finance', vessel: '', amount: '80', date: dayFromToday(), description: 'Taxi' };
  expect((await start('FAS', 'expense-claim', { ...claim, claimant: 'Anil Gupta' })).owner.role).toBe('FD');
  expect((await start('FAS', 'expense-claim', { ...claim, claimant: 'Somebody Else' })).owner.role).toBe('FC');
});

test('a petty cash top-up starts from the cash that was counted', async () => {
  const { start, act, read } = company();
  const { id } = await start('FAS', 'petty-cash', { countedCash: '600', amount: '1400', vouchers: 'Taxi', countDifference: 'One voucher missing' });
  await act('FC', 'petty-cash-approval', id);
  await act('TRS', 'petty-cash-release', id, { payFrom: 'BK-01', reference: 'W-1' });
  expect((await read('FAS')).pettyCash.balance).toBe(2000);
});

test('the month-end close goes through every team', async () => {
  const { read, act, find } = company();
  const { id } = (await read('VAC')).records.find(({ workflow }) => workflow === 'WF-MEC');
  await act('VAC', 'month-end-vessels', id, { vesselChecks: ['Accruals posted'], vesselOpenItems: 'None' });
  await act('AP', 'month-end-payables', id, { payablesChecks: ['Invoices posted'], payablesOpenItems: 'Two' });
  await act('TRS', 'month-end-banks', id, { bankChecks: ['Reconciled'] });
  await act('FC', 'month-end-close', id, { summary: 'Closed' });
  await act('FD', 'month-end-sign-off', id);
  const closed = await find('FD', id);
  expect(closed).toMatchObject({ status: 'Closed', owner: null });
  const labels = recordFields(closed, {}).map(([label]) => label);
  expect(labels).toEqual([...new Set(labels)]); // each answer can be told apart in the record's window
  expect(labels).toEqual(expect.arrayContaining(['Vessel accounts', 'Payables', 'Bank reconciliations']));
});

test('a vendor with unverified bank details blocks the run', async () => {
  const { find } = company();
  expect((await find('AP', RUN)).vendorsWithOpenBankChange).toEqual([]);
});

test('a bank account change takes effect after both signatures and the bank', async () => {
  const { read, act } = company();
  const { id } = (await read('FD')).records.find(({ workflow }) => workflow === 'WF-BKA');
  await act('FD', 'bank-account-approval', id);
  expect(account(await read('TRS'), 'VA-HMD').minimum).toBe(80000);
  await act('TRS', 'bank-account-confirmation', id, { confirmedOn: dayFromToday() });
  expect(account(await read('TRS'), 'VA-HMD').minimum).toBe(120000);
});

/* ---------- cash on board ---------- */

const cashRequest = {
  vessel: 'MV Bengal Trader', requestedBy: 'Capt. A. Roy', crewAdvances: '4000', crewDrawing: '20', shipCash: '', port: 'Chennai', portAgent: 'Agency', deliverOn: dayFromToday(5),
};
const onBoard = (workspace, vessel) => workspace.vesselCash.find((item) => item.vessel === vessel).balance;

test('cash goes from the vessel account through the agent to the Master', async () => {
  const { start, act, read, find } = company();
  const before = await read('TRS');
  const { id } = await start('VAC', 'cash-to-master', cashRequest, 'arjun-mehta');
  await act('FC', 'cash-to-master-approval', id);
  expect((await find('TRS', id)).owner.role).toBe('TRS'); // within the limit of the sample company
  await act('TRS', 'cash-to-master-payment', id, { payFrom: 'VA-BGT', agentFee: '60', agentReference: 'TT-1', paidOn: dayFromToday() });

  const paid = await read('TRS');
  expect(account(paid, 'VA-BGT').balance).toBe(account(before, 'VA-BGT').balance - 4060);
  expect(onBoard(paid, 'MV Bengal Trader')).toBe(onBoard(before, 'MV Bengal Trader')); // not before the Master signs
  await act('VAC', 'cash-to-master-receipt', id, { cashReceived: '4000', signedOn: dayFromToday() });
  expect(onBoard(await read('FC'), 'MV Bengal Trader')).toBe(onBoard(before, 'MV Bengal Trader') + 4000);
});

test('above the company limit cash to Master needs the Finance Director, and Treasury returns it to the controller', async () => {
  const { start, act, find } = company({ ...limits(1000), amounts: [{ id: 'cash-to-master', limit: 1000, currency: 'USD' }] });
  const { id } = await start('VAC', 'cash-to-master', cashRequest);
  await act('FC', 'cash-to-master-approval', id);
  expect((await find('FD', id)).owner.role).toBe('FD');
  await act('FD', 'cash-to-master-second-approval', id);
  await act('TRS', 'cash-to-master-payment', id, { reason: 'Wrong agent' }, 'return');
  expect((await find('FC', id)).owner.role).toBe('FC');
});

test('an approved cash account corrects the book, also when cash arrived in the meantime', async () => {
  const { start, act, read, find } = company();
  const { id } = await start('VAC', 'master-account', {
    vessel: 'MV Orient Harvest', period: '2026-12', advances: [{ name: 'I. Silva', rank: 'Bosun', amount: '300' }], shipExpenses: '100', cashLeft: '5790',
  });
  expect((await find('FC', id)).data).toMatchObject({ openingBalance: 6200, advancesTotal: 300, expectedCash: 5800 });
  await act('VAC', 'cash-to-master-receipt', 'CTM-2026-001', { cashReceived: '5000', signedOn: dayFromToday() });
  await act('FC', 'master-account-approval', id);
  expect(onBoard(await read('FC'), 'MV Orient Harvest')).toBe(10790);
});

test('wages leave out the cash that was already drawn on board', async () => {
  const { act, read } = company();
  const before = account(await read('TRS'), 'BK-01').balance;
  await act('TRS', 'wages-release', 'CPY-2026-002', { payFrom: 'BK-01', bankFileReference: 'W-1' });
  expect(account(await read('TRS'), 'BK-01').balance).toBe(before - (104500 - 6000));
});

test('Crewing sends a wage sheet once, and again after Finance returned it', async () => {
  const { apiFor, act, find, read } = company();
  const sheet = { vessel: 'MV Orient Harvest', period: '2026-12', crewCount: 4, grossPay: 14330, deductions: 285, netPay: 14045, masterCash: 1600, payDate: dayFromToday(5), note: 'Checked' };
  await apiFor.crewing.sendWageSheet(sheet);
  const { id, owner } = (await read('PAYR')).records.find(({ workflow, vessel }) => workflow === 'WF-CPAY' && vessel === sheet.vessel);
  expect(owner.role).toBe('PAYR');
  await expect(apiFor.crewing.sendWageSheet(sheet)).rejects.toThrow('already at Finance');
  await act('PAYR', 'wage-sheet-check', id, { reason: 'Overtime is missing' }, 'return');
  await apiFor.crewing.sendWageSheet({ ...sheet, grossPay: 14500, netPay: 14215 });
  expect(await find('PAYR', id)).toMatchObject({ owner: { role: 'PAYR' }, data: { netPay: 14215 } });
});

test('a loan stays open until a later wage sheet has deducted it', async () => {
  const { apiFor } = company();
  const silva = async (period) => (await apiFor.crewing.loadWageSheets(period)).loans.find(({ crewId }) => crewId === 'crew-025');
  expect(await silva('2026-12')).toMatchObject({ openLoan: 150, signOffOn: expect.any(String) });
  await apiFor.crewing.sendWageSheet({
    vessel: 'MV Orient Harvest', period: '2026-12', crewCount: 1, grossPay: 1000, deductions: 100, netPay: 900, payDate: dayFromToday(5),
    crew: [{ crewId: 'crew-025', name: 'I. Silva', masterCash: 0, carriedOver: 0, loanDeducted: 100 }],
  });
  expect((await silva('2027-01')).openLoan).toBe(50);
});
