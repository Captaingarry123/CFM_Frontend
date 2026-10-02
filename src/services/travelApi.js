/**
 * STEP 20 — Travel, Visa & Logistics API
 * GET  /api/travel
 * GET  /api/travel?status=active
 * GET  /api/travel?status=pending
 * GET  /api/travel?page=&limit=
 * GET  /api/travel?includeHistory=true
 * POST /api/travel
 */
import { api } from '../utils/api';

export const listTravel = (params = {}) =>
  api.get('/travel', { params });

export const saveTravel = (payload = {}) =>
  api.post('/travel', payload);

export const submitTravel = (travelId) =>
  api.post(`/travel/${travelId}/submit`, {});

export const bookTravel = (travelId) =>
  api.post(`/travel/${travelId}/book`, {});

export default {
  listTravel,
  saveTravel,
  submitTravel,
  bookTravel,
};
