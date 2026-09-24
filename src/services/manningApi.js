/**
 * STEP 19 — Manning Plan & Pool API
 * GET /api/manning
 * GET /api/manning?page=&limit=
 * PUT /api/manning   Update Manning Scale
 * POST /api/manning  Update Manning Scale (same write)
 *
 * Do not call GET /api/manning?status=available.
 */
import { api } from '../utils/api';

export const listManning = (params = {}) =>
  api.get('/manning', { params });

export const updateManningScale = (payload = {}) =>
  api.put('/manning', payload);

export const registerManningRequirement = (payload = {}) =>
  api.post('/manning', payload);

export const updateManningScalePost = registerManningRequirement;

/** Officer Submit for Approval — creates a task for Crewing Superintendent. */
export const submitManningScaleRequest = (payload = {}) =>
  api.post('/tasks', payload);

export default {
  listManning,
  updateManningScale,
  updateManningScalePost,
  submitManningScaleRequest,
};
