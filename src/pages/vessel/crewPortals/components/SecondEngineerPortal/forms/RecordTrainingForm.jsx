import React from 'react';

const RecordTrainingForm = ({ onSubmit, onCancel }) => (
  <>
    <div className="form-grid">
      <div className="form-group">
        <label>Training Date</label>
        <input type="date" />
      </div>
      <div className="form-group">
        <label>Training Type</label>
        <select defaultValue="On-the-Job Training">
          <option>On-the-Job Training</option>
          <option>Classroom</option>
          <option>CBT (Computer Based)</option>
          <option>Drill</option>
          <option>External</option>
        </select>
      </div>
      <div className="form-group">
        <label>Topic</label>
        <input type="text" placeholder="Training topic" />
      </div>
      <div className="form-group">
        <label>Instructor</label>
        <select defaultValue="2/E">
          <option>2/E</option>
          <option>C/E</option>
          <option>3/E</option>
          <option>External</option>
        </select>
      </div>
      <div className="form-group full">
        <label>Participants</label>
        <textarea placeholder="List participants..." />
      </div>
      <div className="form-group">
        <label>Duration (hours)</label>
        <input type="number" placeholder="0" />
      </div>
      <div className="form-group">
        <label>Result</label>
        <select defaultValue="Satisfactory">
          <option>Satisfactory</option>
          <option>Needs Improvement</option>
          <option>Re-training Required</option>
        </select>
      </div>
    </div>
    <div className="form-actions">
      <button
        type="button"
        className="btn btn-primary"
        {...(onSubmit ? { onClick: onSubmit } : {})}
      >
        Save Training Record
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

export default RecordTrainingForm;
