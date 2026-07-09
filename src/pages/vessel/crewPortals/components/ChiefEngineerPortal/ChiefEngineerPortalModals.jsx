import React from 'react';

const ChiefEngineerPortalModals = ({ onCloseModal }) => (
  <div className="modal-overlay" id="modal-confirm" data-modal-backdrop="1">
    <div className="modal-box" style={{ maxWidth: '400px' }}>
      <div className="ch">
        <h3>
          <i className="fa-solid fa-question-circle" style={{ color: 'var(--info)' }} />
          Confirm Action
        </h3>
      </div>
      <p style={{ padding: '20px', textAlign: 'center' }}>
        Are you sure you want to proceed with this action?
      </p>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', padding: '0 20px 20px' }}>
        <button type="button" className="tbtn tbtn-s" onClick={() => onCloseModal()}>
          Cancel
        </button>
        <button type="button" className="tbtn tbtn-p" onClick={() => onCloseModal()}>
          Confirm
        </button>
      </div>
    </div>
  </div>
);

export default ChiefEngineerPortalModals;
