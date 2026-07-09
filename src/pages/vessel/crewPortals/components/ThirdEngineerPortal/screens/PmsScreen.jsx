import React from 'react';
import { PortalCard, AlertBox, KpiGrid, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import { TE_USER, PMS_KPIS, PMS_JOBS, PMS_JOB_OPTIONS } from '../data/thirdEngineerPortalData';

const PmsScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;

  const summaryTab = (
    <>
      <KpiGrid items={PMS_KPIS} />
      <DataTable
        columns={['Job ID', 'Equipment', 'Task', 'Interval', 'Due Date', 'Status', 'Action']}
        rows={PMS_JOBS}
        renderCell={(col, row) => {
          if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
          if (col === 'Action') return <button type="button" className={`btn btn-sm btn-${row.status === 'danger' ? 'primary' : 'outline'}`}>View</button>;
          const keyMap = { 'Job ID': 'jobId', Equipment: 'equipment', Task: 'task', Interval: 'interval', 'Due Date': 'dueDate' };
          return row[keyMap[col]];
        }}
      />
    </>
  );

  const completeTab = (
    <>
      <AlertBox variant="info" icon="fa-solid fa-info-circle">
        <strong>Complete PMS Job:</strong>
        Select a job, record findings and actions, attach evidence, and submit to 2/E for acknowledgment.
      </AlertBox>
      <div className="form-grid">
        <div className="form-group">
          <label>Job ID</label>
          <select defaultValue="Select job...">
            <option>Select job...</option>
            {PMS_JOB_OPTIONS.map((opt) => <option key={opt}>{opt}</option>)}
          </select>
        </div>
        <div className="form-group"><label>Completed By</label><input type="text" defaultValue={TE_USER.fullName} readOnly /></div>
        <div className="form-group"><label>Completion Date</label><input type="date" defaultValue={TE_USER.reportDate} /></div>
        <div className="form-group"><label>Running Hours at Completion</label><input type="number" placeholder="e.g. 18245" /></div>
      </div>
      <div className="form-group"><label>Work Done / Findings</label><textarea placeholder="Describe what was done, any findings, measurements taken..." style={{ minHeight: '80px' }} /></div>
      <div className="form-group"><label>Parts / Materials Used</label><textarea placeholder="List spare parts, consumables, or materials used..." /></div>
      <div className="form-group">
        <label>Condition Assessment</label>
        <select defaultValue="Good — No issues found">
          {['Good — No issues found', 'Satisfactory — Minor wear noted', 'Fair — Monitoring required', 'Poor — Follow-up action needed', 'Defective — Requires repair/replacement'].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
      <div className="form-group"><label>Evidence</label></div>
      <div className="form-grid">
        <div className="form-group"><label>Photo Evidence</label><button type="button" className="btn btn-outline"><i className="fa-solid fa-camera" /> Upload Photos</button></div>
        <div className="form-group"><label>Test Reports</label><button type="button" className="btn btn-outline"><i className="fa-solid fa-paperclip" /> Attach Reports</button></div>
      </div>
      <div className="form-group">
        <label>Submit To</label>
        <select defaultValue={TE_USER.secondEngineer}>
          <option>{TE_USER.secondEngineer}</option>
          <option>{TE_USER.chiefEngineer}</option>
        </select>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-primary"><i className="fa-solid fa-paper-plane" /> Submit Job Completion</button>
        <button type="button" className="btn btn-outline"><i className="fa-solid fa-save" /> Save Draft</button>
      </div>
    </>
  );

  return (
    <PortalCard icon="fa-solid fa-gear" title="TechDex PMS" padding="0">
      <PortalTabPanel tabGroup="pm" tabPrefix="pm" activeTabs={activeTabs} onTab={onTab} tabs={[
        { label: 'Job Summary', content: summaryTab },
        { label: 'Complete Job', content: completeTab },
      ]} />
    </PortalCard>
  );
};

export default PmsScreen;
