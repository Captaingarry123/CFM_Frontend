import { api } from '../utils/api';

export async function fetchCrewingDashboard() {
  const res = await api.get('/crewing-phase1/dashboard');
  return res.data;
}

export async function fetchPhase1Vessels() {
  const res = await api.get('/crewing-phase1/vessels');
  return res.data;
}

export async function fetchCrewChanges(params = {}) {
  const res = await api.get('/crew-changes', { params });
  return res.data;
}

export async function createCrewChange(payload) {
  const res = await api.post('/crew-changes', payload);
  return res.data;
}

export async function submitCrewChange(id) {
  const res = await api.post(`/crew-changes/${id}/submit`);
  return res.data;
}

export async function completeCrewChange(id, body = {}) {
  const res = await api.post(`/crew-changes/${id}/complete`, body);
  return res.data;
}

export async function fetchApprovalsInbox() {
  const res = await api.get('/approvals/inbox');
  return res.data;
}

export async function fetchApprovals(params = {}) {
  const res = await api.get('/approvals', { params });
  return res.data;
}

export async function actOnApproval(id, action, comment = '') {
  const res = await api.post(`/approvals/${id}/act`, { action, comment });
  return res.data;
}

export async function fetchExpiringCertificates(days = 90) {
  const res = await api.get('/certificates/expiring', { params: { days } });
  return res.data;
}

export async function createCertificate(payload) {
  const res = await api.post('/certificates', payload);
  return res.data;
}

export async function broadcastExpiringCertificates() {
  const res = await api.post('/certificates/expiring/broadcast');
  return res.data;
}

export async function fetchDocumentVerifications(params = {}) {
  const res = await api.get('/document-verifications', { params });
  return res.data;
}

export async function createDocumentVerification(payload) {
  const res = await api.post('/document-verifications', payload);
  return res.data;
}

export async function submitDocumentVerification(id) {
  const res = await api.post(`/document-verifications/${id}/submit`);
  return res.data;
}

export async function fetchNotificationsUnread() {
  const res = await api.get('/notifications', { params: { page: 1, limit: 1, unreadOnly: true } });
  return res.data;
}

export async function fetchNotificationsList(params = {}) {
  const res = await api.get('/notifications', {
    params: {
      page: params.page || 1,
      limit: params.limit || 50,
      ...(params.unreadOnly ? { unreadOnly: true } : {}),
      ...(params.type ? { type: params.type } : {})
    }
  });
  return res.data;
}

export async function markNotificationRead(id) {
  const res = await api.patch(`/notifications/${id}/read`);
  return res.data;
}

export async function markAllNotificationsRead() {
  const res = await api.patch('/notifications/mark-all-read');
  return res.data;
}

export async function escalateNotification(payload) {
  const res = await api.post('/notifications/escalate', payload);
  return res.data;
}

export async function fetchTasks(params = {}) {
  const res = await api.get('/tasks', { params });
  return res.data;
}

export async function createTask(payload) {
  const res = await api.post('/tasks', payload);
  return res.data;
}

export async function startTask(id) {
  const res = await api.post(`/tasks/${id}/start`);
  return res.data;
}

export async function completeTask(id, body = {}) {
  const res = await api.post(`/tasks/${id}/complete`, body);
  return res.data;
}

export async function cancelTask(id) {
  const res = await api.post(`/tasks/${id}/cancel`);
  return res.data;
}

export async function fetchPhase1Crew(params = {}) {
  const res = await api.get('/crewing-phase1/crew', { params });
  return res.data;
}

export async function fetchPhase1CrewDetail(id) {
  const res = await api.get(`/crewing-phase1/crew/${id}`);
  return res.data;
}

export async function fetchPhase1Assignments(params = {}) {
  const res = await api.get('/crewing-phase1/assignments', { params });
  return res.data;
}

export async function fetchPhase1Manning() {
  const res = await api.get('/crewing-phase1/manning');
  return res.data;
}

export async function fetchTravel(params = {}) {
  const res = await api.get('/travel', { params });
  return res.data;
}

export async function createTravel(payload) {
  const res = await api.post('/travel', payload);
  return res.data;
}

export async function bookTravel(id) {
  const res = await api.post(`/travel/${id}/book`);
  return res.data;
}

export async function fetchCompliance() {
  const res = await api.get('/compliance');
  return res.data;
}

export async function fetchMessages(params = {}) {
  const res = await api.get('/messages', { params });
  return res.data;
}

export async function createMessage(payload) {
  const res = await api.post('/messages', payload);
  return res.data;
}

export async function markMessageRead(id) {
  const res = await api.post(`/messages/${id}/read`);
  return res.data;
}

export async function fetchAgents(params = {}) {
  const res = await api.get('/agents', { params });
  return res.data;
}

export async function createAgent(payload) {
  const res = await api.post('/agents', payload);
  return res.data;
}

export async function fetchSettings(params = {}) {
  const res = await api.get('/settings', { params });
  return res.data;
}

export async function upsertSetting(key, payload) {
  const res = await api.put(`/settings/${encodeURIComponent(key)}`, payload);
  return res.data;
}

export async function fetchAuditLog(params = {}) {
  const res = await api.get('/audit', { params });
  return res.data;
}

export async function fetchOnboarding(params = {}) {
  const res = await api.get('/onboarding', { params });
  return res.data;
}

export async function createOnboarding(payload) {
  const res = await api.post('/onboarding', payload);
  return res.data;
}

export async function updateOnboarding(id, payload) {
  const res = await api.patch(`/onboarding/${id}`, payload);
  return res.data;
}

export async function fetchPhase1Reports() {
  const res = await api.get('/reports');
  return res.data;
}

export async function fetchVesselPositions() {
  const res = await api.get('/vessels/positions');
  return res.data;
}

