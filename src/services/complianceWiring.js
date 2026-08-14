/**
 * STEP 11 — Compliance wiring helpers
 * Shared GET /api/compliance payload for every permitted portal.
 */
import { listCompliance } from './complianceApi';

export async function loadCompliance(params = {}) {
  const res = await listCompliance(params);
  return res.data?.data || null;
}

export function formatDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' });
}

export function statusTone(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'ready' || s === 'compliant' || s === 'valid' || s === 'ok' || s === 'submitted') return 'gn';
  if (s === 'action_needed' || s === 'pending' || s === 'warning' || s === 'expiring' || s === 'high') return 'yl';
  if (s === 'not_ready' || s === 'non_compliant' || s === 'expired' || s === 'critical' || s === 'gap') return 'rd';
  return 'bl';
}

export function statusLabel(status) {
  const s = String(status || 'unknown').replace(/_/g, ' ');
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function impactTone(impact) {
  const s = String(impact || '').toLowerCase();
  if (s === 'critical') return 'rd';
  if (s === 'high') return 'yl';
  if (s === 'medium') return 'bl';
  return 'gn';
}

export function packStatusTone(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'ready') return 'gn';
  if (s === 'pending') return 'yl';
  return 'rd';
}
