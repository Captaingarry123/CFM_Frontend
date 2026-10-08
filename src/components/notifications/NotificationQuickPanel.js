import React, { useCallback, useEffect, useRef, useState } from 'react';
import { listNotifications, markNotificationRead } from '../../services/notificationsApi';
import { mergeNotificationRecord, subscribeToNotificationUpdates } from '../../services/socket';
import './NotificationQuickPanel.css';

function formatWhen(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString(undefined, { dateStyle: 'short', timeStyle: 'short' });
}

export default function NotificationQuickPanel({ open, onClose, anchorRef }) {
  const panelRef = useRef(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await listNotifications({ limit: 20, sort: '-createdAt' });
      const list = Array.isArray(data?.items)
        ? data.items
        : Array.isArray(data?.notifications)
          ? data.notifications
          : Array.isArray(data)
            ? data
            : [];
      setItems(list);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    load();
    const unsub = subscribeToNotificationUpdates((payload) => {
      const rec = payload?.notification || payload?.record || payload;
      if (rec && (rec.notificationId || rec.id || rec._id)) {
        setItems((prev) => mergeNotificationRecord(prev, rec));
      } else if (payload?.action === 'reconcile') {
        load();
      }
    });
    return unsub;
  }, [open, load]);

  useEffect(() => {
    if (!open) return undefined;
    const onDoc = (e) => {
      const t = e.target;
      if (panelRef.current?.contains(t)) return;
      if (anchorRef?.current?.contains(t)) return;
      onClose?.();
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open, onClose, anchorRef]);

  const handleMarkRead = async (row) => {
    const id = row?.notificationId || row?.id || row?._id;
    if (!id || row?.readAt) return;
    try {
      await markNotificationRead(id);
      setItems((prev) =>
        prev.map((n) => {
          const nid = n?.notificationId || n?.id || n?._id;
          return String(nid) === String(id) ? { ...n, readAt: new Date().toISOString() } : n;
        })
      );
    } catch {
      /* ignore */
    }
  };

  if (!open) return null;

  return (
    <div className="notif-quick-panel" ref={panelRef} role="dialog" aria-label="Recent notifications">
      <div className="notif-quick-head">
        <strong>Updates</strong>
        <button type="button" className="notif-quick-close" onClick={onClose} aria-label="Close">
          ×
        </button>
      </div>
      <div className="notif-quick-body">
        {loading && items.length === 0 ? (
          <p className="notif-quick-empty">Loading…</p>
        ) : items.length === 0 ? (
          <p className="notif-quick-empty">No new updates.</p>
        ) : (
          <ul className="notif-quick-list">
            {items.map((row) => {
              const id = row?.notificationId || row?.id || row?._id || row?.title;
              const unread = !row?.readAt;
              return (
                <li key={String(id)}>
                  <button
                    type="button"
                    className={`notif-quick-item${unread ? ' is-unread' : ''}`}
                    onClick={() => handleMarkRead(row)}
                  >
                    <span className="notif-quick-title">{row?.title || 'Notification'}</span>
                    {row?.body || row?.message ? (
                      <span className="notif-quick-body-text">{row.body || row.message}</span>
                    ) : null}
                    <span className="notif-quick-meta">
                      {row?.severity ? `${row.severity} · ` : ''}
                      {formatWhen(row?.createdAt || row?.sentAt)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
