import React from 'react';

const NewWorkOrderForm = ({ showHeading = false, onCancel, onSubmit, submitLabel = 'Create Work Order' }) => (
  <>
    {showHeading && (
      <h4 style={{ marginBottom: '12px' }}>
        Create New Work Order
      </h4>
    )}
    <div className="form-grid">
      <div className="form-group">
        <label>Work Order Title</label>
        <input type="text" placeholder="Brief description of work" />
      </div>
      <div className="form-group">
        <label>Component / Equipment</label>
        <select defaultValue="">
          <option value="" disabled>Select...</option>
          <option>Main Engine</option>
          <option>Aux Engine #1</option>
          <option>Aux Engine #2</option>
          <option>Aux Engine #3</option>
          <option>Boiler</option>
          <option>Purifier</option>
          <option>Compressor</option>
          <option>Steering Gear</option>
          <option>Refrigeration</option>
          <option>Pumps</option>
          <option>Electrical</option>
          <option>Other</option>
        </select>
      </div>
      <div className="form-group">
        <label>Priority</label>
        <select defaultValue="Critical">
          <option>Critical</option>
          <option>High</option>
          <option>Normal</option>
          <option>Low</option>
        </select>
      </div>
      <div className="form-group">
        <label>Assigned To</label>
        <select data-se-crew-select="assigned" defaultValue="2/E">
          <option>2/E</option>
          <option>3/E</option>
          <option>4/E</option>
          <option>Motorman</option>
          <option>Oiler</option>
          <option>Wiper</option>
        </select>
      </div>
      <div className="form-group">
        <label>Due Date</label>
        <input type="date" />
      </div>
      <div className="form-group">
        <label>Estimated Hours</label>
        <input type="number" placeholder="0" />
      </div>
      <div className="form-group full">
        <label>Detailed Description</label>
        <textarea placeholder="Describe the work to be performed, tools required, safety precautions..." />
      </div>
      <div className="form-group full">
        <label>Spare Parts Required</label>
        <textarea placeholder="List required spare parts and quantities..." />
      </div>
      <div className="form-group">
        <label>PTW Required?</label>
        <select defaultValue="No">
          <option>No</option>
          <option>Yes — Hot Work</option>
          <option>Yes — Enclosed Space</option>
          <option>Yes — Working Aloft</option>
          <option>Yes — Electrical</option>
        </select>
      </div>
      <div className="form-group">
        <label>Risk Assessment</label>
        <select defaultValue="Standard RA exists">
          <option>Standard RA exists</option>
          <option>New RA required</option>
        </select>
      </div>
    </div>
    <div className="form-actions">
      <button
        type="button"
        className="btn btn-primary"
        {...(onSubmit ? { onClick: onSubmit } : {})}
      >
        <i className="fa-solid fa-plus" />
        {submitLabel}
      </button>
      <button
        type="button"
        className="btn btn-outline"
        {...(onCancel ? { onClick: onCancel } : {})}
      >
        Save Draft
      </button>
    </div>
  </>
);

export default NewWorkOrderForm;
