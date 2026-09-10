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

/** JSON create from Crew Profile / Renewal Progress */
export const createCertificateJson = (payload) =>
  api.post('/certificates', payload);

/** F04 — submit certificate for document_verification approval */
export const submitCertificate = (certificateId) =>
  api.post(`/certificates/${encodeURIComponent(certificateId)}/submit`);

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
  createCertificateJson,
  submitCertificate,
};

export default certificatesApi;
