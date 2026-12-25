import React from 'react';

const ChiefEngineerPortalModals = ({ activeModal, onCloseModal }) => {
  const ov = (id) => `ce-modal-overlay${activeModal === id ? ' active' : ''}`;

  const onBackdropClick = (e) => {
    if (e.target === e.currentTarget) onCloseModal();
  };

  return (
    <>
      <div className={ov('modal-confirm')} id="modal-confirm" onClick={onBackdropClick}>
        <div className="modal" style={{ maxWidth: '400px' }}>
          <div className="mh">
            <h3>
              <i className="fa-solid fa-question-circle" style={{ color: 'var(--info)' }} />
              Confirm Action
            </h3>
            <span className="mx" onClick={() => onCloseModal()}>
              &times;
            </span>
          </div>
          <div className="mb">
            <p style={{ textAlign: 'center', marginBottom: '16px' }}>
              Are you sure you want to proceed with this action?
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button type="button" className="tbtn tbtn-s" onClick={() => onCloseModal()}>
                Cancel
              </button>
              <button type="button" className="tbtn tbtn-p" onClick={() => onCloseModal()}>
                Confirm
              </button>
            </div>
          </div>
        </div>
      </div>

    </>
  );
};

export default ChiefEngineerPortalModals;
