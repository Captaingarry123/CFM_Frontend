/**
 * STEP 24 — Recruitment & Talent API
 * GET  /api/recruitment
 * GET  /api/recruitment?status=open
 * POST /api/recruitment  (existing Add Candidate write)
 */
import { api } from '../utils/api';

export const listCandidates = (params = {}) =>
  api.get('/recruitment', { params });

export const listPendingScreening = (params = {}) =>
  api.get('/recruitment', { params: { status: 'pending', ...params } });

export const createCandidate = (payload) =>
  api.post('/recruitment', payload);

export const updateCandidate = (payload) =>
  api.put('/recruitment', payload);

export const moveCandidateStage = (id, payload = {}) =>
  api.post(`/recruitment/${id}/stage`, payload);

export const saveScreening = (payload) =>
  api.post('/recruitment/screening', payload);

export const saveScreeningForCandidate = (id, payload = {}) =>
  api.post(`/recruitment/${id}/screening`, payload);

export const scheduleInterview = (id, payload = {}) =>
  api.post(`/recruitment/${id}/interview`, payload);

export const recordInterviewOutcome = (id, payload = {}) =>
  api.post(`/recruitment/${id}/interview/outcome`, payload);

export const rejectCandidate = (id, payload = {}) =>
  api.post(`/recruitment/${id}/reject`, payload);

export const acceptCandidate = (id, payload = {}) =>
  api.post(`/recruitment/${id}/accept`, payload);

export const listInterviews = (params = {}) =>
  api.get('/recruitment/interviews', { params });

export const listRejections = (params = {}) =>
  api.get('/recruitment/rejections', { params });

export const listAccepted = (params = {}) =>
  api.get('/recruitment/accepted', { params });

const recruitmentApi = {
  listCandidates,
  listPendingScreening,
  createCandidate,
  updateCandidate,
  moveCandidateStage,
  saveScreening,
  saveScreeningForCandidate,
  scheduleInterview,
  recordInterviewOutcome,
  rejectCandidate,
  acceptCandidate,
  listInterviews,
  listRejections,
  listAccepted,
};

export default recruitmentApi;
