/**
 * Shared Assignment / Contract API (STEP 2)
 * GET /api/assignments?status=active
 * GET /api/assignments?expiringDays=90
 * POST /api/assignments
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

export const createAssignment = (payload) =>
  api.post('/assignments', payload);

const assignmentsApi = {
  listAssignments,
  fetchActiveAssignments,
  fetchExpiringAssignments,
  fetchRotationAssignments,
  createAssignment,
};

export default assignmentsApi;
