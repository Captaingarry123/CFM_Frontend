/**
 * Phase 4 — Payroll, Wages & Allotments wiring helpers
 * Shared GET/POST /api/payroll payload for every permitted portal.
 */
import {
  listPayroll,
  savePayroll,
  submitPayroll,
  processPayroll,
  markPayrollPaid,
} from './payrollApi';

export async function loadPayroll(params = {}) {
  const res = await listPayroll(params);
  return res.data?.data || null;
}

export async function createPayrollRecord(payload) {
  const res = await savePayroll(payload);
  return res.data?.data || null;
}

export async function submitPayrollRecord(id) {
  const res = await submitPayroll(id);
  return res.data?.data || null;
}

export async function processPayrollRecord(id, payload = {}) {
  const res = await processPayroll(id, payload);
  return res.data?.data || null;
}

export async function markPayrollPaidRecord(id, payload = {}) {
  const res = await markPayrollPaid(id, payload);
  return res.data?.data || null;
}

export function formatDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' });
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
  if (s === 'paid' || s === 'processed' || s === 'approved' || s === 'active') return 'gn';
  if (s === 'pending' || s === 'pending_approval' || s === 'draft' || s === 'adjusted' || s === 'changes_requested') return 'yl';
  if (s === 'cancelled' || s === 'canceled' || s === 'rejected' || s === 'over') return 'rd';
  return 'bl';
}

export function statusLabel(status) {
  const s = String(status || 'unknown').replace(/_/g, ' ');
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function varianceTone(pct) {
  const n = Number(pct) || 0;
  if (n > 0) return 'rd';
  return 'gn';
}
