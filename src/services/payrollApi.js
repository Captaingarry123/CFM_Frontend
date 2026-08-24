/**
 * Phase 4 — Payroll, Wages & Allotments API
 * GET  /api/payroll
 * GET  /api/payroll?page=&limit=
 * GET  /api/payroll?includeHistory=true
 * POST /api/payroll
 */
import { api } from '../utils/api';

export const listPayroll = (params = {}) =>
  api.get('/payroll', { params });

export const savePayroll = (payload = {}) =>
  api.post('/payroll', payload);

export default {
  listPayroll,
  savePayroll,
};
