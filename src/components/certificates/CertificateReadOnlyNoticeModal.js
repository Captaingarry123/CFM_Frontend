import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { coModalThemeClass, findPortalHost } from '../../utils/portalTheme';
import './certificateModals.css';

/**
 * Short centred popup when a read-only position tries to write.
 */
export default function CertificateReadOnlyNoticeModal({
  open,
  roleLabel = '',
  onClose,
}) {
  const [portalTarget, setPortalTarget] = useState(null);
  const [themeClass, setThemeClass] = useState('');

  useEffect(() => {
    if (!open) {
      setPortalTarget(null);
      setThemeClass('');
      return undefined;
    }
    const target = findPortalHost();
    setPortalTarget(target);
    setThemeClass(coModalThemeClass(target));
    return undefined;
  }, [open]);

  if (!open || !portalTarget) return null;

  return createPortal(
    <div
      className={`co-modal-overlay open${themeClass}`}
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
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        className="co-modal-panel"
        style={{ width: '100%', maxWidth: 520 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="co-modal-content">
          <div className="co-modal-header">
            <h3>
              <i className="fa-solid fa-lock" style={{ color: 'var(--gold)' }} />
              View only — your position
            </h3>
            <button type="button" className="co-modal-close" aria-label="Close" onClick={onClose}>
              <i className="fa-solid fa-xmark" />
            </button>
          </div>
          <div className="co-modal-body">
            <div className="cert-action-notice" data-state="info">
              <i className="fa-solid fa-circle-info" />
              {roleLabel
                ? `${roleLabel} cannot create or edit certificates. This action is restricted to Crewing Manager, Officer, Senior Officer, or Coordinator.`
                : 'Your current position cannot create or edit certificates. Contact Crewing Office to upload or verify documents.'}
            </div>
          </div>
          <div className="co-modal-footer">
            <button type="button" className="tbtn tbtn-primary pri" onClick={onClose}>Understood</button>
          </div>
        </div>
      </div>
    </div>,
    portalTarget
  );
}
