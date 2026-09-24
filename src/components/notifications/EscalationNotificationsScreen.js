/**
 * F15 — shared Notifications / Escalation Hub.
 * Lists and actions come from GET/POST /api/notifications. The server
 * chooses the recipient from ESCALATES_TO.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import {
  acknowledgeNotification,
  createEscalation,
  listNotifications,
  markNotificationRead,
} from '../../services/notificationsApi';
import {
  mergeNotificationRecord,
  subscribeToNotificationUpdates,
} from '../../services/socket';
import './EscalationNotificationsScreen.css';

const SEVERITIES = ['low', 'medium', 'high', 'urgent'];
const ENTITY_TYPES = [
  ['crew', 'Crew'],
  ['vessel', 'Vessel'],
  ['assignment', 'Assignment'],
  ['crew_change', 'Crew change'],
  ['approval', 'Approval'],
  ['task', 'Task'],
  ['escalation', 'Escalation'],
];

const ROLE_LABELS = {
  crewing_coordinator: 'Crewing Coordinator',
  crewing_officer: 'Crewing Officer',
  senior_crewing_officer: 'Senior Crewing Officer',
  crewing_superintendent: 'Crew Superintendent',
  crewing_manager: 'Crewing Manager',
  fleet_director: 'Fleet Director',
  md_director: 'MD Director',
  hr_director: 'HR Director',
  dpa: 'DPA',
  master: 'Master',
};

function roleLabel(value) {
  if (!value) return '—';
  return ROLE_LABELS[value] || String(value).replace(/_/g, ' ');
}

function entityLabel(value) {
  const found = ENTITY_TYPES.find(([id]) => id === value);
  return found ? found[1] : (value ? String(value).replace(/_/g, ' ') : '—');
}

function newKey() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return `ntf-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function useNotificationUnread() {
  const [count, setCount] = useState(null);
  const refresh = useCallback(() => {
    listNotifications({ limit: 1 })
      .then((res) => setCount(Number(res.unreadCount) || 0))
      .catch(() => {});
  }, []);
  useEffect(() => {
    refresh();
    return subscribeToNotificationUpdates(() => refresh());
  }, [refresh]);
  return count;
}

export default function EscalationNotificationsScreen({
  title = 'Notifications',
  subtitle = 'Shared notification and escalation records.',
  canCreate = false,
  direction = '',
  initialTab = 'all',
}) {
  const [tab, setTab] = useState(initialTab);
  const [rows, setRows] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ title: '', body: '', severity: 'medium', entityType: 'crew', entityId: '' });
  const idempotencyKey = useRef(newKey());

  const params = useMemo(() => {
    const next = { page, limit: 20 };
    if (direction) next.direction = direction;
    if (query.trim()) next.q = query.trim();
    if (tab === 'pending') next.status = 'pending';
    if (tab === 'history') {
      next.status = 'completed';
      next.includeHistory = true;
    }
    if (tab === 'incoming') next.direction = 'incoming';
    if (tab === 'outgoing') next.direction = 'outgoing';
    return next;
  }, [direction, page, query, tab]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await listNotifications(params);
      setRows(Array.isArray(res.data) ? res.data : []);
      setUnreadCount(Number(res.unreadCount) || 0);
      setPages(res.pagination?.pages || 1);
    } catch (error) {
      toast.error(error?.response?.data?.error || error?.response?.data?.message || 'Could not load notifications');
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => { load(); }, [load]);

  useEffect(() => subscribeToNotificationUpdates((payload) => {
    if (payload?.action === 'reconcile' || !payload?.record) {
      load();
      return;
    }
    setRows((current) => mergeNotificationRecord(current, payload.record));
    if (payload.record.isRead === false) {
      setUnreadCount((n) => n + (payload.event === 'notification:created' ? 1 : 0));
    }
    load();
  }), [load]);

  const onCreate = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const res = await createEscalation({
        title: form.title.trim(),
        body: form.body.trim(),
        severity: form.severity,
        entityType: form.entityType,
        entityId: form.entityId.trim() || undefined,
        channel: 'escalation',
        idempotencyKey: idempotencyKey.current,
      });
      toast.success(res.duplicate ? 'Escalation already saved' : 'Escalation created');
      idempotencyKey.current = newKey();
      setForm({ title: '', body: '', severity: 'medium', entityType: 'crew', entityId: '' });
      setCreating(false);
      setTab('all');
      if (res.data?.notificationId) setQuery(res.data.notificationId);
      await load();
    } catch (error) {
      toast.error(error?.response?.data?.error || error?.response?.data?.message || 'Could not create escalation');
    } finally {
      setSaving(false);
    }
  };

  const onRead = async (row) => {
    const id = row.notificationId || row.id;
    try {
      const res = await markNotificationRead(id);
      setRows((current) => mergeNotificationRecord(current, res.data));
      setUnreadCount((n) => Math.max(0, n - (row.isRead ? 0 : 1)));
      toast.success('Marked as read');
    } catch (error) {
      toast.error(error?.response?.data?.error || error?.response?.data?.message || 'Could not mark as read');
    }
  };

  const onAck = async (row) => {
    const id = row.notificationId || row.id;
    try {
      const res = await acknowledgeNotification(id);
      setRows((current) => mergeNotificationRecord(current, res.data));
      toast.success('Acknowledged');
    } catch (error) {
      toast.error(error?.response?.data?.error || error?.response?.data?.message || 'Could not acknowledge');
    }
  };

  const tabs = [
    ['all', 'All Notifications'],
    ['incoming', 'Incoming'],
    ['outgoing', 'Outgoing'],
    ['pending', 'Pending'],
    ['history', 'Communication Log'],
  ];

  const statusOf = (row) => row.status || (row.isRead ? 'read' : 'unread');

  return (
    <div className="screen active f15-screen">
      <div className="sh">
        <div>
          <h2>{title}</h2>
          <div className="sub">
            {subtitle}
            <span className="f15-unread">Unread {unreadCount}</span>
          </div>
        </div>
        {canCreate && (
          <div className="sh-actions">
            <button type="button" className="tbtn pri" onClick={() => setCreating((v) => !v)}>
              {creating ? 'Close' : 'New Escalation'}
            </button>
          </div>
        )}
      </div>

      <div className="f15-toolbar">
        <div className="f15-tabs">
          {tabs.map(([id, label]) => (
            <button key={id} type="button" className={`tbtn ${tab === id ? 'pri' : ''}`} onClick={() => { setTab(id); setPage(1); }}>
              {label}
            </button>
          ))}
        </div>
        <input
          className="f15-search"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setPage(1); }}
          placeholder="Search id, title, entity, severity"
        />
      </div>

      {creating && (
        <form onSubmit={onCreate} className="f15-card">
          <h3>Create Escalation</h3>
          <p className="f15-hint">The next recipient is chosen by the escalation path. This form does not pick a person.</p>
          <div className="f15-grid">
            <div className="f15-field">
              <label htmlFor="f15-title">Title<span className="f15-req">*</span></label>
              <input id="f15-title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Short subject" />
            </div>
            <div className="f15-field">
              <label htmlFor="f15-severity">Severity</label>
              <select id="f15-severity" value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value })}>
                {SEVERITIES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="f15-field">
              <label htmlFor="f15-entity-type">Entity type</label>
              <select id="f15-entity-type" value={form.entityType} onChange={(e) => setForm({ ...form, entityType: e.target.value })}>
                {ENTITY_TYPES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </div>
            <div className="f15-field">
              <label htmlFor="f15-entity-id">Entity id</label>
              <input id="f15-entity-id" value={form.entityId} onChange={(e) => setForm({ ...form, entityId: e.target.value })} placeholder="Optional record id" />
            </div>
            <div className="f15-field f15-field-wide">
              <label htmlFor="f15-body">Body</label>
              <textarea id="f15-body" value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} rows={3} placeholder="What needs attention" />
            </div>
          </div>
          <div className="f15-actions">
            <button type="button" className="tbtn" onClick={() => setCreating(false)}>Cancel</button>
            <button type="submit" className="tbtn pri" disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
          </div>
        </form>
      )}

      <div className="f15-table-wrap">
        {loading ? <div className="f15-loading">Loading notifications…</div> : (
          <table>
            <thead>
              <tr>
                <th>ID</th><th>Title</th><th>Severity</th><th>From</th><th>To</th>
                <th>Delivery</th><th>Read</th><th>Entity</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 && (
                <tr><td className="f15-empty" colSpan={9}>No notifications in this view.</td></tr>
              )}
              {rows.map((row) => {
                const status = statusOf(row);
                const severity = row.severity || row.priority || '';
                return (
                  <tr key={row.notificationId || row.id}>
                    <td className="f15-id">{row.notificationId}</td>
                    <td className="f15-title">{row.title}</td>
                    <td><span className={`f15-pill ${severity}`}>{severity || '—'}</span></td>
                    <td>{row.createdByName || roleLabel(row.sourceRole)}</td>
                    <td>{roleLabel(row.escalatesToRole || row.targetRole)}</td>
                    <td><span className={`f15-pill ${row.deliveryStatus || ''}`}>{row.deliveryStatus || '—'}</span></td>
                    <td><span className={`f15-pill ${status}`}>{status}</span></td>
                    <td>{entityLabel(row.entityType)}</td>
                    <td className="f15-row-actions">
                      {!row.isRead && (
                        <button type="button" className="tbtn" onClick={() => onRead(row)}>Mark as Read</button>
                      )}
                      {row.isRead && !row.acknowledgedAt && (
                        <button type="button" className="tbtn" onClick={() => onAck(row)}>Acknowledge</button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
      <div className="f15-pager">
        <button type="button" className="tbtn" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Previous</button>
        <span>Page {page} of {pages}</span>
        <button type="button" className="tbtn" disabled={page >= pages} onClick={() => setPage((p) => p + 1)}>Next</button>
      </div>
    </div>
  );
}
