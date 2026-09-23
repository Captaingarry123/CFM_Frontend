/**
 * F11 — Emergency Response
 * GET/POST /api/notifications?severity=critical
 * POST /api/notifications/:id/complete?severity=critical
 */
import { api } from '../utils/api';

const CRITICAL_PARAMS = { severity: 'critical' };

export const listEmergencies = (params = {}) =>
  api.get('/notifications', { params: { ...CRITICAL_PARAMS, ...params } });

export const createEmergency = (payload) =>
  api.post('/notifications', payload, { params: CRITICAL_PARAMS });

export const completeEmergency = (notificationId) =>
  api.post(`/notifications/${encodeURIComponent(notificationId)}/complete`, {}, {
    params: CRITICAL_PARAMS,
  });

const emergencyApi = {
  listEmergencies,
  createEmergency,
  completeEmergency,
};

export default emergencyApi;
