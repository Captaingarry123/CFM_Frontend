import React from 'react';
import { PortalCard, AlertBox, KpiGrid, DataTable, StatusBadge, PortalTabPanel } from '../../shared';
import isDemoLogin from '../../shared/isDemoLogin';
import BosunShipPms from './BosunShipPms';
import { BOSUN_USER, PMS_KPIS, PMS_JOBS, SUBMIT_TO_OPTIONS } from '../shared/data/bosunPortalData';

const jobColumns = ['Job #', 'Category', 'Task', 'Interval', 'Due', 'Status', 'Action'];

const Launch = () => (
  <div className="pms-launch">
    <i className="fa-solid fa-gears" />
    <h3>TechDex PMS — Deck Maintenance System</h3>
    <p>Planned Maintenance for deck equipment, mooring, rigging, LSA, FFA, stores, and safety drills</p>
    <button type="button" className="btn btn-primary pms-launch-btn" data-action="launchPms">
      <i className="fa-solid fa-rocket" />
      Launch TechDex PMS
    </button>
  </div>
);

const PmsScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab } = portalHandlers;
  if (!isDemoLogin()) return <BosunShipPms portalHandlers={portalHandlers} launch={<Launch />} />;

  const summaryTab = (
    <>
      <Launch />
      <div style={{ padding: '0 22px 20px' }}>
        <KpiGrid items={PMS_KPIS} />
        <h4 style={{ marginBottom: '10px', fontSize: '13px', fontWeight: '600' }}>PMS Jobs</h4>
        <DataTable
          columns={jobColumns}
          rows={PMS_JOBS}
          renderCell={(col, row) => {
            if (col === 'Status') return <StatusBadge variant={row.status}>{row.statusLabel}</StatusBadge>;
            if (col === 'Action') {
              return (
                <button type="button" className={`btn btn-sm btn-${row.actionStyle}`}>
                  View
                </button>
              );
            }
            const keyMap = {
              'Job #': 'jobId', Category: 'category', Task: 'task',
              Interval: 'interval', Due: 'dueDate',
            };
            return row[keyMap[col]];
          }}
        />
      </div>
    </>
  );

  const completeTab = (
    <>
      <AlertBox variant="info">
        <strong>Complete PMS Job:</strong>
        Select a job, record findings and actions, attach evidence, and submit to C/O for acknowledgment.
      </AlertBox>
      <div className="form-grid">
        <div className="form-group">
          <label>Job ID</label>
          <select defaultValue="">
            <option value="" disabled>Select job...</option>
            {PMS_JOBS.slice(0, 5).map((j) => (
              <option key={j.jobId}>{j.jobId} — {j.task}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Completed By</label>
          <input type="text" defaultValue={BOSUN_USER.fullName} readOnly />
        </div>
        <div className="form-group">
          <label>Completion Date</label>
          <input type="date" defaultValue={BOSUN_USER.reportDate} />
        </div>
        <div className="form-group">
          <label>Category</label>
          <select defaultValue="Deck Maintenance">
            {['Deck Maintenance', 'Mooring Operations', 'Paint & Deck Store', 'Rigging & Wire Rope', 'Life-Saving Appliances', 'Fire Fighting Equipment', 'Safety Drills'].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="form-group">
        <label>Work Done / Findings</label>
        <textarea placeholder="Describe what was done, any findings, measurements taken..." style={{ minHeight: '80px' }} />
      </div>
      <div className="form-group">
        <label>Materials / Parts Used</label>
        <textarea placeholder="List paint, stores, spare parts, consumables used..." style={{ minHeight: '70px' }} />
      </div>
      <div className="form-group">
        <label>Condition Assessment</label>
        <select defaultValue="Good — No issues found">
          {['Good — No issues found', 'Satisfactory — minor wear', 'Fair — needs monitoring', 'Poor — needs repair', 'Defective — report immediately'].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label>Evidence</label>
      </div>
      <div className="form-grid">
        <div className="form-group">
          <label>Photo Evidence</label>
          <button type="button" className="btn btn-outline">
            <i className="fa-solid fa-camera" />
            Upload Photos (Before / After)
          </button>
        </div>
        <div className="form-group">
          <label>Inspection Reports</label>
          <button type="button" className="btn btn-outline">
            <i className="fa-solid fa-paperclip" />
            Attach Reports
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
          Submit Job Completion
        </button>
        <button type="button" className="btn btn-outline">
          <i className="fa-solid fa-save" />
          Save Draft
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
          { label: 'Job Summary', content: summaryTab },
          { label: 'Complete Job', content: completeTab },
        ]}
      />
    </PortalCard>
  );
};

export default PmsScreen;
