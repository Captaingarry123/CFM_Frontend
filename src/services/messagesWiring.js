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
  const st = String(row?.status || '').toLowerCase();
  if (row?.unread || st === 'unread') return 'yl';
  if (st === 'read' || row?.viewed) return 'gn';
  if (st === 'published') return 'bl';
  return 'bl';
}

export function statusLabel(row) {
  const st = String(row?.status || '').toLowerCase();
  if (row?.unread || st === 'unread') return 'Unread';
  if (st === 'read' || row?.viewed) return 'Read';
  if (st === 'published') return 'Published';
  if (st === 'sent') return 'Sent';
  return row?.status || 'Sent';
}

export function applyReadState(row = {}) {
  return {
    ...row,
    unread: false,
    viewed: true,
    status: 'read',
  };
}

const ROLE_LABEL_MAP = Object.fromEntries(
  RECIPIENT_ROLE_OPTIONS.map(({ value, label }) => [value, label])
);

export function formatRoleLabels(roles = []) {
  const list = Array.isArray(roles) ? roles : [roles];
  const labels = list
    .map((role) => {
      const key = String(role || '').trim().toLowerCase();
      if (!key) return '';
      return ROLE_LABEL_MAP[key] || key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    })
    .filter(Boolean);
  return labels.length ? labels.join(', ') : '';
}

function normalizeRoleKey(role) {
  return String(role || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '_');
}

function normalizeSectionKey(raw) {
  return String(raw || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '');
}

const SECTION_CATEGORY_MAP = {
  message: ['message'],
  messages: ['message'],
  compose: ['message'],
  inbox: ['message'],
  notice: ['notice', 'circular'],
  notices: ['notice', 'circular'],
  circular: ['notice', 'circular'],
  circulars: ['notice', 'circular'],
  noticescirculars: ['notice', 'circular'],
  noticesandcirculars: ['notice', 'circular'],
  directive: ['directive'],
  directives: ['directive'],
  template: ['template'],
  templates: ['template'],
  announcement: ['announcement'],
  announcements: ['announcement'],
  request: ['request'],
  requests: ['request'],
  respond: ['request'],
};

/** True/false = match; null = cannot decide (use API refresh). */
export function messageMatchesSection(message = {}, query = {}) {
  if (!query || typeof query !== 'object') return true;

  if (query.status || query.includeHistory) return null;

  const section = normalizeSectionKey(query.section);
  if (section) {
    const allowed = SECTION_CATEGORY_MAP[section];
    if (allowed) {
      const category = String(message.category || '').toLowerCase();
      if (!allowed.includes(category)) return false;
    }
  }

  const search = String(query.q || '').trim().toLowerCase();
  if (search) {
    const subject = String(message.subject || '').toLowerCase();
    if (!subject.includes(search)) return false;
  }

  return true;
}

export function applyViewerMessageStatus(message = {}, viewer = {}) {
  const staffId = String(viewer?.staffId || viewer?._id || '').trim();
  const role = normalizeRoleKey(
    viewer?.portalRole || viewer?.designation || viewer?.staffDesignation || viewer?.role || ''
  );
  const readBy = Array.isArray(message.readBy) ? message.readBy : [];
  const read = Boolean(
    staffId && readBy.some((entry) => String(entry?.staffId || '') === staffId)
  );
  const toRoles = (message.toRoles || []).map((item) => normalizeRoleKey(item));
  const toUserIds = (message.toUserIds || []).map((item) => String(item));
  const isRecipient = Boolean(
    (staffId && toUserIds.includes(staffId))
    || (role && toRoles.includes(role))
  );

  let status = String(message.status || 'sent').toLowerCase();
  if (read) status = 'read';
  else if (isRecipient) status = 'unread';

  return {
    ...message,
    id: message.id || message._id,
    _id: message._id || message.id,
    status,
    unread: isRecipient && !read,
    viewed: read,
  };
}

export function mergeMessageIntoRows(rows = [], message = {}, { prepend = true } = {}) {
  const id = message?.id || message?._id;
  if (!id) return rows;
  const key = String(id);
  const index = rows.findIndex((row) => String(row?.id || row?._id) === key);
  if (index >= 0) {
    const next = rows.slice();
    next[index] = { ...next[index], ...message, id: key, _id: key };
    return next;
  }
  return prepend ? [message, ...rows] : [...rows, message];
}
