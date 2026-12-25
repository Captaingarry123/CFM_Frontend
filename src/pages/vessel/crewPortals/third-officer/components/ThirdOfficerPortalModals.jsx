import React from 'react';

const ThirdOfficerPortalModals = ({ activeModal, onCloseModal }) => (
  <>
        <div className={`modal${activeModal === 'm-confirm' ? ' active' : ''}`} id="m-confirm">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-question-circle" style={{ color: 'var(--brand)' }}></i>
              Confirm Action
            </h3>
            <p>
              Are you sure you want to proceed with this action?
            </p>
            <div className="form-actions" style={{ marginTop: '20px' }}>
              <button className="btn btn-primary" data-close-modal="m-confirm" data-open-modal="m-success">
                Confirm
              </button>
              <button className="btn btn-outline">
                Cancel
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${activeModal === 'm-success' ? ' active' : ''}`} id="m-success">
          <div className="modal-overlay"></div>
          <div className="modal-content" style={{ textAlign: 'center', padding: '40px' }}>
            <i className="fa-solid fa-check-circle" style={{ fontSize: '56px', color: 'var(--gn)' }}></i>
            <h3 style={{ justifyContent: 'center', marginTop: '16px' }}>
              Success!
            </h3>
            <p style={{ color: 'var(--text2)', marginBottom: '20px' }}>
              Your action has been completed successfully.
            </p>
            <button className="btn btn-primary">
              OK
            </button>
          </div>
        </div>
        <div className={`modal${activeModal === 'm-emergency' ? ' active' : ''}`} id="m-emergency">
          <div className="modal-overlay" onClick={onCloseModal}></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-exclamation-triangle" style={{ color: 'var(--rd)' }}></i>
              Emergency Alert
            </h3>
            <div className="alert-box alert-danger">
              <i className="fa-solid fa-bell"></i>
              <div>
                <strong>
                  Emergency Notification:
                </strong>
                This screen does not alert anyone. Raise the ship's alarm and tell the Master.
              </div>
            </div>
            <div className="form-group">
              <label>
                Emergency Type
              </label>
              <select>
                <option>
                  Fire / Explosion
                </option>
                <option>
                  Flooding
                </option>
                <option>
                  Collision
                </option>
                <option>
                  Man Overboard
                </option>
                <option>
                  Medical Emergency
                </option>
                <option>
                  Security Threat
                </option>
                <option>
                  Other
                </option>
              </select>
            </div>
            <div className="form-group">
              <label>
                Brief Description
              </label>
              <textarea placeholder="Describe the emergency..."></textarea>
            </div>
            <div className="form-actions" style={{ marginTop: '16px' }}>
              <button type="button" className="btn btn-danger" onClick={onCloseModal}>
                <i className="fa-solid fa-exclamation-triangle"></i>
                CONFIRM EMERGENCY
              </button>
              <button type="button" className="btn btn-outline" onClick={onCloseModal}>
                Cancel
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${activeModal === 'm-raiseemergency' ? ' active' : ''}`} id="m-raiseemergency">
          <div className="modal-overlay" onClick={onCloseModal}></div>
          <div className="modal-content" style={{ maxWidth: '920px' }}>
            <h3>
              <i className="fa-solid fa-exclamation-triangle" style={{ color: 'var(--rd)' }}></i>
              Raise Emergency Situation
            </h3>
            <div className="alert-box alert-danger">
              <i className="fa-solid fa-exclamation-triangle"></i>
              <div>
                <strong>EMERGENCY:</strong>{' '}
                Use this form to raise an emergency situation. Master and all officers will be immediately notified. For immediate danger, sound the General Alarm first.
              </div>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>Emergency Type</label>
                <select defaultValue="">
                  <option value="" disabled>Select...</option>
                  <option>Fire / Explosion</option>
                  <option>Flooding / Water Ingress</option>
                  <option>Collision</option>
                  <option>Grounding</option>
                  <option>Man Overboard</option>
                  <option>Abandon Ship</option>
                  <option>Cargo Emergency</option>
                  <option>Oil Spill / Pollution</option>
                  <option>Medical Emergency</option>
                  <option>Piracy / Armed Robbery</option>
                  <option>Security Threat (SSAS)</option>
                  <option>Steering Failure</option>
                  <option>Main Engine Failure</option>
                  <option>Structural Failure</option>
                  <option>Search &amp; Rescue</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Severity Level</label>
                <select defaultValue="Level 3 — Potential Threat">
                  <option>Level 3 — Potential Threat</option>
                  <option>Level 2 — Developing Situation</option>
                  <option>Level 1 — Immediate Danger</option>
                </select>
              </div>
              <div className="form-group">
                <label>Location on Vessel</label>
                <input type="text" placeholder="e.g. Engine Room, Cargo Hold 2" />
              </div>
              <div className="form-group">
                <label>Date / Time</label>
                <input type="datetime-local" defaultValue="2026-06-19T12:00" />
              </div>
            </div>
            <div className="form-group">
              <label>Description of Situation</label>
              <textarea placeholder="Describe the emergency situation in detail..." style={{ minHeight: '100px' }}></textarea>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>Injuries Reported</label>
                <select defaultValue="No Injuries">
                  <option>No Injuries</option>
                  <option>Minor Injury</option>
                  <option>Serious Injury</option>
                  <option>Multiple Injuries</option>
                  <option>Fatal</option>
                </select>
              </div>
              <div className="form-group">
                <label>Number of Persons Affected</label>
                <input type="number" defaultValue="0" />
              </div>
            </div>
            <div className="form-group">
              <label>Immediate Actions Taken</label>
              <textarea placeholder="What actions have been taken so far?"></textarea>
            </div>
            <div className="form-group">
              <label>Assistance Required</label>
              <textarea placeholder="What assistance is needed? (medical, tug, salvage, coast guard, etc.)"></textarea>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>Master Notified</label>
                <select defaultValue="Yes — Notified">
                  <option>Yes — Notified</option>
                  <option>No — Notify Now</option>
                </select>
              </div>
              <div className="form-group">
                <label>General Alarm Sounded</label>
                <select defaultValue="No">
                  <option>No</option>
                  <option>Yes</option>
                </select>
              </div>
            </div>
            <div className="form-actions" style={{ marginTop: '16px' }}>
              <button type="button" className="btn btn-danger" onClick={onCloseModal}>
                <i className="fa-solid fa-exclamation-triangle"></i>
                RAISE EMERGENCY
              </button>
              <button type="button" className="btn btn-outline" onClick={onCloseModal}>
                Cancel
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${activeModal === 'm-viewjob' ? ' active' : ''}`} id="m-viewjob">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-gears" style={{ color: 'var(--brand)' }}></i>
              PMS Job Details
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>
                  Job ID
                </label>
                <input type="text" value="PMS-3O-0441" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Equipment
                </label>
                <input type="text" value="Lifeboat No.1" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Task
                </label>
                <input type="text" value="Monthly inspection & test" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Due Date
                </label>
                <input type="text" value="22-Jun-2026" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Status
                </label>
                <input type="text" value="Overdue" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Assigned To
                </label>
                <input type="text" value="3/O Park, Min-jun" readOnly />
              </div>
            </div>
            <div className="form-group">
              <label>
                Instructions
              </label>
              <textarea readOnly>
                Conduct monthly inspection per SOLAS Ch. III Reg. 20. Check davit mechanism, engine start, provisions, equipment inventory. Record results in PMS and LSA inspection log.
              </textarea>
            </div>
            <div className="form-actions">
              <button className="btn btn-primary">
                Close
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${activeModal === 'm-viewlsa' ? ' active' : ''}`} id="m-viewlsa">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-life-ring" style={{ color: 'var(--brand)' }}></i>
              LSA Equipment Details
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>
                  Equipment
                </label>
                <input type="text" value="Lifeboat No.1 (Enclosed)" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Location
                </label>
                <input type="text" value="Port Side" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Capacity
                </label>
                <input type="text" value="30 persons" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Manufacturer
                </label>
                <input type="text" value="Norsafe AS" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Last Service
                </label>
                <input type="text" value="Mar-2026 (Annual)" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Next Service
                </label>
                <input type="text" value="Mar-2027" readOnly />
              </div>
            </div>
            <div className="form-actions">
              <button className="btn btn-primary">
                Close
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${activeModal === 'm-viewffa' ? ' active' : ''}`} id="m-viewffa">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-fire-extinguisher" style={{ color: 'var(--rd)' }}></i>
              FFA Equipment Details
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>
                  Equipment
                </label>
                <input type="text" value="Portable CO2 Extinguisher" readOnly />
              </div>
              <div className="form-group">
                <label>
                  ID
                </label>
                <input type="text" value="CO2-EXT-012" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Location
                </label>
                <input type="text" value="E/R Upper Platform" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Weight
                </label>
                <input type="text" value="5 kg" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Last Inspected
                </label>
                <input type="text" value="01-Jun-2026" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Service Due
                </label>
                <input type="text" value="Jun-2031 (5-yearly)" readOnly />
              </div>
            </div>
            <div className="form-actions">
              <button className="btn btn-primary">
                Close
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${activeModal === 'm-securityevent' ? ' active' : ''}`} id="m-securityevent">
          <div className="modal-overlay" onClick={onCloseModal}></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-shield-halved" style={{ color: 'var(--brand)' }}></i>
              Record Security Event
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Event Type</label>
                <select defaultValue="Security Round">
                  <option>Security Round</option>
                  <option>Visitor Entry/Exit</option>
                  <option>Security Breach Attempt</option>
                  <option>Suspicious Activity</option>
                  <option>DoS Exchange</option>
                  <option>Security Level Change</option>
                  <option>SSAS Test</option>
                  <option>Security Drill</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Date/Time</label>
                <input type="datetime-local" defaultValue="2026-06-19T12:00" />
              </div>
              <div className="form-group">
                <label>Security Level</label>
                <select defaultValue="Level 1">
                  <option>Level 1</option>
                  <option>Level 2</option>
                  <option>Level 3</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea placeholder="Describe the security event in detail..."></textarea>
            </div>
            <div className="form-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={onCloseModal}
              >
                <i className="fa-solid fa-save"></i>
                Record Event
              </button>
              <button type="button" className="btn btn-outline" onClick={onCloseModal}>
                Cancel
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${activeModal === 'm-registervisitor' ? ' active' : ''}`} id="m-registervisitor">
          <div className="modal-overlay" onClick={onCloseModal}></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-id-card" style={{ color: 'var(--brand)' }}></i>
              Register Visitor
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Visitor Name</label>
                <input type="text" placeholder="Full name" />
              </div>
              <div className="form-group">
                <label>Company / Organization</label>
                <input type="text" placeholder="Company name" />
              </div>
              <div className="form-group">
                <label>ID Type & Number</label>
                <input type="text" placeholder="e.g. Passport #KR123456" />
              </div>
              <div className="form-group">
                <label>Purpose of Visit</label>
                <input type="text" placeholder="e.g. Classification Survey" />
              </div>
              <div className="form-group">
                <label>Time In</label>
                <input type="time" defaultValue="09:00" />
              </div>
              <div className="form-group">
                <label>Escorted By</label>
                <select defaultValue="">
                  <option value="">Select crew member...</option>
                  <option>C/O Williams</option>
                  <option>2/O Johnson</option>
                  <option>3/O Park</option>
                  <option>Bosun Tanaka</option>
                  <option>AB Kim</option>
                </select>
              </div>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-primary" onClick={onCloseModal}>
                <i className="fa-solid fa-save"></i>
                Register Visitor
              </button>
              <button type="button" className="btn btn-outline" onClick={onCloseModal}>
                Cancel
              </button>
            </div>
          </div>
        </div>
  </>
);

export default ThirdOfficerPortalModals;
