import React from 'react';

const EtoReportIncidentForm = ({ onSubmit, onCancel }) => (
  <>
    <div className="form-grid">
      <div className="form-group">
        <label>Incident Type</label>
        <select defaultValue="Near-Miss">
          <option>Equipment Failure</option>
          <option>Blackout / Power Loss</option>
          <option>Fire / Smoke</option>
          <option>Injury</option>
          <option>Near-Miss</option>
          <option>Environmental</option>
          <option>Cyber Incident</option>
          <option>Communication Failure</option>
        </select>
      </div>
      <div className="form-group">
        <label>Date &amp; Time</label>
        <input type="datetime-local" />
      </div>
      <div className="form-group">
        <label>Location</label>
        <input type="text" placeholder="e.g., Main Switchboard Room" />
      </div>
      <div className="form-group">
        <label>Severity</label>
        <select defaultValue="Moderate">
          <option>Minor</option>
          <option>Moderate</option>
          <option>Serious</option>
          <option>Critical</option>
        </select>
      </div>
      <div className="form-group">
        <label>Equipment Affected</label>
        <input type="text" placeholder="e.g., DG2, Main Bus" />
      </div>
      <div className="form-group">
        <label>Injuries</label>
        <select defaultValue="None">
          <option>None</option>
          <option>First Aid</option>
          <option>Medical Treatment</option>
          <option>Serious</option>
        </select>
      </div>
    </div>
    <div className="form-group">
      <label>Description</label>
      <textarea placeholder="Detailed description of the incident..." style={{ minHeight: '80px' }} />
    </div>
    <div className="form-group">
      <label>Immediate Actions Taken</label>
      <textarea placeholder="What was done immediately..." style={{ minHeight: '70px' }} />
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
        <i className="fa-solid fa-paper-plane" /> Submit Incident Report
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

export default EtoReportIncidentForm;
