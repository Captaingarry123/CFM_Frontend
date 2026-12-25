import React from 'react';
import { AlertBox, PortalModal } from '../../shared';
import {
  ABOS_USER,
  TASK_REPORT_OPTIONS,
} from '../shared/data/abosPortalData';

const ABOSPortalModals = ({ activeModal, onCloseModal }) => {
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
            <button type="button" className="btn btn-primary" onClick={onCloseModal}>
              <i className="fa-solid fa-paper-plane" />
              Submit Completion Report
            </button>
            <button type="button" className="btn btn-outline" onClick={onCloseModal}>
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

    </>
  );
};

export default ABOSPortalModals;
