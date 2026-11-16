/**
 * Phase 4 / F41 — Payroll, Wages & Allotments API
 * Shared Payroll collection: GET/POST /api/payroll
 */
import { api } from '../utils/api';

export const listPayroll = (params = {}) =>
  api.get('/payroll', { params });

export const getPayrollById = (id) =>
  api.get(`/payroll/${id}`);

export const savePayroll = (payload = {}) =>
  api.post('/payroll', payload);

export const submitPayroll = (id) =>
  api.post(`/payroll/${id}/submit`);

export const processPayroll = (id, payload = {}) =>
  api.post(`/payroll/${id}/process`, payload);

export const markPayrollPaid = (id, payload = {}) =>
  api.post(`/payroll/${id}/paid`, payload);

export default {
  listPayroll,
  getPayrollById,
  savePayroll,
  submitPayroll,
  processPayroll,
  markPayrollPaid,
};
