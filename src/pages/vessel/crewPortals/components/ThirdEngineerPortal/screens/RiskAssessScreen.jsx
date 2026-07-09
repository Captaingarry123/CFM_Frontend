import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import { TE_USER, RISK_ASSESS_ACTIVE_ROWS, RISK_ASSESS_CLOSURE_CHECKLIST } from '../data/thirdEngineerPortalData';

const RiskAssessScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal } = portalHandlers;

  const activeTab = (
    <>
      <AlertBox variant="info" icon="fa-solid fa-info-circle">
        <strong>3/E Role:</strong>
        You prepare risk assessments for E/R tasks. 2/E or C/E reviews and approves before work commences.
      </AlertBox>
      <DataTable
        columns={['RA No.', 'Task/Activity', 'Date', 'Risk Level', 'Controls', 'Reviewed By', 'Status', 'Action']}
        rows={RISK_ASSESS_ACTIVE_ROWS}
        renderCell={(col, row) => {
          if (col === 'Risk Level') return <StatusBadge variant={row.riskLevel}>{row.riskLevelLabel}</StatusBadge>;
          if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
          if (col === 'Action') {
            return <button type="button" className="btn btn-sm btn-outline" onClick={() => onOpenModal('m-viewra')}>View</button>;
          }
          const keyMap = {
            'RA No.': 'raNo', 'Task/Activity': 'task', Date: 'date', Controls: 'controls', 'Reviewed By': 'reviewedBy',
          };
          return row[keyMap[col]];
        }}
      />
    </>
  );

  const newTab = (
    <>
      <div className="form-grid">
        <div className="form-group"><label>RA Number</label><input type="text" defaultValue="RA-E-2026-017" readOnly /></div>
        <div className="form-group"><label>Task / Activity</label><input type="text" placeholder="e.g. Purifier bowl overhaul" /></div>
        <div className="form-group"><label>Location</label><input type="text" placeholder="e.g. E/R Purifier Flat" /></div>
        <div className="form-group"><label>Date</label><input type="date" defaultValue={TE_USER.reportDate} /></div>
        <div className="form-group"><label>Assessor</label><input type="text" defaultValue={TE_USER.fullName} readOnly /></div>
        <div className="form-group"><label>Persons Involved</label><input type="text" placeholder="e.g. 3/E + Oiler Mendez" /></div>
      </div>
      <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>Hazard Identification</h4>
      <div className="form-grid">
        <div className="form-group"><label>Hazard 1</label><input type="text" placeholder="e.g. Heavy lifting of bowl components" /></div>
        <div className="form-group">
          <label>Likelihood (1-5)</label>
          <select defaultValue="2 — Unlikely">
            {['1 — Rare', '2 — Unlikely', '3 — Possible', '4 — Likely', '5 — Almost Certain'].map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Severity (1-5)</label>
          <select defaultValue="3 — Moderate">
            {['1 — Negligible', '2 — Minor', '3 — Moderate', '4 — Major', '5 — Catastrophic'].map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="form-group"><label>Control Measure</label><input type="text" placeholder="e.g. Use chain block, safety shoes" /></div>
      </div>
      <div className="form-group">
        <label>Residual Risk Level</label>
        <select defaultValue="Medium — Proceed with Caution">
          <option>Low — Acceptable</option>
          <option>Medium — Proceed with Caution</option>
          <option>High — Additional Controls Required</option>
        </select>
      </div>
      <div className="form-group">
        <label>Submit To (Review & Approval)</label>
        <select defaultValue={TE_USER.secondEngineer}>
          <option>{TE_USER.secondEngineer}</option>
          <option>{TE_USER.chiefEngineer}</option>
        </select>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary"><i className="fa-solid fa-paper-plane" /> Submit for Review</button>
        <button type="button" className="btn btn-outline"><i className="fa-solid fa-save" /> Save Draft</button>
      </div>
    </>
  );

  const closeTab = (
    <>
      <AlertBox variant="info" icon="fa-solid fa-clipboard-check">
        <strong>Close Assessment:</strong>
        After the assessed task is completed, close the RA with notes, evidence, and submit to the reviewing officer.
      </AlertBox>
      <div className="form-grid">
        <div className="form-group">
          <label>RA Number</label>
          <select defaultValue="Select approved assessment...">
            <option>Select approved assessment...</option>
            <option>RA-E-2026-015 — FO Purifier Bowl OH</option>
            <option>RA-E-2026-014 — Air Compressor Valve Work</option>
          </select>
        </div>
        <div className="form-group"><label>Closed By</label><input type="text" defaultValue={TE_USER.fullName} readOnly /></div>
        <div className="form-group"><label>Completion Date</label><input type="date" defaultValue={TE_USER.reportDate} /></div>
      </div>
      {RISK_ASSESS_CLOSURE_CHECKLIST.map((item) => (
        <div key={item.label} className="checklist-item"><input type="checkbox" defaultChecked={item.checked} />{item.label}</div>
      ))}
      <div className="form-group" style={{ marginTop: '10px' }}>
        <label>Completion Summary</label>
        <textarea placeholder="Describe completion, control effectiveness, lessons learned..." style={{ minHeight: '80px' }} />
      </div>
      <div className="form-group"><label>Evidence</label></div>
      <div className="form-grid">
        <div className="form-group"><label>Photos</label><button type="button" className="btn btn-outline"><i className="fa-solid fa-camera" /> Upload</button></div>
        <div className="form-group"><label>Documents</label><button type="button" className="btn btn-outline"><i className="fa-solid fa-paperclip" /> Attach</button></div>
      </div>
      <div className="form-group">
        <label>Submit Closure To</label>
        <select defaultValue={TE_USER.secondEngineer}>
          <option>{TE_USER.secondEngineer}</option>
          <option>{TE_USER.chiefEngineer}</option>
        </select>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary"><i className="fa-solid fa-paper-plane" /> Submit RA Closure</button>
        <button type="button" className="btn btn-outline"><i className="fa-solid fa-save" /> Save Draft</button>
      </div>
    </>
  );

  return (
    <PortalCard
      icon="fa-solid fa-gear"
      title="Risk Assessment"
      padding="0"
      headerActions={
        <button type="button" className="btn btn-primary" onClick={() => { onTab('ra', 1); onOpenModal('m-newra'); }}>
          <i className="fa-solid fa-plus" /> New Assessment
        </button>
      }
    >
      <PortalTabPanel tabGroup="ra" tabPrefix="ra" activeTabs={activeTabs} onTab={onTab} tabs={[
        { label: 'Active Assessments', content: activeTab },
        { label: 'New Assessment', content: newTab },
        { label: 'Close Assessment', content: closeTab },
      ]} />
    </PortalCard>
  );
};

export default RiskAssessScreen;
