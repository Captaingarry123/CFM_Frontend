import React from 'react';
import { PortalCard } from '../../shared';
import { COOK_USER, NOTIFICATION_SETTINGS } from '../data/cookStewardPortalData';

const SettingsScreen = () => (
  <PortalCard icon="fa-solid fa-cog" title="Settings">
    <h4 style={{ marginBottom: '14px', fontSize: '14px' }}>My Profile</h4>
    <div className="form-grid">
      <div className="form-group"><label>Name</label><input type="text" defaultValue={COOK_USER.name} readOnly /></div>
      <div className="form-group"><label>Rank</label><input type="text" defaultValue={COOK_USER.rank} readOnly /></div>
      <div className="form-group"><label>Employee ID</label><input type="text" defaultValue={COOK_USER.employeeId} readOnly /></div>
      <div className="form-group"><label>Nationality</label><input type="text" defaultValue={COOK_USER.nationality} readOnly /></div>
    </div>

    <h4 style={{ margin: '18px 0 14px', fontSize: '14px' }}>Vessel</h4>
    <div className="form-grid">
      <div className="form-group"><label>Vessel</label><input type="text" defaultValue="MV Pacific Voyager" readOnly /></div>
      <div className="form-group"><label>IMO</label><input type="text" defaultValue="9876543" readOnly /></div>
      <div className="form-group"><label>Flag</label><input type="text" defaultValue="Panama" readOnly /></div>
      <div className="form-group"><label>Class</label><input type="text" defaultValue="Lloyd's Register" readOnly /></div>
    </div>

    <h4 style={{ margin: '18px 0 14px', fontSize: '14px' }}>Duty</h4>
    <div className="form-grid">
      <div className="form-group"><label>Work Hours</label><input type="text" defaultValue="0500-1900 (14h, 1h break)" readOnly /></div>
      <div className="form-group"><label>Department</label><input type="text" defaultValue="Catering / Hotel" readOnly /></div>
      <div className="form-group"><label>Reports To</label><input type="text" defaultValue="Master — Capt. Anderson" readOnly /></div>
      <div className="form-group"><label>Responsibility</label><input type="text" defaultValue="Galley Management, Meal Planning, Provisions, HACCP" readOnly /></div>
    </div>

    <h4 style={{ margin: '18px 0 14px', fontSize: '14px' }}>My Staff</h4>
    <div className="form-grid">
      <div className="form-group"><label>Steward</label><input type="text" defaultValue="Garcia, Jose (Filipino)" readOnly /></div>
      <div className="form-group"><label>Messman</label><input type="text" defaultValue="Reyes, Marco (Filipino)" readOnly /></div>
    </div>

    <h4 style={{ margin: '18px 0 14px', fontSize: '14px' }}>Notifications</h4>
    {NOTIFICATION_SETTINGS.map((label) => (
      <div key={label} className="checklist-item">
        <input type="checkbox" defaultChecked />
        {label}
      </div>
    ))}

    <div className="form-actions">
      <button type="button" className="btn btn-primary">
        <i className="fa-solid fa-save" />
        Save Settings
      </button>
    </div>
  </PortalCard>
);

export default SettingsScreen;
