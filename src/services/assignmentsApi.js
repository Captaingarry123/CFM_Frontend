/**
 * STEP 21 — Contracts, Rotation & Planner
 * GET  /api/assignments
 * GET  /api/assignments?overdue=true
 * GET  /api/assignments?status=active
 * GET  /api/assignments?expiringDays=90
 * POST /api/assignments
 * PUT  /api/assignments
 */
import { api } from '../utils/api';

export const listAssignments = (params = {}) =>
  api.get('/assignments', { params });

export const fetchActiveAssignments = (params = {}) =>
  listAssignments({ status: 'active', ...params });

export const fetchExpiringAssignments = (days = 90, params = {}) =>
  listAssignments({ expiringDays: days, ...params });

export const fetchRotationAssignments = (params = {}) =>
  listAssignments({ ...params });

export const fetchOverdueAssignments = (params = {}) =>
  listAssignments({ overdue: true, ...params });

export const createAssignment = (payload) =>
  api.post('/assignments', payload);

export const updateAssignment = (payload) =>
  api.put('/assignments', payload);

export const submitAssignment = (assignmentId) =>
  api.post(`/assignments/${encodeURIComponent(assignmentId)}/submit`);

const assignmentsApi = {
  listAssignments,
  fetchActiveAssignments,
  fetchExpiringAssignments,
  fetchRotationAssignments,
  fetchOverdueAssignments,
  createAssignment,
  updateAssignment,
  submitAssignment,
};

export default assignmentsApi;
