import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import { BOSUN_USER, CREW_LOCATIONS, INC_CLOSE_CHECKLIST, RECENT_INCIDENTS } from '../data/bosunPortalData';

const IncidentsScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;

  const recentTab = (
    <DataTable
      columns={['Inc No.', 'Date', 'Type', 'Description', 'Severity', 'Status', 'Action']}
      rows={RECENT_INCIDENTS}
      renderCell={(col, row) => {
        if (col === 'Severity') return <StatusBadge variant={row.severity}>{row.severityLabel}</StatusBadge>;
        if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
        if (col === 'Action') return <button type="button" className="btn btn-sm btn-outline">View</button>;
        const keyMap = { 'Inc No.': 'incNo', Date: 'date', Type: 'type', Description: 'description' };
        return row[keyMap[col]];
      }}
    />
  );

  const newTab = (
    <>
      <AlertBox variant="danger" icon="fa-solid fa-burst">
        <strong>Report any incident, near miss, or unsafe condition immediately.</strong>
        All reports are confidential and reviewed by C/O and Master.
      </AlertBox>
      <div className="form-grid">
        <div className="form-group">
          <label>Incident Type</label>
          <select defaultValue="Near Miss">
            {['Near Miss', 'Minor Injury', 'Major Injury', 'Property Damage', 'Environmental', 'Unsafe Condition'].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Reported By</label>
          <input type="text" defaultValue={BOSUN_USER.fullName} readOnly />
        </div>
        <div className="form-group">
          <label>Date / Time</label>
          <input type="datetime-local" defaultValue="2026-06-19T10:00" />
        </div>
        <div className="form-group">
          <label>Location</label>
          <select defaultValue={CREW_LOCATIONS[0]}>
            {CREW_LOCATIONS.map((l) => <option key={l}>{l}</option>)}
          </select>
        </div>
      </div>
      <div className="form-group">
        <label>Description</label>
        <textarea placeholder="Describe what happened..." />
      </div>
      <div className="form-group">
        <label>Immediate Action Taken</label>
        <textarea placeholder="Actions taken immediately..." />
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-danger">Submit Incident Report</button>
        <button type="button" className="btn btn-outline">Save Draft</button>
      </div>
    </>
  );

  const closeTab = (
    <>
      <AlertBox variant="info">
        <strong>Close Incident:</strong> Document root cause, corrective actions, and submit for C/O acknowledgment.
      </AlertBox>
      <div className="form-grid">
        <div className="form-group">
          <label>Select Incident</label>
          <select defaultValue={RECENT_INCIDENTS[0].incNo}>
            {RECENT_INCIDENTS.map((i) => <option key={i.incNo}>{i.incNo}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Closed By</label>
          <input type="text" defaultValue={BOSUN_USER.fullName} readOnly />
        </div>
        <div className="form-group">
          <label>Closure Date</label>
          <input type="date" defaultValue={BOSUN_USER.reportDate} />
        </div>
      </div>
      {INC_CLOSE_CHECKLIST.map((item) => (
        <div key={item} className="checklist-item">
          <input type="checkbox" />
          {item}
        </div>
      ))}
      <div className="form-actions">
        <button type="button" className="btn btn-primary">Submit Incident Closure</button>
      </div>
    </>
  );

  return (
    <PortalCard icon="fa-solid fa-burst" title="Incident Reporting" padding="0">
      <PortalTabPanel
        tabGroup="ir"
        tabPrefix="ir"
        activeTabs={activeTabs}
        onTab={onTab}
        tabs={[
          { label: 'Recent', content: recentTab },
          { label: 'Report New', content: newTab },
          { label: 'Close Incident', content: closeTab },
        ]}
      />
    </PortalCard>
  );
};

export default IncidentsScreen;
