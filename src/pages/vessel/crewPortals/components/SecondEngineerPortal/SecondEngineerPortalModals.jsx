import React from 'react';
import toast from 'react-hot-toast';
import NewWorkOrderForm from './forms/NewWorkOrderForm';
import OrbEntryForm from './forms/OrbEntryForm';
import ReportDeficiencyForm from './forms/ReportDeficiencyForm';
import NewRequisitionForm from './forms/NewRequisitionForm';
import RecordTrainingForm from './forms/RecordTrainingForm';
import CrewAppraisalForm from './forms/CrewAppraisalForm';
import ReportNcrForm from './forms/ReportNcrForm';
import RequestPtwForm from './forms/RequestPtwForm';
import NewRiskAssessmentForm from './forms/NewRiskAssessmentForm';
import ReportIncidentForm from './forms/ReportIncidentForm';
import NoonReportForm from './forms/NoonReportForm';
import OfficialLogEntryForm from './forms/OfficialLogEntryForm';

const SecondEngineerPortalModals = ({ activeModal, onCloseModal }) => {
  const handleCreateWorkOrder = () => {
    toast.success('Work order created successfully');
    onCloseModal();
  };

  const handleSaveDraft = () => {
    toast.success('Draft saved successfully');
    onCloseModal();
  };

  const handleSaveOrbEntry = () => {
    toast.success('ORB entry saved successfully');
    onCloseModal();
  };

  const handleSubmitDeficiency = () => {
    toast.success('Deficiency submitted successfully');
    onCloseModal();
  };

  const handleSubmitRequisition = () => {
    toast.success('Requisition submitted to C/E successfully');
    onCloseModal();
  };

  const handleSaveRequisitionDraft = () => {
    toast.success('Requisition draft saved');
    onCloseModal();
  };

  const handleSaveTrainingRecord = () => {
    toast.success('Training record saved successfully');
    onCloseModal();
  };

  const handleSubmitAppraisal = () => {
    toast.success('Appraisal submitted successfully');
    onCloseModal();
  };

  const handleSaveAppraisalDraft = () => {
    toast.success('Appraisal draft saved');
    onCloseModal();
  };

  const handleSubmitNcr = () => {
    toast.success('NCR submitted successfully');
    onCloseModal();
  };

  const handleSubmitPtw = () => {
    toast.success('PTW request submitted to C/E successfully');
    onCloseModal();
  };

  const handleSavePtwDraft = () => {
    toast.success('PTW draft saved');
    onCloseModal();
  };

  const handleSubmitRiskAssessment = () => {
    toast.success('Risk assessment submitted successfully');
    onCloseModal();
  };

  const handleSubmitIncident = () => {
    toast.success('Incident report submitted successfully');
    onCloseModal();
  };

  const handleSubmitNoonReport = () => {
    toast.success('Noon report submitted successfully');
    onCloseModal();
  };

  const handleSubmitLogEntry = () => {
    toast.success('Log entry submitted successfully');
    onCloseModal();
  };

  return (
    <>
      <div className={`modal${activeModal === 'modal-new-risk-assessment' ? ' active' : ''}`} id="modal-new-risk-assessment" style={{ width: '780px', maxWidth: '95vw', maxHeight: '90vh', overflowY: 'auto' }}>
        <button type="button" className="close-btn" onClick={onCloseModal} aria-label="Close">
          &times;
        </button>
        <h3 style={{ marginBottom: '16px' }}>
          <i className="fa-solid fa-scale-balanced" style={{ color: 'var(--am)' }} />
          {' '}New Risk Assessment
        </h3>
        <NewRiskAssessmentForm onSubmit={handleSubmitRiskAssessment} onCancel={onCloseModal} />
      </div>

      <div className={`modal${activeModal === 'modal-report-incident' ? ' active' : ''}`} id="modal-report-incident" style={{ width: '660px', maxWidth: '92vw', maxHeight: '90vh', overflowY: 'auto' }}>
        <button type="button" className="close-btn" onClick={onCloseModal} aria-label="Close">
          &times;
        </button>
        <h3 style={{ marginBottom: '16px' }}>
          <i className="fa-solid fa-burst" style={{ color: 'var(--rd)' }} />
          {' '}Report Safety Incident
        </h3>
        <ReportIncidentForm onSubmit={handleSubmitIncident} onCancel={onCloseModal} />
      </div>

      <div className={`modal${activeModal === 'modal-submit-noon-report' ? ' active' : ''}`} id="modal-submit-noon-report" style={{ width: '720px', maxWidth: '95vw', maxHeight: '90vh', overflowY: 'auto' }}>
        <button type="button" className="close-btn" onClick={onCloseModal} aria-label="Close">
          &times;
        </button>
        <h3 style={{ marginBottom: '16px' }}>
          <i className="fa-solid fa-file-lines" style={{ color: 'var(--brand)' }} />
          {' '}Engine Noon Report
        </h3>
        <NoonReportForm onSubmit={handleSubmitNoonReport} onCancel={onCloseModal} />
      </div>

      <div className={`modal${activeModal === 'modal-new-log-entry' ? ' active' : ''}`} id="modal-new-log-entry" style={{ width: '620px', maxWidth: '92vw', maxHeight: '90vh', overflowY: 'auto' }}>
        <button type="button" className="close-btn" onClick={onCloseModal} aria-label="Close">
          &times;
        </button>
        <h3 style={{ marginBottom: '16px' }}>
          <i className="fa-solid fa-book" style={{ color: 'var(--brand)' }} />
          {' '}New Official Log Entry
        </h3>
        <OfficialLogEntryForm onSubmit={handleSubmitLogEntry} onCancel={onCloseModal} />
      </div>

      <div className={`modal${activeModal === 'modal-request-ptw' ? ' active' : ''}`} id="modal-request-ptw" style={{ width: '680px', maxWidth: '92vw', maxHeight: '90vh', overflowY: 'auto' }}>
        <button type="button" className="close-btn" onClick={onCloseModal} aria-label="Close">
          &times;
        </button>
        <h3 style={{ marginBottom: '16px' }}>
          <i className="fa-solid fa-lock" style={{ color: 'var(--rd)' }} />
          {' '}Request Permit to Work
        </h3>
        <RequestPtwForm onSubmit={handleSubmitPtw} onCancel={handleSavePtwDraft} />
      </div>

      <div className={`modal${activeModal === 'modal-report-ncr' ? ' active' : ''}`} id="modal-report-ncr" style={{ width: '660px', maxWidth: '92vw', maxHeight: '90vh', overflowY: 'auto' }}>
        <button type="button" className="close-btn" onClick={onCloseModal} aria-label="Close">
          &times;
        </button>
        <h3 style={{ marginBottom: '16px' }}>
          <i className="fa-solid fa-shield-halved" style={{ color: 'var(--gn)' }} />
          {' '}Report Non-Conformity
        </h3>
        <ReportNcrForm onSubmit={handleSubmitNcr} onCancel={onCloseModal} />
      </div>

      <div className={`modal${activeModal === 'modal-crew-appraisal' ? ' active' : ''}`} id="modal-crew-appraisal" style={{ width: '700px', maxWidth: '92vw', maxHeight: '90vh', overflowY: 'auto' }}>
        <button type="button" className="close-btn" onClick={onCloseModal} aria-label="Close">
          &times;
        </button>
        <h3 style={{ marginBottom: '16px' }}>
          <i className="fa-solid fa-star" style={{ color: 'var(--am)' }} />
          {' '}Crew Appraisal Form
        </h3>
        <CrewAppraisalForm onSubmit={handleSubmitAppraisal} onCancel={handleSaveAppraisalDraft} />
      </div>

      <div className={`modal${activeModal === 'modal-record-training' ? ' active' : ''}`} id="modal-record-training" style={{ width: '640px', maxWidth: '92vw', maxHeight: '90vh', overflowY: 'auto' }}>
        <button type="button" className="close-btn" onClick={onCloseModal} aria-label="Close">
          &times;
        </button>
        <h3 style={{ marginBottom: '16px' }}>
          <i className="fa-solid fa-chalkboard-user" style={{ color: 'var(--tl)' }} />
          {' '}Record Training Session
        </h3>
        <RecordTrainingForm onSubmit={handleSaveTrainingRecord} onCancel={onCloseModal} />
      </div>

      <div className={`modal${activeModal === 'modal-new-requisition' ? ' active' : ''}`} id="modal-new-requisition" style={{ width: '860px', maxWidth: '94vw', maxHeight: '90vh', overflowY: 'auto' }}>
        <button type="button" className="close-btn" onClick={onCloseModal} aria-label="Close">
          &times;
        </button>
        <h3 style={{ marginBottom: '16px' }}>
          <i className="fa-solid fa-file-invoice" style={{ color: 'var(--bl)' }} />
          {' '}New Requisition
        </h3>
        <NewRequisitionForm onSubmit={handleSubmitRequisition} onCancel={handleSaveRequisitionDraft} />
      </div>

      <div className={`modal${activeModal === 'modal-report-deficiency' ? ' active' : ''}`} id="modal-report-deficiency" style={{ width: '700px', maxWidth: '92vw', maxHeight: '90vh', overflowY: 'auto' }}>
        <button type="button" className="close-btn" onClick={onCloseModal} aria-label="Close">
          &times;
        </button>
        <h3 style={{ marginBottom: '16px' }}>
          <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--am)' }} />
          {' '}Report New Deficiency
        </h3>
        <ReportDeficiencyForm onSubmit={handleSubmitDeficiency} onCancel={onCloseModal} />
      </div>

      <div className={`modal${activeModal === 'modal-new-orb-entry' ? ' active' : ''}`} id="modal-new-orb-entry" style={{ width: '640px', maxWidth: '92vw', maxHeight: '90vh', overflowY: 'auto' }}>
        <button type="button" className="close-btn" onClick={onCloseModal} aria-label="Close">
          &times;
        </button>
        <h3 style={{ marginBottom: '16px' }}>
          <i className="fa-solid fa-book" style={{ color: 'var(--gn)' }} />
          {' '}
          ORB Part I — New Entry
        </h3>
        <OrbEntryForm onSubmit={handleSaveOrbEntry} onCancel={onCloseModal} />
      </div>

      <div className={`modal${activeModal === 'modal-new-work-order' ? ' active' : ''}`} id="modal-new-work-order" style={{ width: '720px', maxWidth: '92vw', maxHeight: '90vh', overflowY: 'auto' }}>
        <button type="button" className="close-btn" onClick={onCloseModal} aria-label="Close">
          &times;
        </button>
        <h3 style={{ marginBottom: '16px' }}>
          <i className="fa-solid fa-clipboard-list" style={{ color: 'var(--brand)' }} />
          {' '}
          Create New Work Order
        </h3>
        <NewWorkOrderForm
          onSubmit={handleCreateWorkOrder}
          onCancel={handleSaveDraft}
        />
      </div>

      <div className={`modal${activeModal === 'modal-confirm' ? ' active' : ''}`} id="modal-confirm">
        <button type="button" className="close-btn" onClick={onCloseModal} aria-label="Close">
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
          <button type="button" className="btn btn-primary">
            Confirm
          </button>
        </div>
      </div>

      <div className={`modal${activeModal === 'modal-success' ? ' active' : ''}`} id="modal-success">
        <button type="button" className="close-btn" onClick={onCloseModal} aria-label="Close">
          &times;
        </button>
        <div style={{ textAlign: 'center', padding: '20px' }}>
          <i
            className="fa-solid fa-check-circle"
            style={{ fontSize: '48px', color: 'var(--gn)', marginBottom: '12px' }}
          />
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

export default SecondEngineerPortalModals;
