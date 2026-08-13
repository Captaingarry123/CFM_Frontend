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
        <select defaultValue="Electrical">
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
        <label>Found During</label>
        <select defaultValue="Routine Inspection">
          <option>Routine Inspection</option>
          <option>Testing</option>
          <option>Operation</option>
          <option>PMS Job</option>
          <option>PSC / Audit</option>
        </select>
      </div>
      <div className="form-group">
        <label>Priority</label>
        <select defaultValue="Normal">
          <option>Normal</option>
          <option>High</option>
          <option>Urgent</option>
          <option>Critical</option>
        </select>
      </div>
      <div className="form-group">
        <label>Target Rectification Date</label>
        <input type="date" />
      </div>
      <div className="form-group">
        <label>Location</label>
        <input type="text" placeholder="e.g., ECR, MSB Room" />
      </div>
    </div>
    <div className="form-group">
      <label>Description</label>
      <textarea placeholder="Describe the deficiency..." style={{ minHeight: '80px' }} />
    </div>
    <div className="form-group">
      <label>Proposed Action</label>
      <textarea placeholder="What needs to be done..." style={{ minHeight: '70px' }} />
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
      </select>
    </div>
    <div className="form-actions">
      <button type="button" className="btn btn-primary" {...(onSubmit ? { onClick: onSubmit } : {})}>
        <i className="fa-solid fa-paper-plane" /> Submit Deficiency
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

export default EtoReportDeficiencyForm;
