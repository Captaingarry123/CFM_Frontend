import React from 'react';
import toast from 'react-hot-toast';
import EtoRecordTrainingForm from './forms/EtoRecordTrainingForm';
import EtoReportNcrForm from './forms/EtoReportNcrForm';
import EtoRiskAssessmentForm from './forms/EtoRiskAssessmentForm';
import EtoReportIncidentForm from './forms/EtoReportIncidentForm';
import EtoReportDeficiencyForm from './forms/EtoReportDeficiencyForm';
import EtoDailyReportForm from './forms/EtoDailyReportForm';

const ETOPortalModals = ({ activeModal, onCloseModal, sessionInfo }) => {
  const handle = (msg) => () => { toast.success(msg); onCloseModal(); };

  return (
  <>
    <div className={`modal${activeModal === 'modal-eto-record-training' ? ' active' : ''}`} id="modal-eto-record-training" style={{ width: '640px', maxWidth: '92vw', maxHeight: '90vh', overflowY: 'auto' }}>
      <button type="button" className="close-btn" onClick={onCloseModal} aria-label="Close">&times;</button>
      <h3 style={{ marginBottom: '16px' }}>
        <i className="fa-solid fa-chalkboard-user" style={{ color: 'var(--tl)' }} /> Record Training Session
      </h3>
      <EtoRecordTrainingForm onSubmit={handle('Training record saved successfully')} onCancel={onCloseModal} />
    </div>

    <div className={`modal${activeModal === 'modal-eto-report-ncr' ? ' active' : ''}`} id="modal-eto-report-ncr" style={{ width: '660px', maxWidth: '92vw', maxHeight: '90vh', overflowY: 'auto' }}>
      <button type="button" className="close-btn" onClick={onCloseModal} aria-label="Close">&times;</button>
      <h3 style={{ marginBottom: '16px' }}>
        <i className="fa-solid fa-shield-halved" style={{ color: 'var(--brand)' }} /> Report Non-Conformity
      </h3>
      <EtoReportNcrForm onSubmit={handle('NCR submitted successfully')} onCancel={onCloseModal} />
    </div>

    <div className={`modal${activeModal === 'modal-eto-risk-assessment' ? ' active' : ''}`} id="modal-eto-risk-assessment" style={{ width: '820px', maxWidth: '96vw', maxHeight: '90vh', overflowY: 'auto' }}>
      <button type="button" className="close-btn" onClick={onCloseModal} aria-label="Close">&times;</button>
      <h3 style={{ marginBottom: '16px' }}>
        <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--am)' }} /> New Risk Assessment
      </h3>
      <EtoRiskAssessmentForm onSubmit={handle('Risk assessment submitted successfully')} onCancel={onCloseModal} />
    </div>

    <div className={`modal${activeModal === 'modal-eto-report-incident' ? ' active' : ''}`} id="modal-eto-report-incident" style={{ width: '660px', maxWidth: '92vw', maxHeight: '90vh', overflowY: 'auto' }}>
      <button type="button" className="close-btn" onClick={onCloseModal} aria-label="Close">&times;</button>
      <h3 style={{ marginBottom: '16px' }}>
        <i className="fa-solid fa-file-medical" style={{ color: 'var(--rd)' }} /> Report New Incident
      </h3>
      <EtoReportIncidentForm onSubmit={handle('Incident report submitted successfully')} onCancel={onCloseModal} />
    </div>

    <div className={`modal${activeModal === 'modal-eto-report-deficiency' ? ' active' : ''}`} id="modal-eto-report-deficiency" style={{ width: '660px', maxWidth: '92vw', maxHeight: '90vh', overflowY: 'auto' }}>
      <button type="button" className="close-btn" onClick={onCloseModal} aria-label="Close">&times;</button>
      <h3 style={{ marginBottom: '16px' }}>
        <i className="fa-solid fa-clipboard-question" style={{ color: 'var(--am)' }} /> Report New Deficiency
      </h3>
      <EtoReportDeficiencyForm onSubmit={handle('Deficiency submitted successfully')} onCancel={onCloseModal} />
    </div>

    <div className={`modal${activeModal === 'modal-eto-daily-report' ? ' active' : ''}`} id="modal-eto-daily-report" style={{ width: '760px', maxWidth: '96vw', maxHeight: '90vh', overflowY: 'auto' }}>
      <button type="button" className="close-btn" onClick={onCloseModal} aria-label="Close">&times;</button>
      <h3 style={{ marginBottom: '16px' }}>
        <i className="fa-solid fa-file-lines" style={{ color: 'var(--brand)' }} /> ETO Daily Status Report
      </h3>
      <EtoDailyReportForm onSubmit={handle('Daily report submitted to shore')} onCancel={onCloseModal} sessionInfo={sessionInfo} />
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
