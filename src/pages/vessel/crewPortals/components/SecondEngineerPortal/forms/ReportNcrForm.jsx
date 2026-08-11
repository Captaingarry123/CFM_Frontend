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
      <div className="form-group full">
        <label>Description</label>
        <textarea placeholder="Detailed description of the non-conformity..." />
      </div>
      <div className="form-group full">
        <label>Proposed Corrective Action</label>
        <textarea placeholder="Proposed action to address the NCR..." />
      </div>
    </div>
    <div className="form-actions">
      <button
        type="button"
        className="btn btn-primary"
        {...(onSubmit ? { onClick: onSubmit } : {})}
      >
        Submit NCR
      </button>
      <button
        type="button"
        className="btn btn-outline"
        {...(onCancel ? { onClick: onCancel } : {})}
      >
        Cancel
      </button>
    </div>
  </>
);

export default ReportNcrForm;
