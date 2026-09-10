/**
 * STEP 23 — Certificates & Expiry wiring helpers
 * Shared GET/POST /api/certificates payload for every permitted portal.
 */
import {
  listCertificates,
  saveCertificate,
  submitCertificate,
  fetchCriticalCertificates,
  fetchExpiringCertificates,
} from './certificatesApi';
import { api } from '../utils/api';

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

/** POST /api/certificates with multipart scan attachment */
export async function createCertificateWithDocument(payload = {}, file = null) {
  if (!file) return createCertificateRecord(payload);

  const fd = new FormData();
  Object.entries(payload).forEach(([key, value]) => {
    if (value != null && value !== '') fd.append(key, value);
  });
  fd.append('scan', file);

  const res = await api.post('/certificates', fd, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return unwrapCertificatePayload(res);
}

export async function submitCertificateForApproval(certificateId) {
  const res = await submitCertificate(certificateId);
  return unwrapCertificatePayload(res);
}

export function verificationTone(row) {
  if (row?.verified) return 'gn';
  if (row?.verificationStatus === 'pending_approval') return 'yl';
  if (row?.verificationStatus === 'rejected') return 'rd';
  return 'bl';
}

export function verificationLabel(row) {
  if (row?.verified) return 'Verified';
  if (row?.verificationStatus === 'pending_approval') return 'Pending Approval';
  if (row?.verificationStatus === 'rejected') return 'Rejected';
  return 'Draft';
}

export function filterByCategory(items, category) {
  if (!category) return items || [];
  const key = String(category).toLowerCase();
  return (items || []).filter((row) => {
    const cat = String(row.category || '').toLowerCase();
    if (key === 'endorse' || key === 'flag') return cat === 'flag';
    if (key === 'stcw') return cat === 'stcw';
    if (key === 'medical') return cat === 'medical';
    return cat === key;
  });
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
