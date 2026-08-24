/**
 * STEP 23 — Certificates & Expiry wiring helpers
 * Shared GET/POST /api/certificates payload for every permitted portal.
 */
import {
  listCertificates,
  saveCertificate,
  fetchCriticalCertificates,
  fetchExpiringCertificates,
} from './certificatesApi';

export const CERTIFICATE_CATEGORIES = [
  { value: 'stcw', label: 'STCW' },
  { value: 'medical', label: 'Medical' },
  { value: 'visa', label: 'Visa' },
  { value: 'flag', label: 'Flag' },
  { value: 'vessel_statutory', label: 'Vessel Statutory' },
  { value: 'vessel_class', label: 'Vessel Class' },
  { value: 'training', label: 'Training' },
  { value: 'other', label: 'Other' },
];

export function unwrapCertificateList(res) {
  const body = res?.data;
  const data = body?.data || body;
  if (Array.isArray(data?.certificates)) return data.certificates;
  if (Array.isArray(data?.records)) return data.records;
  if (Array.isArray(body?.certificates)) return body.certificates;
  return [];
}

export function unwrapCertificatePayload(res) {
  return res?.data?.data || res?.data || null;
}

export async function loadCertificates(params = {}) {
  const res = await listCertificates(params);
  return unwrapCertificateList(res);
}

export async function loadCertificateDashboard(params = {}) {
  const res = await listCertificates(params);
  return unwrapCertificatePayload(res);
}

export async function loadCriticalCertificates(params = {}) {
  const res = await fetchCriticalCertificates(params);
  return unwrapCertificateList(res);
}

export async function loadExpiringCertificates(days = 90, params = {}) {
  const res = await fetchExpiringCertificates(days, params);
  return unwrapCertificateList(res);
}

export async function createCertificateRecord(payload) {
  const res = await saveCertificate(payload);
  return unwrapCertificatePayload(res);
}

export function formatDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' });
}

export function statusTone(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'valid' || s.includes('renewal')) return 'gn';
  if (s === 'expiring') return 'yl';
  if (s === 'expired') return 'rd';
  return 'bl';
}

export function statusLabel(status) {
  const s = String(status || 'unknown').replace(/_/g, ' ');
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function certNameOf(row) {
  return row?.certificateName || row?.certificateTypeLabel || row?.certificateType || '—';
}

export function ownerOf(row) {
  if (row?.vesselId) return row.vesselName || row.vessel || 'Vessel';
  return row?.crewMember || '—';
}
