import React from 'react';

const EtoReportNcrForm = ({ onSubmit, onCancel }) => (
  <>
    <div className="form-grid">
      <div className="form-group">
        <label>NCR Title</label>
        <input type="text" placeholder="Brief description of non-conformity" />
      </div>
      <div className="form-group">
        <label>Category</label>
        <select defaultValue="Electrical">
          <option>Electrical</option>
          <option>Electronics</option>
          <option>Automation</option>
          <option>IT/Cyber</option>
          <option>Safety</option>
          <option>Procedural</option>
        </select>
      </div>
      <div className="form-group">
        <label>SMS Reference</label>
        <input type="text" placeholder="e.g., SP-010" />
      </div>
      <div className="form-group">
        <label>Severity</label>
        <select defaultValue="Minor">
          <option>Minor</option>
          <option>Major</option>
          <option>Critical</option>
        </select>
      </div>
    </div>
    <div className="form-group">
      <label>Description</label>
      <textarea placeholder="Detailed description of the non-conformity..." style={{ minHeight: '80px' }} />
    </div>
    <div className="form-group">
      <label>Proposed Corrective Action</label>
      <textarea placeholder="Describe proposed corrective action..." style={{ minHeight: '70px' }} />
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

export default EtoReportNcrForm;
