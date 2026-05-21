import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

/**
 * Form modal rendered via portal into the .crewing-supt-portal element so
 * theme CSS variables and scoped styles continue to apply, while keeping the
 * modal outside the scrolling #content area.
 */
const SuptFormModal = ({
  open,
  onClose,
  title,
  iconClass,
  closeLabel = 'Close',
  bodyRef,
  children,
}) => {
  const [portalTarget, setPortalTarget] = useState(null);

  useEffect(() => {
    if (!open || typeof document === 'undefined') {
      setPortalTarget(null);
      return undefined;
    }
    const target =
      document.querySelector('.crewing-supt-portal') || document.body;
    setPortalTarget(target);
    return undefined;
  }, [open]);

  if (!open || !portalTarget) return null;

  return createPortal(
    <div
      className="supt-approval-modal-overlay open"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="supt-approval-modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="supt-approval-modal-header">
          <h2>
            {iconClass ? <i className={iconClass} aria-hidden="true" /> : null}
            {title}
          </h2>
          <button
            type="button"
            className="supt-approval-modal-close"
            aria-label={closeLabel}
            onClick={onClose}
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </div>
        <div className="supt-approval-modal-body" ref={bodyRef}>
          {children}
        </div>
      </div>
    </div>,
    portalTarget
  );
};

export default SuptFormModal;
