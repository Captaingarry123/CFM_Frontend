import React from 'react';

const MasterPortalModals = ({ activeModal, onCloseModal }) => {
  const ov = (id) => `mp-modal-overlay${activeModal === id ? ' active' : ''}`;

  const onBackdropClick = (e) => {
    if (e.target === e.currentTarget) onCloseModal();
  };

  return (
  <>
    <div className={ov('modal-message')} id="modal-message" onClick={onBackdropClick}>
                  <div className="modal">
                    <div className="mh">
                      <h3>
                        <i className="fa-solid fa-paper-plane"></i>
                        Quick Message to Shore
                      </h3>
                      <span className="mx" onClick={() => onCloseModal()}>
                        &times;
                      </span>
                    </div>
                    <div className="mb">
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            To
                          </label>
                          <select>
                            <option>
                              Superintendent (L6)
                            </option>
                            <option>
                              DPA (L4)
                            </option>
                            <option>
                              Crewing Officer (L7)
                            </option>
                            <option>
                              Fleet Director (L2)
                            </option>
                            <option>
                              All
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Priority
                          </label>
                          <select>
                            <option>
                              Normal
                            </option>
                            <option>
                              High
                            </option>
                            <option>
                              Urgent
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Subject
                          </label>
                          <input type="text" placeholder="Subject" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Message
                          </label>
                          <textarea rows="4" placeholder="Type message..."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="tbtn tbtn-p" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-paper-plane"></i>
                          Send
                        </button>
                        <button type="button" className="tbtn" onClick={() => onCloseModal()}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={ov('modal-emergency')} id="modal-emergency" onClick={onBackdropClick}>
                  <div className="modal">
                    <div className="mh">
                      <h3 style={{ color: 'var(--rd)' }}>
                        <i className="fa-solid fa-exclamation-triangle"></i>
                        Emergency Report
                      </h3>
                      <span className="mx" onClick={() => onCloseModal()}>
                        &times;
                      </span>
                    </div>
                    <div className="mb">
                      <div className="info-bar" style={{ background: '#FFEBEE', borderColor: '#E53935' }}>
                        <i className="fa-solid fa-exclamation-circle" style={{ color: '#C62828' }}></i>
                        This screen does not alert anyone. Raise the ship's alarm, and call the company's emergency number by phone.
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Emergency Type
                          </label>
                          <select>
                            <option>
                              Fire / Explosion
                            </option>
                            <option>
                              Collision / Grounding
                            </option>
                            <option>
                              Man Overboard
                            </option>
                            <option>
                              Pollution Incident
                            </option>
                            <option>
                              Piracy / Security
                            </option>
                            <option>
                              Medical Emergency
                            </option>
                            <option>
                              Flooding
                            </option>
                            <option>
                              Structural Failure
                            </option>
                            <option>
                              Other
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Position
                          </label>
                          <input type="text" placeholder="Current position" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Situation Report
                          </label>
                          <textarea rows="4" placeholder="Describe the emergency situation..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Assistance Required?
                          </label>
                          <select>
                            <option>
                              No — Managing On Board
                            </option>
                            <option>
                              Yes — Tug Required
                            </option>
                            <option>
                              Yes — Medical Evacuation
                            </option>
                            <option>
                              Yes — Salvage
                            </option>
                            <option>
                              Yes — Coast Guard
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Persons at Risk
                          </label>
                          <input type="number" placeholder="Number" />
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="tbtn tbtn-d" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-exclamation-triangle"></i>
                          Send Emergency Alert
                        </button>
                        <button type="button" className="tbtn" onClick={() => onCloseModal()}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={ov('modal-signon')} id="modal-signon" onClick={onBackdropClick}>
                  <div className="modal modal-lg">
                    <div className="mh">
                      <h3>
                        <i className="fa-solid fa-user-plus"></i>
                        Register Crew Sign-On / Sign-Off
                      </h3>
                      <span className="mx" onClick={() => onCloseModal()}>
                        &times;
                      </span>
                    </div>
                    <div className="mb">
                      <div className="info-bar bl">
                        <i className="fa-solid fa-info-circle" style={{ color: '#06122B' }}></i>
                        Use this form to record crew joining or leaving the vessel. This updates the
                        on-board roster and notifies shore office automatically.
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>Action Type</label>
                          <select defaultValue="Sign-On (Joining)">
                            <option>Sign-On (Joining)</option>
                            <option>Sign-Off (Leaving)</option>
                            <option>Supernumerary Embark</option>
                            <option>Supernumerary Disembark</option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>Crew Member</label>
                          <select defaultValue="Select from shore roster...">
                            <option>Select from shore roster...</option>
                            <option>2/E Ramesh Kumar (Expected Jun 4)</option>
                            <option>C/E Rajendra (Due Sign-Off Jun 8)</option>
                            <option>New — Manual Entry</option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>Rank/Position</label>
                          <select defaultValue="Master">
                            <option>Master</option>
                            <option>Chief Officer</option>
                            <option>2nd Officer</option>
                            <option>3rd Officer</option>
                            <option>Chief Engineer</option>
                            <option>2nd Engineer</option>
                            <option>3rd Engineer</option>
                            <option>ETO</option>
                            <option>Bosun</option>
                            <option>AB</option>
                            <option>OS</option>
                            <option>Oiler</option>
                            <option>Wiper</option>
                            <option>Fitter</option>
                            <option>Pumpman</option>
                            <option>Chief Cook</option>
                            <option>2nd Cook</option>
                            <option>Steward</option>
                            <option>Messman</option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>Date &amp; Time</label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fi">
                          <label>Port / Location</label>
                          <input type="text" placeholder="e.g., Fujairah OPL" />
                        </div>
                        <div className="fi">
                          <label>Mode of Boarding</label>
                          <select defaultValue="By Launch">
                            <option>By Launch</option>
                            <option>Alongside (Gangway)</option>
                            <option>By Helicopter</option>
                            <option>By Tug</option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>CDC / Passport Number</label>
                          <input type="text" placeholder="CDC or Passport No." />
                        </div>
                        <div className="fi">
                          <label>Medical Certificate Valid Until</label>
                          <input type="date" />
                        </div>
                        <div className="fi">
                          <label>Flag Endorsement</label>
                          <select defaultValue="Valid">
                            <option>Valid</option>
                            <option>Pending</option>
                            <option>Expired</option>
                            <option>N/A</option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>STCW Certificates Verified?</label>
                          <select defaultValue="Yes — All Valid">
                            <option>Yes — All Valid</option>
                            <option>No — Missing Documents</option>
                            <option>Partial — See Remarks</option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>Drug &amp; Alcohol Test</label>
                          <select defaultValue="Passed">
                            <option>Passed</option>
                            <option>Pending</option>
                            <option>Failed</option>
                            <option>Not Applicable</option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>Familiarization Required?</label>
                          <select defaultValue="Yes — New Joiner">
                            <option>Yes — New Joiner</option>
                            <option>Yes — Returning after 3+ months</option>
                            <option>No — Re-joining within 3 months</option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>Remarks / Notes</label>
                          <textarea placeholder="Additional notes about this crew movement..." />
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <button type="button" className="tbtn tbtn-p" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-user-plus"></i>
                          Register &amp; Notify Shore
                        </button>
                        <button type="button" className="tbtn tbtn-s" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-print"></i>
                          Print Sign-On Declaration
                        </button>
                        <button type="button" className="tbtn tbtn-g" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-chalkboard-user"></i>
                          Start Familiarization
                        </button>
                        <button type="button" className="tbtn" onClick={() => onCloseModal()}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={ov('modal-confirm')} id="modal-confirm" onClick={onBackdropClick}>
                  <div className="modal" style={{ maxWidth: '400px' }}>
                    <div className="mh">
                      <h3>
                        <i className="fa-solid fa-question-circle"></i>
                        Confirm Action
                      </h3>
                      <span className="mx" onClick={() => onCloseModal()}>
                        &times;
                      </span>
                    </div>
                    <div className="mb">
                      <p style={{ fontSize: '14px', marginBottom: '16px' }}>
                        Are you sure you want to proceed with this action? This will be recorded in the audit log.
                      </p>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                        <button type="button" className="tbtn tbtn-p" onClick={() => onCloseModal()}>
                          Confirm
                        </button>
                        <button type="button" className="tbtn" onClick={() => onCloseModal()}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={ov('modal-request-change')} id="modal-request-change" onClick={onBackdropClick}>
                  <div className="modal" style={{ maxWidth: '760px' }}>
                    <div className="mh">
                      <h3>
                        <i className="fa-solid fa-paper-plane" style={{ color: 'var(--yl)' }}></i>
                        Request Crew Change
                      </h3>
                      <span className="mx" onClick={() => onCloseModal()}>
                        &times;
                      </span>
                    </div>
                    <div className="mb">
                      <div className="info-bar">
                        <i className="fa-solid fa-circle-info"></i>
                        Submit a new crew change request to the Crewing Office (L7) for review and scheduling.
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Crew to be Relieved
                          </label>
                          <select>
                            <option>
                              Select crew member...
                            </option>
                            <option>
                              C/E P. Rajendra — 5.8 months OB
                            </option>
                            <option>
                              Bosun B. Osei — 5.0 months OB
                            </option>
                            <option>
                              2/O K. Tanaka — 4.8 months OB
                            </option>
                            <option>
                              2/E M. Hassan — 3.4 months OB
                            </option>
                            <option>
                              C/O S. Raghavan — 2.0 months OB
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Preferred Port
                          </label>
                          <input type="text" placeholder="e.g., Fujairah, Singapore" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Preferred Date
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fi">
                          <label>
                            Reason
                          </label>
                          <select>
                            <option>
                              Contract Completion
                            </option>
                            <option>
                              Medical
                            </option>
                            <option>
                              Family Emergency
                            </option>
                            <option>
                              Performance
                            </option>
                            <option>
                              Company Decision
                            </option>
                            <option>
                              Crew Request
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Master's Remarks
                          </label>
                          <textarea rows="4" placeholder="Any specific requirements or recommendations..."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '8px' }}>
                        <button type="button" className="tbtn tbtn-p" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-paper-plane"></i>
                          Submit Request to Shore
                        </button>
                        <button type="button" className="tbtn tbtn-s" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-save"></i>
                          Save Draft
                        </button>
                        <button type="button" className="tbtn" onClick={() => onCloseModal()}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={ov('modal-close-ncr')} id="modal-close-ncr" onClick={onBackdropClick}>
                  <div className="modal" style={{ maxWidth: '760px' }}>
                    <div className="mh">
                      <h3>
                        <i className="fa-solid fa-clipboard-check" style={{ color: 'var(--yl)' }}></i>
                        Close Non-Conformity / Observation
                      </h3>
                      <span className="mx" onClick={() => onCloseModal()}>
                        &times;
                      </span>
                    </div>
                    <div className="mb">
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            NCR/OBS Reference
                          </label>
                          <select>
                            <option>
                              OBS-2024-07 — Enclosed space checklist
                            </option>
                            <option>
                              OBS-2024-06 — Navigation checklist BRM
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Corrective Action Taken
                          </label>
                          <select>
                            <option>
                              Procedure Updated
                            </option>
                            <option>
                              Training Conducted
                            </option>
                            <option>
                              Checklist Revised
                            </option>
                            <option>
                              Equipment Repaired
                            </option>
                            <option>
                              System Improved
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Date Completed
                          </label>
                          <input type="date" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Evidence / Details
                          </label>
                          <textarea rows="4" placeholder="Describe corrective action taken and provide evidence of effectiveness..."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '8px' }}>
                        <button type="button" className="tbtn tbtn-p" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-check"></i>
                          Submit Closure
                        </button>
                        <button type="button" className="tbtn tbtn-s" onClick={() => onCloseModal()}>
                          Notify DPA
                        </button>
                        <button type="button" className="tbtn" onClick={() => onCloseModal()}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={ov('modal-viq-prep')} id="modal-viq-prep" onClick={onBackdropClick}>
                  <div className="modal" style={{ maxWidth: '620px' }}>
                    <div className="mh">
                      <h3>
                        <i className="fa-solid fa-magnifying-glass-chart" style={{ color: 'var(--yl)' }}></i>
                        Quick VIQ Prep Action
                      </h3>
                      <span className="mx" onClick={() => onCloseModal()}>
                        &times;
                      </span>
                    </div>
                    <div className="mb">
                      <div className="info-bar">
                        <i className="fa-solid fa-circle-info"></i>
                        Assign an action against this VIQ 8 chapter to bring it to inspection-ready status.
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Chapter
                          </label>
                          <select data-prefill-select="">
                            <option>
                              Ch 1 — General Information (95%)
                            </option>
                            <option>
                              Ch 2 — Certification (90%)
                            </option>
                            <option>
                              Ch 3 — Crew Management (85%)
                            </option>
                            <option>
                              Ch 4 — Navigation (70%)
                            </option>
                            <option>
                              Ch 5 — Safety Management (85%)
                            </option>
                            <option>
                              Ch 6 — Pollution Prevention (90%)
                            </option>
                            <option>
                              Ch 7 — Structural Condition (80%)
                            </option>
                            <option>
                              Ch 8 — Cargo & Ballast (75%)
                            </option>
                            <option>
                              Ch 9 — Mooring (85%)
                            </option>
                            <option>
                              Ch 10 — Engine & Steering (80%)
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Action
                          </label>
                          <select>
                            <option>
                              Assign to Officer
                            </option>
                            <option>
                              Mark Ready
                            </option>
                            <option>
                              Schedule Review Session
                            </option>
                            <option>
                              Request Shore Support
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Assign To
                          </label>
                          <select>
                            <option>
                              Master
                            </option>
                            <option>
                              C/O Raghavan
                            </option>
                            <option>
                              C/E Rajendra
                            </option>
                            <option>
                              2/O Tanaka
                            </option>
                            <option>
                              3/O Fernandez
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Due Date
                          </label>
                          <input type="date" defaultValue="2026-06-18" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Notes (optional)
                          </label>
                          <textarea rows="3" placeholder="Specific items, evidence needed, follow-up..."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '8px' }}>
                        <button type="button" className="tbtn tbtn-p" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-check"></i>
                          Update
                        </button>
                        <button type="button" className="tbtn" onClick={() => onCloseModal()}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={ov('modal-schedule-drill')} id="modal-schedule-drill" onClick={onBackdropClick}>
                  <div className="modal" style={{ maxWidth: '620px' }}>
                    <div className="mh">
                      <h3>
                        <i className="fa-solid fa-calendar-plus" style={{ color: 'var(--bl)' }}></i>
                        Quick Schedule Drill
                      </h3>
                      <span className="mx" onClick={() => onCloseModal()}>
                        &times;
                      </span>
                    </div>
                    <div className="mb">
                      <div className="info-bar">
                        <i className="fa-solid fa-circle-info"></i>
                        Select the drill, pick a date and time, and confirm to add it to the upcoming schedule.
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Drill
                          </label>
                          <select data-prefill-select="">
                            <option>
                              Fire Drill (Jul 1)
                            </option>
                            <option>
                              Abandon Ship (Jul 1)
                            </option>
                            <option>
                              Man Overboard (Due Jun 15)
                            </option>
                            <option>
                              Oil Spill / SOPEP (Aug 25)
                            </option>
                            <option>
                              Enclosed Space Rescue (Aug 10)
                            </option>
                            <option>
                              Steering Gear Failure (Jul 20)
                            </option>
                            <option>
                              ISPS Security Drill (Aug 5)
                            </option>
                            <option>
                              Helicopter Operations (Before ops)
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Date
                          </label>
                          <input type="date" defaultValue="2026-06-07" />
                        </div>
                        <div className="fi">
                          <label>
                            Time
                          </label>
                          <input type="time" defaultValue="10:00" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Notes (optional)
                          </label>
                          <textarea rows="3" placeholder="Scenario, participants, location, etc."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '8px' }}>
                        <button type="button" className="tbtn tbtn-p" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-calendar-plus"></i>
                          Schedule Drill
                        </button>
                        <button type="button" className="tbtn" onClick={() => onCloseModal()}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={ov('modal-mr-respond')} id="modal-mr-respond" onClick={onBackdropClick}>
                  <div className="modal" style={{ maxWidth: '760px' }}>
                    <div className="mh">
                      <h3>
                        <i className="fa-solid fa-paper-plane" style={{ color: 'var(--yl)' }}></i>
                        Submit Response to Shore
                      </h3>
                      <span className="mx" onClick={() => onCloseModal()}>
                        &times;
                      </span>
                    </div>
                    <div className="mb">
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Reference
                          </label>
                          <select>
                            <option>
                              DPA — Close NCR-2024-07
                            </option>
                            <option>
                              Fleet Dir — Q2 Safety Objectives
                            </option>
                            <option>
                              Supt — Bridge procedures ECDIS
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Response Type
                          </label>
                          <select>
                            <option>
                              Corrective Action Report
                            </option>
                            <option>
                              Status Update
                            </option>
                            <option>
                              Evidence Submission
                            </option>
                            <option>
                              Request Extension
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Response Details
                          </label>
                          <textarea rows="4" placeholder="Provide your response..."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '8px' }}>
                        <button type="button" className="tbtn tbtn-p" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-paper-plane"></i>
                          Submit Response
                        </button>
                        <button type="button" className="tbtn" onClick={() => onCloseModal()}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={ov('modal-crew-search')} id="modal-crew-search" onClick={onBackdropClick}>
                  <div className="modal" style={{ maxWidth: '720px' }}>
                    <div className="mh">
                      <h3>
                        <i className="fa-solid fa-magnifying-glass" style={{ color: 'var(--bl)' }}></i>
                        Quick Crew Search
                      </h3>
                      <span className="mx" onClick={() => onCloseModal()}>
                        &times;
                      </span>
                    </div>
                    <div className="mb">
                      <div className="info-bar">
                        <i className="fa-solid fa-circle-info"></i>
                        Search across all 24 crew on board by name, rank, department, or status.
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Search by Name/Rank
                          </label>
                          <input type="text" placeholder="e.g., Tanaka or 2/O" autoFocus />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Department
                          </label>
                          <select>
                            <option>
                              All
                            </option>
                            <option>
                              Deck
                            </option>
                            <option>
                              Engine
                            </option>
                            <option>
                              Catering
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Status
                          </label>
                          <select>
                            <option>
                              All
                            </option>
                            <option>
                              Active
                            </option>
                            <option>
                              Due Relief
                            </option>
                            <option>
                              On Leave
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Nationality
                          </label>
                          <select>
                            <option>
                              All
                            </option>
                            <option>
                              Indian
                            </option>
                            <option>
                              Filipino
                            </option>
                            <option>
                              Japanese
                            </option>
                            <option>
                              Russian
                            </option>
                            <option>
                              Egyptian
                            </option>
                            <option>
                              Ghanaian
                            </option>
                          </select>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '12px' }}>
                        <button type="button" className="tbtn tbtn-p" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-search"></i>
                          Search
                        </button>
                        <button type="button" className="tbtn" onClick={() => onCloseModal()}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
  </>
  );
};

export default MasterPortalModals;
