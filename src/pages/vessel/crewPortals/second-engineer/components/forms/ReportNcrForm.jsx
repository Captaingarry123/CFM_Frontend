import React from 'react';

const ReportNcrForm = ({ onSubmit, onCancel }) => (
  <>
    <div className="form-grid">
      <div className="form-group">
        <label>NCR Title</label>
        <input type="text" placeholder="Brief description" />
      </div>
      <div className="form-group">
        <label>Category</label>
        <select defaultValue="Maintenance">
          <option>Maintenance</option>
          <option>Safety</option>
          <option>Environmental</option>
          <option>Documentation</option>
          <option>Equipment Failure</option>
        </select>
      </div>
      <div className="form-group">
        <label>SMS Reference</label>
        <input type="text" placeholder="SMS procedure number" />
      </div>
      <div className="form-group">
        <label>Severity</label>
        <select defaultValue="Major">
          <option>Major</option>
          <option>Minor</option>
          <option>Observation</option>
        </select>
      </div>
    </div>
    <div className="form-group">
      <label>Description</label>
      <textarea placeholder="Detailed description of the non-conformity..." style={{ minHeight: '80px' }} />
    </div>
    <div className="form-group">
      <label>Proposed Corrective Action</label>
      <textarea placeholder="Proposed action to address the NCR..." style={{ minHeight: '70px' }} />
    </div>
    <div className="form-group"><label>Evidence</label></div>
    <div className="form-grid">
      <div className="form-group">
        <label>Photo Evidence</label>
        <button type="button" className="btn btn-outline">
          <i className="fa-solid fa-camera" /> Upload Photos
        </button>
      </div>
      <div className="form-group">
        <label>Documents</label>
        <button type="button" className="btn btn-outline">
          <i className="fa-solid fa-paperclip" /> Attach Documents
        </button>
      </div>
    </div>
    <div className="form-group">
      <label>Submit To</label>
      <select defaultValue="C/E — Chief Engineer">
        <option>C/E — Chief Engineer</option>
        <option>Master — Capt. Anderson</option>
        <option>DPA / Company</option>
      </select>
    </div>
    <div className="form-actions">
      <button type="button" className="btn btn-primary" {...(onSubmit ? { onClick: onSubmit } : {})}>
        <i className="fa-solid fa-paper-plane" /> Submit NCR
      </button>
      <button type="button" className="btn btn-outline">
        <i className="fa-solid fa-save" /> Save Draft
      </button>
      <button type="button" className="btn btn-outline" {...(onCancel ? { onClick: onCancel } : {})}>
        Cancel
      </button>
    </div>
  </>
);

export default ReportNcrForm;
