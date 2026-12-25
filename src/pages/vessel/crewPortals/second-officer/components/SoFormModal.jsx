/**
 * The Second Officer's form window. Its buttons only close it: the portal shell tells
 * the person that nothing was saved (shared/unsavedForms.js).
 */
import React from 'react';
import { createPortal } from 'react-dom';

const SoFormModal = ({
  open,
  title,
  icon = 'fa-solid fa-pen',
  onClose,
  saveLabel,
  saveIcon = 'fa-solid fa-save',
  showSaveDraft = true,
  children,
}) => {
  if (!open) return null;
  const host = document.querySelector('.so-shell') || document.body;

  return createPortal(
    <div className="modal active">
      <div className="modal-overlay" onClick={onClose} />
      <div className="modal-content">
        <h3>
          <i className={icon} style={{ color: 'var(--brand)' }} />
          {title}
        </h3>
        {children}
        <div className="form-actions" style={{ marginTop: '16px' }}>
          <button type="button" className="btn btn-primary" onClick={onClose}>
            <i className={saveIcon} />
            {saveLabel}
          </button>
          {showSaveDraft && (
            <button type="button" className="btn btn-outline" onClick={onClose}>
              <i className="fa-solid fa-save" />
              Save Draft
            </button>
          )}
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>,
    host
  );
};

export default SoFormModal;
