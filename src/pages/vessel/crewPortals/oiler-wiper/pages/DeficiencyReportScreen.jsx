import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import { OW_USER, DEFICIENCY_REPORTS, DEFICIENCY_LOCATIONS } from '../shared/data/oilerWiperPortalData';

const reportColumns = ['ID', 'Date', 'Location', 'Description', 'Reported To', 'Status'];

const DeficiencyReportScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;

  const listTab = (
  <>
    <AlertBox variant="info" icon="fa-solid fa-triangle-exclamation">
      <strong>Report any equipment or structural deficiencies you find during rounds or tasks.</strong>
      Submit to the responsible Engineer for action.
    </AlertBox>
    <DataTable
      columns={reportColumns}
      rows={DEFICIENCY_REPORTS}
      renderCell={(col, row) => {
        if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
        const keyMap = {
          ID: 'id', Date: 'date', Location: 'location', Description: 'description', 'Reported To': 'reportedTo',
        };
        return row[keyMap[col]];
      }}
    />
  </>
  );

  const newTab = (
  <>
    <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>Report New Deficiency</h4>
    <div className="form-grid">
      <div className="form-group">
        <label>Date Found</label>
        <input type="date" defaultValue={OW_USER.reportDate} />
      </div>
      <div className="form-group">
        <label>Location</label>
        <select defaultValue={DEFICIENCY_LOCATIONS[0]}>
          {DEFICIENCY_LOCATIONS.map((loc) => <option key={loc}>{loc}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label>Severity</label>
        <select defaultValue="Medium — Needs repair">
          <option>Low — Inconvenience</option>
          <option>Medium — Needs repair</option>
          <option>High — Safety concern</option>
          <option>Critical — Immediate danger</option>
        </select>
      </div>
      <div className="form-group">
        <label>Category</label>
        <select defaultValue="Oil/Fuel leak">
          {['Oil/Fuel leak', 'Water leak', 'Unusual noise/vibration', 'High temperature', 'Structural (floor plates, handrails, ladders)', 'Electrical', 'Safety equipment', 'Lighting', 'Ventilation'].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
    </div>
    <div className="form-group">
      <label>What Did You Find?</label>
      <textarea placeholder="Describe the deficiency — where exactly, what it looks like, how serious..." />
    </div>
    <div className="form-group">
      <label>What Did You Do Right Away?</label>
      <textarea placeholder="e.g. Placed drip tray, secured area, informed OOW verbally..." />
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
      <select defaultValue={OW_USER.thirdEngineer}>
        <option>{OW_USER.thirdEngineer}</option>
        <option>{OW_USER.secondEngineer}</option>
        <option>{OW_USER.chiefEngineer}</option>
      </select>
    </div>
    <div className="form-actions">
      <button type="button" className="btn btn-primary">
        <i className="fa-solid fa-paper-plane" />
        Submit Report
      </button>
      <button type="button" className="btn btn-outline">
        <i className="fa-solid fa-save" />
        Save Draft
      </button>
    </div>
  </>
  );

  return (
    <PortalCard icon="fa-solid fa-triangle-exclamation" title="Deficiency Report" padding="0">
      <PortalTabPanel
        tabGroup="df"
        tabPrefix="df"
        activeTabs={activeTabs}
        onTab={onTab}
        tabs={[
          { label: 'My Reports', content: listTab },
          { label: 'Report New', content: newTab },
        ]}
      />
    </PortalCard>
  );
};

export default DeficiencyReportScreen;
