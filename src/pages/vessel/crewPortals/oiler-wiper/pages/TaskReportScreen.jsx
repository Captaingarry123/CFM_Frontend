import React from 'react';
import { PortalCard, AlertBox, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import { OW_USER, TASK_REPORT_OPTIONS, RECENT_TASK_REPORTS } from '../shared/data/oilerWiperPortalData';

const reportColumns = ['Date', 'Task', 'Reported To', 'Condition', 'Status'];

const TaskReportScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;

  const reportTab = (
  <>
    <AlertBox variant="info" icon="fa-solid fa-clipboard-check">
      <strong>Report task completion to the assigning Engineer.</strong>
      Include what you did, condition of equipment, and any issues found.
    </AlertBox>
    <div className="form-grid">
      <div className="form-group">
        <label>Select Task</label>
        <select defaultValue={TASK_REPORT_OPTIONS[0]}>
          {TASK_REPORT_OPTIONS.map((opt) => <option key={opt}>{opt}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label>Date</label>
        <input type="date" defaultValue={OW_USER.reportDate} />
      </div>
      <div className="form-group">
        <label>Time Completed</label>
        <input type="time" defaultValue="09:45" />
      </div>
      <div className="form-group">
        <label>Time Taken</label>
        <select defaultValue="45 min">
          {['30 min', '45 min', '1 hour', '1.5 hours', '2 hours', '2+ hours'].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
    </div>
    <div className="form-group">
      <label>Work Done</label>
      <textarea defaultValue="Applied grease gun to stern tube bearing — 10 pumps port side, 10 pumps starboard side. Checked for leaks, bearing temperature normal." />
    </div>
    <div className="form-group">
      <label>Equipment Condition After Work</label>
      <select defaultValue="Good — no issues">
        <option>Good — no issues</option>
        <option>Satisfactory — minor wear noted</option>
        <option>Needs attention — deficiency found</option>
        <option>Poor — requires engineer inspection</option>
      </select>
    </div>
    <div className="form-group">
      <label>Any Issues Found?</label>
      <textarea placeholder="Report any deficiencies, leaks, abnormal readings, unusual noise..." />
    </div>
    <div className="form-group">
      <label>Materials Used</label>
      <textarea placeholder="e.g. Grease cartridge x1, wiping rags, cotton waste..." />
    </div>
    <div className="form-group">
      <label>Photo Evidence</label>
      <button type="button" className="btn btn-outline">
        <i className="fa-solid fa-camera" /> Upload Photos
      </button>
    </div>
    <div className="form-group">
      <label>Submit To</label>
      <select defaultValue={OW_USER.thirdEngineer}>
        <option>{OW_USER.thirdEngineer}</option>
        <option>{OW_USER.secondEngineer}</option>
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

  const historyTab = (
  <>
    <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>My Recent Reports</h4>
    <DataTable
      columns={reportColumns}
      rows={RECENT_TASK_REPORTS}
      renderCell={(col, row) => {
        if (col === 'Condition') return <StatusBadge variant={row.condition}>{row.conditionLabel}</StatusBadge>;
        if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
        const keyMap = { Date: 'date', Task: 'task', 'Reported To': 'reportedTo' };
        return row[keyMap[col]];
      }}
    />
  </>
  );

  return (
    <PortalCard icon="fa-solid fa-clipboard-check" title="Task Completion Report" padding="0">
      <PortalTabPanel
        tabGroup="tr"
        tabPrefix="tr"
        activeTabs={activeTabs}
        onTab={onTab}
        tabs={[
          { label: 'Report Task', content: reportTab },
          { label: 'My Reports', content: historyTab },
        ]}
      />
    </PortalCard>
  );
};

export default TaskReportScreen;
