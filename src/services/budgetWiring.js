/**
 * STEP 30 — Budget, Cost & Expenses wiring helpers
 * Shared GET/POST /api/budget payload for every permitted portal.
 */
import { listBudget, getBudgetVariance, createBudgetExpense } from './budgetApi';

export async function loadBudget(params = {}) {
  const res = await listBudget(params);
  return res.data?.data || null;
}

export async function loadBudgetVariance(params = {}) {
  const res = await getBudgetVariance(params);
  return res.data?.data || null;
}

export async function submitBudgetExpense(payload, idempotencyKey) {
  const headers = {};
  if (idempotencyKey) headers['Idempotency-Key'] = idempotencyKey;
  const res = await createBudgetExpense(payload, headers);
  return res.data?.data || null;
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
  if (s === 'rejected' || s === 'cancelled') return 'rd';
  return 'bl';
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
