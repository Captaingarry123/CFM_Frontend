/**
 * STEP 22 — Training & Competency API
 * GET  /api/training
 * GET  /api/training?status=pending
 * GET  /api/training?includeHistory=true
 * POST /api/training
 */
import { api } from '../utils/api';

export const listTraining = (params = {}) =>
  api.get('/training', { params });

export const saveTraining = (payload = {}) =>
  api.post('/training', payload);

export default {
  listTraining,
  saveTraining,
};
