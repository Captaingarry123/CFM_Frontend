import React from 'react';
import toast from 'react-hot-toast';
import { PortalModal } from '../../shared';
import {
  VIEW_PTW, VIEW_RA, VIEW_DEF, VIEW_INC,
  VIEW_SPARE, VIEW_CONS, VIEW_MSG,
} from '../shared/data/thirdEngineerPortalData';

const navigateModal = (title, icon, iconColor, tabLabel) => (
  <p style={{ color: 'var(--text2)' }}>
    Navigate to the <strong>{tabLabel}</strong> tab to prepare {title.toLowerCase()}.
  </p>
);

const ThirdEngineerPortalModals = ({ activeModal, onCloseModal }) => (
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
        Your submission has been saved and forwarded to the responsible officer for review.
      </p>
    </PortalModal>

    <PortalModal id="m-newptw" activeModal={activeModal} onClose={onCloseModal} title="Request New Permit" icon="fa-solid fa-file-shield" iconColor="var(--brand)">
      {navigateModal('a new PTW request', 'fa-solid fa-file-shield', 'var(--brand)', 'Request Permit')}
    </PortalModal>

    <PortalModal id="m-newra" activeModal={activeModal} onClose={onCloseModal} title="New Risk Assessment" icon="fa-solid fa-clipboard-check" iconColor="var(--brand)">
      {navigateModal('a risk assessment', 'fa-solid fa-clipboard-check', 'var(--brand)', 'New Assessment')}
    </PortalModal>

    <PortalModal id="m-newdef" activeModal={activeModal} onClose={onCloseModal} title="Report Deficiency" icon="fa-solid fa-triangle-exclamation" iconColor="var(--am)">
      {navigateModal('a deficiency report', 'fa-solid fa-triangle-exclamation', 'var(--am)', 'Report New')}
    </PortalModal>

    <PortalModal id="m-newinc" activeModal={activeModal} onClose={onCloseModal} title="Report Incident" icon="fa-solid fa-burst" iconColor="var(--rd)">
      {navigateModal('an incident report', 'fa-solid fa-burst', 'var(--rd)', 'Report New')}
    </PortalModal>

    <PortalModal id="m-viewptw" activeModal={activeModal} onClose={onCloseModal} title="Permit Details" icon="fa-solid fa-file-shield" iconColor="var(--brand)">
      <div className="form-grid">
        <div className="form-group"><label>PTW Number</label><input type="text" defaultValue={VIEW_PTW.ptwNumber} readOnly /></div>
        <div className="form-group"><label>Type</label><input type="text" defaultValue={VIEW_PTW.type} readOnly /></div>
        <div className="form-group"><label>Status</label><input type="text" defaultValue={VIEW_PTW.status} readOnly /></div>
        <div className="form-group"><label>Approved By</label><input type="text" defaultValue={VIEW_PTW.approvedBy} readOnly /></div>
      </div>
      <div className="form-group"><label>Work Description</label><textarea readOnly defaultValue={VIEW_PTW.workDescription} /></div>
    </PortalModal>

    <PortalModal id="m-viewra" activeModal={activeModal} onClose={onCloseModal} title="Risk Assessment Details" icon="fa-solid fa-clipboard-check" iconColor="var(--brand)">
      <div className="form-grid">
        <div className="form-group"><label>RA Number</label><input type="text" defaultValue={VIEW_RA.raNumber} readOnly /></div>
        <div className="form-group"><label>Task</label><input type="text" defaultValue={VIEW_RA.task} readOnly /></div>
        <div className="form-group"><label>Risk Level</label><input type="text" defaultValue={VIEW_RA.riskLevel} readOnly /></div>
        <div className="form-group"><label>Reviewed By</label><input type="text" defaultValue={VIEW_RA.reviewedBy} readOnly /></div>
      </div>
      <div className="form-group"><label>Hazards & Controls</label><textarea readOnly defaultValue={VIEW_RA.hazardsAndControls} /></div>
    </PortalModal>

    <PortalModal id="m-viewdef" activeModal={activeModal} onClose={onCloseModal} title="Deficiency Details" icon="fa-solid fa-triangle-exclamation" iconColor="var(--am)">
      <div className="form-grid">
        <div className="form-group"><label>Deficiency No.</label><input type="text" defaultValue={VIEW_DEF.deficiencyNo} readOnly /></div>
        <div className="form-group"><label>Equipment</label><input type="text" defaultValue={VIEW_DEF.equipment} readOnly /></div>
        <div className="form-group"><label>Priority</label><input type="text" defaultValue={VIEW_DEF.priority} readOnly /></div>
        <div className="form-group"><label>Status</label><input type="text" defaultValue={VIEW_DEF.status} readOnly /></div>
      </div>
      <div className="form-group"><label>Description</label><textarea readOnly defaultValue={VIEW_DEF.description} /></div>
    </PortalModal>

    <PortalModal id="m-viewinc" activeModal={activeModal} onClose={onCloseModal} title="Incident Details" icon="fa-solid fa-burst" iconColor="var(--rd)">
      <div className="form-grid">
        <div className="form-group"><label>Incident No.</label><input type="text" defaultValue={VIEW_INC.incidentNo} readOnly /></div>
        <div className="form-group"><label>Type</label><input type="text" defaultValue={VIEW_INC.type} readOnly /></div>
        <div className="form-group"><label>Severity</label><input type="text" defaultValue={VIEW_INC.severity} readOnly /></div>
        <div className="form-group"><label>Status</label><input type="text" defaultValue={VIEW_INC.status} readOnly /></div>
      </div>
      <div className="form-group"><label>Description</label><textarea readOnly defaultValue={VIEW_INC.description} /></div>
    </PortalModal>

    <PortalModal id="m-viewspare" activeModal={activeModal} onClose={onCloseModal} title="Spare Part Details" icon="fa-solid fa-warehouse" iconColor="var(--brand)">
      <div className="form-grid">
        <div className="form-group"><label>Part Number</label><input type="text" defaultValue={VIEW_SPARE.partNumber} readOnly /></div>
        <div className="form-group"><label>Description</label><input type="text" defaultValue={VIEW_SPARE.description} readOnly /></div>
        <div className="form-group"><label>Equipment</label><input type="text" defaultValue={VIEW_SPARE.equipment} readOnly /></div>
        <div className="form-group"><label>In Stock</label><input type="text" defaultValue={VIEW_SPARE.inStock} readOnly /></div>
        <div className="form-group"><label>Min Level</label><input type="text" defaultValue={VIEW_SPARE.minLevel} readOnly /></div>
        <div className="form-group"><label>Location</label><input type="text" defaultValue={VIEW_SPARE.location} readOnly /></div>
      </div>
    </PortalModal>

    <PortalModal id="m-viewcons" activeModal={activeModal} onClose={onCloseModal} title="Consumable Details" icon="fa-solid fa-boxes-stacked" iconColor="var(--brand)">
      <div className="form-grid">
        <div className="form-group"><label>Item</label><input type="text" defaultValue={VIEW_CONS.item} readOnly /></div>
        <div className="form-group"><label>Type</label><input type="text" defaultValue={VIEW_CONS.type} readOnly /></div>
        <div className="form-group"><label>In Stock</label><input type="text" defaultValue={VIEW_CONS.inStock} readOnly /></div>
        <div className="form-group"><label>Monthly Usage</label><input type="text" defaultValue={VIEW_CONS.monthlyUsage} readOnly /></div>
        <div className="form-group"><label>Supplier</label><input type="text" defaultValue={VIEW_CONS.supplier} readOnly /></div>
        <div className="form-group"><label>MSDS Available</label><input type="text" defaultValue={VIEW_CONS.msdsAvailable} readOnly /></div>
      </div>
    </PortalModal>

    <PortalModal id="m-viewmsg" activeModal={activeModal} onClose={onCloseModal} title="Message Details" icon="fa-solid fa-envelope" iconColor="var(--bl)">
      <div className="form-grid">
        <div className="form-group"><label>From</label><input type="text" defaultValue={VIEW_MSG.from} readOnly /></div>
        <div className="form-group"><label>Date</label><input type="text" defaultValue={VIEW_MSG.date} readOnly /></div>
      </div>
      <div className="form-group"><label>Subject</label><input type="text" defaultValue={VIEW_MSG.subject} readOnly /></div>
      <div className="form-group"><label>Message</label><textarea readOnly style={{ minHeight: '120px' }} defaultValue={VIEW_MSG.message} /></div>
    </PortalModal>
    <PortalModal
      id="m-upload-renewal"
      activeModal={activeModal}
      onClose={onCloseModal}
      title="Upload Renewal"
      icon="fa-solid fa-upload"
      iconColor="var(--brand)"
      footer={
        <div className="form-actions" style={{ marginTop: '16px' }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              toast.success('Certificate renewal submitted');
              onCloseModal();
            }}
          >
            <i className="fa-solid fa-paper-plane" />
            Submit Renewal
          </button>
          <button type="button" className="btn btn-outline" onClick={onCloseModal}>
            Cancel
          </button>
        </div>
      }
    >
      <div className="form-grid">
        <div className="form-group">
          <label>Certificate</label>
          <select defaultValue="Select certificate...">
            <option>Select certificate...</option>
            <option>Panama Endorsement — Expired</option>
          </select>
        </div>
        <div className="form-group">
          <label>New Certificate No.</label>
          <input type="text" placeholder="New certificate number" />
        </div>
        <div className="form-group">
          <label>Issue Date</label>
          <input type="date" />
        </div>
        <div className="form-group">
          <label>Expiry Date</label>
          <input type="date" />
        </div>
        <div className="form-group">
          <label>Certificate Scan</label>
          <button type="button" className="btn btn-outline">
            <i className="fa-solid fa-upload" /> Upload Scan
          </button>
        </div>
        <div className="form-group">
          <label>Submit To</label>
          <select defaultValue="Master — Capt. Anderson">
            <option>Master — Capt. Anderson</option>
            <option>DPA Office</option>
          </select>
        </div>
      </div>
    </PortalModal>
  </>
);

export default ThirdEngineerPortalModals;
