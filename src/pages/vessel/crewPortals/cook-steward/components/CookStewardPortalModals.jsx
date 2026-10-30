import React from 'react';
import toast from 'react-hot-toast';
import { PortalModal, DataTable, StatusBadge } from '../../shared';
import { COOK_USER, VIEW_ORDER_ITEMS } from '../shared/data/cookStewardPortalData';

const CookStewardPortalModals = ({ activeModal, onCloseModal }) => {
  const handleSaveTempLog = () => {
    toast.success('Temperature log saved');
    onCloseModal();
  };

  return (
  <>
    <PortalModal
      id="m-success"
      activeModal={activeModal}
      onClose={onCloseModal}
      title="Submitted Successfully"
      icon="fa-solid fa-check-circle"
      iconColor="var(--gn)"
    >
      <p style={{ textAlign: 'center', color: 'var(--text2)' }}>
        Your submission has been recorded. You will be notified when it is reviewed.
      </p>
    </PortalModal>

    <PortalModal
      id="m-vieworder"
      activeModal={activeModal}
      onClose={onCloseModal}
      title="Provision Order — PROV-026-018"
      icon="fa-solid fa-cart-shopping"
      iconColor="var(--brand)"
    >
      <div style={{ marginBottom: '12px' }}>
        <strong>Port:</strong> Shanghai &nbsp;&nbsp;
        <strong>Date:</strong> 18-Jun-2026 &nbsp;&nbsp;
        <strong>Status:</strong>{' '}
        <StatusBadge variant="warning">Pending Master Approval</StatusBadge>
      </div>
      <DataTable
        columns={['Category', 'Items', 'Qty', 'Est. Cost']}
        rows={VIEW_ORDER_ITEMS}
        renderCell={(col, row) => {
          const keyMap = { Category: 'category', Items: 'items', Qty: 'qty', 'Est. Cost': 'estCost' };
          return row[keyMap[col]];
        }}
      />
      <div style={{ textAlign: 'right', marginTop: '10px', fontWeight: '600', fontSize: '14px' }}>
        Estimated Total: $2,370
      </div>
    </PortalModal>

    <div className={`modal${activeModal === 'm-record-temp' ? ' active' : ''}`} id="m-record-temp">
      <div
        className={`modal-overlay${activeModal === 'm-record-temp' ? ' active' : ''}`}
        onClick={onCloseModal}
      />
      <div className="modal-content record-temp-modal">
        <button type="button" className="record-temp-close" onClick={onCloseModal} aria-label="Close">
          &times;
        </button>
        <div className="record-temp-form">
          <h3 className="record-temp-heading">Record Temperature</h3>
          <div className="form-grid record-temp-grid">
            <div className="form-group">
              <label>Date</label>
              <input type="date" defaultValue={COOK_USER.reportDate} />
            </div>
            <div className="form-group">
              <label>Time</label>
              <select defaultValue="1800">
                <option>0600</option>
                <option>1800</option>
              </select>
            </div>
            <div className="form-group">
              <label>Fridge #1 (°C)</label>
              <input type="number" step="0.1" placeholder="2-4°C normal" />
            </div>
            <div className="form-group">
              <label>Fridge #2 (°C)</label>
              <input type="number" step="0.1" placeholder="2-4°C normal" />
            </div>
            <div className="form-group">
              <label>Freezer #1 (°C)</label>
              <input type="number" step="0.1" placeholder="-18°C or below" />
            </div>
            <div className="form-group">
              <label>Freezer #2 (°C)</label>
              <input type="number" step="0.1" placeholder="-18°C or below" />
            </div>
            <div className="form-group">
              <label>Dry Store (°C)</label>
              <input type="number" step="0.1" placeholder="15-25°C normal" />
            </div>
            <div className="form-group">
              <label>Galley Ambient (°C)</label>
              <input type="number" step="0.1" placeholder="Record ambient" />
            </div>
            <div className="form-group record-temp-notes">
              <label>Anomalies / Notes</label>
              <textarea placeholder="Report any temperature exceedance or equipment issues..." />
            </div>
          </div>
          <div className="form-actions record-temp-actions">
            <button type="button" className="btn btn-primary" onClick={handleSaveTempLog}>
              <i className="fa-solid fa-floppy-disk" />
              Save Temperature Log
            </button>
          </div>
        </div>
      </div>
    </div>
  </>
  );
};

export default CookStewardPortalModals;
