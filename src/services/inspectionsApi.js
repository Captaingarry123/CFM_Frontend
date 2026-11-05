/**
 * FLOW F37 — Inspections, PSC, SIRE, Class & Flag API Service
 * GET /api/inspections
 * POST /api/inspections
 * POST /api/inspections/:id/close
 * POST /api/inspections/:id/findings/:findingId
 */

import { api } from '../utils/api';

export const listInspections = (params = {}, headers = {}) =>
  api.get('/inspections', { params, headers });

export const getInspection = (id, headers = {}) =>
  api.get(`/inspections/${id}`, { headers });

export const createInspection = (payload, headers = {}) =>
  api.post('/inspections', payload, {
    headers: { 'x-portal-role': 'crewing_coordinator', ...headers },
  });

export const closeInspection = (id, payload = {}, headers = {}) =>
  api.post(`/inspections/${id}/close`, payload, {
    headers: { 'x-portal-role': 'dpa', ...headers },
  });

export const updateFinding = (id, findingId, payload = {}, headers = {}) =>
  api.post(`/inspections/${id}/findings/${findingId}`, payload, { headers });

export function unwrapInspectionsList(res) {
  const body = res?.data;
  if (Array.isArray(body?.data)) return body.data;
  if (Array.isArray(body?.inspections)) return body.inspections;
  if (Array.isArray(body)) return body;
  return [];
}

export default {
  listInspections,
  getInspection,
  createInspection,
  closeInspection,
  updateFinding,
  unwrapInspectionsList,
};
