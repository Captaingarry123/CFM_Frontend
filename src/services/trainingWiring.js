/**
 * STEP 22 — Training & Competency wiring helpers
 * Shared GET/POST /api/training payload for every permitted portal.
 */
import { listTraining, saveTraining } from './trainingApi';

export async function loadTraining(params = {}) {
  const res = await listTraining(params);
  return res.data?.data || null;
}

export async function createTrainingRecord(payload) {
  const res = await saveTraining(payload);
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
  if (s === 'completed' || s === 'pass' || s === 'passed' || s === 'confirmed') return 'gn';
  if (s === 'scheduled' || s === 'enrolled') return 'bl';
  if (s === 'pending' || s === 'draft') return 'yl';
  if (s === 'overdue' || s === 'failed' || s === 'cancelled' || s === 'canceled') return 'rd';
  return 'bl';
}

export function statusLabel(status) {
  const s = String(status || 'unknown').replace(/_/g, ' ');
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function costOf(row) {
  const n = Number(row?.cost || 0);
  if (!n) return '—';
  return `$${n.toLocaleString()}`;
}

export function courseOf(row) {
  return row?.course || row?.competencyArea || '—';
}

export function providerOf(row) {
  return row?.provider || row?.institute || '—';
}
