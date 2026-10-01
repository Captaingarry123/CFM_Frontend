/**
 * STEP 33 — Tasks & Delegation API
 * GET  /api/tasks
 * GET  /api/tasks?status=active
 * GET  /api/tasks?status=completed&includeHistory=true
 * POST /api/tasks
 * PUT  /api/tasks
 */
import { api } from '../utils/api';

export const listTasks = (params = {}) =>
  api.get('/tasks', { params });

export const getTask = (id) =>
  api.get(`/tasks/${id}`);

export const createTask = (payload = {}) =>
  api.post('/tasks', payload);

export const listAssignees = () =>
  api.get('/tasks/assignees');

export const updateTask = (payload = {}) => {
  const id = payload.id || payload.taskId || payload._id;
  if (id) return api.put(`/tasks/${id}`, payload);
  return api.put('/tasks', payload);
};

export default {
  listTasks,
  listAssignees,
  getTask,
  createTask,
  updateTask,
};
