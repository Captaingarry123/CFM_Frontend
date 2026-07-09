import React from 'react';
import { PortalCard, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import { OW_USER, PMS_JOBS, PMS_JOB_OPTIONS } from '../data/oilerWiperPortalData';

const jobColumns = ['Job #', 'Equipment', 'Task', 'Interval', 'Due', 'Assigned By', 'Status'];

const PmsScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;

  const jobSummaryTab = (
  <>
    <div className="pms-launch">
      <i className="fa-solid fa-gears" />
      <h3>TechDex PMS</h3>
      <p>Planned Maintenance System — View PMS jobs assigned to you and report completion to Engineers.</p>
      <button type="button" className="btn btn-primary pms-launch-btn" data-action="launchPms">
        <i className="fa-solid fa-rocket" />
        Launch TechDex PMS
      </button>
    </div>
    <div style={{ padding: '0 22px 20px' }}>
      <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>My Assigned PMS Jobs</h4>
      <DataTable
        columns={jobColumns}
        rows={PMS_JOBS}
        renderCell={(col, row) => {
          if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
          const keyMap = {
            'Job #': 'jobId', Equipment: 'equipment', Task: 'task',
            Interval: 'interval', Due: 'due', 'Assigned By': 'assignedBy',
          };
          return row[keyMap[col]];
        }}
      />
    </div>
  </>
  );

  const completeJobTab = (
  <>
    <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>Complete PMS Job</h4>
    <div className="form-grid">
      <div className="form-group">
        <label>Select PMS Job</label>
        <select defaultValue={PMS_JOB_OPTIONS[0]}>
          {PMS_JOB_OPTIONS.map((opt) => <option key={opt}>{opt}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label>Date Completed</label>
        <input type="date" defaultValue={OW_USER.reportDate} />
      </div>
    </div>
    <div className="form-group">
      <label>Work Done</label>
      <textarea defaultValue="Greased stern tube bearing — 10 pumps port side, 10 pumps starboard side using grease gun. No leaks observed. Bearing temperature normal by touch." />
    </div>
    <div className="form-group">
      <label>Equipment Condition</label>
      <select defaultValue="Good — no defect">
        <option>Good — no defect</option>
        <option>Satisfactory — minor wear</option>
        <option>Needs attention — report to Engineer</option>
        <option>Defective — do not operate</option>
      </select>
    </div>
    <div className="form-group">
      <label>Findings / Observations</label>
      <textarea placeholder="Any unusual wear, leaks, noise, temperature..." />
    </div>
    <div className="form-group">
      <label>Materials Used</label>
      <textarea placeholder="e.g. Grease cartridge x1, cotton waste, wiping rags" />
    </div>
    <div className="form-group">
      <label>Photo Evidence</label>
      <input type="file" accept="image/*" />
    </div>
    <div className="form-group">
      <label>Submit To</label>
      <select defaultValue={OW_USER.thirdEngineer}>
        <option>{OW_USER.thirdEngineer} (for review)</option>
        <option>{OW_USER.secondEngineer} (for review)</option>
      </select>
    </div>
    <div className="form-actions">
      <button type="button" className="btn btn-primary">
        <i className="fa-solid fa-check-circle" />
        Submit PMS Completion
      </button>
    </div>
  </>
  );

  return (
    <PortalCard icon="fa-solid fa-gears" title="TechDex PMS" padding="0">
      <PortalTabPanel
        tabGroup="pm"
        tabPrefix="pm"
        activeTabs={activeTabs}
        onTab={onTab}
        tabs={[
          { label: 'Job Summary', content: jobSummaryTab },
          { label: 'Complete Job', content: completeJobTab },
        ]}
      />
    </PortalCard>
  );
};

export default PmsScreen;
