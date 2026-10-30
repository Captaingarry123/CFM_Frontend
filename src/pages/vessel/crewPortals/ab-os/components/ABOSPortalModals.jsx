import React from 'react';
import toast from 'react-hot-toast';
import { AlertBox, PortalModal } from '../../shared';
import {
  ABOS_USER,
  DEFICIENCY_LOCATIONS,
  TASK_REPORT_OPTIONS,
} from '../shared/data/abosPortalData';

const INCIDENT_LOCATIONS = [...DEFICIENCY_LOCATIONS.slice(0, 6), 'Engine Room', 'Galley'];

const ABOSPortalModals = ({ activeModal, onCloseModal }) => {
  const handleSave = (message) => {
    toast.success(message);
    onCloseModal();
  };

  return (
    <>
      <PortalModal
        id="m-task-report"
        activeModal={activeModal}
        onClose={onCloseModal}
        title="Task Completion Report"
        icon="fa-solid fa-clipboard-check"
        iconColor="var(--brand)"
        footer={
          <div className="form-actions" style={{ marginTop: '16px' }}>
            <button type="button" className="btn btn-primary" onClick={() => handleSave('Task completion report submitted')}>
              <i className="fa-solid fa-paper-plane" />
              Submit Completion Report
            </button>
            <button type="button" className="btn btn-outline" onClick={() => toast.success('Draft saved')}>
              <i className="fa-solid fa-save" />
              Save Draft
            </button>
            <button type="button" className="btn btn-outline" onClick={onCloseModal}>
              Cancel
            </button>
          </div>
        }
      >
        <AlertBox variant="info" icon="fa-solid fa-clipboard-check">
          <strong>Report task completion to Bosun.</strong>
          Select your task, describe what was done, note any issues found, and attach photo evidence if needed.
        </AlertBox>
        <div className="form-grid">
          <div className="form-group">
            <label>Select Task</label>
            <select defaultValue="">
              <option value="" disabled>Select assigned task...</option>
              {TASK_REPORT_OPTIONS.map((opt) => (
                <option key={opt}>{opt}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Reported By</label>
            <input type="text" defaultValue={ABOS_USER.name} readOnly />
          </div>
          <div className="form-group">
            <label>Date</label>
            <input type="date" defaultValue={ABOS_USER.reportDate} />
          </div>
          <div className="form-group">
            <label>Time Completed</label>
            <input type="time" defaultValue="10:00" />
          </div>
        </div>
        <div className="form-group">
          <label>Work Done</label>
          <textarea placeholder="Describe what work you completed..." style={{ minHeight: '80px' }} />
        </div>
        <div className="form-group">
          <label>Condition Found</label>
          <select defaultValue="Good — No issues">
            <option>Good — No issues</option>
            <option>Satisfactory — Minor wear noted</option>
            <option>Fair — Needs monitoring</option>
            <option>Poor — Needs follow-up repair</option>
            <option>Defective — Report to Bosun immediately</option>
          </select>
        </div>
        <div className="form-group">
          <label>Issues / Observations</label>
          <textarea placeholder="Any problems found, abnormal conditions, safety concerns..." />
        </div>
        <div className="form-group">
          <label>Materials Used</label>
          <textarea placeholder="List any paint, tools, consumables used..." />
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
            <label>Submit To</label>
            <select defaultValue={ABOS_USER.bosun}>
              <option>{ABOS_USER.bosun}</option>
            </select>
          </div>
        </div>
      </PortalModal>

      <PortalModal
        id="m-def-report"
        activeModal={activeModal}
        onClose={onCloseModal}
        title="Deficiency Report"
        icon="fa-solid fa-triangle-exclamation"
        iconColor="var(--am)"
        footer={
          <div className="form-actions" style={{ marginTop: '16px' }}>
            <button type="button" className="btn btn-primary" onClick={() => handleSave('Deficiency report submitted')}>
              <i className="fa-solid fa-paper-plane" />
              Submit Deficiency Report
            </button>
            <button type="button" className="btn btn-outline" onClick={() => toast.success('Draft saved')}>
              <i className="fa-solid fa-save" />
              Save Draft
            </button>
            <button type="button" className="btn btn-outline" onClick={onCloseModal}>
              Cancel
            </button>
          </div>
        }
      >
        <AlertBox variant="warning" icon="fa-solid fa-triangle-exclamation">
          <strong>Report any equipment defect, damage, or unsafe condition you find during work.</strong>
          Your report goes directly to Bosun for action.
        </AlertBox>
        <div className="form-grid">
          <div className="form-group">
            <label>Area / Location</label>
            <select defaultValue={DEFICIENCY_LOCATIONS[0]}>
              {DEFICIENCY_LOCATIONS.map((loc) => (
                <option key={loc}>{loc}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Reported By</label>
            <input type="text" defaultValue={ABOS_USER.name} readOnly />
          </div>
          <div className="form-group">
            <label>Date Found</label>
            <input type="date" defaultValue={ABOS_USER.reportDate} />
          </div>
          <div className="form-group">
            <label>Time Found</label>
            <input type="time" defaultValue="09:30" />
          </div>
        </div>
        <div className="form-group">
          <label>What Did You Find?</label>
          <textarea placeholder="Describe what's wrong — broken, damaged, leaking, corroded, loose, missing..." style={{ minHeight: '100px' }} />
        </div>
        <div className="form-group">
          <label>How Serious Is It?</label>
          <select defaultValue="Low — Cosmetic / minor, no safety risk">
            <option>Low — Cosmetic / minor, no safety risk</option>
            <option>Medium — Needs repair but not urgent</option>
            <option>Urgent — Safety risk, needs immediate attention</option>
          </select>
        </div>
        <div className="form-group">
          <label>What Did You Do Immediately?</label>
          <textarea placeholder="Any temporary fix, area secured, warning sign placed, told someone..." />
        </div>
        <div className="form-grid">
          <div className="form-group">
            <label>Photo Evidence</label>
            <button type="button" className="btn btn-outline">
              <i className="fa-solid fa-camera" />
              Take / Upload Photo
            </button>
          </div>
          <div className="form-group">
            <label>Submit To</label>
            <select defaultValue={ABOS_USER.bosun}>
              <option>{ABOS_USER.bosun}</option>
            </select>
          </div>
        </div>
      </PortalModal>

      <PortalModal
        id="m-incident-report"
        activeModal={activeModal}
        onClose={onCloseModal}
        title="Incident / Near Miss"
        icon="fa-solid fa-burst"
        iconColor="var(--rd)"
        footer={
          <div className="form-actions" style={{ marginTop: '16px' }}>
            <button type="button" className="btn btn-danger" onClick={() => handleSave('Incident report submitted')}>
              <i className="fa-solid fa-paper-plane" />
              Submit Incident Report
            </button>
            <button type="button" className="btn btn-outline" onClick={() => toast.success('Draft saved')}>
              <i className="fa-solid fa-save" />
              Save Draft
            </button>
            <button type="button" className="btn btn-outline" onClick={onCloseModal}>
              Cancel
            </button>
          </div>
        }
      >
        <AlertBox variant="danger" icon="fa-solid fa-burst">
          <strong>Report ANY incident, near miss, or unsafe condition IMMEDIATELY.</strong>
          No matter how small — your report helps keep everyone safe. All reports are confidential.
        </AlertBox>
        <div className="form-grid">
          <div className="form-group">
            <label>What Happened?</label>
            <select defaultValue="Near Miss — Almost happened">
              <option>Near Miss — Almost happened</option>
              <option>Minor Injury — First aid only</option>
              <option>Injury — Medical attention needed</option>
              <option>Property Damage</option>
              <option>Unsafe Condition — Hazard found</option>
              <option>Environmental — Spill / leak</option>
            </select>
          </div>
          <div className="form-group">
            <label>Reported By</label>
            <input type="text" defaultValue={ABOS_USER.name} readOnly />
          </div>
          <div className="form-group">
            <label>Date / Time</label>
            <input type="datetime-local" defaultValue="2026-06-19T09:00" />
          </div>
          <div className="form-group">
            <label>Location</label>
            <select defaultValue={INCIDENT_LOCATIONS[0]}>
              {INCIDENT_LOCATIONS.map((loc) => (
                <option key={loc}>{loc}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="form-group">
          <label>Describe What Happened</label>
          <textarea placeholder="Tell us what happened step by step — who was involved, what were they doing, what went wrong..." style={{ minHeight: '100px' }} />
        </div>
        <div className="form-group">
          <label>Was Anyone Hurt?</label>
          <select defaultValue="No — No injury">
            <option>No — No injury</option>
            <option>Yes — Minor (first aid only)</option>
            <option>Yes — Needed medical attention</option>
          </select>
        </div>
        <div className="form-group">
          <label>What Did You Do Right Away?</label>
          <textarea placeholder="First aid applied, area secured, told Bosun, stopped work..." />
        </div>
        <div className="form-grid">
          <div className="form-group">
            <label>Photo Evidence</label>
            <button type="button" className="btn btn-outline">
              <i className="fa-solid fa-camera" />
              Take / Upload Photo
            </button>
          </div>
          <div className="form-group">
            <label>Submit To</label>
            <select defaultValue={ABOS_USER.bosun}>
              <option>{ABOS_USER.bosun}</option>
              <option>C/O — Chief Officer (if serious)</option>
            </select>
          </div>
        </div>
      </PortalModal>
    </>
  );
};

export default ABOSPortalModals;
