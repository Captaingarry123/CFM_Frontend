import React from 'react';

const ChiefEngineerPortalModals = ({ activeModal, onCloseModal }) => {
  const ov = (id) => `ce-modal-overlay${activeModal === id ? ' active' : ''}`;

  const onBackdropClick = (e) => {
    if (e.target === e.currentTarget) onCloseModal();
  };

  return (
    <>
      <div className={ov('modal-confirm')} id="modal-confirm" onClick={onBackdropClick}>
        <div className="modal" style={{ maxWidth: '400px' }}>
          <div className="mh">
            <h3>
              <i className="fa-solid fa-question-circle" style={{ color: 'var(--info)' }} />
              Confirm Action
            </h3>
            <span className="mx" onClick={() => onCloseModal()}>
              &times;
            </span>
          </div>
          <div className="mb">
            <p style={{ textAlign: 'center', marginBottom: '16px' }}>
              Are you sure you want to proceed with this action?
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button type="button" className="tbtn tbtn-s" onClick={() => onCloseModal()}>
                Cancel
              </button>
              <button type="button" className="tbtn tbtn-p" onClick={() => onCloseModal()}>
                Confirm
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={ov('modal-log-entry')} id="modal-log-entry" onClick={onBackdropClick}>
        <div className="modal modal-lg">
          <div className="mh">
            <h3>
              <i className="fa-solid fa-pen-to-square" style={{ color: 'var(--brand)' }} />
              New Engine Log Entry
            </h3>
            <span className="mx" onClick={() => onCloseModal()}>
              &times;
            </span>
          </div>
          <div className="mb">
            <div className="fg-row3">
              <div className="fg">
                <label>
                  Date/Time
                  <span className="req">*</span>
                </label>
                <input type="datetime-local" />
              </div>
              <div className="fg">
                <label>
                  Category
                  <span className="req">*</span>
                </label>
                <select defaultValue="Daily Status">
                  <option>Daily Status</option>
                  <option>Defect / Breakdown</option>
                  <option>Alarm / Emergency</option>
                  <option>Bunkering</option>
                  <option>Testing / Drill</option>
                  <option>Maintenance Completed</option>
                  <option>Port Arrival / Departure</option>
                  <option>Speed / Course Change</option>
                  <option>Weather / Sea State</option>
                </select>
              </div>
              <div className="fg">
                <label>Recorded By</label>
                <select defaultValue="C/E">
                  <option>C/E</option>
                  <option>2/E</option>
                  <option>3/E</option>
                  <option>4/E</option>
                </select>
              </div>
            </div>
            <div className="fg">
              <label>
                Entry
                <span className="req">*</span>
              </label>
              <textarea rows="5" placeholder="Detailed log entry..." />
            </div>
            <div className="fg-row">
              <div className="fg">
                <label>Linked WO / Defect</label>
                <input type="text" placeholder="e.g. CDX/JOB/202606-0087" />
              </div>
              <div className="fg">
                <label>Requires Master Countersign?</label>
                <select defaultValue="No">
                  <option>No</option>
                  <option>Yes</option>
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
              <button type="button" className="tbtn tbtn-p" onClick={() => onCloseModal()}>
                <i className="fa-solid fa-save" />
                Submit Log Entry
              </button>
              <button type="button" className="tbtn tbtn-s" onClick={() => onCloseModal()}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChiefEngineerPortalModals;
