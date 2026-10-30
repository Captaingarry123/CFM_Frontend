import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import {
  BOSUN_USER,
  CLOSED_DEFICIENCIES,
  CREW_LOCATIONS,
  DEF_CLOSE_CHECKLIST,
  OPEN_DEFICIENCIES,
  SUBMIT_TO_OPTIONS,
} from '../shared/data/bosunPortalData';

const DeficiencyScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;

  const openTab = (
    <DataTable
      columns={['Def No.', 'Area', 'Description', 'Severity', 'Reported', 'Status', 'Action']}
      rows={OPEN_DEFICIENCIES}
      renderCell={(col, row) => {
        if (col === 'Severity') return <StatusBadge variant={row.severity}>{row.severityLabel}</StatusBadge>;
        if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
        if (col === 'Action') return <button type="button" className="btn btn-sm btn-outline">View</button>;
        const keyMap = {
          'Def No.': 'defNo', Area: 'area', Description: 'description', Reported: 'reported',
        };
        return row[keyMap[col]];
      }}
    />
  );

  const newTab = (
    <>
      <AlertBox variant="info">
        <strong>Report Deficiency:</strong> Document any equipment defect, damage, or non-compliance. Submit to C/O for review.
      </AlertBox>
      <div className="form-grid">
        <div className="form-group">
          <label>Area / Location</label>
          <select defaultValue={CREW_LOCATIONS[0]}>
            {[...CREW_LOCATIONS, 'Fire Station 2', 'Accommodation'].map((l) => <option key={l}>{l}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Equipment / System</label>
          <input type="text" placeholder="e.g. Mooring winch No.2, Fire hydrant..." />
        </div>
        <div className="form-group">
          <label>Reported By</label>
          <input type="text" defaultValue={BOSUN_USER.fullName} readOnly />
        </div>
        <div className="form-group">
          <label>Date Found</label>
          <input type="date" defaultValue={BOSUN_USER.reportDate} />
        </div>
        <div className="form-group">
          <label>Severity</label>
          <select defaultValue="Medium">
            {['Low', 'Medium', 'Critical'].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Target Rectification Date</label>
          <input type="date" />
        </div>
      </div>
      <div className="form-group">
        <label>Description</label>
        <textarea placeholder="Describe the deficiency..." style={{ minHeight: '80px' }} />
      </div>
      <div className="form-group">
        <label>Immediate Action Taken</label>
        <textarea placeholder="Actions taken immediately..." style={{ minHeight: '70px' }} />
      </div>
      <div className="form-group">
        <label>Evidence</label>
      </div>
      <div className="form-grid">
        <div className="form-group">
          <label>Photo Evidence</label>
          <button type="button" className="btn btn-outline">
            <i className="fa-solid fa-camera" />
            Upload Photos
          </button>
        </div>
        <div className="form-group">
          <label>Documents</label>
          <button type="button" className="btn btn-outline">
            <i className="fa-solid fa-paperclip" />
            Attach Documents
          </button>
        </div>
      </div>
      <div className="form-group">
        <label>Submit To</label>
        <select defaultValue={SUBMIT_TO_OPTIONS[0]}>
          {SUBMIT_TO_OPTIONS.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary">
          <i className="fa-solid fa-paper-plane" />
          Submit Deficiency Report
        </button>
        <button type="button" className="btn btn-outline">
          <i className="fa-solid fa-save" />
          Save Draft
        </button>
      </div>
    </>
  );

  const closeTab = (
    <>
      <AlertBox variant="info">
        <strong>Close Deficiency:</strong> Verify repair complete, attach evidence, submit to C/O.
      </AlertBox>
      <div className="form-grid">
        <div className="form-group">
          <label>Select Deficiency</label>
          <select defaultValue={OPEN_DEFICIENCIES[0].defNo}>
            {OPEN_DEFICIENCIES.map((d) => (
              <option key={d.defNo}>{d.defNo} — {d.description}</option>
            ))}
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
      <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>Verification Checklist</h4>
      {DEF_CLOSE_CHECKLIST.map((item) => (
        <div key={item} className="checklist-item">
          <input type="checkbox" />
          {item}
        </div>
      ))}
      <div className="form-group" style={{ marginTop: '14px' }}>
        <label>Repair / Rectification Summary</label>
        <textarea placeholder="Describe repair work completed and verification results..." style={{ minHeight: '70px' }} />
      </div>
      <div className="form-group">
        <label>Evidence</label>
      </div>
      <div className="form-grid">
        <div className="form-group">
          <label>Before / After Photos</label>
          <button type="button" className="btn btn-outline">
            <i className="fa-solid fa-camera" />
            Upload Photos
          </button>
        </div>
        <div className="form-group">
          <label>Documents</label>
          <button type="button" className="btn btn-outline">
            <i className="fa-solid fa-paperclip" />
            Attach Documents
          </button>
        </div>
      </div>
      <div className="form-group">
        <label>Submit To</label>
        <select defaultValue={`${SUBMIT_TO_OPTIONS[0]} (Acknowledgment)`}>
          <option>{SUBMIT_TO_OPTIONS[0]} (Acknowledgment)</option>
          {SUBMIT_TO_OPTIONS.slice(1).map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary">
          <i className="fa-solid fa-check-circle" />
          Submit Closure
        </button>
        <button type="button" className="btn btn-outline">
          <i className="fa-solid fa-save" />
          Save Draft
        </button>
      </div>
    </>
  );

  const closedTab = (
    <DataTable
      columns={['Def No.', 'Area', 'Description', 'Closed', 'Acknowledged', 'Action']}
      rows={CLOSED_DEFICIENCIES}
      renderCell={(col, row) => {
        if (col === 'Action') return <button type="button" className="btn btn-sm btn-outline">View</button>;
        const keyMap = {
          'Def No.': 'defNo', Area: 'area', Description: 'description',
          Closed: 'closed', Acknowledged: 'acknowledged',
        };
        return row[keyMap[col]];
      }}
    />
  );

  return (
    <PortalCard icon="fa-solid fa-triangle-exclamation" title="Deficiency Log" padding="0">
      <PortalTabPanel
        tabGroup="df"
        tabPrefix="df"
        activeTabs={activeTabs}
        onTab={onTab}
        tabs={[
          { label: 'Open', content: openTab },
          { label: 'Report New', content: newTab },
          { label: 'Close Deficiency', content: closeTab },
          { label: 'Closed', content: closedTab },
        ]}
      />
    </PortalCard>
  );
};

export default DeficiencyScreen;
