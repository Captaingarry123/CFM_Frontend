/**
 * STEP 33 — Tasks & Delegation wiring helpers
 * Shared GET/POST/PUT /api/tasks payload for every connected portal.
 */
import { listTasks, listAssignees, createTask, updateTask } from './tasksApi';

export async function loadTaskBoard(params = {}) {
  const res = await listTasks(params);
  return {
    items: res.data?.data || [],
    pagination: res.data?.pagination || { page: 1, limit: 50, total: 0, pages: 1 },
    workload: res.data?.workload || [],
  };
}

export async function loadActiveTasks(params = {}) {
  return loadTaskBoard({ status: 'active', ...params });
}

export async function loadCompletedHistory(params = {}) {
  return loadTaskBoard({ status: 'completed', includeHistory: true, ...params });
}

export async function loadDelegatedTasks(params = {}) {
  return loadTaskBoard({ view: 'delegated', ...params });
}

export async function loadAssignedToMe(params = {}) {
  return loadTaskBoard({ status: 'active', view: 'mine', ...params });
}

export async function loadTeamWorkload(params = {}) {
  return loadTaskBoard({ view: 'workload', ...params });
}

export async function loadAssignable() {
  const response = await listAssignees();
  return response.data?.data || { people: [], roles: [] };
}

export async function submitCreateTask(payload) {
  const res = await createTask(payload);
  return res.data?.data || null;
}

export async function submitUpdateProgress(payload) {
  const res = await updateTask(payload);
  return res.data?.data || null;
}

export function statusTone(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'completed' || s === 'complete' || s === 'done') return 'gn';
  if (s === 'overdue' || s === 'blocked') return 'rd';
  if (s === 'in_progress' || s === 'active') return 'bl';
  if (s === 'open' || s === 'pending') return 'yl';
  return 'yl';
}

export function priorityTone(priority) {
  const p = String(priority || '').toLowerCase();
  if (p === 'critical' || p === 'urgent') return 'rd';
  if (p === 'high') return 'yl';
  if (p === 'low') return 'gy';
  return 'bl';
}

export function statusLabel(status) {
  const s = String(status || 'active').replace(/_/g, ' ');
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function formatDue(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString(undefined, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export const ASSIGN_ROLE_OPTIONS = [
  { value: 'crewing_officer', label: 'Crewing Officer' },
  { value: 'senior_crewing_officer', label: 'Senior Officer' },
  { value: 'crewing_coordinator', label: 'Coordinator' },
  { value: 'crewing_superintendent', label: 'Crew Superintendent' },
  { value: 'crewing_manager', label: 'Crew Manager' },
  { value: 'fleet_director', label: 'Fleet Director' },
];

export const PRIORITY_OPTIONS = [
  { value: 'low', label: 'Low' },
  { value: 'normal', label: 'Normal' },
  { value: 'high', label: 'High' },
  { value: 'urgent', label: 'Urgent' },
  { value: 'critical', label: 'Critical' },
];
