import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import { TE_USER, PERMITS_ACTIVE_ROWS, PERMITS_CLOSED_ROWS, PERMITS_PRECAUTIONS_CHECKLIST, PERMITS_CLOSURE_CHECKLIST } from '../data/thirdEngineerPortalData';

const PermitsScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal } = portalHandlers;

  const activeTab = (
    <>
      <AlertBox variant="info" icon="fa-solid fa-file-shield">
        <strong>Permit to Work:</strong>
        3/E prepares and requests permits for E/R work. Approval is given by 2/E, C/E, or Master. No work shall commence without an approved permit.
      </AlertBox>
      <DataTable
        columns={['PTW No.', 'Type', 'Work Description', 'Location', 'Valid Until', 'Approved By', 'Status', 'Action']}
        rows={PERMITS_ACTIVE_ROWS}
        renderCell={(col, row) => {
          if (col === 'Type') return <StatusBadge variant={row.type}>{row.typeLabel}</StatusBadge>;
          if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
          if (col === 'Action') {
            return (
              <button type="button" className="btn btn-sm btn-outline" onClick={() => onOpenModal('m-viewptw')}>View</button>
            );
          }
          const keyMap = {
            'PTW No.': 'ptwNo', 'Work Description': 'workDescription', Location: 'location',
            'Valid Until': 'validUntil', 'Approved By': 'approvedBy',
          };
          return row[keyMap[col]];
        }}
      />
    </>
  );

  const requestTab = (
    <>
      <AlertBox variant="warning" icon="fa-solid fa-info-circle">
        <strong>Request Only:</strong>
        As 3/E, you prepare the permit request with precautions. The permit must be approved by 2/E, C/E, or Master before work commences.
      </AlertBox>
      <div className="form-grid">
        <div className="form-group">
          <label>Permit Type</label>
          <select defaultValue="Select...">
            <option>Select...</option>
            {['Hot Work', 'Cold Work', 'Electrical Isolation', 'Enclosed Space Entry', 'Pressure Testing'].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="form-group"><label>Work Description</label><input type="text" placeholder="Describe the work to be done" /></div>
        <div className="form-group"><label>Location</label><input type="text" placeholder="Exact location in E/R" /></div>
        <div className="form-group"><label>Start Date/Time</label><input type="datetime-local" defaultValue="2026-06-19T08:00" /></div>
        <div className="form-group"><label>End Date/Time</label><input type="datetime-local" defaultValue="2026-06-19T16:00" /></div>
        <div className="form-group"><label>Requested By</label><input type="text" defaultValue={TE_USER.fullName} readOnly /></div>
        <div className="form-group"><label>Related Risk Assessment</label><input type="text" placeholder="e.g. RA-E-2026-015" /></div>
        <div className="form-group">
          <label>Request Approval From</label>
          <select defaultValue="Select...">
            <option>Select...</option>
            <option>{TE_USER.secondEngineer}</option>
            <option>{TE_USER.chiefEngineer}</option>
            <option>{TE_USER.master}</option>
          </select>
        </div>
      </div>
      <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>Precautions Checklist</h4>
      {PERMITS_PRECAUTIONS_CHECKLIST.map((item) => (
        <div key={item} className="checklist-item"><input type="checkbox" />{item}</div>
      ))}
      <div className="form-group" style={{ marginTop: '14px' }}>
        <label>Special Precautions</label>
        <textarea placeholder="Additional precautions specific to this task..." />
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary"><i className="fa-solid fa-paper-plane" /> Submit Request for Approval</button>
        <button type="button" className="btn btn-outline"><i className="fa-solid fa-save" /> Save Draft</button>
      </div>
    </>
  );

  const closeTab = (
    <>
      <AlertBox variant="info" icon="fa-solid fa-clipboard-check">
        <strong>Job Closure:</strong>
        After completing the permitted work, close the job with evidence, notes, and submit to the approving officer for acknowledgment.
      </AlertBox>
      <div className="form-grid">
        <div className="form-group">
          <label>Permit No.</label>
          <select defaultValue="Select approved permit...">
            <option>Select approved permit...</option>
            <option>PTW-E-2026-034 — Hot Work (FO purifier welding)</option>
            <option>PTW-E-2026-033 — Electrical (FWG pump motor)</option>
          </select>
        </div>
        <div className="form-group"><label>Closed By</label><input type="text" defaultValue={TE_USER.fullName} readOnly /></div>
        <div className="form-group"><label>Work Start Time</label><input type="datetime-local" defaultValue="2026-06-19T08:00" /></div>
        <div className="form-group"><label>Work End Time</label><input type="datetime-local" defaultValue="2026-06-19T15:30" /></div>
      </div>
      <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>Closure Checklist</h4>
      {PERMITS_CLOSURE_CHECKLIST.map((item) => (
        <div key={item.label} className="checklist-item"><input type="checkbox" defaultChecked={item.checked} />{item.label}</div>
      ))}
      <div className="form-group" style={{ marginTop: '14px' }}>
        <label>Work Completion Summary</label>
        <textarea placeholder="Describe what was done, any deviations, final status..." style={{ minHeight: '80px' }} />
      </div>
      <div className="form-group"><label>Evidence</label></div>
      <div className="form-grid">
        <div className="form-group"><label>Photo Evidence</label><button type="button" className="btn btn-outline"><i className="fa-solid fa-camera" /> Upload Photos</button></div>
        <div className="form-group"><label>Supporting Documents</label><button type="button" className="btn btn-outline"><i className="fa-solid fa-paperclip" /> Attach Files</button></div>
      </div>
      <div className="form-group">
        <label>Submit Closure To</label>
        <select defaultValue="Select approving officer...">
          <option>Select approving officer...</option>
          <option>{TE_USER.secondEngineer}</option>
          <option>{TE_USER.chiefEngineer}</option>
        </select>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary"><i className="fa-solid fa-paper-plane" /> Submit Job Closure</button>
        <button type="button" className="btn btn-outline"><i className="fa-solid fa-save" /> Save Draft</button>
      </div>
    </>
  );

  const closedTab = (
    <DataTable
      columns={['PTW No.', 'Type', 'Work Description', 'Closed Date', 'Closed By', 'Submitted To', 'Acknowledged', 'Action']}
      rows={PERMITS_CLOSED_ROWS}
      renderCell={(col, row) => {
        if (col === 'Type') return <StatusBadge variant={row.type}>{row.typeLabel}</StatusBadge>;
        if (col === 'Acknowledged') return <StatusBadge variant={row.acknowledged}>{row.acknowledgedLabel}</StatusBadge>;
        if (col === 'Action') return <button type="button" className="btn btn-sm btn-outline" onClick={() => onOpenModal('m-viewptw')}>View</button>;
        const keyMap = {
          'PTW No.': 'ptwNo', 'Work Description': 'workDescription', 'Closed Date': 'closedDate',
          'Closed By': 'closedBy', 'Submitted To': 'submittedTo',
        };
        return row[keyMap[col]];
      }}
    />
  );

  return (
    <PortalCard
      icon="fa-solid fa-gear"
      title="Permit to Work"
      padding="0"
      headerActions={
        <button type="button" className="btn btn-primary" onClick={() => { onTab('pw', 1); onOpenModal('m-newptw'); }}>
          <i className="fa-solid fa-plus" /> Request Permit
        </button>
      }
    >
      <PortalTabPanel tabGroup="pw" tabPrefix="pw" activeTabs={activeTabs} onTab={onTab} tabs={[
        { label: 'Active Permits', content: activeTab },
        { label: 'Request Permit', content: requestTab },
        { label: 'Close Job', content: closeTab },
        { label: 'Closed Jobs', content: closedTab },
      ]} />
    </PortalCard>
  );
};

export default PermitsScreen;
