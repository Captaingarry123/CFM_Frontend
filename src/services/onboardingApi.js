/**
 * STEP 9 — Onboarding & Joining Formalities API
 * GET/POST/PUT /api/onboarding
 */
import { api } from '../utils/api';

export const listOnboarding = (params = {}) =>
  api.get('/onboarding', { params });

export const getOnboarding = (id) =>
  api.get(`/onboarding/${encodeURIComponent(id)}`);

export const createOnboarding = (payload) =>
  api.post('/onboarding', payload);

export const updateOnboarding = (id, payload) =>
  api.put(`/onboarding/${encodeURIComponent(id)}`, payload);

export const updateOnboardingBody = (payload) =>
  api.put('/onboarding', payload);

export const completeChecklistItem = (id, itemKey, notes = '') =>
  api.post(
    `/onboarding/${encodeURIComponent(id)}/checklist/${encodeURIComponent(itemKey)}/complete`,
    { notes }
  );

export const verifyOnboarding = (id) =>
  api.post(`/onboarding/${encodeURIComponent(id)}/verify`);

export const confirmOnboardingArrival = (id) =>
  api.post(`/onboarding/${encodeURIComponent(id)}/arrival`);

export default {
  listOnboarding,
  getOnboarding,
  createOnboarding,
  updateOnboarding,
  updateOnboardingBody,
  completeChecklistItem,
};
