import { api } from '../utils/api';

export const listGrievances = (params = {}) => api.get('/grievances', { params });

export const getGrievance = (id) => api.get(`/grievances/${encodeURIComponent(id)}`);

export const createGrievance = (payload = {}, headers = {}) =>
  api.post('/grievances', payload, { headers });

export const patchGrievance = (id, payload = {}) =>
  api.patch(`/grievances/${encodeURIComponent(id)}`, payload);

export const reviewGrievance = (id, payload = {}) =>
  api.post(`/grievances/${encodeURIComponent(id)}/review`, payload);

export const escalateGrievance = (id, payload = {}) =>
  api.post(`/grievances/${encodeURIComponent(id)}/escalate`, payload);

export const resolveGrievance = (id, payload = {}) =>
  api.post(`/grievances/${encodeURIComponent(id)}/resolve`, payload);

export const closeGrievance = (id, payload = {}) =>
  api.post(`/grievances/${encodeURIComponent(id)}/close`, payload);

export const verifyGrievance = (id, payload = {}) =>
  api.post(`/grievances/${encodeURIComponent(id)}/verify`, payload);

export const disciplinaryDecision = (id, payload = {}) =>
  api.post(`/grievances/${encodeURIComponent(id)}/disciplinary`, payload);

export const recordVesselResponse = (id, payload = {}) =>
  api.post(`/grievances/${encodeURIComponent(id)}/vessel-response`, payload);

export default {
  listGrievances,
  getGrievance,
  createGrievance,
  patchGrievance,
  reviewGrievance,
  escalateGrievance,
  resolveGrievance,
  closeGrievance,
  verifyGrievance,
  disciplinaryDecision,
  recordVesselResponse,
};
