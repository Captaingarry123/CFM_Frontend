/**
 * F28 — Leave & Vacation
 * GET/POST /api/leave and POST /api/leave/:id/submit
 */
import { api } from '../utils/api';

export const LEAVE_TYPES = [
  'Annual Leave',
  'Vacation',
  'Compassionate',
  'Shore Leave',
  'Sick Leave',
  'Medical Leave',
  'Training Leave',
  'Study Leave',
  'Maternity',
  'Special Leave',
];

export const listLeave = (params = {}) => api.get('/leave', { params });

export const createLeave = (payload) => api.post('/leave', {
  crewMemberId: payload.crewMemberId,
  fromDate: payload.fromDate,
  toDate: payload.toDate,
  leaveType: payload.leaveType,
  reason: payload.reason || '',
});

export const submitLeave = (leaveId) => api.post(`/leave/${leaveId}/submit`);

export function unwrapLeaveList(res) {
  const data = res?.data?.data;
  return Array.isArray(data) ? data : [];
}

export function unwrapLeaveSummary(res) {
  return res?.data?.summary || null;
}

export function leaveErrorMessage(err, fallback) {
  return err?.response?.data?.error
    || err?.response?.data?.message
    || err?.message
    || fallback;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatLeaveDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  const dd = String(d.getUTCDate()).padStart(2, '0');
  const yy = String(d.getUTCFullYear()).slice(-2);
  return `${dd}-${MONTHS[d.getUTCMonth()]}-${yy}`;
}

export function formatLeaveMonthDay(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;
}

export function formatLeaveLong(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

export function leaveStatusLabel(status) {
  if (status === 'pending_approval') return 'Pending approval';
  if (status === 'pending') return 'Pending';
  if (status === 'approved') return 'Approved';
  if (status === 'rejected') return 'Rejected';
  return status || '—';
}

export function leaveStatusClass(status) {
  if (status === 'approved') return 'b-green';
  if (status === 'rejected') return 'b-red';
  if (status === 'pending_approval') return 'b-blue';
  return 'b-gold';
}
