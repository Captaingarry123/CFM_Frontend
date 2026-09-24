/**
 * STEP 19 — Manning Plan & Pool wiring helpers
 * Shared GET /api/manning payload for every permitted portal.
 */
import { listManning, updateManningScale, registerManningRequirement, submitManningScaleRequest } from './manningApi';

export async function loadManning(params = {}) {
  const res = await listManning(params);
  return res.data?.data || null;
}

export async function saveManningScale(payload) {
  const res = await updateManningScale(payload);
  return res.data?.data || null;
}

export async function registerManning(payload) {
  const res = await registerManningRequirement(payload);
  return res.data?.data || null;
}

export function manningFlowLabel(row) {
  return row?.flowStatus || (Number(row?.gap) > 0 ? 'PENDING' : 'COMPLETED');
}

export async function requestManningScaleChange(payload) {
  const res = await submitManningScaleRequest(payload);
  return res.data?.data || res.data || null;
}

export function formatDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' });
}

export function statusTone(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'met' || s === 'fully_manned' || s === 'compliant' || s === 'matched' || s === 'onboard' || s === 'ok' || s === 'completed') {
    return 'gn';
  }
  if (s === 'gap' || s === 'undermanned' || s === 'partial' || s === 'attention' || s === 'available' || s === 'on_leave' || s === 'pending') {
    return 'yl';
  }
  if (s === 'critical' || s === 'unmatched' || s === 'not_ready') return 'rd';
  return 'bl';
}

export function statusLabel(status) {
  const s = String(status || 'unknown').replace(/_/g, ' ');
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function gapTone(gap) {
  const n = Number(gap) || 0;
  if (n <= 0) return 'gn';
  if (n === 1) return 'yl';
  return 'rd';
}
