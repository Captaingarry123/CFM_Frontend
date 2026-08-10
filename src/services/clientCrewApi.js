/**
 * Phase 1 — Client crew API
 * GET/POST /api/client/crew
 */
import { api } from '../utils/api';

export const listClientCrew = (params = {}) =>
  api.get('/client/crew', { params });

export const createClientCrew = (payload) =>
  api.post('/client/crew', payload);

export const getClientCrew = (id) =>
  api.get(`/client/crew/${id}`);

export default {
  listClientCrew,
  createClientCrew,
  getClientCrew,
};
