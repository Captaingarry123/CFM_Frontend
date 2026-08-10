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

const overlayStyle = {
  display: 'flex',
  position: 'fixed',
  inset: 0,
  zIndex: 10050,
  alignItems: 'center',
  justifyContent: 'center',
  padding: 20,
  background: 'rgba(4,12,24,.72)',
  backdropFilter: 'blur(6px)',
};

const panelStyle = {
  width: '100%',
  maxWidth: 680,
  maxHeight: 'min(88vh, 860px)',
};

const contentStyle = {
  background: 'linear-gradient(180deg, var(--card2, #1a2d45) 0%, var(--card, #13253d) 100%)',
  border: '1px solid var(--border, #2a4060)',
  borderRadius: 16,
  boxShadow: '0 24px 48px rgba(0,0,0,.45)',
  display: 'flex',
  flexDirection: 'column',
  maxHeight: 'min(88vh, 860px)',
  overflow: 'hidden',
  color: 'var(--text, #e8eef7)',
  fontFamily: "'Segoe UI', system-ui, sans-serif",
  fontSize: 13,
};

const headerStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  padding: '20px 24px 16px',
  borderBottom: '1px solid var(--border, #2a4060)',
  background: 'rgba(19,37,61,.85)',
};

const bodyStyle = {
  padding: '20px 24px',
  overflowY: 'auto',
  flex: 1,
  minHeight: 0,
};

const footerStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  gap: 10,
  flexWrap: 'wrap',
  padding: '16px 24px 20px',
  borderTop: '1px solid var(--border, #2a4060)',
  background: 'rgba(13,27,42,.6)',
};

const valueStyle = {
  padding: '8px 12px',
  background: 'var(--navy3, #0d1b2a)',
  border: '1px solid var(--border, #2a4060)',
  borderRadius: 7,
  color: 'var(--text, #e8eef7)',
  fontSize: 12,
  minHeight: 36,
  display: 'flex',
  alignItems: 'center',
};

/**
 * Shared detail / action modal for live crew-change rows.
 * Opened by View / action buttons painted into portal tables.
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
    const target =
      document.querySelector('.crewing-co-portal') ||
      document.querySelector('.crewing-supt-portal') ||
      document.querySelector('.cm-portal-app') ||
      document.querySelector('.crew-portal') ||
      document.body;
    setPortalTarget(target);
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

  const approvalId =
    item?.approval?._id ||
    (typeof item?.approval === 'string' ? item.approval : '') ||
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

  const Field = ({ label, children }) => (
    <div className="fi" style={{ flex: 1, minWidth: 160, marginBottom: 10 }}>
      <label
        style={{
          display: 'block',
          fontSize: 10.5,
          fontWeight: 600,
          color: 'var(--text2, #9bb0c9)',
          marginBottom: 4,
          textTransform: 'uppercase',
          letterSpacing: 0.3,
        }}
      >
        {label}
      </label>
      <div style={valueStyle}>{children}</div>
    </div>
  );

  return createPortal(
    <div
      className="cc-detail-overlay"
      style={overlayStyle}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
      role="presentation"
    >
      <div
        className="cc-detail-panel"
        style={panelStyle}
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div style={contentStyle}>
          <div style={headerStyle}>
            <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#fff' }}>
              <i className="fa-solid fa-right-left" style={{ color: 'var(--brand, #00897b)', marginRight: 8 }} />
              Crew Change {item?.referenceCode || ''}
            </h3>
            <button
              type="button"
              className="tbtn"
              aria-label="Close"
              onClick={onClose}
              style={{ cursor: 'pointer' }}
            >
              <i className="fa-solid fa-xmark" />
            </button>
          </div>

          <div style={bodyStyle}>
            {loading || !item ? (
              <p style={{ color: 'var(--text2, #9bb0c9)', padding: 12 }}>Loading…</p>
            ) : (
              <>
                <div style={{ marginBottom: 14 }}>
                  <span className={statusBadgeClass(item.status)}>
                    {formatStatusLabel(item.status)}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <Field label="Vessel">{vesselNameOf(item)}</Field>
                  <Field label="Change Type">{item.changeType || '—'}</Field>
                  <Field label="Port">{item.port || '—'}</Field>
                </div>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <Field label="Off-Signer">{signerDisplay(item.offSigners)}</Field>
                  <Field label="On-Signer">{signerDisplay(item.onSigners)}</Field>
                  <Field label="Rank">{rankDisplay(item)}</Field>
                </div>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <Field label="Target Date">{formatDateShort(item.targetDate || item.createdAt)}</Field>
                  <Field label="Created By">{item.createdByName || '—'}</Field>
                  <Field label="Reference">{item.referenceCode || item._id}</Field>
                </div>
                {item.notes ? <Field label="Notes">{item.notes}</Field> : null}
              </>
            )}
          </div>

          <div style={footerStyle}>
            <button type="button" className="tbtn" onClick={onClose} disabled={busy}>
              Close
            </button>
            {item?.status === 'draft' && mode !== 'master' ? (
              <>
                <button type="button" className="tbtn danger" disabled={busy} onClick={handleCancel}>
                  <i className="fa-solid fa-ban" /> Cancel
                </button>
                <button type="button" className="tbtn tbtn-primary pri" disabled={busy} onClick={handleSubmit}>
                  <i className="fa-solid fa-paper-plane" /> Submit for Approval
                </button>
              </>
            ) : null}
            {item?.status === 'pending_approval' && (mode === 'superintendent' || mode === 'manager') ? (
              <>
                <button type="button" className="tbtn danger" disabled={busy || !approvalId} onClick={handleReject}>
                  <i className="fa-solid fa-xmark" /> Reject
                </button>
                <button type="button" className="tbtn green" disabled={busy || !approvalId} onClick={handleApprove}>
                  <i className="fa-solid fa-check" /> Approve
                </button>
              </>
            ) : null}
            {item?.status === 'approved' && mode === 'master' ? (
              <button type="button" className="tbtn green" disabled={busy} onClick={handleComplete}>
                <i className="fa-solid fa-check" /> Complete
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>,
    portalTarget
  );
}
