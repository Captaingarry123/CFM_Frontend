import React from 'react';

const EtoRecordTrainingForm = ({ onSubmit, onCancel }) => (
  <>
    <div className="form-grid">
      <div className="form-group">
        <label>Training Topic</label>
        <input type="text" placeholder="e.g., High Voltage Safety" />
      </div>
      <div className="form-group">
        <label>Type</label>
        <select>
          <option>Toolbox Talk</option>
          <option>On-the-Job Training</option>
          <option>Drill</option>
          <option>CBT</option>
          <option>External</option>
        </select>
      </div>
      <div className="form-group">
        <label>Date</label>
        <input type="date" />
      </div>
      <div className="form-group">
        <label>Duration (minutes)</label>
        <input type="number" placeholder="30" />
      </div>
      <div className="form-group">
        <label>Trainer</label>
        <input type="text" defaultValue="ETO" />
      </div>
      <div className="form-group">
        <label>Attendees</label>
        <textarea placeholder="List attendees..." />
      </div>
    </div>
    <div className="form-actions">
      <button type="button" className="btn btn-primary" {...(onSubmit ? { onClick: onSubmit } : {})}>
        <i className="fa-solid fa-save" /> Save Training Record
      </button>
      <button type="button" className="btn btn-outline" {...(onCancel ? { onClick: onCancel } : {})}>
        Cancel
      </button>
    </div>
  </>
);

export default EtoRecordTrainingForm;
