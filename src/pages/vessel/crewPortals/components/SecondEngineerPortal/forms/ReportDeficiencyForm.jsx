import React from 'react';

const ReportDeficiencyForm = ({ onSubmit, onCancel }) => (
  <>
    <div className="form-grid">
      <div className="form-group">
        <label>Title</label>
        <input type="text" placeholder="Brief description" />
      </div>
      <div className="form-group">
        <label>Source</label>
        <select defaultValue="Watch Report">
          <option>Watch Report</option>
          <option>Internal Audit</option>
          <option>PSC Inspection</option>
          <option>Class Survey</option>
          <option>Condition Monitoring</option>
          <option>SIRE/CDI</option>
          <option>Superintendent Visit</option>
        </select>
      </div>
      <div className="form-group">
        <label>Severity</label>
        <select defaultValue="Critical">
          <option>Critical</option>
          <option>Major</option>
          <option>Minor</option>
          <option>Observation</option>
        </select>
      </div>
      <div className="form-group">
        <label>Component / Area</label>
        <select defaultValue="Main Engine">
          <option>Main Engine</option>
          <option>Aux Engine</option>
          <option>Boiler</option>
          <option>Purifier</option>
          <option>Pump</option>
          <option>Compressor</option>
          <option>Electrical</option>
          <option>Piping</option>
          <option>Other</option>
        </select>
      </div>
      <div className="form-group">
        <label>Target Rectification Date</label>
        <input type="date" />
      </div>
      <div className="form-group">
        <label>Assigned To</label>
        <select data-se-crew-select="assigned" defaultValue="2/E">
          <option>2/E</option>
          <option>3/E</option>
          <option>4/E</option>
          <option>Motorman</option>
        </select>
      </div>
    </div>
    <div className="form-group">
      <label>Detailed Description</label>
      <textarea placeholder="Describe the deficiency, when noticed, impact on operations..." style={{ minHeight: '80px' }} />
    </div>
    <div className="form-group">
      <label>Immediate Action Taken</label>
      <textarea placeholder="Actions taken immediately..." style={{ minHeight: '70px' }} />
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

export default ReportDeficiencyForm;
