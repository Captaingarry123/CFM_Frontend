import React from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';

const SoFormModal = ({
  open,
  title,
  icon = 'fa-solid fa-pen',
  onClose,
  saveLabel,
  saveIcon = 'fa-solid fa-save',
  saveMessage,
  showSaveDraft = true,
  children,
}) => {
  if (!open) return null;
  const host = document.querySelector('.so-shell') || document.body;

  const handleSave = () => {
    toast.success(saveMessage || `${saveLabel} — saved successfully`);
    onClose();
  };

  const handleDraft = () => {
    toast.success('Draft saved');
  };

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
          <button type="button" className="btn btn-primary" onClick={handleSave}>
            <i className={saveIcon} />
            {saveLabel}
          </button>
          {showSaveDraft && (
            <button type="button" className="btn btn-outline" onClick={handleDraft}>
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
