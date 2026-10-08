/**
 * STEP 23 — Certificates & Expiry API
 * GET  /api/certificates
 * GET  /api/certificates?severity=critical
 * GET  /api/certificates?expiringDays=90
 * POST /api/certificates  (renewal / crew / vessel — no approval chain)
 */
import { api } from '../utils/api';

export const listCertificates = (params = {}) =>
  api.get('/certificates', { params });

export const fetchCertificateTracker = (params = {}) =>
  listCertificates(params);

/** 🟢 Valid / full tracker */
export const fetchAllCertificates = (params = {}) =>
  listCertificates(params);

/** 🔴 Critical / expired */
export const fetchCriticalCertificates = (params = {}) =>
  listCertificates({ severity: 'critical', ...params });

/** 🔴 Expired + critical (color-coded RED) */
export const fetchExpiredCriticalCertificates = (params = {}) =>
  listCertificates({ expiryBefore: 'today', severity: 'critical', ...params });

/**
 * 🟡 Expiring soon.
 * Spec maps both Expiring 30d and Expiring 90d UI to expiringDays=90.
 */
export const fetchExpiringCertificates = (days = 90, params = {}) =>
  listCertificates({ expiringDays: days, ...params });

export const saveCertificate = (payload = {}) =>
  api.post('/certificates', payload);

export const uploadCertificate = (crewId, formData) => {
  if (formData && typeof formData.append === 'function' && crewId && !formData.get('crewMemberId') && !formData.get('crewId')) {
    formData.append('crewId', crewId);
    formData.append('crewMemberId', crewId);
  }
  return api.post('/certificates', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

/** Update certificate on crew profile (certKey = _id or index) */
export const updateCertificate = (crewId, certKey, formData) =>
  api.put(`/certificates/${encodeURIComponent(crewId)}/${encodeURIComponent(certKey)}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

export const deleteCertificate = (crewId, certKey) =>
  api.delete(`/certificates/${encodeURIComponent(crewId)}/${encodeURIComponent(certKey)}`);

/** JSON create from Crew Profile / Renewal Progress */
export const createCertificateJson = (payload) =>
  api.post('/certificates', payload);

/** F04 — submit certificate for document_verification approval */
export const submitCertificate = (certificateId) =>
  api.post(`/certificates/${encodeURIComponent(certificateId)}/submit`);

/** Open certificate scan via authenticated API (private S3 bucket). */
export async function openCertificateScan(certificateId) {
  const id = String(certificateId || '').trim();
  if (!id) {
    throw new Error('Certificate id is required');
  }
  const response = await api.get(`/certificates/${encodeURIComponent(id)}/scan`, {
    responseType: 'blob',
  });
  const contentType = response.headers['content-type'] || 'application/octet-stream';
  const blob = new Blob([response.data], { type: contentType });
  const objectUrl = URL.createObjectURL(blob);
  const popup = window.open(objectUrl, '_blank', 'noopener,noreferrer');
  if (!popup) {
    URL.revokeObjectURL(objectUrl);
    throw new Error('Pop-up blocked — allow pop-ups to view the document.');
  }
  setTimeout(() => URL.revokeObjectURL(objectUrl), 120000);
}

const certificatesApi = {
  listCertificates,
  fetchCertificateTracker,
  fetchAllCertificates,
  fetchCriticalCertificates,
  fetchExpiredCriticalCertificates,
  fetchExpiringCertificates,
  saveCertificate,
  uploadCertificate,
  updateCertificate,
  deleteCertificate,
  createCertificateJson,
  submitCertificate,
  openCertificateScan,
};

export default certificatesApi;
