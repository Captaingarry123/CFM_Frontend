/**
 * Phase 4 — Payroll, Wages & Allotments wiring helpers
 * Shared GET/POST /api/payroll payload for every permitted portal.
 */
import { listPayroll, savePayroll } from './payrollApi';

export async function loadPayroll(params = {}) {
  const res = await listPayroll(params);
  return res.data?.data || null;
}

export async function createPayrollRecord(payload) {
  const res = await savePayroll(payload);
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
  if (s === 'paid' || s === 'processed' || s === 'active') return 'gn';
  if (s === 'pending' || s === 'draft' || s === 'adjusted') return 'yl';
  if (s === 'cancelled' || s === 'canceled' || s === 'over') return 'rd';
  return 'bl';
}

export function statusLabel(status) {
  const s = String(status || 'unknown').replace(/_/g, ' ');
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function varianceTone(pct) {
  const n = Number(pct) || 0;
  if (n > 0.5) return 'rd';
  if (n < -0.5) return 'gn';
  return 'yl';
}
