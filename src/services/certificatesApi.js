/**
 * Shared Certificate API (STEP 3)
 * GET  /api/certificates
 * GET  /api/certificates?severity=critical
 * GET  /api/certificates?expiringDays=90
 * GET  /api/certificates?expiryBefore=today&severity=critical
 * POST /api/certificates  (upload / renew — no approval chain)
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

/** 🟡 Expiring soon (default 90 days per spec) */
export const fetchExpiringCertificates = (days = 90, params = {}) =>
  listCertificates({ expiringDays: days, ...params });

export const uploadCertificate = (crewId, formData) =>
  api.post('/certificates', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

/** Update certificate on crew profile (certKey = _id or index) */
export const updateCertificate = (crewId, certKey, formData) =>
  api.put(`/certificates/${encodeURIComponent(crewId)}/${encodeURIComponent(certKey)}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

/** JSON create from Crew Profile (scan optional) */
export const createCertificateJson = (payload) =>
  api.post('/certificates', payload);

const certificatesApi = {
  listCertificates,
  fetchCertificateTracker,
  fetchAllCertificates,
  fetchCriticalCertificates,
  fetchExpiredCriticalCertificates,
  fetchExpiringCertificates,
  uploadCertificate,
  updateCertificate,
  createCertificateJson,
};

export default certificatesApi;
