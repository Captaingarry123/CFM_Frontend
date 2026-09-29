import React, { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  Clock,
  Copy,
  Eye,
  Loader2,
  Lock,
  Mail,
  RefreshCw,
  Users,
} from 'lucide-react';
import useLiveSocketRefresh from '../../hooks/useLiveSocketRefresh';
import {
  LIVE_EVENTS,
  PRODUCT_PREVIEW_LIVE_DEBOUNCE_MS,
  subscribeToLiveEvents,
} from '../../services/socket';
import {
  emailPreviewAccessPassword,
  fetchPreviewAccessManage,
  formatPreviewCountdown,
  resetPreviewAccessPassword,
} from '../../utils/productPreviewAccess';
import { appConfirm } from '../../utils/appDialog';
import './product-preview-access-panel.css';

const formatDateTime = (value) => {
  if (!value) return '—';
  try {
    return new Date(value).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return '—';
  }
};

const ProductPreviewAccessPanel = ({ mode = 'admin', embedded = false }) => {
  const canManage = mode === 'admin';
  const isOfficer = mode === 'officer';
  const themeClass = isOfficer ? 'pp-access-panel--officer' : 'pp-access-panel--admin';

  const [loading, setLoading] = useState(true);
  const [resetting, setResetting] = useState(false);
  const [emailing, setEmailing] = useState(false);
  const [access, setAccess] = useState(null);
  const [emailHistory, setEmailHistory] = useState([]);
  const [liveViews, setLiveViews] = useState([]);
  const [emailTo, setEmailTo] = useState('');
  const [emailNote, setEmailNote] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const loadData = useCallback(async ({ silent = false } = {}) => {
    try {
      if (!silent) setLoading(true);
      const data = await fetchPreviewAccessManage();
      setAccess(data.access || null);
      setEmailHistory(Array.isArray(data.emailHistory) ? data.emailHistory : []);
      setLiveViews(Array.isArray(data.liveViews) ? data.liveViews : []);
    } catch (error) {
      console.error('Failed to load preview access panel:', error);
      if (!silent) {
        toast.error(error.response?.data?.message || 'Failed to load preview access settings');
      }
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const silentRefresh = useCallback(() => loadData({ silent: true }), [loadData]);
  useLiveSocketRefresh(
    silentRefresh,
    [LIVE_EVENTS.PRODUCT_PREVIEW, LIVE_EVENTS.PRODUCT_PREVIEW_ACCESS],
    PRODUCT_PREVIEW_LIVE_DEBOUNCE_MS
  );

  useEffect(() => {
    const normalizeSession = (session) => ({
      id: session?._id || session?.id,
      sessionId: session?.sessionId,
      rank: session?.rank,
      viewerName: session?.viewerName || 'Guest',
      ipAddress: session?.ipAddress || '',
      startedAt: session?.startedAt,
      lastSeenAt: session?.lastSeenAt,
      active: session?.active !== false,
    });

    return subscribeToLiveEvents([LIVE_EVENTS.PRODUCT_PREVIEW_VIEW], (payload) => {
      if (payload?.action === 'updated' && payload?.session) {
        const next = normalizeSession(payload.session);
        setLiveViews((prev) => {
          const rest = prev.filter((row) => row.sessionId !== next.sessionId);
          return [next, ...rest].sort(
            (a, b) => new Date(b.lastSeenAt || 0) - new Date(a.lastSeenAt || 0)
          );
        });
        return;
      }
      if (payload?.action === 'ended' && payload?.sessionId) {
        setLiveViews((prev) => prev.filter((row) => row.sessionId !== payload.sessionId));
        return;
      }
      silentRefresh();
    });
  }, [silentRefresh]);

  const handleCopyPassword = async () => {
    if (!access?.password) return;
    try {
      await navigator.clipboard.writeText(access.password);
      toast.success('Password copied');
    } catch {
      toast.error('Could not copy password');
    }
  };

  const handleReset = async () => {
    if (
      !(await appConfirm({
        title: 'Reset preview password?',
        message: 'Reset the Product Preview password now?\n\nThe current password will stop working immediately.',
        confirmLabel: 'Reset Password',
        tone: 'danger',
      }))
    ) {
      return;
    }

    try {
      setResetting(true);
      const data = await resetPreviewAccessPassword();
      setAccess(data.access || null);
      setLiveViews(Array.isArray(data.liveViews) ? data.liveViews : []);
      toast.success(data.message || 'Preview password reset');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to reset password');
    } finally {
      setResetting(false);
    }
  };

  const handleEmail = async (event) => {
    event.preventDefault();
    if (!emailTo.trim()) {
      toast.error('Enter a recipient email');
      return;
    }

    try {
      setEmailing(true);
      const data = await emailPreviewAccessPassword({
        to: emailTo.trim(),
        note: emailNote.trim(),
      });
      toast.success(data.message || 'Password emailed');
      setEmailTo('');
      setEmailNote('');
      await loadData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send email');
    } finally {
      setEmailing(false);
    }
  };

  const rootClass = [
    'pp-access-panel',
    themeClass,
    embedded ? 'pp-access-panel--embedded' : '',
  ].filter(Boolean).join(' ');

  if (loading && !access) {
    return (
      <div className={rootClass}>
        <div className="pp-access-panel__access-shell">
          <div className="pp-access-panel__loading">
            <Loader2 className="pp-access-panel__loader" aria-hidden="true" />
            Loading preview access…
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={rootClass}>
      <div className="pp-access-panel__access-shell">
      <div className="pp-access-panel__header">
        <div className="pp-access-panel__heading">
          <div className="pp-access-panel__icon">
            <Lock aria-hidden="true" />
          </div>
          <div>
            <h2 className="pp-access-panel__title">Preview Access Lock</h2>
            <p className="pp-access-panel__subtitle">
              Password resets automatically every 24 hours. PDF preview opens only with the current password.
            </p>
          </div>
        </div>
        {canManage ? (
          <button
            type="button"
            onClick={handleReset}
            disabled={resetting}
            className="pp-access-panel__reset-btn"
          >
            {resetting ? <Loader2 className="pp-access-panel__spin" aria-hidden="true" /> : <RefreshCw aria-hidden="true" />}
            Reset Password
          </button>
        ) : (
          <span className="pp-access-panel__view-only">View only</span>
        )}
      </div>

      <div className={`pp-access-panel__grid${canManage ? '' : ' pp-access-panel__grid--officer'}`}>
        <div className="pp-access-panel__password-card">
          <p className="pp-access-panel__label">Current Password</p>
          <div className="pp-access-panel__password-row">
            <p className="pp-access-panel__password-value">
              {showPassword ? access?.password || '—' : '••••••••'}
            </p>
            <div className="pp-access-panel__password-actions">
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="pp-access-panel__icon-btn"
                title={showPassword ? 'Hide password' : 'Show password'}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <Eye aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleCopyPassword}
                className="pp-access-panel__icon-btn"
                title="Copy password"
                aria-label="Copy password"
              >
                <Copy aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="pp-access-panel__meta">
            <p className="pp-access-panel__meta-row">
              <Clock aria-hidden="true" />
              Resets in {formatPreviewCountdown(access?.msUntilReset || 0)}
            </p>
            <p>Expires: {formatDateTime(access?.expiresAt)}</p>
            <p>
              Last reset: {formatDateTime(access?.lastResetAt)}
              {access?.lastResetByName ? ` · ${access.lastResetByName}` : ''}
            </p>
          </div>
        </div>

        {canManage ? (
          <div className="pp-access-panel__email-card">
            <p className="pp-access-panel__card-title">Email Password</p>
            <p className="pp-access-panel__card-desc">
              Send the current 24-hour preview password to a contact.
            </p>
            <form onSubmit={handleEmail} className="pp-access-panel__email-form">
              <input
                type="email"
                value={emailTo}
                onChange={(event) => setEmailTo(event.target.value)}
                placeholder="Recipient email"
                className="pp-access-panel__input"
              />
              <input
                type="text"
                value={emailNote}
                onChange={(event) => setEmailNote(event.target.value)}
                placeholder="Optional note"
                className="pp-access-panel__input"
              />
              <button type="submit" disabled={emailing} className="pp-access-panel__primary-btn">
                {emailing ? <Loader2 className="pp-access-panel__spin" aria-hidden="true" /> : <Mail aria-hidden="true" />}
                Send Password
              </button>
            </form>
          </div>
        ) : (
          <div className="pp-access-panel__history-card">
            <div className="pp-access-panel__history-head">
              <div className="pp-access-panel__history-title">
                <Mail className="pp-access-panel__history-icon" aria-hidden="true" />
                <div>
                  <p className="pp-access-panel__card-title">Recently Sent</p>
                  <p className="pp-access-panel__card-desc">Password emails sent by admin in the last 24 hours.</p>
                </div>
              </div>
              <span className="pp-access-panel__history-count">{emailHistory.length}</span>
            </div>
            {emailHistory.length === 0 ? (
              <div className="pp-access-panel__history-empty">
                <Mail className="pp-access-panel__history-empty-icon" aria-hidden="true" />
                <p>No password emails sent yet.</p>
              </div>
            ) : (
              <ul className="pp-access-panel__history-list">
                {emailHistory.map((row, index) => (
                  <li key={`${row.to}-${row.sentAt}-${index}`} className="pp-access-panel__history-item">
                    <div className="pp-access-panel__history-item-main">
                      <span className="pp-access-panel__history-recipient">{row.to || '—'}</span>
                      <span className="pp-access-panel__history-time">{formatDateTime(row.sentAt)}</span>
                    </div>
                    <p className="pp-access-panel__history-meta">
                      Sent by {row.sentByName || 'Admin'}
                      {row.note ? ` · ${row.note}` : ''}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
      </div>

      <div className="pp-access-panel__live-card">
        <div className="pp-access-panel__live-head">
          <div className="pp-access-panel__live-title">
            <Users className="pp-access-panel__live-icon" aria-hidden="true" />
            <h3>Live Preview Activity</h3>
          </div>
          <span className="pp-access-panel__live-badge">{liveViews.length} live</span>
        </div>
        {liveViews.length === 0 ? (
          <div className="pp-access-panel__live-empty">
            <Users className="pp-access-panel__live-empty-icon" aria-hidden="true" />
            <p>No one is previewing a PDF right now.</p>
          </div>
        ) : (
          <div className="pp-access-panel__table-wrap">
            <table className="pp-access-panel__table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Viewer</th>
                  <th>Started</th>
                  <th>Last Active</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {liveViews.map((row) => (
                  <tr key={row.sessionId || row.id}>
                    <td className="pp-access-panel__cell-strong">{row.rank}</td>
                    <td>{row.viewerName || 'Guest'}</td>
                    <td className="pp-access-panel__cell-muted">{formatDateTime(row.startedAt)}</td>
                    <td className="pp-access-panel__cell-muted">{formatDateTime(row.lastSeenAt)}</td>
                    <td>
                      <span className="pp-access-panel__live-pill">Live</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductPreviewAccessPanel;
