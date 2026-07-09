import React from 'react';
import { PortalModal } from '../shared';

const BosunPortalModals = ({ activeModal, onCloseModal }) => (
  <>
    <PortalModal
      id="m-success"
      activeModal={activeModal}
      onClose={onCloseModal}
      title="Action Completed"
      icon="fa-solid fa-check-circle"
      iconColor="var(--gn)"
    >
      <p style={{ textAlign: 'center', color: 'var(--text2)' }}>
        Your submission has been saved and forwarded to the responsible officer.
      </p>
    </PortalModal>

    <PortalModal
      id="m-viewjob"
      activeModal={activeModal}
      onClose={onCloseModal}
      title="PMS Job Details"
      icon="fa-solid fa-gears"
      iconColor="var(--brand)"
    >
      <div className="form-grid">
        <div className="form-group">
          <label>Job ID</label>
          <input type="text" defaultValue="PMS-DK-0301" readOnly />
        </div>
        <div className="form-group">
          <label>Category</label>
          <input type="text" defaultValue="Deck Maintenance" readOnly />
        </div>
        <div className="form-group">
          <label>Status</label>
          <input type="text" defaultValue="Overdue" readOnly />
        </div>
        <div className="form-group">
          <label>Due Date</label>
          <input type="text" defaultValue="17-Jun-2026" readOnly />
        </div>
      </div>
      <div className="form-group">
        <label>Task Description</label>
        <textarea readOnly defaultValue="Main deck steel renewal survey — S/B sections 12-14. Heavy corrosion identified during routine inspection. Structural integrity assessment required before next port state control inspection. Coordinate with shore welding team if needed at Shanghai." />
      </div>
      <div className="form-group">
        <label>Interval</label>
        <input type="text" defaultValue="As Required" readOnly />
      </div>
      <div className="form-group">
        <label>Last Completed</label>
        <input type="text" defaultValue="12-Mar-2026" readOnly />
      </div>
    </PortalModal>

    <PortalModal
      id="m-viewptw"
      activeModal={activeModal}
      onClose={onCloseModal}
      title="Permit Details"
      icon="fa-solid fa-file-shield"
      iconColor="var(--brand)"
    >
      <div className="form-grid">
        <div className="form-group">
          <label>PTW No.</label>
          <input type="text" defaultValue="PTW-D-2026-018" readOnly />
        </div>
        <div className="form-group">
          <label>Type</label>
          <input type="text" defaultValue="Working Aloft" readOnly />
        </div>
        <div className="form-group">
          <label>Status</label>
          <input type="text" defaultValue="Active" readOnly />
        </div>
        <div className="form-group">
          <label>Approved By</label>
          <input type="text" defaultValue="C/O" readOnly />
        </div>
      </div>
      <div className="form-group">
        <label>Work Description</label>
        <textarea readOnly defaultValue="Lifeboat davit greasing — Boat Deck. Safety harness and lifeline required. Buddy system mandatory. Work to be suspended if wind exceeds BF 5." />
      </div>
    </PortalModal>

    <PortalModal
      id="m-newptw"
      activeModal={activeModal}
      onClose={onCloseModal}
      title="Request New Permit"
      icon="fa-solid fa-file-shield"
      iconColor="var(--brand)"
    >
      <p style={{ color: 'var(--text2)' }}>
        Navigate to the <strong>Request Permit</strong> tab to prepare a new PTW request.
      </p>
    </PortalModal>

    <PortalModal
      id="m-newdef"
      activeModal={activeModal}
      onClose={onCloseModal}
      title="Report Deficiency"
      icon="fa-solid fa-triangle-exclamation"
      iconColor="var(--am)"
    >
      <p style={{ color: 'var(--text2)' }}>
        Navigate to the <strong>Report New</strong> tab to submit a deficiency report.
      </p>
    </PortalModal>

    <PortalModal
      id="m-newinc"
      activeModal={activeModal}
      onClose={onCloseModal}
      title="Report Incident"
      icon="fa-solid fa-burst"
      iconColor="var(--rd)"
    >
      <p style={{ color: 'var(--text2)' }}>
        Navigate to the <strong>Report New</strong> tab to submit an incident report.
      </p>
    </PortalModal>
  </>
);

export default BosunPortalModals;
