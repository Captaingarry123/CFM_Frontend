/**
 * Shared Certificate API (STEP 3)
 * GET /api/certificates
 * POST /api/certificates
 */
import { api } from '../utils/api';

export const listCertificates = (params = {}) =>
  api.get('/certificates', { params });

export const fetchCertificateTracker = (params = {}) =>
  listCertificates(params);

export const fetchExpiringCertificates = (days = 90, params = {}) =>
  listCertificates({ expiringDays: days, ...params });

export const uploadCertificate = (crewId, formData) =>
  api.post('/certificates', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

const certificatesApi = {
  listCertificates,
  fetchCertificateTracker,
  fetchExpiringCertificates,
  uploadCertificate,
};

export default certificatesApi;
