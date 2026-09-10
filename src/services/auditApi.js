/**
 * STEP 31 — Audit Log / Activity History API
 * GET /api/audit
 */
import { api } from '../utils/api';

export const listAudit = (params = {}) =>
  api.get('/audit', { params });

/** Blocked by server — audit entries are system-generated only. */
export const createAudit = (payload = {}) =>
  api.post('/audit', payload);

export default {
  listAudit,
  createAudit,
};
