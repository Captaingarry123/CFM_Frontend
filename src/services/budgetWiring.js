/**
 * STEP 30 — Budget, Cost & Expenses wiring helpers
 * Shared GET/POST /api/budget payload for every permitted portal.
 */
import {
  listBudget,
  getBudgetVariance,
  createBudgetRequest,
  submitBudgetRequest,
  createBudgetExpense,
} from './budgetApi';
import { listVessels, unwrapVesselsList } from './vesselsApi';

export async function loadBudget(params = {}) {
  const res = await listBudget(params);
  return res.data?.data || null;
}

export async function loadBudgetVariance(params = {}) {
  const res = await getBudgetVariance(params);
  return res.data?.data || null;
}

export async function saveBudgetDraft(payload, idempotencyKey) {
  const headers = {};
  if (idempotencyKey) headers['Idempotency-Key'] = idempotencyKey;
  const res = await createBudgetRequest(payload, headers);
  return res.data?.data || null;
}

export async function submitBudgetExpenseForApproval(expenseId) {
  const res = await submitBudgetRequest(expenseId);
  return res.data?.data || null;
}

/** Legacy one-step create (pending + approval immediately). */
export async function submitBudgetExpense(payload, idempotencyKey) {
  const headers = {};
  if (idempotencyKey) headers['Idempotency-Key'] = idempotencyKey;
  const res = await createBudgetExpense(payload, headers);
  return res.data?.data || null;
}

export async function loadBudgetVessels() {
  const res = await listVessels();
  return unwrapVesselsList(res) || [];
}

export function money(value, currency = 'USD') {
  const n = Number(value);
  if (!Number.isFinite(n)) return '—';
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: currency || 'USD',
      maximumFractionDigits: 0,
    }).format(n);
  } catch {
    return `$${n.toLocaleString()}`;
  }
}

export function statusTone(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'approved') return 'gn';
  if (s === 'pending') return 'yl';
  if (s === 'draft') return 'bl';
  if (s === 'rejected' || s === 'cancelled') return 'rd';
  return 'gy';
}

export function statusLabel(status) {
  const s = String(status || 'unknown').replace(/_/g, ' ');
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}

export const EXPENSE_SCOPES = ['crewing', 'training', 'travel', 'medical', 'agent'];

export const PERIOD_KINDS = [
  { value: 'month', label: 'Month' },
  { value: 'quarter', label: 'Quarter' },
  { value: 'year', label: 'Year' },
];

export const PERIOD_MONTHS = [
  { value: '01', label: 'January' },
  { value: '02', label: 'February' },
  { value: '03', label: 'March' },
  { value: '04', label: 'April' },
  { value: '05', label: 'May' },
  { value: '06', label: 'June' },
  { value: '07', label: 'July' },
  { value: '08', label: 'August' },
  { value: '09', label: 'September' },
  { value: '10', label: 'October' },
  { value: '11', label: 'November' },
  { value: '12', label: 'December' },
];

export const PERIOD_QUARTERS = [
  { value: 'Q1', label: 'Q1 (Jan–Mar)' },
  { value: 'Q2', label: 'Q2 (Apr–Jun)' },
  { value: 'Q3', label: 'Q3 (Jul–Sep)' },
  { value: 'Q4', label: 'Q4 (Oct–Dec)' },
];

export function periodYears(centerYear = new Date().getFullYear(), span = 3) {
  const years = [];
  for (let y = centerYear - span; y <= centerYear + span; y += 1) years.push(String(y));
  return years;
}

export function defaultPeriodParts(date = new Date()) {
  const monthIndex = date.getMonth();
  return {
    periodKind: 'month',
    periodYear: String(date.getFullYear()),
    periodMonth: String(monthIndex + 1).padStart(2, '0'),
    periodQuarter: `Q${Math.floor(monthIndex / 3) + 1}`,
  };
}

export function formatBudgetPeriod({ periodKind, periodYear, periodMonth, periodQuarter }) {
  const year = String(periodYear || '').trim();
  if (!/^\d{4}$/.test(year)) return '';
  if (periodKind === 'year') return year;
  if (periodKind === 'quarter') {
    const q = String(periodQuarter || '').toUpperCase();
    return /^Q[1-4]$/.test(q) ? `${year}-${q}` : '';
  }
  const month = String(periodMonth || '').padStart(2, '0');
  return /^(0[1-9]|1[0-2])$/.test(month) ? `${year}-${month}` : '';
}

/** Parse API period string (YYYY, YYYY-MM, YYYY-Qn) into form parts. */
export function parseBudgetPeriod(periodStr) {
  const raw = String(periodStr || '').trim();
  if (!raw) return null;
  if (/^\d{4}$/.test(raw)) {
    return { periodKind: 'year', periodYear: raw, periodMonth: '01', periodQuarter: 'Q1' };
  }
  const quarter = raw.match(/^(\d{4})-(Q[1-4])$/i);
  if (quarter) {
    return {
      periodKind: 'quarter',
      periodYear: quarter[1],
      periodQuarter: quarter[2].toUpperCase(),
      periodMonth: '01',
    };
  }
  const month = raw.match(/^(\d{4})-(0[1-9]|1[0-2])$/);
  if (month) {
    const m = month[2];
    return {
      periodKind: 'month',
      periodYear: month[1],
      periodMonth: m,
      periodQuarter: `Q${Math.floor((parseInt(m, 10) - 1) / 3) + 1}`,
    };
  }
  return null;
}
