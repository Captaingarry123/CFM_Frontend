import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import {
  formatDate,
  statusLabel,
  statusTone,
  verificationLabel,
  verificationTone,
  certNameOf,
  submitCertificateForApproval,
} from '../../services/certificatesWiring';
import { actOnApproval } from '../../services/crewChangesApi';
import { openCertificateScan } from '../../services/certificatesApi';
import { coModalThemeClass, findPortalHost } from '../../utils/portalTheme';
import './certificateModals.css';

const ROLE_GUIDANCE = {
  writer: {
    tone: 'bl',
    title: 'Your position — Write access',
    body: 'You can upload certificates and submit them for Coordinator verification. After submit, approval moves to the Crewing Coordinator.',
  },
  coordinator: {
    tone: 'gn',
    title: 'Your position — Document Controller',
    body: 'Pending items appear in your Approvals queue. Only the Coordinator can verify and mark certificates as approved.',
  },
  reader: {
    tone: 'yl',
    title: 'Your position — View only',
    body: 'You can review certificate records but cannot create, edit, or approve them. Contact Crewing Officer or Coordinator for changes.',
  },
};

function Badge({ tone, children }) {
  const cls = tone === 'gn' ? 'b b-green' : tone === 'yl' ? 'b b-gold' : tone === 'rd' ? 'b b-red' : 'b b-blue';
  return <span className={cls}>{children}</span>;
}

const ReadOnlyField = ({ label, value }) => (
  <div className="fi" style={{ flex: 1, minWidth: 160 }}>
    <label>{label}</label>
    <input type="text" readOnly className="co-field-readonly" value={value || '—'} />
  </div>
);

/**
 * Role-aware certificate detail popup.
 * Fixed centre position — viewer always sees what their position allows.
 */
