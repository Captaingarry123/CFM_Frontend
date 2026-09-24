/**
 * STEP 12 — Reports & Analytics API
 *
 * GET  /api/reports
 * GET  /api/reports?includeHistory=true
 * POST /api/reports/generate
 * GET  /api/reports/:id
 * GET  /api/reports/:id/download
 */
import { api } from '../utils/api';

export const listReports = (params = {}) =>
  api.get('/reports', { params });

export const fetchQuickReports = (params = {}) =>
  listReports({ section: 'quick-reports', ...params });

export const fetchDashboard = (params = {}) =>
  listReports({ section: 'dashboard', ...params });

export const fetchMonthlyTrends = (params = {}) =>
  listReports({ section: 'monthly-trends', ...params });

export const fetchVesselPerformance = (params = {}) =>
  listReports({ section: 'vessel-performance', ...params });

export const fetchReportHistory = (params = {}) =>
  listReports({ includeHistory: true, section: 'history', ...params });

export const createReport = (payload) =>
  api.post('/reports', payload);

export const generateReport = (payload) =>
  api.post('/reports/generate', payload);

export const retryReport = (id) =>
  api.post(`/reports/${encodeURIComponent(id)}/retry`);

export const getReport = (id) =>
  api.get(`/reports/${encodeURIComponent(id)}`);

export const downloadReport = (id) =>
  api.get(`/reports/${encodeURIComponent(id)}/download`, { responseType: 'blob' });

export default {
  listReports,
  fetchQuickReports,
  fetchDashboard,
  fetchMonthlyTrends,
  fetchVesselPerformance,
  fetchReportHistory,
  generateReport,
  getReport,
  downloadReport,
};
