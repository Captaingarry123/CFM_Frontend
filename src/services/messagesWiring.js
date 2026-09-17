/**
 * F05 — Communications & Inbox wiring
 */
import {
  listMessages,
  createMessage,
  uploadMessageAttachment as uploadMessageAttachmentApi,
  markMessageRead,
  deleteMessage as deleteMessageApi,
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

export async function removeMessage(messageId) {
  const res = await deleteMessageApi(messageId);
  return res?.data?.data || res?.data || { id: messageId, deleted: true };
}

export function formatMessageDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' });
}

export function formatMessageTime(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
}

export function formatChatTimestamp(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  const today = new Date();
  const sameDay = d.toDateString() === today.toDateString();
  if (sameDay) return formatMessageTime(value);
  return `${formatMessageDate(value)} ${formatMessageTime(value)}`;
}

export function sortMessagesChronologically(rows = []) {
  return [...rows].sort((a, b) => {
    const ta = new Date(a.sentAt || a.createdAt || 0).getTime();
    const tb = new Date(b.sentAt || b.createdAt || 0).getTime();
    return ta - tb;
  });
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

export function isOutgoingMessage(message = {}, viewer = {}) {
  const staffId = String(viewer?.staffId || viewer?._id || '').trim();
  const createdBy = String(message?.createdBy || '').trim();
  return Boolean(staffId && createdBy && staffId === createdBy);
}

export function isChatParticipant(message = {}, viewer = {}) {
  if (isOutgoingMessage(message, viewer)) return true;
  return isIncomingMessage(message, viewer);
}

export function isIncomingMessage(message = {}, viewer = {}) {
  if (isOutgoingMessage(message, viewer)) return false;
  if (String(message?.status || '').toLowerCase() === 'archived') return false;

  const staffId = String(viewer?.staffId || viewer?._id || '').trim();
  const role = normalizeRoleKey(
    viewer?.portalRole || viewer?.designation || viewer?.staffDesignation || viewer?.role || ''
  );
  const toRoles = (message?.toRoles || []).map((item) => normalizeRoleKey(item));
  const toUserIds = (message?.toUserIds || []).map((item) => String(item));
  return Boolean(
    (staffId && toUserIds.includes(staffId))
    || (role && toRoles.includes(role))
  );
}

/** True/false = match; null = cannot decide (use API refresh). */
export function messageMatchesSection(message = {}, query = {}, viewer = {}) {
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

  const box = String(query.box || query.mailbox || '').trim().toLowerCase();
  if (box === 'inbox') {
    return isIncomingMessage(message, viewer);
  }
  if (box === 'sent') {
    return isOutgoingMessage(message, viewer);
  }
  if (box === 'chat') {
    return isChatParticipant(message, viewer);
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

export function buildReplySubject(subject = '') {
  const trimmed = String(subject || '').trim();
  if (!trimmed) return 'Re: Message';
  if (/^re:\s/i.test(trimmed)) return trimmed;
  return `Re: ${trimmed}`;
}

function inferSenderRoleFromName(fromName = '') {
  const name = String(fromName || '').trim().toLowerCase();
  if (!name) return '';
  for (const opt of RECIPIENT_ROLE_OPTIONS) {
    const label = opt.label.toLowerCase();
    const valueLabel = opt.value.replace(/_/g, ' ');
    if (name.includes(label) || name.includes(valueLabel)) return opt.value;
  }
  return '';
}

export function canReplyToMessage(message = {}, viewer = {}) {
  const category = String(message?.category || '').toLowerCase();
  if (category === 'template') return false;
  const staffId = String(viewer?.staffId || viewer?._id || '').trim();
  const createdBy = String(message?.createdBy || '').trim();
  const isOwn = Boolean(staffId && createdBy && staffId === createdBy);
  if (isOwn) {
    return Boolean(
      (message?.toRoles || []).length
      || (message?.toUserIds || []).length
      || message?.toName
    );
  }
  return Boolean(createdBy || message?.fromName);
}

export function buildReplyCompose(original = {}, viewer = {}) {
  const rootId = original?.threadId || original?.id || original?._id;
  const staffId = String(viewer?.staffId || viewer?._id || '').trim();
  const createdBy = original?.createdBy ? String(original.createdBy) : '';
  const isOwnRoot = Boolean(staffId && createdBy && staffId === createdBy);

  if (isOwnRoot) {
    return {
      subject: buildReplySubject(original?.subject),
      body: '',
      category: 'message',
      priority: original?.priority || 'normal',
      toRoles: [...(original?.toRoles || [])],
      toUserIds: [...(original?.toUserIds || [])].map(String),
      threadId: rootId ? String(rootId) : null,
      replyToName: original?.toName || formatRoleLabels(original?.toRoles) || 'Recipients',
      replyToId: original?.id || original?._id || null,
      attachments: [],
    };
  }

  const toUserIds = createdBy ? [createdBy] : [];
  let toRoles = [];
  if (!toUserIds.length) {
    const inferred = inferSenderRoleFromName(original?.fromName || original?.createdByName);
    if (inferred) toRoles = [inferred];
  }

  return {
    subject: buildReplySubject(original?.subject),
    body: '',
    category: 'message',
    priority: original?.priority || 'normal',
    toRoles,
    toUserIds,
    threadId: rootId ? String(rootId) : null,
    replyToName: original?.fromName || original?.createdByName || 'Sender',
    replyToId: original?.id || original?._id || null,
    attachments: [],
  };
}

export function getThreadRootId(message = {}) {
  return String(message?.threadId || message?.id || message?._id || '');
}

export function messageBelongsToThread(message = {}, rootId = '') {
  const root = String(rootId || '');
  if (!root) return false;
  const id = String(message?.id || message?._id || '');
  return id === root || String(message?.threadId || '') === root;
}

export function canOpenThreadView(message = {}) {
  const category = String(message?.category || 'message').toLowerCase();
  return category !== 'template';
}

export async function loadThreadMessages(threadId, params = {}) {
  const result = await loadMessages({
    ...params,
    threadId,
    limit: 100,
  });
  return sortMessagesChronologically(result.items || []);
}

export function mergeChatMessage(rows = [], message = {}) {
  const id = message?.id || message?._id;
  if (!id) return rows;
  const key = String(id);
  const filtered = rows.filter((row) => String(row?.id || row?._id) !== key);
  return sortMessagesChronologically([...filtered, { ...message, id: key, _id: key }]);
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
