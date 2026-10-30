import React from 'react';

const OrbEntryForm = ({ onCancel, onSubmit }) => (
  <>
    <div className="form-grid">
      <div className="form-group">
        <label>Date</label>
        <input type="date" />
      </div>
      <div className="form-group">
        <label>Code</label>
        <select defaultValue="(C) Collection of oil residues">
          <option>(C) Collection of oil residues</option>
          <option>(D) Disposal of oil residues</option>
          <option>(E) Discharge overboard through OWS</option>
          <option>(G) Bunkering operations</option>
          <option>(H) Condition of OWS</option>
          <option>(I) Accidental discharge</option>
        </select>
      </div>
      <div className="form-group full">
        <label>Item Details</label>
        <textarea placeholder="Entry per MARPOL format..." />
      </div>
      <div className="form-group">
        <label>Position</label>
        <input type="text" placeholder="Lat/Long or At Sea/Port" />
      </div>
      <div className="form-group">
        <label>Signed By</label>
        <input type="text" className="se-recorded-by" readOnly />
      </div>
    </div>
    <div className="form-actions">
      <button
        type="button"
        className="btn btn-primary"
        {...(onSubmit ? { onClick: onSubmit } : {})}
      >
        Save ORB Entry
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

export default OrbEntryForm;
