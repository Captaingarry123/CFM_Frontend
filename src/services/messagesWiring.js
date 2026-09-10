/**
 * F05 — Communications & Inbox wiring
 */
import {
  listMessages,
  createMessage,
  uploadMessageAttachment as uploadMessageAttachmentApi,
  markMessageRead,
} from './messagesApi';

export const RECIPIENT_ROLE_OPTIONS = [
  { value: 'crewing_manager', label: 'Crewing Manager' },
  { value: 'crewing_superintendent', label: 'Crew Superintendent' },
  { value: 'crewing_coordinator', label: 'Crewing Coordinator' },
  { value: 'crewing_officer', label: 'Crewing Officer' },
  { value: 'fleet_director', label: 'Fleet Director' },
  { value: 'hr_director', label: 'HR Director' },
  { value: 'dpa', label: 'DPA' },
  { value: 'master', label: 'Master' },
];

export function unwrapMessageList(res) {
  const body = res?.data;
  if (Array.isArray(body?.data)) return body.data;
  if (Array.isArray(body)) return body;
  return [];
}

export function unwrapMessage(res) {
  return res?.data?.data || res?.data || null;
}

export async function loadMessages(params = {}) {
  const res = await listMessages(params);
  return {
    items: unwrapMessageList(res),
    pagination: res?.data?.pagination || null,
  };
}

export async function sendMessage(payload = {}) {
  const res = await createMessage(payload);
  return unwrapMessage(res);
}

export async function uploadMessageAttachment(file) {
  const res = await uploadMessageAttachmentApi(file);
  return res?.data?.data || res?.data || null;
}

export function formatAttachmentSize(bytes) {
  const size = Number(bytes) || 0;
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

export async function readMessage(messageId) {
  const res = await markMessageRead(messageId);
  return unwrapMessage(res);
}

export function formatMessageDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' });
}

export function priorityTone(priority) {
  const p = String(priority || '').toLowerCase();
  if (p === 'urgent') return 'rd';
  if (p === 'high') return 'yl';
  if (p === 'low') return 'gy';
  return 'bl';
}

export function priorityLabel(priority) {
  const p = String(priority || 'normal');
  return p.charAt(0).toUpperCase() + p.slice(1);
}

export function categoryLabel(category) {
  const map = {
    message: 'Message',
    notice: 'Notice',
    circular: 'Circular',
    directive: 'Directive',
    template: 'Template',
    announcement: 'Announcement',
    request: 'Request',
  };
  return map[String(category || '').toLowerCase()] || category || 'Message';
}

export function statusTone(row) {
  if (row?.unread) return 'yl';
  if (String(row?.status || '').toLowerCase() === 'read') return 'gn';
  return 'bl';
}

export function statusLabel(row) {
  if (row?.unread) return 'Unread';
  if (String(row?.status || '').toLowerCase() === 'read') return 'Read';
  return row?.status || 'Sent';
}
