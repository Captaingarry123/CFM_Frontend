import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import {
  ACTIVE_PERMITS, BOSUN_USER, CLOSED_PERMITS, CREW_MEMBERS,
  CREW_LOCATIONS, PTW_CLOSE_CHECKLIST, SUBMIT_TO_OPTIONS,
} from '../shared/data/bosunPortalData';

const PermitsScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;

  const activeTab = (
    <DataTable
      columns={['PTW No.', 'Type', 'Work Description', 'Location', 'Valid Until', 'Status', 'Action']}
      rows={ACTIVE_PERMITS}
      renderCell={(col, row) => {
        if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
        if (col === 'Action') return <button type="button" className="btn btn-sm btn-outline">View</button>;
        const keyMap = {
          'PTW No.': 'ptwNo', Type: 'type', 'Work Description': 'workDescription',
          Location: 'location', 'Valid Until': 'validUntil',
        };
        return row[keyMap[col]];
      }}
    />
  );

  const requestTab = (
    <>
      <AlertBox variant="info">
        <strong>RBAC:</strong> Bosun can REQUEST permits. C/O must APPROVE before work begins.
      </AlertBox>
      <div className="form-grid">
        <div className="form-group">
          <label>Permit Type</label>
          <select defaultValue="Working Aloft">
            {['Working Aloft', 'Hot Work', 'Enclosed Space Entry', 'Working Over Side', 'Electrical Isolation', 'Cold Work'].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Requested By</label>
          <input type="text" defaultValue={BOSUN_USER.fullName} readOnly />
        </div>
        <div className="form-group">
          <label>Work Location</label>
          <select defaultValue={CREW_LOCATIONS[0]}>
            {[...CREW_LOCATIONS, 'Engine Room', 'Cargo Hold'].map((l) => <option key={l}>{l}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Valid From</label>
          <input type="datetime-local" defaultValue="2026-06-20T08:00" />
        </div>
        <div className="form-group">
          <label>Valid Until</label>
          <input type="datetime-local" defaultValue="2026-06-20T17:00" />
        </div>
      </div>
      <div className="form-group">
        <label>Crew Involved</label>
        <select defaultValue={CREW_MEMBERS[0]}>
          {CREW_MEMBERS.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label>Work Description</label>
        <textarea placeholder="Describe work to be performed..." />
      </div>
      <div className="form-group">
        <label>Safety Precautions</label>
        <textarea placeholder="Safety measures and precautions..." />
      </div>
      <div className="form-group">
        <label>Submit To</label>
        <select defaultValue={`${SUBMIT_TO_OPTIONS[0]} (Approval Required)`}>
          <option>{SUBMIT_TO_OPTIONS[0]} (Approval Required)</option>
        </select>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary">Submit PTW Request</button>
        <button type="button" className="btn btn-outline">Save Draft</button>
      </div>
    </>
  );

  const closeTab = (
    <>
      <AlertBox variant="warning" icon="fa-solid fa-clipboard-check">
        <strong>Close Job:</strong> Complete all checklist items, attach evidence, and submit to C/O for acknowledgment.
      </AlertBox>
      <div className="form-grid">
        <div className="form-group">
          <label>Select Permit to Close</label>
          <select defaultValue={`${ACTIVE_PERMITS[0].ptwNo} — ${ACTIVE_PERMITS[0].type} (${ACTIVE_PERMITS[0].location})`}>
            {ACTIVE_PERMITS.map((p) => (
              <option key={p.ptwNo}>
                {p.ptwNo} — {p.type} ({p.location})
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Closed By</label>
          <input type="text" defaultValue={BOSUN_USER.fullName} readOnly />
        </div>
        <div className="form-group">
          <label>Closure Date/Time</label>
          <input type="datetime-local" defaultValue="2026-06-19T17:00" />
        </div>
      </div>
      <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>Job Closure Checklist</h4>
      {PTW_CLOSE_CHECKLIST.map((item) => (
        <div key={item} className="checklist-item">
          <input type="checkbox" />
          {item}
        </div>
      ))}
      <div className="form-group" style={{ marginTop: '14px' }}>
        <label>Work Completion Summary</label>
        <textarea
          placeholder="Describe what was completed, any issues encountered, follow-up needed..."
          style={{ minHeight: '80px' }}
        />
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
        <select defaultValue={`${SUBMIT_TO_OPTIONS[0]} (Acknowledgment)`}>
          <option>{SUBMIT_TO_OPTIONS[0]} (Acknowledgment)</option>
          {SUBMIT_TO_OPTIONS.slice(1).map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary">
          <i className="fa-solid fa-check-circle" />
          Submit Job Closure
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
      columns={['PTW No.', 'Type', 'Work Description', 'Closed', 'Acknowledged By', 'Action']}
      rows={CLOSED_PERMITS}
      renderCell={(col, row) => {
        if (col === 'Action') return <button type="button" className="btn btn-sm btn-outline">View</button>;
        const keyMap = {
          'PTW No.': 'ptwNo', Type: 'type', 'Work Description': 'workDescription',
          Closed: 'closed', 'Acknowledged By': 'acknowledgedBy',
        };
        return row[keyMap[col]];
      }}
    />
  );

  return (
    <PortalCard icon="fa-solid fa-file-shield" title="Permit to Work" padding="0">
      <PortalTabPanel
        tabGroup="pw"
        tabPrefix="pw"
        activeTabs={activeTabs}
        onTab={onTab}
        tabs={[
          { label: 'Active Permits', content: activeTab },
          { label: 'Request Permit', content: requestTab },
          { label: 'Close Job', content: closeTab },
          { label: 'Closed Jobs', content: closedTab },
        ]}
      />
    </PortalCard>
  );
};

export default PermitsScreen;
