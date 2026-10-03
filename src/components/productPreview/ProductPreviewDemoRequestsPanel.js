import React, { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Calendar, Eye, Loader2, Mail, Trash2 } from 'lucide-react';
import useLiveSocketRefresh from '../../hooks/useLiveSocketRefresh';
import {
  getSocket,
  LIVE_EVENTS,
  PRODUCT_PREVIEW_LIVE_DEBOUNCE_MS,
  subscribeToLiveEvents,
} from '../../services/socket';
import {
  deletePreviewDemoRequest,
  fetchPreviewDemoRequests,
  updatePreviewDemoRequest,
} from '../../utils/productPreviewAccess';
import { appConfirm } from '../../utils/appDialog';
import DemoComposeEmailModal from './DemoComposeEmailModal';
import DemoRequestViewModal from './DemoRequestViewModal';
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

const STATUS_LABELS = {
  pending: 'Pending',
  contacted: 'Contacted',
  scheduled: 'Scheduled',
  declined: 'Declined',
};

export default function ProductPreviewDemoRequestsPanel({ embedded = false }) {
  const [loading, setLoading] = useState(true);
  const [demoRequests, setDemoRequests] = useState([]);
  const [viewRequest, setViewRequest] = useState(null);
  const [composeRequest, setComposeRequest] = useState(null);
  const [deletingId, setDeletingId] = useState('');
  const [updatingStatusId, setUpdatingStatusId] = useState('');

  const pendingCount = demoRequests.filter((row) => row.status === 'pending').length;

  const patchRequestInList = useCallback((next) => {
    if (!next?.id) return;
    setDemoRequests((prev) => {
      const index = prev.findIndex((row) => row.id === next.id);
      if (index === -1) return [next, ...prev];
      const copy = [...prev];
      copy[index] = { ...copy[index], ...next };
      return copy;
    });
    setViewRequest((current) => (current?.id === next.id ? { ...current, ...next } : current));
  }, []);

  const removeRequestFromList = useCallback((requestId) => {
    if (!requestId) return;
    setDemoRequests((prev) => prev.filter((row) => row.id !== requestId));
    setViewRequest((current) => (current?.id === requestId ? null : current));
  }, []);

  const loadData = useCallback(async ({ silent = false } = {}) => {
    try {
      if (!silent) setLoading(true);
      const data = await fetchPreviewDemoRequests();
      setDemoRequests(Array.isArray(data.requests) ? data.requests : []);
    } catch (error) {
      console.error('Failed to load demo requests:', error);
      if (!silent) {
        toast.error(error.response?.data?.message || 'Failed to load demo requests');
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
    [LIVE_EVENTS.PRODUCT_PREVIEW_DEMO_REQUEST],
    PRODUCT_PREVIEW_LIVE_DEBOUNCE_MS
  );

  useEffect(() => {
    const normalizeRequest = (payload) => payload?.request || payload;

    const unsubscribe = subscribeToLiveEvents([LIVE_EVENTS.PRODUCT_PREVIEW_DEMO_REQUEST], (payload) => {
      if (payload?.action === 'deleted') {
        const requestId = String(payload.requestId || payload.request?.id || '').trim();
        if (requestId) removeRequestFromList(requestId);
        return;
      }
      if (payload?.action === 'created' || payload?.action === 'updated') {
        patchRequestInList(normalizeRequest(payload));
      }
    });

    const socket = getSocket();
    const onConnect = () => silentRefresh();
    socket?.on?.('connect', onConnect);

    return () => {
      unsubscribe?.();
      socket?.off?.('connect', onConnect);
    };
  }, [patchRequestInList, removeRequestFromList, silentRefresh]);

  const handleSetStatus = async (row, nextStatus) => {
    if (!row?.id || row.status === nextStatus) return;

    try {
      setUpdatingStatusId(row.id);
      const data = await updatePreviewDemoRequest(row.id, { status: nextStatus });
      if (data?.request) {
        patchRequestInList(data.request);
      }
      toast.success(`Marked as ${STATUS_LABELS[nextStatus] || nextStatus}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update status');
    } finally {
      setUpdatingStatusId('');
    }
  };

  const handleOpenCompose = (row) => {
    if (!row?.workEmail) {
      toast.error('No work email on this request');
      return;
    }
    setComposeRequest(row);
  };

  const handleDelete = async (row) => {
    if (!row?.id) return;

    const confirmed = await appConfirm({
      title: 'Delete demo request?',
      message: `Remove the demo request from ${row.fullName} (${row.workEmail})? This cannot be undone.`,
      confirmLabel: 'Delete',
      tone: 'danger',
    });
    if (!confirmed) return;

    try {
      setDeletingId(row.id);
      const data = await deletePreviewDemoRequest(row.id);
      removeRequestFromList(data.requestId || row.id);
      toast.success(data.message || 'Demo request deleted');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete demo request');
    } finally {
      setDeletingId('');
    }
  };

  const rootClass = [
    'pp-access-panel',
    'pp-access-panel--admin',
    embedded ? 'pp-access-panel--embedded' : '',
  ].filter(Boolean).join(' ');

  if (loading && demoRequests.length === 0) {
    return (
      <div className={rootClass}>
        <div className="pp-access-panel__access-shell">
          <div className="pp-access-panel__loading">
            <Loader2 className="pp-access-panel__loader" aria-hidden="true" />
            Loading demo requests…
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={rootClass}>
      <DemoComposeEmailModal
        open={Boolean(composeRequest)}
        request={composeRequest}
        onClose={() => setComposeRequest(null)}
        onSent={(updated) => {
          patchRequestInList(updated);
          setViewRequest((current) => (current?.id === updated?.id ? { ...current, ...updated } : current));
        }}
      />
      <DemoRequestViewModal
        open={Boolean(viewRequest)}
        request={viewRequest}
        onClose={() => setViewRequest(null)}
        onComposeEmail={handleOpenCompose}
        onSetStatus={handleSetStatus}
        updatingStatus={Boolean(viewRequest && updatingStatusId === viewRequest.id)}
      />
      <div className="pp-access-panel__access-shell">
        <div className="pp-access-panel__header">
          <div className="pp-access-panel__heading">
            <div className="pp-access-panel__icon">
              <Calendar aria-hidden="true" />
            </div>
            <div>
              <div className="pp-access-panel__title-row">
                <h2 className="pp-access-panel__title">Book Your Demo</h2>
                <span className="pp-access-panel__live-pill">Live</span>
              </div>
              <p className="pp-access-panel__subtitle">
                New submissions appear live. Use Email to compose a message with subject, note and attachments.
              </p>
            </div>
          </div>
        </div>

        <div className="pp-access-panel__requests-card">
          {pendingCount > 0 ? (
            <p className="pp-access-panel__tab-hint">
              {pendingCount} pending demo request{pendingCount === 1 ? '' : 's'} awaiting follow-up.
            </p>
          ) : null}

          {demoRequests.length === 0 ? (
            <div className="pp-access-panel__live-empty">
              <Calendar className="pp-access-panel__live-empty-icon" aria-hidden="true" />
              <p>No demo requests yet.</p>
            </div>
          ) : (
            <div className="pp-access-panel__tab-panel" role="tabpanel">
              <div className="pp-access-panel__table-wrap">
                <table className="pp-access-panel__table pp-access-panel__table--demo">
                  <thead>
                    <tr>
                      <th>Submitted</th>
                      <th>Name</th>
                      <th>Company</th>
                      <th>Job Title</th>
                      <th>Work Email</th>
                      <th>Fleet Size</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {demoRequests.map((row) => (
                      <tr key={row.id}>
                        <td className="pp-access-panel__cell-muted">{formatDateTime(row.createdAt)}</td>
                        <td>
                          <span className="pp-access-panel__cell-strong">{row.fullName}</span>
                          {row.lastEmailedAt ? (
                            <span className="pp-access-panel__cell-sub">
                              Contacted {formatDateTime(row.lastEmailedAt)}
                            </span>
                          ) : null}
                        </td>
                        <td>{row.company}</td>
                        <td>{row.jobTitle}</td>
                        <td>{row.workEmail}</td>
                        <td>{row.fleetSize || '—'}</td>
                        <td className="pp-access-panel__action-cell">
                          <div className="pp-access-panel__action-group pp-access-panel__action-group--one-line">
                            <span
                              className={`pp-access-panel__status-pill pp-access-panel__status-pill--${row.status}`}
                              title="Status moves to Contacted after you send an email"
                            >
                              {STATUS_LABELS[row.status] || row.status}
                            </span>
                            <button
                              type="button"
                              className="pp-access-panel__action-btn pp-access-panel__action-btn--view"
                              onClick={() => setViewRequest(row)}
                              title="View demo request details"
                            >
                              <Eye aria-hidden="true" />
                              View
                            </button>
                            <button
                              type="button"
                              className="pp-access-panel__action-btn"
                              onClick={() => handleOpenCompose(row)}
                              title={`Compose email to ${row.workEmail}`}
                            >
                              <Mail aria-hidden="true" />
                              Email
                            </button>
                            <button
                              type="button"
                              className="pp-access-panel__action-btn pp-access-panel__action-btn--danger"
                              onClick={() => handleDelete(row)}
                              disabled={deletingId === row.id}
                              title="Delete demo request"
                            >
                              {deletingId === row.id ? (
                                <Loader2 className="pp-access-panel__spin" aria-hidden="true" />
                              ) : (
                                <Trash2 aria-hidden="true" />
                              )}
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
