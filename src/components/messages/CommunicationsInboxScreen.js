/**
 * F05 — Shared Communications & Inbox screen
 *
 * Used by: Crewing Coordinator, Crewing Manager, Crew Superintendent
 * GET/POST /api/messages — same Message records across portals
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import { findPortalHost, isLightPortal } from '../../utils/portalTheme';
import { useAuth } from '../../contexts/AuthContext';
import ScreenTabs from '../shared/ScreenTabs';
import { MESSAGE_REFRESH_EVENTS, subscribeToLiveEvents } from '../../services/socket';
import {
  loadMessages,
  sendMessage,
  uploadMessageAttachment,
  readMessage,
  removeMessage,
  formatMessageDate,
  formatChatTimestamp,
  formatAttachmentSize,
  sortMessagesChronologically,
  mergeChatMessage,
  isOutgoingMessage,
  priorityTone,
  priorityLabel,
  categoryLabel,
  statusTone,
  statusLabel,
  applyReadState,
  applyViewerMessageStatus,
  buildReplyCompose,
  canReplyToMessage,
  formatRoleLabels,
  isIncomingMessage,
  mergeMessageIntoRows,
  messageMatchesSection,
  messageBelongsToThread,
  canOpenThreadView,
  getThreadRootId,
  loadThreadMessages,
  RECIPIENT_ROLE_OPTIONS,
} from '../../services/messagesWiring';
import './CommunicationsInboxScreen.css';
import { appConfirm } from '../../utils/appDialog';

const PRESET_SECTIONS = {
  coordinator: [
    { id: 'inbox', label: 'Inbox', query: { section: 'inbox', box: 'inbox' } },
    { id: 'pending', label: 'Pending', query: { status: 'pending' } },
    { id: 'compose', label: 'Compose', compose: true },
    { id: 'history', label: 'History', query: { status: 'completed', includeHistory: true } },
  ],
  manager: [
    { id: 'notices', label: 'Notices & Circulars', query: { section: 'notices' } },
    { id: 'directives', label: 'Directives', query: { section: 'directives' } },
    { id: 'messages', label: 'Messages', query: { section: 'messages', box: 'inbox' } },
    { id: 'templates', label: 'Templates', query: { section: 'templates' } },
    { id: 'compose', label: 'New Notice', compose: true, defaultCategory: 'notice' },
  ],
  superintendent: [
    { id: 'inbox', label: 'Inbox', query: { section: 'inbox', box: 'inbox' } },
    { id: 'circulars', label: 'Circulars', query: { section: 'circulars' } },
    { id: 'announcements', label: 'Announcements', query: { section: 'announcements' } },
    { id: 'compose', label: 'Compose', compose: true },
  ],
  masterRequests: [
    { id: 'requests', label: 'Requests', query: { section: 'requests' } },
    { id: 'respond', label: 'Respond', query: { section: 'respond' } },
  ],
};

const CATEGORY_OPTIONS = [
  { value: 'message', label: 'Message' },
  { value: 'notice', label: 'Notice' },
  { value: 'circular', label: 'Circular' },
  { value: 'directive', label: 'Directive' },
  { value: 'announcement', label: 'Announcement' },
  { value: 'request', label: 'Request' },
  { value: 'template', label: 'Template' },
];

function Badge({ tone, children }) {
  const cls = tone === 'gn' ? 'b b-green' : tone === 'yl' ? 'b b-gold' : tone === 'rd' ? 'b b-red' : 'b b-blue';
  return <span className={cls}>{children}</span>;
}

function Btn({ tone, icon, disabled, onClick, children }) {
  const cls = tone === 'p' ? 'tbtn pri' : 'tbtn';
  return (
    <button type="button" className={cls} disabled={disabled} onClick={onClick}>
      {icon ? <i className={`fa-solid ${icon}`} /> : null} {children}
    </button>
  );
}

function Table({ columns, rows, empty }) {
  return (
    <div className="tw communications-inbox-table-wrap">
      <table className="communications-inbox-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {!rows.length ? (
            <tr>
              <td colSpan={columns.length} className="communications-inbox-empty">
                {empty}
              </td>
            </tr>
          ) : rows.map((row) => (
            <tr key={row.key}>{row.cells.map((cell, i) => <td key={i}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const ACCEPTED_ATTACHMENT_TYPES = '.pdf,.jpg,.jpeg,.png,.gif,.webp,.doc,.docx';

function ChatBubble({
  message,
  isOwn,
  canWrite,
  viewer,
  onReply,
  onDelete,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className={`msg-chat-bubble-row${isOwn ? ' msg-chat-bubble-row--own' : ' msg-chat-bubble-row--other'}`}>
      <div className={`msg-chat-bubble${isOwn ? ' msg-chat-bubble--own' : ' msg-chat-bubble--other'}`}>
        {!isOwn && message.fromName ? (
          <div className="msg-chat-bubble-sender">{message.fromName}</div>
        ) : null}
        {message.subject ? (
          <div className="msg-chat-bubble-subject">{message.subject}</div>
        ) : null}
        <div className="msg-chat-bubble-body">{message.body}</div>
        {message.attachments?.length ? (
          <div className="msg-chat-bubble-attachments">
            {message.attachments.map((a, i) => (
              <div key={`${a.name}-${i}`} className="msg-chat-attachment">
                {a.url ? (
                  <a href={a.url} target="_blank" rel="noopener noreferrer">{a.name}</a>
                ) : (
                  a.name
                )}
              </div>
            ))}
          </div>
        ) : null}
        <div className="msg-chat-bubble-meta">
          <span className="msg-chat-bubble-time">{formatChatTimestamp(message.sentAt || message.createdAt)}</span>
          {canWrite ? (
            <div className="msg-chat-bubble-actions">
              <button
                type="button"
                className="msg-chat-action-btn"
                aria-label="Message options"
                onClick={() => setMenuOpen((open) => !open)}
              >
                <i className="fa-solid fa-ellipsis-vertical" />
              </button>
              {menuOpen ? (
                <div className="msg-chat-action-menu">
                  {onReply && canReplyToMessage(message, viewer) ? (
                    <button type="button" onClick={() => { setMenuOpen(false); onReply(message); }}>
                      <i className="fa-solid fa-reply" /> Reply
                    </button>
                  ) : null}
                  {onDelete ? (
                    <button type="button" className="msg-chat-action-delete" onClick={() => { setMenuOpen(false); onDelete(message); }}>
                      <i className="fa-solid fa-trash" /> Delete
                    </button>
                  ) : null}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

const emptyCompose = {
  subject: '',
  body: '',
  category: 'message',
  priority: 'normal',
  toRoles: [],
  toUserIds: [],
  threadId: null,
  replyToName: '',
  replyToId: null,
  attachments: [],
};

export default function CommunicationsInboxScreen({
  preset = 'coordinator',
  embedded = false,
  canWrite = true,
  title = 'Communication Hub',
  subtitle = '',
}) {
  const { user } = useAuth();
  const sections = PRESET_SECTIONS[preset] || PRESET_SECTIONS.coordinator;
  const composeConfig = useMemo(() => sections.find((s) => s.compose) || null, [sections]);
  const tabSections = useMemo(() => sections.filter((s) => !s.compose), [sections]);
  const [section, setSection] = useState(tabSections[0]?.id || 'inbox');
  const [showCompose, setShowCompose] = useState(false);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [portalHost, setPortalHost] = useState(null);
  const [threadRoot, setThreadRoot] = useState(null);
  const [threadMessages, setThreadMessages] = useState([]);
  const [threadLoading, setThreadLoading] = useState(false);
  const [compose, setCompose] = useState(emptyCompose);
  const [saving, setSaving] = useState(false);
  const [uploadingAttachment, setUploadingAttachment] = useState(false);
  const [search, setSearch] = useState('');
  const [chatInput, setChatInput] = useState('');
  const attachmentInputRef = useRef(null);
  const chatScrollRef = useRef(null);
  const markedReadRef = useRef(new Set());

  const activeSection = useMemo(
    () => tabSections.find((s) => s.id === section) || tabSections[0],
    [tabSections, section]
  );

  const isCompose = showCompose;
  const isThreadView = Boolean(threadRoot);

  const refresh = useCallback(async ({ silent = false } = {}) => {
    if (isCompose || isThreadView) {
      if (!silent) setLoading(false);
      return;
    }
    if (!silent) setLoading(true);
    try {
      const params = {
        limit: 100,
        ...(activeSection?.query || {}),
      };
      if (search.trim()) params.q = search.trim();
      const result = await loadMessages(params);
      setRows(Array.isArray(result.items) ? result.items : []);
    } catch (err) {
      console.error('[Messages] load failed', err);
      if (!silent) {
        toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Failed to load messages');
        setRows([]);
      }
    } finally {
      if (!silent) setLoading(false);
    }
  }, [activeSection, isCompose, isThreadView, search]);

  const silentRefresh = useCallback(() => refresh({ silent: true }), [refresh]);

  const chatMessages = useMemo(
    () => sortMessagesChronologically(threadMessages),
    [threadMessages]
  );

  useEffect(() => {
    if (!isThreadView || !chatScrollRef.current) return;
    chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
  }, [isThreadView, chatMessages.length]);

  useEffect(() => {
    if (!isThreadView || !chatMessages.length) return;
    chatMessages.forEach((row) => {
      const id = String(row.id || row._id || '');
      if (!id || markedReadRef.current.has(id)) return;
      if (!isIncomingMessage(row, user) || (!row.unread && row.status !== 'unread')) return;
      markedReadRef.current.add(id);
      readMessage(id).catch(() => {
        markedReadRef.current.delete(id);
      });
    });
  }, [isThreadView, chatMessages, user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const applySocketPayload = useCallback((payload) => {
    const clientId = String(user?._id || user?.client || '');
    if (payload?.clientId && clientId && String(payload.clientId) !== clientId) return;

    const sectionQuery = {
      ...(activeSection?.query || {}),
      ...(search.trim() ? { q: search.trim() } : {}),
    };

    if (payload?.action === 'deleted') {
      const id = String(payload.messageId || '');
      if (!id) return;
      setRows((prev) => prev.filter((row) => String(row.id || row._id) !== id));
      setThreadMessages((prev) => prev.filter((row) => String(row.id || row._id) !== id));
      setSelected((current) => (
        String(current?.id || current?._id || '') === id ? null : current
      ));
      if (threadRoot && String(threadRoot.rootId || getThreadRootId(threadRoot)) === id) {
        setThreadRoot(null);
        setThreadMessages([]);
      }
      return;
    }

    const incoming = payload?.message;
    if (!incoming) {
      silentRefresh();
      return;
    }

    const normalized = applyViewerMessageStatus(incoming, user);
    const id = String(normalized.id || normalized._id || '');

    const activeRootId = threadRoot?.rootId ? String(threadRoot.rootId) : '';
    if (isThreadView && activeRootId && messageBelongsToThread(normalized, activeRootId)) {
      setThreadMessages((prev) => mergeChatMessage(prev, normalized));
    }

    const match = messageMatchesSection(normalized, sectionQuery, user);

    if (match === null) {
      if (!isThreadView) silentRefresh();
      return;
    }

    if (match === false) {
      if (!id) return;
      setRows((prev) => prev.filter((row) => String(row.id || row._id) !== id));
      return;
    }

    if (!isThreadView) {
      setRows((prev) => mergeMessageIntoRows(prev, normalized));
    }

    setSelected((current) => {
      if (!current) return current;
      const currentId = String(current.id || current._id || '');
      const incomingId = String(normalized.id || normalized._id || '');
      return currentId === incomingId ? { ...current, ...normalized } : current;
    });
  }, [user, activeSection, isThreadView, threadRoot, search, silentRefresh]);

  useEffect(() => subscribeToLiveEvents(MESSAGE_REFRESH_EVENTS, applySocketPayload), [applySocketPayload]);

  useEffect(() => {
    if (!selected) {
      setPortalHost(null);
      return undefined;
    }
    setPortalHost(findPortalHost());
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelected(null);
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [selected]);

  const openCompose = useCallback(() => {
    setShowCompose(true);
    setCompose({
      ...emptyCompose,
      category: composeConfig?.defaultCategory || 'message',
    });
  }, [composeConfig?.defaultCategory]);

  const closeCompose = useCallback(() => {
    setShowCompose(false);
    setCompose({
      ...emptyCompose,
      category: composeConfig?.defaultCategory || 'message',
    });
  }, [composeConfig?.defaultCategory]);

  const closeThreadView = useCallback(() => {
    setThreadRoot(null);
    setThreadMessages([]);
    setChatInput('');
    setCompose({
      ...emptyCompose,
      category: composeConfig?.defaultCategory || 'message',
    });
    refresh();
  }, [composeConfig?.defaultCategory, refresh]);

  const pickReplyTarget = useCallback((messages = [], rootRow = null) => {
    const incoming = [...messages].reverse().find(
      (item) => canReplyToMessage(item, user) && !isOutgoingMessage(item, user)
    );
    if (incoming) return incoming;
    const root = rootRow || messages[0] || null;
    if (root && canReplyToMessage(root, user)) return root;
    return null;
  }, [user]);

  const openThreadView = useCallback(async (row, { setupReply = false } = {}) => {
    const id = row?.id || row?._id;
    if (!id || !canOpenThreadView(row)) return false;

    const rootId = getThreadRootId(row);
    setSelected(null);
    setShowCompose(false);
    setThreadRoot({
      ...applyReadState(row),
      rootId,
    });
    setThreadLoading(true);
    setChatInput('');

    try {
      if (isIncomingMessage(row, user)) {
        await readMessage(id);
        setRows((prev) => prev.map((item) => (
          String(item.id || item._id) === String(id) ? applyReadState(item) : item
        )));
      }

      const items = await loadThreadMessages(rootId, {
        section: row.category || activeSection?.query?.section || 'message',
      });
      const normalizedItems = items.map((item) => applyViewerMessageStatus(item, user));
      setThreadMessages(normalizedItems);

      const replyTarget = pickReplyTarget(normalizedItems, row);
      if (setupReply && replyTarget) {
        setCompose(buildReplyCompose(replyTarget, user));
      } else if (replyTarget && canReplyToMessage(replyTarget, user)) {
        setCompose(buildReplyCompose(replyTarget, user));
      } else {
        setCompose({
          ...emptyCompose,
          category: 'message',
        });
      }
      return true;
    } catch (err) {
      console.error('[Messages] thread load failed', err);
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Failed to load conversation');
      setThreadRoot(null);
      setThreadMessages([]);
      return false;
    } finally {
      setThreadLoading(false);
    }
  }, [activeSection, pickReplyTarget, user]);

  const handleDelete = useCallback(async (row) => {
    const id = row?.id || row?._id;
    if (!id) return;
    const subject = row?.subject || 'this message';
    if (!await appConfirm(`Delete "${subject}"? This cannot be undone.`)) return;

    try {
      await removeMessage(id);
      setRows((prev) => prev.filter((item) => String(item.id || item._id) !== String(id)));
      setThreadMessages((prev) => prev.filter((item) => String(item.id || item._id) !== String(id)));
      setSelected((current) => (
        String(current?.id || current?._id || '') === String(id) ? null : current
      ));
      if (threadRoot && String(threadRoot.rootId) === String(id)) {
        closeThreadView();
      }
      toast.success('Message deleted');
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Failed to delete message');
    }
  }, [threadRoot, closeThreadView]);

  const handleReply = useCallback(async (row) => {
    if (!canWrite) {
      toast.error('Your position cannot reply from this screen');
      return;
    }
    if (!canReplyToMessage(row, user)) {
      toast.error('This message cannot be replied to');
      return;
    }
    if (isThreadView && canOpenThreadView(row)) {
      setCompose(buildReplyCompose(row, user));
      setChatInput('');
      return;
    }
    if (canOpenThreadView(row)) {
      await openThreadView(row, { setupReply: true });
      return;
    }
    setSelected(null);
    setCompose(buildReplyCompose(row, user));
    setShowCompose(true);
  }, [canWrite, user, openThreadView, isThreadView]);

  const clearChatReply = useCallback(() => {
    const replyTarget = pickReplyTarget(threadMessages);
    if (replyTarget && canReplyToMessage(replyTarget, user)) {
      setCompose(buildReplyCompose(replyTarget, user));
    } else {
      setCompose({
        ...emptyCompose,
        category: composeConfig?.defaultCategory || 'message',
      });
    }
    setChatInput('');
  }, [composeConfig?.defaultCategory, pickReplyTarget, threadMessages, user]);

  const handleChatSend = useCallback(async () => {
    if (!chatInput.trim()) {
      toast.error('Type a message first');
      return;
    }
    if (!compose.replyToName && !compose.toRoles?.length && !compose.toUserIds?.length) {
      toast.error('Select a message to reply to, or use Compose for a new message');
      return;
    }
    setCompose((prev) => ({ ...prev, body: chatInput.trim() }));
    setSaving(true);
    try {
      const payload = {
        subject: (compose.subject || 'Re: Message').trim(),
        body: chatInput.trim(),
        category: 'message',
        priority: compose.priority || 'normal',
        toRoles: compose.toRoles || [],
      };
      if (compose.toUserIds?.length) payload.toUserIds = compose.toUserIds;
      if (compose.threadId) payload.threadId = compose.threadId;
      if (compose.replyToName) payload.toName = compose.replyToName;
      const saved = await sendMessage(payload);
      toast.success('Message sent');
      if (saved) {
        const normalized = applyViewerMessageStatus(saved, user);
        setThreadMessages((prev) => mergeChatMessage(prev, normalized));
      }
      setChatInput('');
      if (compose.replyToName) {
        setCompose((prev) => ({ ...prev, body: '' }));
      } else {
        clearChatReply();
      }
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Failed to send message');
    } finally {
      setSaving(false);
    }
  }, [chatInput, compose, user, clearChatReply]);

  const handleView = useCallback(async (row) => {
    if (canOpenThreadView(row)) {
      await openThreadView(row);
      return;
    }

    const id = row?.id || row?._id;
    const readRow = applyReadState(row);
    setSelected(readRow);

    if (!id) return;

    setRows((prev) => prev.map((item) => (
      String(item.id || item._id) === String(id) ? applyReadState(item) : item
    )));

    try {
      const updated = await readMessage(id);
      if (updated) {
        setSelected((current) => (
          String(current?.id || current?._id) === String(id) ? applyReadState({ ...current, ...updated }) : current
        ));
        setRows((prev) => prev.map((item) => (
          String(item.id || item._id) === String(id)
            ? applyReadState({ ...item, ...updated })
            : item
        )));
      }
    } catch (err) {
      console.warn('[Messages] mark read failed', err);
      silentRefresh();
    }
  }, [openThreadView, silentRefresh]);

  const toggleRole = (role) => {
    setCompose((prev) => {
      const set = new Set(prev.toRoles || []);
      if (set.has(role)) set.delete(role);
      else set.add(role);
      return { ...prev, toRoles: Array.from(set) };
    });
  };

  const removeAttachment = (index) => {
    setCompose((prev) => ({
      ...prev,
      attachments: (prev.attachments || []).filter((_, i) => i !== index),
    }));
  };

  const handleAttachmentSelect = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setUploadingAttachment(true);
    try {
      const uploaded = await uploadMessageAttachment(file);
      if (!uploaded?.name) {
        throw new Error('Upload failed');
      }
      setCompose((prev) => ({
        ...prev,
        attachments: [...(prev.attachments || []), uploaded],
      }));
      toast.success(`${uploaded.name} attached`);
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.response?.data?.message || err?.message || 'Failed to upload attachment');
    } finally {
      setUploadingAttachment(false);
    }
  };

  const handleSend = async () => {
    if (!canWrite) {
      toast.error('Your position cannot send messages from this screen');
      return;
    }
    if (!compose.subject.trim()) {
      toast.error('Subject is required');
      return;
    }
    if (!compose.body.trim()) {
      toast.error('Body is required');
      return;
    }
    if (!compose.toRoles?.length && !compose.toUserIds?.length) {
      toast.error('Select at least one recipient');
      return;
    }
    setSaving(true);
    try {
      const payload = {
        subject: compose.subject.trim(),
        body: compose.body.trim(),
        category: compose.replyToName ? 'message' : (compose.category || 'message'),
        priority: compose.priority || 'normal',
        toRoles: compose.toRoles || [],
      };
      if (compose.toUserIds?.length) payload.toUserIds = compose.toUserIds;
      if (compose.threadId) payload.threadId = compose.threadId;
      if (compose.replyToName) payload.toName = compose.replyToName;
      if (compose.attachments?.length) {
        payload.attachments = compose.attachments;
      }
      const saved = await sendMessage(payload);
      toast.success(
        saved?.duplicate
          ? 'Message already saved'
          : (compose.replyToName ? 'Reply sent' : 'Message sent')
      );
      if (saved) {
        const normalized = applyViewerMessageStatus(saved, user);
        const sectionQuery = {
          ...(activeSection?.query || {}),
          ...(search.trim() ? { q: search.trim() } : {}),
        };
        if (messageMatchesSection(normalized, sectionQuery, user) === true) {
          setRows((prev) => mergeMessageIntoRows(prev, normalized));
        }
      }
      setCompose({
        ...emptyCompose,
        category: composeConfig?.defaultCategory || 'message',
      });
      setShowCompose(false);
      const inboxSection = tabSections.find((s) => s.id === 'inbox')
        || tabSections.find((s) => s.id === 'messages')
        || tabSections[0];
      if (inboxSection) setSection(inboxSection.id);
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Failed to send message');
    } finally {
      setSaving(false);
    }
  };

  const tableColumns = useMemo(() => {
    if (preset === 'masterRequests') {
      return ['From', 'Subject', 'Date', 'Priority', 'Status', 'Actions'];
    }
    if (preset === 'manager') {
      return ['ID', 'Subject', 'Type', 'Target', 'Date', 'Priority', 'Status', 'Actions'];
    }
    return ['From', 'To', 'Subject', 'Date', 'Type', 'Priority', 'Status', 'Actions'];
  }, [preset]);

  const renderActions = useCallback((row) => (
    <div className="msg-row-actions co-table-actions-cell">
      <Btn onClick={() => handleView(row)}><i className="fa-solid fa-eye" /> View</Btn>
      {canWrite && canReplyToMessage(row, user) ? (
        <Btn tone="p" onClick={() => handleReply(row)}><i className="fa-solid fa-reply" /> Reply</Btn>
      ) : null}
      {canWrite ? (
        <button type="button" className="tbtn msg-delete-btn" onClick={() => handleDelete(row)}>
          <i className="fa-solid fa-trash" /> Delete
        </button>
      ) : null}
    </div>
  ), [canWrite, user, handleView, handleReply, handleDelete]);

  const tableRows = useMemo(() => (rows || []).map((row) => {
    const id = row.id || row._id;
    const cells = preset === 'manager'
      ? [
          String(id).slice(-6).toUpperCase(),
          row.subject || '—',
          categoryLabel(row.category),
          row.toName || formatRoleLabels(row.toRoles) || '—',
          formatMessageDate(row.sentAt || row.createdAt),
          <Badge key="pr" tone={priorityTone(row.priority)}>{priorityLabel(row.priority)}</Badge>,
          <Badge key="st" tone={statusTone(row)}>{statusLabel(row)}</Badge>,
          renderActions(row),
        ]
      : preset === 'masterRequests'
        ? [
            row.fromName || '—',
            row.subject || '—',
            formatMessageDate(row.sentAt || row.createdAt),
            <Badge key="pr" tone={priorityTone(row.priority)}>{priorityLabel(row.priority)}</Badge>,
            <Badge key="st" tone={statusTone(row)}>{statusLabel(row)}</Badge>,
            renderActions(row),
          ]
        : [
            row.fromName || '—',
            row.toName || formatRoleLabels(row.toRoles) || '—',
            row.subject || '—',
            formatMessageDate(row.sentAt || row.createdAt),
            categoryLabel(row.category),
            <Badge key="pr" tone={priorityTone(row.priority)}>{priorityLabel(row.priority)}</Badge>,
            <Badge key="st" tone={statusTone(row)}>{statusLabel(row)}</Badge>,
            renderActions(row),
          ];
    return { key: id, cells };
  }), [rows, preset, renderActions]);

  const recipientLabel = selected
    ? (selected.toName || formatRoleLabels(selected.toRoles) || '—')
    : '—';

  const viewModalHost = selected ? (portalHost || findPortalHost()) : null;

  const viewModal = selected && viewModalHost ? createPortal(
    <div
      className={`msg-view-portal-root${isLightPortal(viewModalHost) ? ' msg-view-portal-root--light' : ''}`}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="msg-view-title"
        className="msg-view-overlay"
        onClick={() => setSelected(null)}
      >
        <div
          className="msg-view-panel"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="msg-view-header">
            <h3 id="msg-view-title" className="msg-view-title">{selected.subject || 'Message'}</h3>
            <button type="button" className="msg-view-close" onClick={() => setSelected(null)} aria-label="Close">
              <i className="fa-solid fa-xmark" />
            </button>
          </div>
          <p className="msg-view-meta">
            From {selected.fromName || '—'} → {recipientLabel}
            {' · '}{formatMessageDate(selected.sentAt || selected.createdAt)}
          </p>
          <div className="msg-view-body">{selected.body}</div>
          {selected.attachments?.length ? (
            <div className="msg-view-attachments">
              <strong>Attachments</strong>
              <ul>
                {selected.attachments.map((a, i) => (
                  <li key={`${a.name}-${i}`}>
                    {a.url ? (
                      <a href={a.url} target="_blank" rel="noopener noreferrer">{a.name}</a>
                    ) : (
                      a.name
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <div className="msg-view-footer">
            {canWrite && canReplyToMessage(selected, user) ? (
              <button
                type="button"
                className="msg-compose-btn msg-compose-btn--primary"
                onClick={() => handleReply(selected)}
              >
                <i className="fa-solid fa-reply" /> Reply
              </button>
            ) : null}
            {canWrite ? (
              <button
                type="button"
                className="msg-compose-btn msg-compose-btn--ghost msg-delete-btn"
                onClick={() => handleDelete(selected)}
              >
                <i className="fa-solid fa-trash" /> Delete
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>,
    document.body
  ) : null;

  return (
    <div className={`communications-inbox${embedded ? '' : ' card'}`} style={embedded ? undefined : { padding: 16 }}>
      {!embedded && (
        <div className="sh" style={{ marginBottom: 12 }}>
          <div>
            <h2>{title}</h2>
            {subtitle ? <div className="sub">{subtitle}</div> : null}
          </div>
        </div>
      )}
      {embedded && title && (
        <div style={{ marginBottom: 12 }}>
          <h3 style={{ margin: 0 }}>{title}</h3>
          {subtitle ? (
            <p style={{ color: 'var(--text2, #64748b)', fontSize: 13, marginTop: 4 }}>{subtitle}</p>
          ) : null}
        </div>
      )}

      {canWrite && (
        <div className="cert-action-notice" data-state="info" style={{ marginBottom: 12 }}>
          <i className="fa-solid fa-comments" />
          <span>
            Live shared inbox — messages created here appear in every connected portal within ~1 second.
            {user?.staffDesignation ? ` Signed in as ${user.staffDesignation}.` : ''}
          </span>
        </div>
      )}

      <ScreenTabs
        tabs={tabSections.map((s) => ({ id: s.id, label: s.label }))}
        current={section}
        onChange={(id) => {
          setSection(id);
          setShowCompose(false);
          setThreadRoot(null);
          setThreadMessages([]);
          setChatInput('');
          setCompose({
            ...emptyCompose,
            category: composeConfig?.defaultCategory || 'message',
          });
        }}
        actions={(
          <>
            {!isCompose && !isThreadView && (
              <>
                <input
                  type="search"
                  className="screen-tabs-search"
                  placeholder="Search subject…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  aria-label="Search messages by subject"
                />
                <button type="button" className="msg-compose-toolbar-btn" onClick={() => refresh()}>
                  <i className="fa-solid fa-rotate" /> Refresh
                </button>
              </>
            )}
            {canWrite && composeConfig ? (
              <button
                type="button"
                className={`msg-compose-toolbar-btn msg-compose-toolbar-btn--primary${isCompose ? ' is-active' : ''}`}
                onClick={openCompose}
              >
                <i className="fa-solid fa-plus" /> {composeConfig.label}
              </button>
            ) : null}
          </>
        )}
      />

      {isCompose ? (
        <div className="communications-inbox-compose">
          <div className="msg-compose-head">
            <div>
              <h3 className="msg-compose-title">
                {compose.replyToName ? `Reply to ${compose.replyToName}` : 'Compose Message'}
              </h3>
              {compose.replyToName ? (
                <p className="msg-compose-reply-hint">
                  Your reply will be linked to the original thread and delivered via the shared inbox.
                </p>
              ) : null}
            </div>
            <button type="button" className="msg-compose-close" onClick={closeCompose} aria-label="Close compose form">
              <i className="fa-solid fa-xmark" />
            </button>
          </div>
          <form
            className="msg-compose-form"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
          >
          {compose.replyToName ? (
            <div className="msg-compose-field">
              <span className="msg-compose-label">To</span>
              <div className="msg-compose-reply-to">{compose.replyToName}</div>
            </div>
          ) : null}
          <div className="msg-compose-grid msg-compose-grid--2">
            {!compose.replyToName ? (
              <div className="msg-compose-field">
                <label className="msg-compose-label" htmlFor="msg-compose-category">Category</label>
                <select
                  id="msg-compose-category"
                  className="msg-compose-input"
                  value={compose.category}
                  onChange={(e) => setCompose((p) => ({ ...p, category: e.target.value }))}
                >
                  {CATEGORY_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            ) : null}
            <div className="msg-compose-field">
              <label className="msg-compose-label" htmlFor="msg-compose-priority">Priority</label>
              <select
                id="msg-compose-priority"
                className="msg-compose-input"
                value={compose.priority}
                onChange={(e) => setCompose((p) => ({ ...p, priority: e.target.value }))}
              >
                <option value="low">Low</option>
                <option value="normal">Normal</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>
          <div className="msg-compose-field">
            <label className="msg-compose-label" htmlFor="msg-compose-subject">Subject *</label>
            <input
              id="msg-compose-subject"
              type="text"
              className="msg-compose-input"
              value={compose.subject}
              onChange={(e) => setCompose((p) => ({ ...p, subject: e.target.value }))}
              placeholder="Subject"
            />
          </div>
          <div className="msg-compose-field">
            <label className="msg-compose-label" htmlFor="msg-compose-body">Body *</label>
            <textarea
              id="msg-compose-body"
              className="msg-compose-textarea"
              rows={5}
              value={compose.body}
              onChange={(e) => setCompose((p) => ({ ...p, body: e.target.value }))}
              placeholder="Message body"
            />
          </div>
          {!compose.replyToName ? (
            <div className="msg-compose-roles">
              <span className="msg-compose-label">To roles *</span>
              <div className="msg-compose-role-grid">
                {RECIPIENT_ROLE_OPTIONS.map((opt) => (
                  <label key={opt.value} className="msg-compose-role-option">
                    <input
                      type="checkbox"
                      checked={(compose.toRoles || []).includes(opt.value)}
                      onChange={() => toggleRole(opt.value)}
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
            </div>
          ) : null}
          <div className="msg-compose-field">
            <span className="msg-compose-label">Attachment (optional)</span>
            <div className="msg-compose-upload-row">
              <input
                ref={attachmentInputRef}
                id="msg-compose-attachment"
                type="file"
                className="msg-compose-file-input"
                accept={ACCEPTED_ATTACHMENT_TYPES}
                onChange={handleAttachmentSelect}
                disabled={uploadingAttachment || saving || !canWrite}
              />
              <button
                type="button"
                className="msg-compose-upload-btn"
                onClick={() => attachmentInputRef.current?.click()}
                disabled={uploadingAttachment || saving || !canWrite}
              >
                <i className={`fa-solid ${uploadingAttachment ? 'fa-spinner fa-spin' : 'fa-paperclip'}`} />
                {uploadingAttachment ? 'Uploading…' : 'Choose file'}
              </button>
              <span className="msg-compose-upload-hint">PDF, images, or Word — max 10 MB</span>
            </div>
            {(compose.attachments || []).length > 0 && (
              <ul className="msg-compose-attachment-list">
                {(compose.attachments || []).map((file, index) => (
                  <li key={`${file.name}-${index}`} className="msg-compose-attachment-item">
                    <i className="fa-solid fa-file-lines" />
                    <span className="msg-compose-attachment-name" title={file.name}>{file.name}</span>
                    <span className="msg-compose-attachment-size">{formatAttachmentSize(file.size)}</span>
                    <button
                      type="button"
                      className="msg-compose-attachment-remove"
                      onClick={() => removeAttachment(index)}
                      disabled={saving || uploadingAttachment}
                      aria-label={`Remove ${file.name}`}
                    >
                      <i className="fa-solid fa-xmark" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="msg-compose-footer">
            <button
              type="button"
              className="msg-compose-btn msg-compose-btn--ghost"
              onClick={closeCompose}
              disabled={saving || uploadingAttachment}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="msg-compose-btn msg-compose-btn--primary"
              disabled={saving || uploadingAttachment || !canWrite}
            >
              <i className={`fa-solid ${saving ? 'fa-spinner fa-spin' : 'fa-paper-plane'}`} />
              {saving ? 'Sending…' : (compose.replyToName ? 'Send Reply' : 'Send')}
            </button>
          </div>
          </form>
        </div>
      ) : isThreadView ? (
        <div className="msg-chat-panel">
          <div className="msg-chat-header">
            <button type="button" className="msg-chat-back-btn" onClick={closeThreadView}>
              <i className="fa-solid fa-arrow-left" /> Back
            </button>
            <div className="msg-chat-header-info">
              <div className="msg-chat-header-title">{threadRoot?.subject || 'Conversation'}</div>
              <div className="msg-chat-header-sub">
                {threadRoot?.fromName || '—'}
                {threadRoot?.toName || formatRoleLabels(threadRoot?.toRoles)
                  ? ` → ${threadRoot?.toName || formatRoleLabels(threadRoot?.toRoles)}`
                  : ''}
              </div>
            </div>
          </div>
          <div className="msg-chat-timeline" ref={chatScrollRef}>
            {threadLoading ? (
              <div className="msg-chat-empty">
                <i className="fa-solid fa-spinner fa-spin" />
                <p>Loading conversation…</p>
              </div>
            ) : !chatMessages.length ? (
              <div className="msg-chat-empty">
                <i className="fa-solid fa-comments" />
                <p>No messages in this conversation.</p>
              </div>
            ) : (
              chatMessages.map((msg) => (
                <ChatBubble
                  key={msg.id || msg._id}
                  message={msg}
                  isOwn={isOutgoingMessage(msg, user)}
                  canWrite={canWrite}
                  viewer={user}
                  onReply={handleReply}
                  onDelete={handleDelete}
                />
              ))
            )}
          </div>
          {canWrite ? (
            <div className="msg-chat-composer">
              {compose.replyToName ? (
                <div className="msg-chat-reply-banner">
                  <span><i className="fa-solid fa-reply" /> Replying to {compose.replyToName}</span>
                  <button type="button" onClick={clearChatReply} aria-label="Cancel reply">
                    <i className="fa-solid fa-xmark" />
                  </button>
                </div>
              ) : null}
              <div className="msg-chat-composer-row">
                <textarea
                  className="msg-chat-input"
                  rows={1}
                  placeholder={compose.replyToName ? 'Type a reply…' : 'Type a message…'}
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleChatSend();
                    }
                  }}
                  disabled={saving || threadLoading}
                />
                <button
                  type="button"
                  className="msg-chat-send-btn"
                  onClick={handleChatSend}
                  disabled={
                    saving
                    || threadLoading
                    || !chatInput.trim()
                    || (
                      !compose.replyToName
                      && !(compose.toRoles || []).length
                      && !(compose.toUserIds || []).length
                    )
                  }
                  aria-label="Send message"
                >
                  <i className={`fa-solid ${saving ? 'fa-spinner fa-spin' : 'fa-paper-plane'}`} />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      ) : loading ? (
        <div className="card" style={{ padding: 20 }}>Loading messages…</div>
      ) : (
        <div className="card">
          <Table
            columns={tableColumns}
            rows={tableRows}
            empty="No messages yet. Compose a new message to get started."
          />
        </div>
      )}

      {!isThreadView ? viewModal : null}
    </div>
  );
}
