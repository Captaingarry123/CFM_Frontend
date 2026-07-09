import React from 'react';

const PortalSuccessModal = ({ activeModal, modalId, onClose, title, message }) => (
  <div className={`modal${activeModal === modalId ? ' active' : ''}`} id={modalId}>
    <div className="modal-overlay" onClick={onClose} />
    <div className="modal-content">
      <h3>
        <i className="fa-solid fa-check-circle" style={{ color: 'var(--gn)', fontSize: '28px' }} />
        {title}
      </h3>
      <p style={{ textAlign: 'center', color: 'var(--text2)' }}>{message}</p>
      <div className="form-actions" style={{ justifyContent: 'flex-end' }}>
        <button type="button" className="btn btn-outline" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  </div>
);

export default PortalSuccessModal;
