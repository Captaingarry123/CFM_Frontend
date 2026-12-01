import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import { api } from '../../utils/api';
import {
  canActorActOnApproval,
  decideApproval,
  formatDateShort,
  formatStatusLabel,
} from '../../services/crewChangeWiring';
import { formatApprovalItemReference } from '../../services/approvalWiring';
import { findPortalHost, coModalThemeClass } from '../../utils/portalTheme';
import './ApprovalDetailModal.css';

/**
 * Shared Approval Detail & Decision modal (U19).
 * Opens when clicking View on contract, budget, travel, leave, payroll, or generic approvals.
 */
export default function ApprovalDetailModal({
  open,
  approvalId,
  initialItem = null,
  actorRoleKey = '',
  onClose,
  onChanged,
}) {
  const [item, setItem] = useState(initialItem);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [remarks, setRemarks] = useState('');
  const [busy, setBusy] = useState(false);
  const [portalTarget, setPortalTarget] = useState(null);
  const [themeClass, setThemeClass] = useState('');

  useEffect(() => {
    if (!open || typeof document === 'undefined') {
      setPortalTarget(null);
      setThemeClass('');
      return;
    }
    const target = findPortalHost();
    setPortalTarget(target);
    setThemeClass(coModalThemeClass(target));
  }, [open]);

  useEffect(() => {
    if (!open) {
      setError('');
      setRemarks('');
      setLoading(false);
      return undefined;
    }
    setItem(initialItem || null);
    if (!approvalId) {
      if (!initialItem) setError('Approval record identifier is missing.');
      return undefined;
    }

    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await api.get(`/approvals/${approvalId}`);
        if (!cancelled && res?.data?.data) {
          setItem(res.data.data);
        }
      } catch (err) {
        if (!cancelled) {
          const msg = err?.response?.data?.message || 'Unable to load approval details.';
          if (!initialItem) {
            setError(msg);
          }
          toast.error(msg);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [open, approvalId, initialItem]);

  if (!open || !portalTarget) return null;

  const canAct = item ? canActorActOnApproval(item, actorRoleKey) : false;
  const contractView = item?.contractView || null;

  const handleDecision = async (action) => {
    if (!item?._id && !item?.id && !approvalId) return;
    if (action === 'rejected' && !remarks.trim()) {
      toast.error('Please enter rejection remarks before rejecting.');
      return;
    }
    setBusy(true);
    try {
      await decideApproval(item?._id || item?.id || approvalId, action, remarks.trim());
      onChanged?.();
      onClose?.();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Approval decision failed');
    } finally {
      setBusy(false);
    }
  };

  const rows = [
    ['Reference', formatApprovalItemReference(item) || item?.referenceCode || '—'],
    ['Type', item?.typeLabel || formatStatusLabel(item?.type || 'Approval')],
    ['Status', formatStatusLabel(item?.status || 'pending')],
    ['Subject', item?.title || item?.description || '—'],
    ['Vessel', contractView?.vessel || item?.vessel?.name || '—'],
    ['Requested By', contractView?.requestedBy || item?.requestedByName || '—'],
    ['Current Step / Approver', item?.currentApproverLabel || '—'],
    ['Submitted', formatDateShort(item?.submittedAt || item?.createdAt)],
  ];

  if (contractView) {
    rows.push(
      ['Contract Ref', contractView.contract || contractView.ref || '—'],
      ['Crew Member', contractView.crew || '—'],
      ['Rank', contractView.rank || '—'],
      ['Duration / Period', contractView.duration || '—'],
      ['Sign On', contractView.signOn || '—'],
      ['Sign Off', contractView.signOff || '—'],
      ['Value / Wage', contractView.value || '—'],
      ['Review Label', contractView.review || '—']
    );
  } else if (item?.amountUSD != null) {
    rows.push(['Amount (USD)', `$${Number(item.amountUSD).toLocaleString()}`]);
  }

  return createPortal(
    <div
      className={`approval-detail-overlay ${themeClass}`.trim()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="approval-detail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !busy) onClose?.();
      }}
    >
      <div className="approval-detail-modal">
        <div className="approval-detail-header">
          <h2 id="approval-detail-modal-title">
            <i className="fa-solid fa-clipboard-check" aria-hidden="true" />
            <span>Approval Details</span>
          </h2>
          <button
            type="button"
            className="approval-detail-close"
            onClick={() => !busy && onClose?.()}
            aria-label="Close approval details"
          >
            ×
          </button>
        </div>

        <div className="approval-detail-body">
          {loading && !item ? (
            <div style={{ padding: 16, fontSize: 13 }}>Loading approval details…</div>
          ) : error && !item ? (
            <div role="alert" style={{ padding: 14, color: 'var(--danger, #dc2626)', fontSize: 13 }}>
              {error}
            </div>
          ) : (
            <>
              <div className="approval-detail-grid">
                {rows.map(([label, val]) => (
                  <div key={label} className="approval-detail-field">
                    <label>{label}</label>
                    <input
                      type="text"
                      readOnly
                      value={String(val ?? '—')}
                    />
                  </div>
                ))}
              </div>

              {canAct ? (
                <div className="approval-detail-remarks">
                  <label>Remarks / Decision Notes</label>
                  <textarea
                    rows={2}
                    placeholder="Optional approval notes, or required reason when rejecting..."
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    disabled={busy}
                  />
                </div>
              ) : null}

              <div className="approval-detail-footer">
                {canAct ? (
                  <>
                    <button
                      type="button"
                      className="tbtn green"
                      disabled={busy}
                      onClick={() => handleDecision('approved')}
                    >
                      <i className="fa-solid fa-check" aria-hidden="true" /> Approve
                    </button>
                    <button
                      type="button"
                      className="tbtn danger"
                      disabled={busy}
                      onClick={() => handleDecision('rejected')}
                    >
                      <i className="fa-solid fa-xmark" aria-hidden="true" /> Reject
                    </button>
                  </>
                ) : null}
                <button
                  type="button"
                  className="tbtn"
                  disabled={busy}
                  onClick={() => onClose?.()}
                >
                  Close
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>,
    portalTarget
  );
}
