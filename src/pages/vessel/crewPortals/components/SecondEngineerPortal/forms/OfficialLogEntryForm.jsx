import React from 'react';

const OfficialLogEntryForm = ({ onSubmit, onCancel }) => (
  <>
    <div className="form-grid">
      <div className="form-group">
        <label>Date</label>
        <input type="date" />
      </div>
      <div className="form-group">
        <label>Category</label>
        <select>
          <option>Routine</option>
          <option>Maintenance</option>
          <option>Bunkering</option>
          <option>Safety</option>
          <option>Emergency</option>
          <option>Equipment Failure</option>
          <option>Environmental</option>
        </select>
      </div>
      <div className="form-group full">
        <label>Log Entry</label>
        <textarea placeholder="Official log book entry..." rows="4" />
      </div>
      <div className="form-group">
        <label>Entered By</label>
        <input className="se-readonly se-recorded-by" type="text" readOnly />
      </div>
      <div className="form-group">
        <label>Countersigned By</label>
        <select>
          <option>C/E</option>
          <option>Master</option>
        </select>
      </div>
    </div>
    <div className="form-actions">
      <button type="button" className="btn btn-primary" {...(onSubmit ? { onClick: onSubmit } : {})}>
        Submit Entry
      </button>
      <button type="button" className="btn btn-outline" {...(onCancel ? { onClick: onCancel } : {})}>
        Cancel
      </button>
    </div>
  </>
);

export default OfficialLogEntryForm;
