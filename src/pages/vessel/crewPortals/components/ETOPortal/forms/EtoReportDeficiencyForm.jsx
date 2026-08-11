import React from 'react';

const EtoReportDeficiencyForm = ({ onSubmit, onCancel }) => (
  <>
    <div className="form-grid">
      <div className="form-group">
        <label>Equipment</label>
        <input type="text" placeholder="e.g., UPS-03" />
      </div>
      <div className="form-group">
        <label>Category</label>
        <select>
          <option>Electrical</option>
          <option>Electronics</option>
          <option>Navigation</option>
          <option>Communication</option>
          <option>Automation</option>
          <option>IT</option>
          <option>Safety Systems</option>
        </select>
      </div>
      <div className="form-group">
        <label>Description</label>
        <textarea placeholder="Describe the deficiency..." />
      </div>
      <div className="form-group">
        <label>Found During</label>
        <select>
          <option>Routine Inspection</option>
          <option>Testing</option>
          <option>Operation</option>
          <option>PMS Job</option>
          <option>PSC / Audit</option>
        </select>
      </div>
      <div className="form-group">
        <label>Priority</label>
        <select>
          <option>Normal</option>
          <option>High</option>
          <option>Urgent</option>
          <option>Critical</option>
        </select>
      </div>
      <div className="form-group">
        <label>Proposed Action</label>
        <textarea placeholder="What needs to be done..." />
      </div>
    </div>
    <div className="form-actions">
      <button type="button" className="btn btn-primary" {...(onSubmit ? { onClick: onSubmit } : {})}>
        <i className="fa-solid fa-save" /> Submit Deficiency
      </button>
      <button type="button" className="btn btn-outline" {...(onCancel ? { onClick: onCancel } : {})}>
        Cancel
      </button>
    </div>
  </>
);

export default EtoReportDeficiencyForm;
