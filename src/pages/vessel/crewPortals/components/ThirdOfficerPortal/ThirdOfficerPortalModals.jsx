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
                This will immediately alert the Master, all officers, and shore-side DPA. Confirm to proceed.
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
        <div className={`modal${activeModal === 'm-newdrill' ? ' active' : ''}`} id="m-newdrill">
          <div className="modal-overlay" onClick={onCloseModal}></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-person-running" style={{ color: 'var(--brand)' }}></i>
              Propose New Drill
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>
                  Drill Type
                </label>
                <select>
                  <option>
                    Select...
                  </option>
                  <option>
                    Abandon Ship
                  </option>
                  <option>
                    Fire Drill
                  </option>
                  <option>
                    Man Overboard (MOB)
                  </option>
                  <option>
                    Oil Spill Response
                  </option>
                  <option>
                    Enclosed Space Rescue
                  </option>
                  <option>
                    Security Drill (ISPS)
                  </option>
                  <option>
                    Steering Gear Failure
                  </option>
                  <option>
                    Lifeboat Lowering
                  </option>
                </select>
              </div>
              <div className="form-group">
                <label>
                  Date
                </label>
                <input type="date" />
              </div>
              <div className="form-group">
                <label>
                  Time
                </label>
                <input type="time" />
              </div>
              <div className="form-group">
                <label>
                  Participants
                </label>
                <select>
                  <option>
                    All Crew
                  </option>
                  <option>
                    Deck Team
                  </option>
                  <option>
                    Engine Team
                  </option>
                  <option>
                    Rescue Team
                  </option>
                  <option>
                    Fire Party
                  </option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>
                Scenario Description
              </label>
              <textarea placeholder="Describe the drill scenario..."></textarea>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-primary" onClick={onCloseModal}>
                <i className="fa-solid fa-paper-plane"></i>
                Submit Proposal to C/O
              </button>
              <button type="button" className="btn btn-outline" onClick={onCloseModal}>
                Cancel
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${activeModal === 'm-newra' ? ' active' : ''}`} id="m-newra">
          <div className="modal-overlay" onClick={onCloseModal}></div>
          <div className="modal-content" style={{ maxWidth: '860px' }}>
            <h3>
              <i className="fa-solid fa-clipboard-check" style={{ color: 'var(--brand)' }}></i>
              New Risk Assessment
            </h3>
            <div className="alert-box alert-info">
              <i className="fa-solid fa-info-circle"></i>
              <div>
                Complete risk assessment before commencing any non-routine or high-risk task. Use 5x5 risk matrix methodology.
              </div>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>RA Number</label>
                <input type="text" defaultValue="RA-2026-046" readOnly />
              </div>
              <div className="form-group">
                <label>Task / Activity</label>
                <input type="text" placeholder="e.g. Lifeboat lowering & recovery" />
              </div>
              <div className="form-group">
                <label>Location</label>
                <input type="text" placeholder="e.g. Boat Deck, Port Side" />
              </div>
              <div className="form-group">
                <label>Date</label>
                <input type="date" defaultValue="2026-06-19" />
              </div>
              <div className="form-group">
                <label>Assessor</label>
                <input type="text" defaultValue="3/O Park, Min-jun" />
              </div>
              <div className="form-group">
                <label>Persons Involved</label>
                <input type="text" placeholder="e.g. Bosun, AB x2, OS x1" />
              </div>
            </div>
            <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>Hazard Identification</h4>
            <div className="form-grid">
              <div className="form-group">
                <label>Hazard 1</label>
                <input type="text" placeholder="e.g. Fall from height" />
              </div>
              <div className="form-group">
                <label>Likelihood (1-5)</label>
                <select defaultValue="3 — Possible">
                  <option>1 — Rare</option>
                  <option>2 — Unlikely</option>
                  <option>3 — Possible</option>
                  <option>4 — Likely</option>
                  <option>5 — Almost Certain</option>
                </select>
              </div>
              <div className="form-group">
                <label>Severity (1-5)</label>
                <select defaultValue="4 — Major">
                  <option>1 — Negligible</option>
                  <option>2 — Minor</option>
                  <option>3 — Moderate</option>
                  <option>4 — Major</option>
                  <option>5 — Catastrophic</option>
                </select>
              </div>
              <div className="form-group">
                <label>Control Measure</label>
                <input type="text" placeholder="e.g. Safety harness, toolbox talk" />
              </div>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>Hazard 2</label>
                <input type="text" placeholder="e.g. Mechanical failure of davit" />
              </div>
              <div className="form-group">
                <label>Likelihood (1-5)</label>
                <select defaultValue="2 — Unlikely">
                  <option>1 — Rare</option>
                  <option>2 — Unlikely</option>
                  <option>3 — Possible</option>
                  <option>4 — Likely</option>
                  <option>5 — Almost Certain</option>
                </select>
              </div>
              <div className="form-group">
                <label>Severity (1-5)</label>
                <select defaultValue="4 — Major">
                  <option>1 — Negligible</option>
                  <option>2 — Minor</option>
                  <option>3 — Moderate</option>
                  <option>4 — Major</option>
                  <option>5 — Catastrophic</option>
                </select>
              </div>
              <div className="form-group">
                <label>Control Measure</label>
                <input type="text" placeholder="e.g. PMS maintenance current, visual inspection" />
              </div>
            </div>
            <div className="form-group">
              <label>Residual Risk Level</label>
              <select defaultValue="Medium — Proceed with Caution">
                <option>Low — Acceptable</option>
                <option>Medium — Proceed with Caution</option>
                <option>High — Additional Controls Required</option>
                <option>Extreme — Stop Work, Escalate to Master</option>
              </select>
            </div>
            <div className="form-group">
              <label>Additional Comments</label>
              <textarea placeholder="Additional safety considerations, PPE requirements, etc."></textarea>
            </div>
            <div className="form-group">
              <label>Submit To (Review & Approval)</label>
              <select defaultValue="C/O — Mr. Williams">
                <option>C/O — Mr. Williams</option>
                <option>Master — Capt. Anderson</option>
              </select>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-primary" onClick={onCloseModal}>
                <i className="fa-solid fa-paper-plane"></i>
                Submit for C/O Review
              </button>
              <button type="button" className="btn btn-outline" onClick={onCloseModal}>
                <i className="fa-solid fa-save"></i>
                Save Draft
              </button>
              <button type="button" className="btn btn-outline">
                <i className="fa-solid fa-print"></i>
                Print for Toolbox Talk
              </button>
              <button type="button" className="btn btn-outline" onClick={onCloseModal}>
                Cancel
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${activeModal === 'm-newptw' ? ' active' : ''}`} id="m-newptw">
          <div className="modal-overlay" onClick={onCloseModal}></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-file-shield" style={{ color: 'var(--brand)' }}></i>
              Request Permit to Work
            </h3>
            <div className="alert-box alert-info">
              <i className="fa-solid fa-info-circle"></i>
              <div>
                You are preparing a permit request. C/O or Master must approve before work commences.
              </div>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>
                  Permit Type
                </label>
                <select>
                  <option>
                    Hot Work
                  </option>
                  <option>
                    Cold Work
                  </option>
                  <option>
                    Enclosed Space Entry
                  </option>
                  <option>
                    Working Aloft
                  </option>
                  <option>
                    Electrical Isolation
                  </option>
                </select>
              </div>
              <div className="form-group">
                <label>
                  Work Description
                </label>
                <input type="text" placeholder="What work will be done?" />
              </div>
              <div className="form-group">
                <label>
                  Location
                </label>
                <input type="text" placeholder="Where?" />
              </div>
              <div className="form-group">
                <label>
                  Person in Charge
                </label>
                <input type="text" placeholder="Name and rank" />
              </div>
              <div className="form-group">
                <label>
                  Request Approval From
                </label>
                <select>
                  <option>
                    C/O — Mr. Williams
                  </option>
                  <option>
                    Master — Capt. Anderson
                  </option>
                </select>
              </div>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-primary" onClick={onCloseModal}>
                <i className="fa-solid fa-paper-plane"></i>
                Submit Request
              </button>
              <button type="button" className="btn btn-outline" onClick={onCloseModal}>
                Cancel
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
        <div className={`modal${activeModal === 'm-conductfam' ? ' active' : ''}`} id="m-conductfam">
          <div className="modal-overlay" onClick={onCloseModal}></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-chalkboard-user" style={{ color: 'var(--brand)' }}></i>
              Conduct Familiarization
            </h3>
            <div className="alert-box alert-info">
              <i className="fa-solid fa-info-circle"></i>
              <div>
                Record familiarization conducted for new joiners. Cover all mandatory safety topics
                before they take up duties.
              </div>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>Crew Member</label>
                <select defaultValue="">
                  <option value="">Select new joiner...</option>
                  <option>AB Nguyen, Tuan (joining Busan)</option>
                  <option>OS Garcia, Carlos (joining Busan)</option>
                </select>
              </div>
              <div className="form-group">
                <label>Topic</label>
                <select defaultValue="">
                  <option value="">Select...</option>
                  <option>LSA Equipment Locations & Operation</option>
                  <option>FFA Equipment & Fire Stations</option>
                  <option>Emergency Duties & Muster Station</option>
                  <option>EEBD & BA Set Operation</option>
                  <option>Safety Equipment Locations</option>
                </select>
              </div>
              <div className="form-group">
                <label>Date</label>
                <input type="date" defaultValue="2026-06-19" />
              </div>
              <div className="form-group">
                <label>Conducted By</label>
                <input type="text" defaultValue="3/O Park, Min-jun" readOnly />
              </div>
            </div>
            <div className="form-group">
              <label>Notes / Topics Covered</label>
              <textarea placeholder="Details of familiarization conducted..."></textarea>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-primary" onClick={onCloseModal}>
                <i className="fa-solid fa-save"></i>
                Record Familiarization
              </button>
              <button type="button" className="btn btn-outline" onClick={onCloseModal}>
                Cancel
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${activeModal === 'm-reportincident' ? ' active' : ''}`} id="m-reportincident">
          <div className="modal-overlay" onClick={onCloseModal}></div>
          <div className="modal-content" style={{ maxWidth: '780px' }}>
            <h3>
              <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--rd)' }}></i>
              Report Incident
            </h3>
            <div className="alert-box alert-danger">
              <i className="fa-solid fa-triangle-exclamation"></i>
              <div>
                <strong>Report ALL incidents</strong>
                {' '}including near misses. Early reporting prevents serious injuries. No blame culture — your safety matters.
              </div>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>Incident No.</label>
                <input type="text" defaultValue="INC-2026-009" readOnly />
              </div>
              <div className="form-group">
                <label>Date & Time</label>
                <input type="datetime-local" defaultValue="2026-06-19T10:00" />
              </div>
              <div className="form-group">
                <label>Type</label>
                <select defaultValue="">
                  <option value="">Select...</option>
                  <option>Near Miss</option>
                  <option>Minor Injury</option>
                  <option>Serious Injury</option>
                  <option>Property Damage</option>
                  <option>Environmental</option>
                  <option>Security</option>
                  <option>Navigational</option>
                </select>
              </div>
              <div className="form-group">
                <label>Location</label>
                <input type="text" placeholder="Where did it happen?" />
              </div>
              <div className="form-group">
                <label>Person(s) Involved</label>
                <input type="text" placeholder="Names and ranks" />
              </div>
              <div className="form-group">
                <label>Severity</label>
                <select defaultValue="Medium">
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Critical</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea placeholder="Describe what happened..." style={{ minHeight: '100px' }}></textarea>
            </div>
            <div className="form-group">
              <label>Immediate Actions Taken</label>
              <textarea placeholder="What was done immediately after the incident?"></textarea>
            </div>
            <div className="form-group">
              <label>Root Cause (if known)</label>
              <textarea placeholder="What caused the incident?"></textarea>
            </div>
            <div className="form-group">
              <label>Corrective Actions Proposed</label>
              <textarea placeholder="What should be done to prevent recurrence?"></textarea>
            </div>
            <div className="form-group"><label>Evidence</label></div>
            <div className="form-grid">
              <div className="form-group">
                <label>Photo Evidence</label>
                <button type="button" className="btn btn-outline">
                  <i className="fa-solid fa-camera"></i>
                  Upload Photos
                </button>
              </div>
              <div className="form-group">
                <label>Documents</label>
                <button type="button" className="btn btn-outline">
                  <i className="fa-solid fa-paperclip"></i>
                  Attach Documents
                </button>
              </div>
            </div>
            <div className="form-group">
              <label>Submit To</label>
              <select defaultValue="C/O — Chief Officer">
                <option>C/O — Chief Officer</option>
                <option>Master — Capt. Anderson</option>
              </select>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-danger" onClick={onCloseModal}>
                <i className="fa-solid fa-paper-plane"></i>
                Submit Report
              </button>
              <button type="button" className="btn btn-outline">
                <i className="fa-solid fa-save"></i>
                Save Draft
              </button>
              <button type="button" className="btn btn-outline" onClick={onCloseModal}>
                Cancel
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${activeModal === 'm-newdef' ? ' active' : ''}`} id="m-newdef">
          <div className="modal-overlay" onClick={onCloseModal}></div>
          <div className="modal-content" style={{ maxWidth: '920px' }}>
            <h3>
              <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--am)' }}></i>
              Report Deficiency
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Deficiency No.</label>
                <input type="text" defaultValue="DEF-2026-046" readOnly />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select defaultValue="">
                  <option value="" disabled>Select...</option>
                  <option>LSA</option>
                  <option>FFA</option>
                  <option>Safety — General</option>
                  <option>EEBD / BA</option>
                  <option>Security</option>
                  <option>Navigation</option>
                  <option>Structural</option>
                  <option>PPE</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Location</label>
                <input type="text" placeholder="Exact location on vessel" />
              </div>
              <div className="form-group">
                <label>Priority</label>
                <select defaultValue="Medium">
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Critical</option>
                </select>
              </div>
              <div className="form-group">
                <label>Date Found</label>
                <input type="date" defaultValue="2026-06-19" />
              </div>
              <div className="form-group">
                <label>Reported By</label>
                <input type="text" defaultValue="3/O Park, Min-jun" />
              </div>
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea placeholder="Describe the deficiency in detail..." style={{ minHeight: '80px' }}></textarea>
            </div>
            <div className="form-group">
              <label>Immediate Action Taken</label>
              <textarea placeholder="Any immediate corrective action..."></textarea>
            </div>
            <div className="form-group"><label>Evidence</label></div>
            <div className="form-grid">
              <div className="form-group">
                <label>Photo Evidence</label>
                <button type="button" className="btn btn-outline">
                  <i className="fa-solid fa-camera"></i>
                  Upload Photos
                </button>
              </div>
              <div className="form-group">
                <label>Documents</label>
                <button type="button" className="btn btn-outline">
                  <i className="fa-solid fa-paperclip"></i>
                  Attach Documents
                </button>
              </div>
            </div>
            <div className="form-group">
              <label>Submit To</label>
              <select defaultValue="C/O — Chief Officer">
                <option>C/O — Chief Officer</option>
                <option>Master — Capt. Anderson</option>
              </select>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-primary" onClick={onCloseModal}>
                <i className="fa-solid fa-paper-plane"></i>
                Submit Deficiency
              </button>
              <button type="button" className="btn btn-outline">
                <i className="fa-solid fa-save"></i>
                Save Draft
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
