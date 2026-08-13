import React from 'react';

const ReportIncidentForm = ({ onSubmit, onCancel }) => (
  <>
    <div className="form-grid">
      <div className="form-group">
        <label>Incident Date/Time</label>
        <input type="datetime-local" />
      </div>
      <div className="form-group">
        <label>Type</label>
        <select defaultValue="Near Miss">
          <option>Near Miss</option>
          <option>Unsafe Act</option>
          <option>Unsafe Condition</option>
          <option>Equipment Failure</option>
          <option>Injury</option>
          <option>Environmental Release</option>
        </select>
      </div>
      <div className="form-group">
        <label>Location</label>
        <input type="text" placeholder="Exact location" />
      </div>
      <div className="form-group">
        <label>Severity</label>
        <select defaultValue="Medium">
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
          <option>Critical</option>
        </select>
      </div>
      <div className="form-group">
        <label>Injuries?</label>
        <select defaultValue="No injuries">
          <option>No injuries</option>
          <option>First Aid</option>
          <option>Medical Treatment</option>
          <option>Lost Time</option>
        </select>
      </div>
      <div className="form-group">
        <label>Environmental Impact?</label>
        <select defaultValue="None">
          <option>None</option>
          <option>Contained on deck</option>
          <option>Overboard release</option>
        </select>
      </div>
    </div>
    <div className="form-group">
      <label>Description</label>
      <textarea placeholder="What happened, sequence of events..." style={{ minHeight: '80px' }} />
    </div>
    <div className="form-group">
      <label>Immediate Action Taken</label>
      <textarea placeholder="What was done immediately to address the situation..." style={{ minHeight: '70px' }} />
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
      <button type="button" className="btn btn-danger" {...(onSubmit ? { onClick: onSubmit } : {})}>
        <i className="fa-solid fa-paper-plane" /> Submit Report
      </button>
      <button type="button" className="btn btn-outline">
        <i className="fa-solid fa-save" /> Save Draft
      </button>
      {onCancel && (
        <button type="button" className="btn btn-outline" onClick={onCancel}>
          Cancel
        </button>
      )}
    </div>
  </>
);

export default ReportIncidentForm;
