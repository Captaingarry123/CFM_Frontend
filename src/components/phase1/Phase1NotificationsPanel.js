import React, { useCallback, useEffect, useState } from 'react';
import {
  escalateNotification,
  fetchNotificationsList,
  markAllNotificationsRead,
  markNotificationRead
} from '../../services/crewingPhase1Api';

const PRIORITY_CLASS = {
  urgent: 'b-red',
  high: 'b-gold',
  medium: 'b-blue',
  low: 'b-gray'
};

const formatWhen = (value) => {
  if (!value) return '—';
  try {
    const d = new Date(value);
    return d.toLocaleString();
  } catch {
    return '—';
  }
};

/**
 * Live notifications inbox + optional escalate form (ESCALATES_TO chain).
 * mode: 'inbox' | 'escalation'
 */
const Phase1NotificationsPanel = ({
  title = 'Notifications (Live)',
  subtitle = 'Bell feed from approvals, crew changes, certificates, and escalations.',
  mode = 'inbox',
  canEscalate = true,
  compact = false,
  onUnreadChange,
}) => {
  const [rows, setRows] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState('');
  const [form, setForm] = useState({ title: '', body: '', severity: 'high' });

  const typeFilter = mode === 'escalation' ? 'escalation' : undefined;

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const res = await fetchNotificationsList({
        page: 1,
        limit: compact ? 20 : 50,
        type: typeFilter
      });
      const list = res?.notifications || res?.data || [];
      setRows(list);
      const unread =
        typeFilter
          ? list.filter((n) => !n.isRead).length
          : res?.unreadCount ?? list.filter((n) => !n.isRead).length;
      setUnreadCount(unread);
      if (typeof onUnreadChange === 'function') onUnreadChange(unread);
    } catch (err) {
      setError(err?.response?.data?.error || err?.response?.data?.message || err.message || 'Failed to load');
      setRows([]);
      if (typeof onUnreadChange === 'function') onUnreadChange(0);
    } finally {
      setLoading(false);
    }
  }, [compact, typeFilter]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    load();
  }, [load]);

  const handleMarkRead = async (id) => {
    try {
      setBusyId(id);
      await markNotificationRead(id);
      await load();
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Mark read failed');
    } finally {
      setBusyId('');
    }
  };

  const handleMarkAll = async () => {
    try {
      setBusyId('all');
      await markAllNotificationsRead();
      await load();
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Mark all failed');
    } finally {
      setBusyId('');
    }
  };

  const handleEscalate = async (event) => {
    event.preventDefault();
    if (!form.title.trim()) {
      setError('Escalation title is required');
      return;
    }
    try {
      setBusyId('escalate');
      setError('');
      await escalateNotification({
        title: form.title.trim(),
        body: form.body.trim(),
        severity: form.severity
      });
      setForm({ title: '', body: '', severity: 'high' });
      await load();
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Escalate failed');
    } finally {
      setBusyId('');
    }
  };

  return (
    <div className={`phase1-notifications${compact ? ' compact' : ''}`}>
      <div className="card" style={{ marginBottom: canEscalate ? 16 : 0 }}>
        <div className="ch" style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <h3 style={{ margin: 0 }}>
              <i className="fa-solid fa-bell" style={{ marginRight: 8, color: 'var(--brand)' }} />
              {title}
              {unreadCount > 0 ? (
                <span className="b b-red" style={{ marginLeft: 8 }}>
                  {unreadCount} unread
                </span>
              ) : null}
            </h3>
            {subtitle ? (
              <p style={{ margin: '6px 0 0', fontSize: 12, color: 'var(--text2)' }}>{subtitle}</p>
            ) : null}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="tbtn" onClick={load} disabled={loading}>
              Refresh
            </button>
            <button
              type="button"
              className="tbtn"
              onClick={handleMarkAll}
              disabled={busyId === 'all' || unreadCount === 0}
            >
              Mark all read
            </button>
          </div>
        </div>

        {error ? (
          <div className="info-bar" style={{ marginBottom: 12, borderColor: 'rgba(232,69,69,.4)' }}>
            {error}
          </div>
        ) : null}

        {loading ? (
          <p style={{ fontSize: 13, color: 'var(--text2)' }}>Loading…</p>
        ) : rows.length === 0 ? (
          <p style={{ fontSize: 13, color: 'var(--text2)' }}>
            {mode === 'escalation' ? 'No escalation notifications yet.' : 'No notifications yet.'}
          </p>
        ) : (
          <div className="tw">
            <table className="tbl" style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th>When</th>
                  <th>Type</th>
                  <th>Title</th>
                  {!compact ? <th>Message</th> : null}
                  <th>Priority</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {rows.map((n) => (
                  <tr key={n._id} style={{ opacity: n.isRead ? 0.75 : 1 }}>
                    <td style={{ whiteSpace: 'nowrap', fontSize: 11 }}>{formatWhen(n.createdAt)}</td>
                    <td>
                      <span className="b b-teal">{String(n.type || '').replace(/_/g, ' ')}</span>
                    </td>
                    <td style={{ fontWeight: n.isRead ? 500 : 700 }}>{n.title}</td>
                    {!compact ? (
                      <td style={{ fontSize: 12, maxWidth: 280 }}>
                        {(n.message || '').slice(0, 120)}
                        {(n.message || '').length > 120 ? '…' : ''}
                      </td>
                    ) : null}
                    <td>
                      <span className={`b ${PRIORITY_CLASS[n.priority] || 'b-gray'}`}>
                        {n.priority || 'medium'}
                      </span>
                    </td>
                    <td>
                      {n.isRead ? (
                        <span className="b b-gray">Read</span>
                      ) : (
                        <span className="b b-gold">Unread</span>
                      )}
                    </td>
                    <td>
                      {!n.isRead ? (
                        <button
                          type="button"
                          className="tbtn"
                          disabled={busyId === n._id}
                          onClick={() => handleMarkRead(n._id)}
                        >
                          Mark read
                        </button>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {canEscalate ? (
        <div className="card">
          <div className="ch">
            <h3 style={{ margin: 0 }}>
              <i className="fa-solid fa-arrow-up" style={{ marginRight: 8, color: 'var(--gold)' }} />
              Escalate Up Chain
            </h3>
          </div>
          <p style={{ fontSize: 12, color: 'var(--text2)', marginTop: 0 }}>
            Sends to roles in <code>ESCALATES_TO</code> for your designation — not hard-coded receivers.
          </p>
          <form onSubmit={handleEscalate} style={{ display: 'grid', gap: 10, maxWidth: 560 }}>
            <label style={{ fontSize: 12 }}>
              Title
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                placeholder="e.g. Manning shortage — MV Horizon"
                style={{ display: 'block', width: '100%', marginTop: 4 }}
              />
            </label>
            <label style={{ fontSize: 12 }}>
              Details
              <textarea
                value={form.body}
                onChange={(e) => setForm((p) => ({ ...p, body: e.target.value }))}
                rows={3}
                placeholder="Context for the next role in the chain"
                style={{ display: 'block', width: '100%', marginTop: 4 }}
              />
            </label>
            <label style={{ fontSize: 12 }}>
              Severity
              <select
                value={form.severity}
                onChange={(e) => setForm((p) => ({ ...p, severity: e.target.value }))}
                style={{ display: 'block', marginTop: 4 }}
              >
                <option value="high">High</option>
                <option value="critical">Critical</option>
                <option value="normal">Normal</option>
              </select>
            </label>
            <button type="submit" className="tbtn pri" disabled={busyId === 'escalate'}>
              {busyId === 'escalate' ? 'Sending…' : 'Escalate'}
            </button>
          </form>
        </div>
      ) : null}
    </div>
  );
};

export default Phase1NotificationsPanel;
