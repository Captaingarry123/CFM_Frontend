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
        <select>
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
        <select>
          <option>Minor</option>
          <option>Major</option>
          <option>Critical</option>
        </select>
      </div>
      <div className="form-group">
        <label>Description</label>
        <textarea placeholder="Detailed description of the non-conformity..." />
      </div>
      <div className="form-group">
        <label>Proposed Corrective Action</label>
        <textarea placeholder="Describe proposed corrective action..." />
      </div>
    </div>
    <div className="form-actions">
      <button type="button" className="btn btn-primary" {...(onSubmit ? { onClick: onSubmit } : {})}>
        <i className="fa-solid fa-paper-plane" /> Submit NCR
      </button>
      <button type="button" className="btn btn-outline" {...(onCancel ? { onClick: onCancel } : {})}>
        Cancel
      </button>
    </div>
  </>
);

export default EtoReportNcrForm;
