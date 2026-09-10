/**
 * F05 — Shared Communications & Inbox screen
 *
 * Used by: Crewing Coordinator, Crewing Manager, Crew Superintendent
 * GET/POST /api/messages — same Message records across portals
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import ScreenTabs from '../shared/ScreenTabs';
import useLiveSocketRefresh from '../../hooks/useLiveSocketRefresh';
import { MESSAGE_REFRESH_EVENTS } from '../../services/socket';
import {
  loadMessages,
  sendMessage,
  uploadMessageAttachment,
  readMessage,
  formatMessageDate,
  formatAttachmentSize,
  priorityTone,
  priorityLabel,
  categoryLabel,
  statusTone,
  statusLabel,
  RECIPIENT_ROLE_OPTIONS,
} from '../../services/messagesWiring';
import './CommunicationsInboxScreen.css';

const PRESET_SECTIONS = {
  coordinator: [
    { id: 'inbox', label: 'Inbox', query: { section: 'inbox' } },
    { id: 'pending', label: 'Pending', query: { status: 'pending' } },
    { id: 'compose', label: 'Compose', compose: true },
    { id: 'history', label: 'History', query: { status: 'completed', includeHistory: true } },
  ],
  manager: [
    { id: 'notices', label: 'Notices & Circulars', query: { section: 'notices' } },
    { id: 'directives', label: 'Directives', query: { section: 'directives' } },
    { id: 'messages', label: 'Messages', query: { section: 'messages' } },
    { id: 'templates', label: 'Templates', query: { section: 'templates' } },
    { id: 'compose', label: 'New Notice', compose: true, defaultCategory: 'notice' },
  ],
  superintendent: [
    { id: 'inbox', label: 'Inbox', query: { section: 'inbox' } },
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
    <div className="tw" style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--text, inherit)' }}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col} style={{ color: 'var(--text2, inherit)', background: 'transparent' }}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {!rows.length ? (
            <tr>
              <td colSpan={columns.length} style={{ textAlign: 'center', padding: 16, color: 'var(--text2, inherit)' }}>
                {empty}
              </td>
            </tr>
          ) : rows.map((row) => (
            <tr key={row.key}>{row.cells.map((cell, i) => <td key={i} style={{ color: 'var(--text, inherit)' }}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const ACCEPTED_ATTACHMENT_TYPES = '.pdf,.jpg,.jpeg,.png,.gif,.webp,.doc,.docx';

const emptyCompose = {
  subject: '',
  body: '',
  category: 'message',
  priority: 'normal',
  toRoles: [],
  attachments: [],
};

export default function CommunicationsInboxScreen({
  preset = 'coordinator',
  embedded = false,
  canWrite = true,
  title = 'Communications & Inbox',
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
  const [compose, setCompose] = useState(emptyCompose);
  const [saving, setSaving] = useState(false);
  const [uploadingAttachment, setUploadingAttachment] = useState(false);
  const [search, setSearch] = useState('');
  const attachmentInputRef = useRef(null);

  const activeSection = useMemo(
    () => tabSections.find((s) => s.id === section) || tabSections[0],
    [tabSections, section]
  );

  const isCompose = showCompose;

  const refresh = useCallback(async () => {
    if (isCompose) {
      setLoading(false);
      return;
    }
    setLoading(true);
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
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Failed to load messages');
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [activeSection, isCompose, search]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useLiveSocketRefresh(refresh, MESSAGE_REFRESH_EVENTS);

  const openCompose = useCallback(() => {
    setShowCompose(true);
    setCompose({
      ...emptyCompose,
      category: composeConfig?.defaultCategory || 'message',
    });
  }, [composeConfig?.defaultCategory]);

  const closeCompose = useCallback(() => {
    setShowCompose(false);
  }, []);

  const handleView = useCallback(async (row) => {
    setSelected(row);
    if (row?.unread && row?.id) {
      try {
        await readMessage(row.id);
        refresh();
      } catch (err) {
        console.warn('[Messages] mark read failed', err);
      }
    }
  }, [refresh]);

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
    if (!compose.toRoles?.length) {
      toast.error('Select at least one recipient role');
      return;
    }
    setSaving(true);
    try {
      const payload = {
        subject: compose.subject.trim(),
        body: compose.body.trim(),
        category: compose.category || 'message',
        priority: compose.priority || 'normal',
        toRoles: compose.toRoles,
      };
      if (compose.attachments?.length) {
        payload.attachments = compose.attachments;
      }
      const saved = await sendMessage(payload);
      toast.success(saved?.duplicate ? 'Message already saved' : 'Message sent');
      setCompose({
        ...emptyCompose,
        category: activeSection?.defaultCategory || 'message',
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

  const tableRows = useMemo(() => (rows || []).map((row) => {
    const id = row.id || row._id;
    const cells = preset === 'manager'
      ? [
          String(id).slice(-6).toUpperCase(),
          row.subject || '—',
          categoryLabel(row.category),
          row.toName || (row.toRoles || []).join(', ') || '—',
          formatMessageDate(row.sentAt || row.createdAt),
          <Badge key="pr" tone={priorityTone(row.priority)}>{priorityLabel(row.priority)}</Badge>,
          <Badge key="st" tone={statusTone(row)}>{statusLabel(row)}</Badge>,
          <Btn key="act" onClick={() => handleView(row)}><i className="fa-solid fa-eye" /> View</Btn>,
        ]
      : preset === 'masterRequests'
        ? [
            row.fromName || '—',
            row.subject || '—',
            formatMessageDate(row.sentAt || row.createdAt),
            <Badge key="pr" tone={priorityTone(row.priority)}>{priorityLabel(row.priority)}</Badge>,
            <Badge key="st" tone={statusTone(row)}>{statusLabel(row)}</Badge>,
            <Btn key="act" onClick={() => handleView(row)}><i className="fa-solid fa-eye" /> View</Btn>,
          ]
        : [
            row.fromName || '—',
            row.toName || (row.toRoles || []).join(', ') || '—',
            row.subject || '—',
            formatMessageDate(row.sentAt || row.createdAt),
            categoryLabel(row.category),
            <Badge key="pr" tone={priorityTone(row.priority)}>{priorityLabel(row.priority)}</Badge>,
            <Badge key="st" tone={statusTone(row)}>{statusLabel(row)}</Badge>,
            <Btn key="act" onClick={() => handleView(row)}><i className="fa-solid fa-eye" /> View</Btn>,
          ];
    return { key: id, cells };
  }), [rows, preset, handleView]);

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
        }}
        actions={(
          <>
            {!isCompose && (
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
            <h3 className="msg-compose-title">Compose Message</h3>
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
          <div className="msg-compose-grid msg-compose-grid--2">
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
              {saving ? 'Sending…' : 'Send'}
            </button>
          </div>
          </form>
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

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: 16,
          }}
          onClick={() => setSelected(null)}
        >
          <div
            className="card"
            style={{ maxWidth: 560, width: '100%', padding: 20, maxHeight: '85vh', overflow: 'auto' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginBottom: 12 }}>
              <h3 style={{ margin: 0 }}>{selected.subject}</h3>
              <button type="button" className="tbtn" onClick={() => setSelected(null)} aria-label="Close">
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text2, #64748b)', margin: '0 0 12px' }}>
              From {selected.fromName || '—'} → {selected.toName || (selected.toRoles || []).join(', ') || '—'}
              {' · '}{formatMessageDate(selected.sentAt || selected.createdAt)}
            </p>
            <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.5 }}>{selected.body}</div>
            {selected.attachments?.length ? (
              <div style={{ marginTop: 12, fontSize: 13 }}>
                <strong>Attachments:</strong>
                <ul style={{ margin: '8px 0 0', paddingLeft: 18 }}>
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
          </div>
        </div>
      )}
    </div>
  );
}
