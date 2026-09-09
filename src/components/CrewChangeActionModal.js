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
import { sanitizeDisplayText } from '../utils/sanitizeDisplayText';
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
    document.querySelector('.cm-portal-dom-root') ||
    document.querySelector('.cm-portal-app') ||
    document.querySelector('.crew-portal') ||
    document.body
  );
}

function detectThemeClass(host) {
  if (!host) return '';
  const themed =
    host.closest('.co-theme-light') ||
    host.closest('.cm-theme-light') ||
    host.closest('.supt-theme-light') ||
    (host.classList.contains('co-theme-light') ? host : null) ||
    (host.classList.contains('cm-theme-light') ? host : null) ||
    (host.classList.contains('supt-theme-light') ? host : null);
  return themed ? ' co-theme-light' : '';
}

const ReadOnlyField = ({ label, value, multiline = false }) => {
  const display = sanitizeDisplayText(value) || '—';
  return (
    <div className="fi" style={{ flex: 1, minWidth: 160 }}>
      <label>{label}</label>
      {multiline ? (
        <textarea readOnly className="fi co-field-readonly" rows={3} value={display} />
      ) : (
        <input type="text" readOnly className="fi co-field-readonly" value={display} />
      )}
    </div>
  );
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
  const [themeClass, setThemeClass] = useState('');

  useEffect(() => {
    if (!open || typeof document === 'undefined') {
      setPortalTarget(null);
      setThemeClass('');
      return undefined;
    }
    const target = findPortalHost();
    setPortalTarget(target);
    setThemeClass(detectThemeClass(target));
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

  return createPortal(
    <div
      className={`co-modal-overlay open cc-detail-overlay${themeClass}`}
      role="dialog"
      aria-modal="true"
      style={{
        display: 'flex',
        position: 'fixed',
        inset: 0,
        zIndex: 10050,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        background: 'rgba(4,12,24,.72)',
        backdropFilter: 'blur(6px)',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        className="co-modal-panel cc-detail-panel"
        style={{ width: '100%', maxWidth: 680, maxHeight: 'min(88vh, 860px)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="co-modal-content">
          <div className="co-modal-header">
            <h3>
              <i className="fa-solid fa-right-left" style={{ color: 'var(--brand)' }} />
              Crew Change {item?.referenceCode || ''}
            </h3>
            <button type="button" className="co-modal-close" aria-label="Close" onClick={onClose}>
              <i className="fa-solid fa-xmark" />
            </button>
          </div>

          <div className="co-modal-body">
            {loading || !item ? (
              <p style={{ color: 'var(--text2)', padding: 4 }}>Loading…</p>
            ) : (
              <>
                <div style={{ marginBottom: 14 }}>
                  <span className={statusBadgeClass(item.status)}>
                    {formatStatusLabel(item.status)}
                  </span>
                </div>
                <div className="form-row">
                  <ReadOnlyField label="Vessel" value={vesselNameOf(item)} />
                  <ReadOnlyField label="Change Type" value={item.changeType} />
                  <ReadOnlyField label="Port" value={item.port} />
                </div>
                <div className="form-row">
                  <ReadOnlyField label="Off-Signer" value={signerDisplay(item.offSigners)} />
                  <ReadOnlyField label="On-Signer" value={signerDisplay(item.onSigners)} />
                  <ReadOnlyField label="Rank" value={rankDisplay(item)} />
                </div>
                <div className="form-row">
                  <ReadOnlyField label="Target Date" value={formatDateShort(item.targetDate || item.createdAt)} />
                  <ReadOnlyField label="Created By" value={item.createdByName} />
                  <ReadOnlyField label="Reference" value={item.referenceCode || item._id} />
                </div>
                {item.notes ? <ReadOnlyField label="Notes" value={item.notes} multiline /> : null}
                {item.handoverNotes ? (
                  <ReadOnlyField label="Handover Notes" value={item.handoverNotes} multiline />
                ) : null}
                {item.specialEquipmentTraining ? (
                  <ReadOnlyField
                    label="Special Equipment / Training"
                    value={item.specialEquipmentTraining}
                    multiline
                  />
                ) : null}
              </>
            )}
          </div>

          <div className="co-modal-footer">
            <button type="button" className="tbtn co-modal-cancel" onClick={onClose} disabled={busy}>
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
