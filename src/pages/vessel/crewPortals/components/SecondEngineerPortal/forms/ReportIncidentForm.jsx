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
        <select>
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
        <select>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
          <option>Critical</option>
        </select>
      </div>
      <div className="form-group full">
        <label>Description</label>
        <textarea placeholder="What happened, sequence of events..." />
      </div>
      <div className="form-group full">
        <label>Immediate Action Taken</label>
        <textarea placeholder="What was done immediately to address the situation..." />
      </div>
      <div className="form-group">
        <label>Injuries?</label>
        <select>
          <option>No injuries</option>
          <option>First Aid</option>
          <option>Medical Treatment</option>
          <option>Lost Time</option>
        </select>
      </div>
      <div className="form-group">
        <label>Environmental Impact?</label>
        <select>
          <option>None</option>
          <option>Contained on deck</option>
          <option>Overboard release</option>
        </select>
      </div>
    </div>
    <div className="form-actions">
      <button type="button" className="btn btn-danger" {...(onSubmit ? { onClick: onSubmit } : {})}>
        <i className="fa-solid fa-paper-plane" /> Submit Report
      </button>
      <button type="button" className="btn btn-outline" {...(onCancel ? { onClick: onCancel } : {})}>
        Save Draft
      </button>
    </div>
  </>
);

export default ReportIncidentForm;
