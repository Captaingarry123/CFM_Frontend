import { create } from 'zustand';
import { roleLabels, workflows } from '../constants/workflows';
import { SAFETY_LEDGER_SEED, SAFETY_SPEND_SEED } from '../mocks/budgetSeed';
import { demoData } from '../mocks/demoData';

const storageKey = 'dexcentral-fso-spend-v1';
export const amount = (value) => Number(String(value ?? '').replace(/[$,\s]/g, ''));
export const money = (value) => `$${(amount(value) || 0).toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
const asDate = () => new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short' }).format(new Date());

export const budgetLines = demoData.tables['s-spend'][0].map((line) => {
  const balance = { allocated: 0, committed: 0, spent: 0 };
  const movements = SAFETY_LEDGER_SEED.filter((entry) => entry.line === line.line).map((entry) => {
    if (['ALLOCATE', 'TOPUP'].includes(entry.type)) balance.allocated += entry.amt;
    if (entry.type === 'COMMIT') balance.committed += entry.amt;
    if (entry.type === 'PAY') {
      balance.spent += entry.amt;
      balance.committed -= entry.release || 0;
    }
    return { ...entry, available: balance.allocated - balance.committed - balance.spent };
  });
  return { ...line, ...balance, movements, available: balance.allocated - balance.committed - balance.spent };
});

export function budgetLineOptions() {
  return budgetLines.map((line) => `${line.line} — ${line.description} (available ${money(line.available)})`);
}

const maxDemoFileSize = 350 * 1024;

export async function captureSpendDocuments(existing, selections) {
  const kept = existing.filter((document) => !(document.field in selections));
  const selected = Object.entries(selections).flatMap(([field, files]) => files.map(async (file) => {
    const metadata = { field, name: file.name, size: file.size, type: file.type };
    if (file.size > maxDemoFileSize) return metadata;
    const url = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error(`Could not read ${file.name}.`));
      reader.readAsDataURL(file);
    });
    return { ...metadata, url };
  }));
  return [...kept, ...await Promise.all(selected)];
}

function readRecords() {
  try {
    const records = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(records) ? records.filter((record) => record?.id && record.data && Array.isArray(record.hist)) : [];
  } catch {
    return [];
  }
}

const seed = SAFETY_SPEND_SEED.map((record) => ({
  ...record, data: { ...record.data, item: record.title, line_id: record.lineId, amt: record.amt },
}));

const stages = [[5000, 'SUPT', 1], [15000, 'SM', 2], [50000, 'DPA', 3], [Infinity, 'MD', 4]];
export function approvalStage(value) {
  const [, role, idx] = stages.find(([limit]) => value <= limit) || stages[3];
  return { role, idx };
}

export function spendOwner(record) {
  if (['Draft', 'Closed', 'Rejected'].includes(record.status)) return null;
  const code = workflows[record.wf]?.steps[record.idx]?.[0];
  if (code === 'REQUESTER') return record.by;
  if (code === 'HOLDER') return 'SM';
  if (code === 'APPROVER') {
    return record.hist.find(([, event]) => /approve/i.test(event) && !/return|reject/i.test(event))?.[0]
      || approvalStage(record.amt).role;
  }
  return code;
}

export function spendStatus(record) {
  if (['Draft', 'Closed', 'Rejected', 'Returned'].includes(record.status)) return record.status;
  return workflows[record.wf]?.steps[record.idx]?.[1]?.split(/[—(]/)[0].trim() || 'In Progress';
}

export function receiptFormValues(record) {
  return { ...record.data, ref: record.id, amt: String(record.amt), line: record.lineId };
}

export const useSpendStore = create((set, get) => ({
  saved: readRecords(),
  drafts: [],
  save: (formId, action, values, id) => {
    const receipt = formId === 'f-bud-receipt';
    const { drafts } = get();
    const saved = readRecords();
    const voucherIds = [...seed, ...saved].map(({ data }) => Number(data.pv_no?.split('-').pop()) || 0);
    const nextVoucher = () => `PV-2026-${Math.max(201, ...voucherIds) + 1}`;
    const current = id && (saved.find((record) => record.id === id) || getSpendRecord(id));
    const isDraft = action === 'draft';
    let record;
    if (receipt) {
      if (!current || current.wf !== 'WF-BUD' || current.idx !== 6 || spendOwner(current) !== 'FSO') {
        throw new Error('This request is not waiting on your receipt confirmation.');
      }
      const invoice = amount(values.inv_amt);
      const voucher = amount(values.pay_amt);
      if (!isDraft) {
        if (!(invoice > 0 && voucher > 0)) throw new Error('Enter positive invoice and voucher amounts.');
        if (invoice > current.amt * 1.1) throw new Error('The invoice exceeds the approved amount by more than 10%. Raise a supplementary request for the difference.');
        if (voucher > invoice) throw new Error('The voucher amount cannot exceed the invoice.');
        if (/bank/i.test(values.pay_method || '') && !values.acct_no?.trim()) throw new Error('Enter the account number or IBAN for the bank transfer.');
      }
      const { ref, amt, item, po, line, acct_no, ...receiptData } = values;
      record = {
        ...current,
        idx: isDraft ? 6 : 7,
        data: { ...current.data, ...receiptData, ...(acct_no ? { acct_last4: String(acct_no).slice(-4) } : {}),
          pv_no: current.data.pv_no || (isDraft ? '' : nextVoucher()) },
        hist: [...current.hist, ['FSO', isDraft ? 'Receipt progress saved' : 'Receipt, invoice and payment voucher submitted', asDate()]],
      };
    } else {
      const claim = formId === 'f-claim';
      const lineId = values.line?.split(' — ')[0];
      const line = budgetLines.find((candidate) => candidate.line === lineId);
      const value = amount(values.amt);
      if (!isDraft) {
        if (!line) throw new Error('Select a Safety Division budget line.');
        if (!(value > 0 && Number.isFinite(value))) throw new Error('Enter a positive amount.');
        if (!claim && value > line.available) throw new Error(`${money(value)} exceeds ${money(line.available)} available on ${lineId}. Contact the Safety Manager for a top-up.`);
        if (claim && !(amount(values.pay_amt) > 0 && amount(values.pay_amt) <= value)) throw new Error('The settlement amount must be positive and cannot exceed the amount paid.');
      }
      const prefix = claim ? 'CLM' : 'BUD';
      const ids = [...seed, ...saved, ...drafts].filter((entry) => entry.id.startsWith(prefix + '-'));
      const number = Math.max(claim ? 12 : 62, ...ids.map((entry) => Number(entry.id.split('-').pop()) || 0));
      const { acct_no, ...request } = values;
      record = {
        id: current?.status === 'Draft' ? current.id : `${prefix}-2026-${String(number + 1).padStart(3, '0')}`,
        wf: claim ? 'WF-CLM' : 'WF-BUD', idx: isDraft ? 0 : approvalStage(value).idx,
        vessel: values.vessel, title: values.item, lineId, amt: value, by: 'FSO',
        status: isDraft ? 'Draft' : 'In Progress',
        data: { ...request, line_id: lineId, ...(acct_no ? { acct_last4: String(acct_no).slice(-4) } : {}),
          ...(claim && line && value > line.available ? { over_bal: true } : {}) },
        hist: [...(current?.hist || []), ['FSO', isDraft ? 'Draft saved' : claim ? 'Claim submitted' : 'Spend request submitted', asDate()]],
      };
      if (claim && !isDraft) record.data.pv_no = nextVoucher();
    }
    const remainingDrafts = drafts.filter((entry) => entry.id !== record.id);
    if (isDraft && !receipt) set({ drafts: [record, ...remainingDrafts] });
    else {
      const updated = [record, ...saved.filter((entry) => entry.id !== record.id)];
      localStorage.setItem(storageKey, JSON.stringify(updated));
      set({ saved: updated, drafts: remainingDrafts });
    }
    return record;
  },
}));

export function spendRecords(saved, drafts = []) {
  const edited = new Set(saved.map((record) => record.id));
  return [...drafts, ...saved, ...seed.filter((record) => !edited.has(record.id))];
}

export function getSpendRecord(id) {
  const { saved, drafts } = useSpendStore.getState();
  return spendRecords(saved, drafts).find((record) => record.id === id);
}

export function spendHandoff(record) {
  const owner = spendOwner(record);
  return owner ? roleLabels[owner] || owner : '—';
}
