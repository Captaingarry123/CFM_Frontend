import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import {
  formatDateShort,
  formatStatusLabel,
  rankDisplay,
  signerDisplay,
  statusBadgeClass,
  vesselNameOf,
} from '../services/crewChangeWiring';
import {
  getCrewChange,
  submitCrewChange,
  cancelCrewChange,
  actOnApproval,
  completeCrewChange,
} from '../services/crewChangesApi';

function findPortalHost() {
  if (typeof document === 'undefined') return null;
  return (
    document.querySelector('.crewing-co-portal') ||
    document.querySelector('.crewing-supt-portal') ||
    document.querySelector('.ca-co-embedded-host') ||
    document.querySelector('.cm-portal-app') ||
    document.querySelector('.crew-portal') ||
    document.body
  );
}

function hostIsLight(host) {
  if (!host) return false;
  if (host.classList?.contains('co-theme-light')) return true;
  return Boolean(
    document.querySelector(
      '.crewing-co-portal.co-theme-light, .crewing-supt-portal.co-theme-light, .ca-co-embedded-host.co-theme-light'
    )
  );
}

/**
 * Shared detail / action modal for live crew-change rows.
 * Styled with exact matching portal form CSS classes (.co-modal-*, .form-row, .fi).
 */
export default function CrewChangeActionModal({
  open,
  crewChangeId,
  onClose,
  onChanged,
  mode = 'officer', // officer | superintendent | manager | master
}) {
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [portalTarget, setPortalTarget] = useState(null);

  useEffect(() => {
    if (!open || typeof document === 'undefined') {
      setPortalTarget(null);
      return undefined;
    }
    setPortalTarget(findPortalHost());
    return undefined;
  }, [open]);

  useEffect(() => {
    if (!open || !crewChangeId) {
      setItem(null);
      return undefined;
    }
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      try {
        const res = await getCrewChange(crewChangeId);
        if (!cancelled) setItem(res?.data?.data || res?.data || null);
      } catch (err) {
        if (!cancelled) {
          toast.error(err?.response?.data?.message || 'Failed to load crew change');
          onClose?.();
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [open, crewChangeId, onClose]);

  if (!open || !portalTarget) return null;

  const light = hostIsLight(portalTarget);

  const approvalId =
    item?.approval?._id ||
    (typeof item?.approval === 'string' ? item?.approval : '') ||
    '';

  const run = async (fn) => {
    setBusy(true);
    try {
      await fn();
      onChanged?.();
      onClose?.();
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message || 'Action failed');
    } finally {
      setBusy(false);
    }
  };

  const handleSubmit = () =>
    run(async () => {
      await submitCrewChange(item._id);
      toast.success('Submitted for approval');
    });

  const handleCancel = () =>
    run(async () => {
      await cancelCrewChange(item._id);
      toast.success('Crew change cancelled');
    });

  const handleApprove = () =>
    run(async () => {
      if (!approvalId) throw new Error('No approval linked to this crew change');
      await actOnApproval(approvalId, { action: 'approved' });
      toast.success('Approved');
    });

  const handleReject = () =>
    run(async () => {
      if (!approvalId) throw new Error('No approval linked to this crew change');
      await actOnApproval(approvalId, { action: 'rejected', comments: 'Rejected from detail view' });
      toast.success('Rejected');
    });

  const handleComplete = () =>
    run(async () => {
      await completeCrewChange(item._id);
      toast.success('Crew change completed');
    });

  const isSignOn =
    String(item?.changeType || '').toLowerCase().includes('sign on') ||
    Boolean(item?.onSigners?.length && !item?.offSigners?.length);

  return createPortal(
    <div
      className={`co-modal-overlay open${light ? ' co-theme-light' : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
      role="presentation"
    >
      <div
        className="co-modal-panel"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: 800,
          maxHeight: 'min(90vh, 840px)',
          display: 'flex',
          flexDirection: 'column',
          minHeight: 0,
        }}
      >
        <div
          className="co-modal-content"
          role="dialog"
          aria-modal="true"
          aria-label={`Crew Change ${item?.referenceCode || ''}`}
          style={{
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            minHeight: 0,
            maxHeight: 'min(90vh, 840px)',
            overflow: 'hidden',
          }}
        >
          {/* Header */}
          <div className="co-modal-header" style={{ flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <i
                className="fa-solid fa-right-left"
                style={{ color: isSignOn ? 'var(--brand)' : '#3b82f6', fontSize: 18 }}
              />
              <h3 style={{ margin: 0 }}>
                Crew Change {item?.referenceCode || ''}
              </h3>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {item?.changeType ? (
                <span className={isSignOn ? 'b green' : 'b blue'}>
                  {item.changeType}
                </span>
              ) : null}
              {item?.status ? (
                <span className={statusBadgeClass(item.status)}>
                  {formatStatusLabel(item.status)}
                </span>
              ) : null}
              <button
                type="button"
                className="co-modal-close"
                aria-label="Close"
                onClick={onClose}
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
          </div>

          {/* Form Body with identical .form-row & .fi styling */}
          <div
            className="co-modal-body"
            style={{
              flex: 1,
              minHeight: 0,
              overflowY: 'auto',
              padding: '20px 24px',
            }}
          >
            {loading || !item ? (
              <p style={{ color: 'var(--text2, #9bb0c9)', padding: 16 }}>Loading live details…</p>
            ) : (
              <>
                {/* Row 1: Vessel, Change Type, Port */}
                <div className="form-row">
                  <div className="fi">
                    <label>VESSEL</label>
                    <input
                      type="text"
                      value={vesselNameOf(item)}
                      readOnly
                      disabled
                      style={{ cursor: 'default' }}
                    />
                  </div>
                  <div className="fi">
                    <label>CHANGE TYPE</label>
                    <input
                      type="text"
                      value={item.changeType || '—'}
                      readOnly
                      disabled
                      style={{ cursor: 'default' }}
                    />
                  </div>
                  <div className="fi">
                    <label>PORT</label>
                    <input
                      type="text"
                      value={item.port || '—'}
                      readOnly
                      disabled
                      style={{ cursor: 'default' }}
                    />
                  </div>
                </div>

                {/* Row 2: Off-Signer, On-Signer, Rank */}
                <div className="form-row">
                  <div className="fi">
                    <label>OFF-SIGNER (RELIEVED)</label>
                    <input
                      type="text"
                      value={signerDisplay(item.offSigners) || '—'}
                      readOnly
                      disabled
                      style={{ cursor: 'default' }}
                    />
                  </div>
                  <div className="fi">
                    <label>ON-SIGNER (JOINING)</label>
                    <input
                      type="text"
                      value={signerDisplay(item.onSigners) || '—'}
                      readOnly
                      disabled
                      style={{ cursor: 'default' }}
                    />
                  </div>
                  <div className="fi">
                    <label>RANK / POSITION</label>
                    <input
                      type="text"
                      value={rankDisplay(item) || '—'}
                      readOnly
                      disabled
                      style={{ cursor: 'default' }}
                    />
                  </div>
                </div>

                {/* Row 3: Target Date, Created By, Reference */}
                <div className="form-row">
                  <div className="fi">
                    <label>TARGET / PLANNED DATE</label>
                    <input
                      type="text"
                      value={formatDateShort(item.targetDate || item.createdAt) || '—'}
                      readOnly
                      disabled
                      style={{ cursor: 'default' }}
                    />
                  </div>
                  <div className="fi">
                    <label>CREATED BY</label>
                    <input
                      type="text"
                      value={item.createdByName || '—'}
                      readOnly
                      disabled
                      style={{ cursor: 'default' }}
                    />
                  </div>
                  <div className="fi">
                    <label>REFERENCE CODE</label>
                    <input
                      type="text"
                      value={item.referenceCode || item._id || '—'}
                      readOnly
                      disabled
                      style={{ cursor: 'default' }}
                    />
                  </div>
                </div>

                {/* Row 4: Notes */}
                <div className="form-row">
                  <div className="fi" style={{ flex: 3 }}>
                    <label>HANDOVER & OPERATIONAL NOTES</label>
                    <textarea
                      rows={2}
                      value={item.notes || item.reason || 'No additional notes recorded.'}
                      readOnly
                      disabled
                      style={{ cursor: 'default' }}
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Footer Buttons with exact standard styling */}
          <div className="co-modal-footer" style={{ flexShrink: 0 }}>
            <button
              type="button"
              className="tbtn blue"
              onClick={() => window.print()}
            >
              <i className="fa-solid fa-print" /> Print Record
            </button>

            {item?.status === 'draft' && mode !== 'master' ? (
              <>
                <button
                  type="button"
                  className="tbtn danger"
                  disabled={busy}
                  onClick={handleCancel}
                >
                  <i className="fa-solid fa-ban" /> Cancel
                </button>
                <button
                  type="button"
                  className="tbtn pri"
                  disabled={busy}
                  onClick={handleSubmit}
                  style={{ fontWeight: 600 }}
                >
                  <i className="fa-solid fa-paper-plane" /> Submit for Approval
                </button>
              </>
            ) : null}

            {item?.status === 'pending_approval' &&
            (mode === 'superintendent' || mode === 'manager') ? (
              <>
                <button
                  type="button"
                  className="tbtn danger"
                  disabled={busy || !approvalId}
                  onClick={handleReject}
                >
                  <i className="fa-solid fa-xmark" /> Reject
                </button>
                <button
                  type="button"
                  className="tbtn green"
                  disabled={busy || !approvalId}
                  onClick={handleApprove}
                >
                  <i className="fa-solid fa-check" /> Approve
                </button>
              </>
            ) : null}

            {item?.status === 'approved' && mode === 'master' ? (
              <button
                type="button"
                className="tbtn green"
                disabled={busy}
                onClick={handleComplete}
              >
                <i className="fa-solid fa-check" /> Complete
              </button>
            ) : null}

            <button
              type="button"
              className="tbtn co-modal-cancel"
              onClick={onClose}
              disabled={busy}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    portalTarget
  );
}
