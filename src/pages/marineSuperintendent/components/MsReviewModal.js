import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Anchor } from 'lucide-react';
import toast from 'react-hot-toast';

const MsReviewModal = ({ data, onClose }) => {
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const handleSubmit = () => {
    toast.success(`Review submitted for: ${data.item}`);
    onClose();
  };

  const handleSaveDraft = () => {
    toast.success('Draft saved');
  };

  return createPortal(
    <div className="rv-modal-overlay" role="presentation" onClick={onClose}>
      <div
        className="rv-panel rv-modal ms-review-modal"
        role="dialog"
        aria-modal="true"
        aria-label={data.title}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="rv-modal-head">
          <h4>
            <Anchor size={15} strokeWidth={2} className="ms-card-icon" aria-hidden="true" />
            Marine Superintendent Review — {data.title}
          </h4>
          <button type="button" className="rv-modal-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <div className="ms-review-grid-2">
          <div className="fg">
            <label>Item Under Review</label>
            <input defaultValue={data.item} readOnly />
          </div>
          <div className="fg">
            <label>Finding / Observation</label>
            <input defaultValue={data.finding} readOnly />
          </div>
        </div>

        <div className="fg">
          <label>Details</label>
          <textarea rows={3} readOnly defaultValue={data.details} />
        </div>

        <div className="ms-review-grid-2">
          <div className="fg">
            <label>Action Decision</label>
            <select defaultValue="">
              <option value="">— Select Action —</option>
              <option value="close">Close — No Further Action</option>
              <option value="instruct-master">Instruct Master</option>
              <option value="instruct-co">Instruct Chief Officer</option>
              <option value="instruct-safety-officer">Instruct Safety Officer</option>
              <option value="instruct-ce">Instruct Chief Engineer</option>
              <option value="approve-action-plan">Approve Action Plan</option>
              <option value="escalate-td">Escalate to Tech Director</option>
              <option value="escalate-om">Escalate to Ops Manager</option>
              <option value="escalate-dpa">Escalate to DPA</option>
              <option value="coord-ts">Coordinate with Tech Superintendent</option>
              <option value="coord-pc">Coordinate with Port Captain</option>
              <option value="coord-class">Coordinate with Class Surveyor</option>
              <option value="coord-flag">Coordinate with Flag State</option>
              <option value="hold">Hold for Review</option>
            </select>
          </div>
          <div className="fg">
            <label>Priority</label>
            <select defaultValue="medium">
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        <div className="ms-review-grid-2">
          <div className="fg">
            <label>Assign Follow-up</label>
            <select defaultValue="Master">
              <optgroup label="Vessel Officers">
                <option>Master</option>
                <option>Chief Officer</option>
                <option>Safety Officer</option>
                <option>Chief Engineer</option>
              </optgroup>
              <optgroup label="Shore Team">
                <option>Tech Superintendent</option>
                <option>Port Captain</option>
                <option>Ops Officer</option>
              </optgroup>
              <optgroup label="External">
                <option>Class Surveyor</option>
                <option>Flag State Inspector</option>
                <option>Vetting Inspector</option>
                <option>PSC Authority</option>
              </optgroup>
              <optgroup label="Escalation">
                <option>Tech Director</option>
                <option>Operations Manager</option>
                <option>DPA</option>
                <option>MD/Fleet Director</option>
              </optgroup>
            </select>
          </div>
          <div className="fg">
            <label>Due Date</label>
            <input type="date" defaultValue="2026-08-15" />
          </div>
        </div>

        <div className="fg">
          <label>Marine Superintendent Remarks</label>
          <textarea rows={3} placeholder="Enter review remarks, instructions, or observations..." />
        </div>

        <div className="rv-actions">
          <button type="button" className="rv-btn rv-save" onClick={handleSubmit}>
            Submit Review
          </button>
          <button type="button" className="rv-btn rv-instruct" onClick={handleSaveDraft}>
            Save Draft
          </button>
          <button type="button" className="rv-btn rv-cancel" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default MsReviewModal;