export default function CertificateActionModal({
  open,
  certificate,
  mode = 'reader',
  roleLabel = '',
  onClose,
  onChanged,
}) {
  const [portalTarget, setPortalTarget] = useState(null);
  const [themeClass, setThemeClass] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open || typeof document === 'undefined') {
      setPortalTarget(null);
      setThemeClass('');
      return undefined;
    }
    const target = findPortalHost();
    setPortalTarget(target);
    setThemeClass(coModalThemeClass(target));
    return undefined;
  }, [open]);

  const guidance = ROLE_GUIDANCE[mode] || ROLE_GUIDANCE.reader;
  const cert = certificate || null;

  const canSubmit = useMemo(() => {
    if (!cert || mode !== 'writer') return false;
    return !cert.verified && cert.verificationStatus !== 'pending_approval';
  }, [cert, mode]);

  const isPending = cert?.verificationStatus === 'pending_approval';
  const isVerified = Boolean(cert?.verified);
  const isRejected = cert?.verificationStatus === 'rejected';

  const awaitingMessage = useMemo(() => {
    if (!cert) return '';
    if (isVerified) return 'This certificate is verified. No further action is required.';
    if (isPending) {
      if (mode === 'coordinator') {
        return 'This certificate is waiting for your verification in the Approvals queue.';
      }
      if (mode === 'writer') {
        return 'Submitted for approval. Waiting for Crewing Coordinator to verify — you cannot change this step from your position.';
      }
      return 'Pending verification by Crewing Coordinator. Your position cannot approve this step.';
    }
    if (isRejected) {
      return 'Verification was rejected. A Crewing Officer must upload a corrected certificate and submit again.';
    }
    if (mode === 'reader') {
      return 'Draft / unverified record. Only Crewing Officer or Coordinator can upload or submit from their position.';
    }
    return 'Save the certificate first, then submit for Coordinator approval.';
  }, [cert, isVerified, isPending, isRejected, mode]);

  const run = async (fn) => {
    setBusy(true);
    try {
      await fn();
      onChanged?.();
      onClose?.();
    } catch (err) {
      toast.error(err?.response?.data?.error || err?.response?.data?.message || 'Action failed');
    } finally {
      setBusy(false);
    }
  };

  const handleSubmit = () => run(async () => {
    const id = cert?.id || cert?._id;
    if (!id) throw new Error('Certificate id missing');
    await submitCertificateForApproval(id);
    toast.success('Submitted to Crewing Coordinator for verification');
  });

  const handleApprove = () => run(async () => {
    const approvalId = cert?.approvalId;
    if (!approvalId) throw new Error('No approval linked to this certificate');
    await actOnApproval(approvalId, { action: 'approved' });
    toast.success('Certificate verified');
  });

  const handleViewDocument = async () => {
    const id = cert?.id || cert?._id;
    if (!id) {
      toast.error('Certificate id missing');
      return;
    }
    try {
      setBusy(true);
      await openCertificateScan(id);
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.message || 'Could not open document');
    } finally {
      setBusy(false);
    }
  };

  if (!open || !portalTarget || !cert) return null;

  return createPortal(
    <div
      className={`co-modal-overlay open cert-action-overlay${themeClass}`}
      role="dialog"
      aria-modal="true"
      aria-label="Certificate details"
      style={{
        display: 'flex',
        position: 'fixed',
        inset: 0,
        zIndex: 10050,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        className="co-modal-panel cert-action-panel"
        style={{ width: '100%', maxWidth: 720, maxHeight: 'min(88vh, 860px)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="co-modal-content">
          <div className="co-modal-header">
            <h3>
              <i className="fa-solid fa-certificate" style={{ color: 'var(--brand)' }} />
              {certNameOf(cert)}
            </h3>
            <button type="button" className="co-modal-close" aria-label="Close" onClick={onClose}>
              <i className="fa-solid fa-xmark" />
            </button>
          </div>

          <div className="co-modal-body">
            <div className="cert-action-role-bar" data-tone={guidance.tone}>
              <div className="cert-action-role-title">
                <i className="fa-solid fa-user-shield" />
                {guidance.title}
                {roleLabel ? <span className="cert-action-role-label">{roleLabel}</span> : null}
              </div>
              <p className="cert-action-role-body">{guidance.body}</p>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
              <Badge tone={statusTone(cert.status)}>{statusLabel(cert.status)}</Badge>
              <Badge tone={verificationTone(cert)}>{verificationLabel(cert)}</Badge>
            </div>

            <div className="form-row">
              <ReadOnlyField label="Crew / Vessel" value={cert.crewMember || cert.vesselName} />
              <ReadOnlyField label="Rank" value={cert.rank} />
              <ReadOnlyField label="Vessel" value={cert.vesselName || cert.vessel} />
            </div>
            <div className="form-row">
              <ReadOnlyField label="Certificate No." value={cert.certificateNumber} />
              <ReadOnlyField label="Issuing Authority" value={cert.issuingAuthority} />
              <ReadOnlyField label="Category" value={cert.category} />
            </div>
            <div className="form-row">
              <ReadOnlyField label="Issue Date" value={formatDate(cert.issueDate)} />
              <ReadOnlyField label="Expiry Date" value={formatDate(cert.expiryDate)} />
              <ReadOnlyField label="Record ID" value={cert.id || cert._id} />
            </div>

            <div className="cert-action-chain">
              <div className="cert-action-chain-title">Verification chain</div>
              <div className="cert-action-chain-step">
                <span className="cert-action-step-num">1</span>
                <div>
                  <strong>Crewing Coordinator</strong>
                  <div className="cert-action-step-status">
                    {isVerified ? 'Approved — certificate verified'
                      : isPending ? 'Pending — awaiting Coordinator action'
                        : isRejected ? 'Rejected — resubmit required'
                          : 'Not started — submit from Crewing Officer position'}
                  </div>
                </div>
              </div>
            </div>

            {cert.scanUrl ? (
              <div style={{ marginTop: 12 }}>
                <button
                  type="button"
                  className="tbtn pri"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                  disabled={busy}
                  onClick={handleViewDocument}
                >
                  <i className="fa-solid fa-file-arrow-down" /> View uploaded document
                </button>
              </div>
            ) : null}

            <div className="cert-action-notice" data-state={isPending ? 'pending' : isVerified ? 'done' : 'info'}>
              <i className={`fa-solid ${isVerified ? 'fa-circle-check' : isPending ? 'fa-hourglass-half' : 'fa-circle-info'}`} />
              {awaitingMessage}
            </div>
          </div>

          <div className="co-modal-footer">
            <button type="button" className="tbtn co-modal-cancel" onClick={onClose} disabled={busy}>
              Close
            </button>
            {canSubmit ? (
              <button type="button" className="tbtn tbtn-primary pri" disabled={busy} onClick={handleSubmit}>
                <i className="fa-solid fa-paper-plane" /> Submit for Approval
              </button>
            ) : null}
            {mode === 'coordinator' && isPending && cert.approvalId ? (
              <button type="button" className="tbtn green" disabled={busy} onClick={handleApprove}>
                <i className="fa-solid fa-check" /> Verify Certificate
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>,
    portalTarget
  );
}
