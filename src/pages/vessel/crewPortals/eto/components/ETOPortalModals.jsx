import React from 'react';
import EtoDailyReportForm from './forms/EtoDailyReportForm';

const ETOPortalModals = ({ activeModal, onCloseModal, sessionInfo }) => {
  return (
  <>
    <div className={`modal${activeModal === 'modal-eto-daily-report' ? ' active' : ''}`} id="modal-eto-daily-report" style={{ width: '760px', maxWidth: '96vw', maxHeight: '90vh', overflowY: 'auto' }}>
      <button type="button" className="close-btn" onClick={onCloseModal} aria-label="Close">&times;</button>
      <h3 style={{ marginBottom: '16px' }}>
        <i className="fa-solid fa-file-lines" style={{ color: 'var(--brand)' }} /> ETO Daily Status Report
      </h3>
      <EtoDailyReportForm onSubmit={onCloseModal} onCancel={onCloseModal} sessionInfo={sessionInfo} />
    </div>

    <div className={`modal${activeModal === 'modal-confirm' ? ' active' : ''}`} id="modal-confirm">
      <button type="button" className="close-btn" onClick={onCloseModal}>
        &times;
      </button>
      <h3 style={{ marginBottom: '12px' }}>
        <i className="fa-solid fa-question-circle" style={{ color: 'var(--am)' }} />
        Confirm Action
      </h3>
      <p id="confirm-text" style={{ marginBottom: '16px', color: 'var(--text2)' }}>
        Are you sure you want to proceed?
      </p>
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
        <button type="button" className="btn btn-outline" onClick={onCloseModal}>
          Cancel
        </button>
        <button type="button" className="btn btn-primary" onClick={onCloseModal}>
          Confirm
        </button>
      </div>
    </div>

    <div className={`modal${activeModal === 'modal-success' ? ' active' : ''}`} id="modal-success">
      <button type="button" className="close-btn" onClick={onCloseModal}>
        &times;
      </button>
      <div style={{ textAlign: 'center', padding: '20px' }}>
        <i className="fa-solid fa-check-circle" style={{ fontSize: '48px', color: 'var(--gn)', marginBottom: '12px' }} />
        <h3 style={{ marginBottom: '8px' }}>Success!</h3>
        <p id="success-text" style={{ color: 'var(--text2)' }}>
          Action completed successfully.
        </p>
        <button type="button" className="btn btn-primary" style={{ marginTop: '16px' }} onClick={onCloseModal}>
          OK
        </button>
      </div>
    </div>
  </>
  );
};

export default ETOPortalModals;
