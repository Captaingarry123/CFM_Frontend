import { api } from '../utils/api';

export const listMeetings = (params = {}) => api.get('/meetings', { params });

export const getMeeting = (id) => api.get(`/meetings/${encodeURIComponent(id)}`);

export const createMeeting = (payload = {}, headers = {}) =>
  api.post('/meetings', payload, { headers });

export const patchMeeting = (id, payload = {}) =>
  api.patch(`/meetings/${encodeURIComponent(id)}`, payload);

export const publishMeetingMinutes = (id, payload = {}) =>
  api.post(`/meetings/${encodeURIComponent(id)}/minutes/publish`, payload);

export const patchMeetingActionItem = (id, ref, payload = {}) =>
  api.patch(`/meetings/${encodeURIComponent(id)}/action-items/${encodeURIComponent(ref)}`, payload);

export const completeMeeting = (id, payload = {}) =>
  api.post(`/meetings/${encodeURIComponent(id)}/complete`, payload);

export const closeMeeting = (id, payload = {}) =>
  api.post(`/meetings/${encodeURIComponent(id)}/close`, payload);

export default {
  listMeetings,
  getMeeting,
  createMeeting,
  patchMeeting,
  publishMeetingMinutes,
  patchMeetingActionItem,
  completeMeeting,
  closeMeeting,
};
