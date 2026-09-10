/**
 * Crew Change + Approval API client
 * Matches backend: /api/crew-changes and /api/approvals
 *
 * Flow:
 * 1. createCrewChange → draft
 * 2. submitCrewChange → pending_approval (notifies Master + Superintendent)
 * 3. actOnApproval (Supt) → next step Manager inbox
 * 4. actOnApproval (Manager) → approved (notifies Master + requester)
 * 5. completeCrewChange (Master) → completed + crew/assignment updates
 */
import { api } from '../utils/api';

export const listCrewChanges = (params = {}) =>
  api.get('/crew-changes', { params });

export const getCrewChange = (id) =>
  api.get(`/crew-changes/${id}`);

export const createCrewChange = (payload) =>
  api.post('/crew-changes', payload);

export const updateCrewChange = (id, payload) =>
  api.patch(`/crew-changes/${id}`, payload);

export const submitCrewChange = (id) =>
  api.post(`/crew-changes/${id}/submit`);

export const completeCrewChange = (id) =>
  api.post(`/crew-changes/${id}/complete`);

export const cancelCrewChange = (id) =>
  api.post(`/crew-changes/${id}/cancel`);

export const deleteCrewChange = (id) =>
  api.delete(`/crew-changes/${id}`);

export const listApprovals = (params = {}) =>
  api.get('/approvals', { params });

export const createApproval = (payload) =>
  api.post('/approvals', payload);

export const submitApprovalRequest = (id) =>
  api.post(`/approvals/${id}/submit`);

export const getApprovalInboxApi = (params = {}) =>
  api.get('/approvals/inbox', { params });

export const getApproval = (id) =>
  api.get(`/approvals/${id}`);

/**
 * @param {string} id - Approval id
 * @param {{ approved?: boolean, action?: 'approved'|'rejected', comments?: string }} body
 */
export const actOnApproval = (id, body) => {
  const action = body?.action
    || (body?.approved === false || body?.approved === 'false' ? 'rejected' : 'approved');
  const approved = body?.approved === true || body?.approved === 'true' || action === 'approved';
  return api.post(`/approvals/${id}/act`, {
    approved,
    action,
    comments: body?.comments || body?.reason || '',
  });
};

/** Convenience helpers for portal tabs */
export const getUpcomingCrewChanges = (params = {}) =>
  listCrewChanges({ ...params, tab: 'upcoming' });

export const getInProgressCrewChanges = (params = {}) =>
  listCrewChanges({ ...params, tab: 'in_progress' });

export const getCompletedCrewChanges = (params = {}) =>
  listCrewChanges({ ...params, status: 'completed' });

export const getMyApprovalInbox = (params = {}) =>
  getApprovalInboxApi({ type: 'crew_change', ...params }).catch(() =>
    listApprovals({ status: 'pending', mineOnly: 'true', type: 'crew_change', ...params })
  );

export const getPendingApprovals = (params = {}) =>
  listApprovals({ status: 'pending', mineOnly: 'false', ...params });

export const getApprovalHistory = (params = {}) =>
  listApprovals({ includeHistory: true, mineOnly: 'false', ...params });

const crewChangesApi = {
  listCrewChanges,
  getCrewChange,
  createCrewChange,
  updateCrewChange,
  submitCrewChange,
  completeCrewChange,
  cancelCrewChange,
  listApprovals,
  createApproval,
  submitApprovalRequest,
  getApprovalInboxApi,
  getApproval,
  actOnApproval,
  getUpcomingCrewChanges,
  getInProgressCrewChanges,
  getCompletedCrewChanges,
  getMyApprovalInbox,
  getPendingApprovals,
  getApprovalHistory,
};

export default crewChangesApi;
