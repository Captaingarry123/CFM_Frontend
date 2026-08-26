/**
 * STEP 31 — Audit Log / Activity History API
 * GET /api/audit
 */
import { api } from '../utils/api';

export const listAudit = (params = {}) =>
  api.get('/audit', { params });

export default {
  listAudit,
};
