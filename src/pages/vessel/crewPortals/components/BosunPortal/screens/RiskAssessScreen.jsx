import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import { BOSUN_USER, CREW_LOCATIONS, RA_CLOSE_CHECKLIST, RISK_ASSESSMENTS } from '../data/bosunPortalData';

const RiskAssessScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;

  const activeTab = (
    <DataTable
      columns={['RA No.', 'Activity', 'Risk Level', 'Date', 'Status', 'Action']}
      rows={RISK_ASSESSMENTS}
      renderCell={(col, row) => {
        if (col === 'Risk Level') return <StatusBadge variant={row.riskLevel}>{row.riskLabel}</StatusBadge>;
        if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
        if (col === 'Action') return <button type="button" className="btn btn-sm btn-outline">View</button>;
        const keyMap = { 'RA No.': 'raNo', Activity: 'activity', Date: 'date' };
        return row[keyMap[col]];
      }}
    />
  );

  const newTab = (
    <>
      <AlertBox variant="info">
        <strong>RBAC:</strong> Bosun can prepare risk assessments. C/O reviews and approves before work begins.
      </AlertBox>
      <div className="form-grid">
        <div className="form-group">
          <label>Activity</label>
          <input type="text" placeholder="Describe the activity..." />
        </div>
        <div className="form-group">
          <label>Prepared By</label>
          <input type="text" defaultValue={BOSUN_USER.fullName} readOnly />
        </div>
        <div className="form-group">
          <label>Location</label>
          <select defaultValue={CREW_LOCATIONS[0]}>
            {[...CREW_LOCATIONS, 'Mast / Funnel'].map((l) => <option key={l}>{l}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Date</label>
          <input type="date" defaultValue="2026-06-20" />
        </div>
      </div>
      <div className="form-group">
        <label>Hazards Identified</label>
        <textarea placeholder="List hazards..." />
      </div>
      <div className="form-group">
        <label>Risk Level</label>
        <select defaultValue="Medium">
          {['Low', 'Medium', 'High'].map((r) => <option key={r}>{r}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label>Control Measures</label>
        <textarea placeholder="Control measures to mitigate risk..." />
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary">Submit Risk Assessment</button>
        <button type="button" className="btn btn-outline">Save Draft</button>
      </div>
    </>
  );

  const closeTab = (
    <>
      <AlertBox variant="info">
        <strong>Close Assessment:</strong> Verify all controls were effective and submit closure to C/O.
      </AlertBox>
      <div className="form-grid">
        <div className="form-group">
          <label>Select Assessment</label>
          <select defaultValue={RISK_ASSESSMENTS[0].raNo}>
            {RISK_ASSESSMENTS.slice(0, 2).map((r) => <option key={r.raNo}>{r.raNo}</option>)}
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
      {RA_CLOSE_CHECKLIST.map((item) => (
        <div key={item} className="checklist-item">
          <input type="checkbox" />
          {item}
        </div>
      ))}
      <div className="form-actions">
        <button type="button" className="btn btn-primary">Submit Closure</button>
      </div>
    </>
  );

  return (
    <PortalCard icon="fa-solid fa-clipboard-check" title="Risk Assessment" padding="0">
      <PortalTabPanel
        tabGroup="ra"
        tabPrefix="ra"
        activeTabs={activeTabs}
        onTab={onTab}
        tabs={[
          { label: 'Active', content: activeTab },
          { label: 'New Assessment', content: newTab },
          { label: 'Close Assessment', content: closeTab },
        ]}
      />
    </PortalCard>
  );
};

export default RiskAssessScreen;
