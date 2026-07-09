import React from 'react';

const PortalModal = ({ id, activeModal, onClose, title, icon, iconColor, children, footer }) => (
  <div className={`modal${activeModal === id ? ' active' : ''}`} id={id}>
    <div className="modal-overlay" onClick={onClose} />
    <div className="modal-content">
      {title && (
        <h3>
          {icon && <i className={icon} style={{ color: iconColor, fontSize: '24px' }} />}
          {title}
        </h3>
      )}
      {children}
      {footer ?? (
        <div className="form-actions" style={{ justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Close
          </button>
        </div>
      )}
    </div>
  </div>
);

export default PortalModal;
