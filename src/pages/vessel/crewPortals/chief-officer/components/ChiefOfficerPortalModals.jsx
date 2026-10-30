import React from 'react';

const ChiefOfficerPortalModals = ({ activeModal }) => (
  <>
    <div
      className={`modal${activeModal === 'modal-confirm' ? ' active' : ''}`}
      id="modal-confirm"
      style={{ padding: '0' }}
    >
      <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h3 style={{ fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px', margin: '0' }}>
          <i className="fa-solid fa-check-circle" style={{ color: 'var(--gn)' }} />
          Confirm Action
        </h3>
        <button type="button" className="close-btn" style={{ position: 'static' }}>
          &times;
        </button>
      </div>
      <p style={{ padding: '20px' }}>
        Are you sure you want to proceed?
      </p>
      <div style={{ padding: '0 20px 16px', display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
        <button type="button" className="tbtn tbtn-s">
          Cancel
        </button>
        <button type="button" className="tbtn tbtn-p">
          Confirm
        </button>
      </div>
    </div>

    <div
      className={`modal${activeModal === 'modal-success' ? ' active' : ''}`}
      id="modal-success"
      style={{ padding: '0' }}
    >
      <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h3 style={{ fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px', margin: '0' }}>
          <i className="fa-solid fa-circle-check" style={{ color: 'var(--gn)' }} />
          Success
        </h3>
        <button type="button" className="close-btn" style={{ position: 'static' }}>
          &times;
        </button>
      </div>
      <p style={{ padding: '20px' }}>
        Operation completed successfully.
      </p>
      <div style={{ padding: '0 20px 16px', textAlign: 'right' }}>
        <button type="button" className="tbtn tbtn-p">
          OK
        </button>
      </div>
    </div>
  </>
);

export default ChiefOfficerPortalModals;
