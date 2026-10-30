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
                        This will immediately notify the DPA, Superintendent, and Fleet Director.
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
                <div className={ov('modal-quick-appraisal')} id="modal-quick-appraisal" onClick={onBackdropClick}>
                  <div className="modal" style={{ maxWidth: '900px' }}>
                    <div className="mh">
                      <h3>
                        <i className="fa-solid fa-pen" style={{ color: 'var(--yl)' }}></i>
                        Write Crew Appraisal
                      </h3>
                      <span className="mx" onClick={() => onCloseModal()}>
                        &times;
                      </span>
                    </div>
                    <div className="mb">
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Crew Member
                          </label>
                          <select>
                            <option>
                              Select crew...
                            </option>
                            <option>
                              C/O S. Raghavan
                            </option>
                            <option>
                              2/O K. Tanaka
                            </option>
                            <option>
                              3/O R. Fernandez
                            </option>
                            <option>
                              C/E P. Rajendra
                            </option>
                            <option>
                              2/E M. Hassan
                            </option>
                            <option>
                              3/E A. Petrov
                            </option>
                            <option>
                              ETO J. Santos
                            </option>
                            <option>
                              Bosun B. Osei
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Appraisal Type
                          </label>
                          <select>
                            <option>
                              Mid-Contract
                            </option>
                            <option>
                              End-of-Contract
                            </option>
                            <option>
                              Special (Early Termination)
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Period From
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fi">
                          <label>
                            Period To
                          </label>
                          <input type="date" defaultValue="2026-06-03" />
                        </div>
                      </div>
                      <h4 style={{ marginTop: '14px' }}>
                        Competency Ratings
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Competency Area
                          </th>
                          <th>
                            Rating
                          </th>
                          <th>
                            Comments
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Professional Knowledge & Skills
                          </td>
                          <td>
                            <select>
                              <option>
                                Outstanding
                              </option>
                              <option>
                                Very Good
                              </option>
                              <option>
                                Good
                              </option>
                              <option>
                                Satisfactory
                              </option>
                              <option>
                                Below Average
                              </option>
                            </select>
                          </td>
                          <td>
                            <input type="text" placeholder="Comments..." />
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Safety Awareness & Compliance
                          </td>
                          <td>
                            <select>
                              <option>
                                Outstanding
                              </option>
                              <option>
                                Very Good
                              </option>
                              <option>
                                Good
                              </option>
                              <option>
                                Satisfactory
                              </option>
                              <option>
                                Below Average
                              </option>
                            </select>
                          </td>
                          <td>
                            <input type="text" placeholder="Comments..." />
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Teamwork & Communication
                          </td>
                          <td>
                            <select>
                              <option>
                                Outstanding
                              </option>
                              <option>
                                Very Good
                              </option>
                              <option>
                                Good
                              </option>
                              <option>
                                Satisfactory
                              </option>
                              <option>
                                Below Average
                              </option>
                            </select>
                          </td>
                          <td>
                            <input type="text" placeholder="Comments..." />
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Leadership (if applicable)
                          </td>
                          <td>
                            <select>
                              <option>
                                Outstanding
                              </option>
                              <option>
                                Very Good
                              </option>
                              <option>
                                Good
                              </option>
                              <option>
                                Satisfactory
                              </option>
                              <option>
                                Below Average
                              </option>
                              <option>
                                N/A
                              </option>
                            </select>
                          </td>
                          <td>
                            <input type="text" placeholder="Comments..." />
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Reliability & Discipline
                          </td>
                          <td>
                            <select>
                              <option>
                                Outstanding
                              </option>
                              <option>
                                Very Good
                              </option>
                              <option>
                                Good
                              </option>
                              <option>
                                Satisfactory
                              </option>
                              <option>
                                Below Average
                              </option>
                            </select>
                          </td>
                          <td>
                            <input type="text" placeholder="Comments..." />
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Maintenance & Housekeeping
                          </td>
                          <td>
                            <select>
                              <option>
                                Outstanding
                              </option>
                              <option>
                                Very Good
                              </option>
                              <option>
                                Good
                              </option>
                              <option>
                                Satisfactory
                              </option>
                              <option>
                                Below Average
                              </option>
                            </select>
                          </td>
                          <td>
                            <input type="text" placeholder="Comments..." />
                          </td>
                        </tr>
                      </tbody></table>
                      <div className="form-row" style={{ marginTop: '14px' }}>
                        <div className="fi">
                          <label>
                            Overall Rating
                          </label>
                          <select>
                            <option>
                              Outstanding
                            </option>
                            <option>
                              Very Good
                            </option>
                            <option>
                              Good
                            </option>
                            <option>
                              Satisfactory
                            </option>
                            <option>
                              Below Average
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Recommend for Re-employment?
                          </label>
                          <select>
                            <option>
                              Yes — Strongly Recommended
                            </option>
                            <option>
                              Yes — Recommended
                            </option>
                            <option>
                              Yes — With Conditions
                            </option>
                            <option>
                              Not Recommended
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Ready for Promotion?
                          </label>
                          <select>
                            <option>
                              Not Yet
                            </option>
                            <option>
                              Within 12 Months
                            </option>
                            <option>
                              Ready Now
                            </option>
                            <option>
                              Already Qualified
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Master's Detailed Remarks
                          </label>
                          <textarea rows="4" placeholder="Provide detailed assessment of the crew member's performance..."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '8px' }}>
                        <button type="button" className="tbtn tbtn-p" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-save"></i>
                          Save Appraisal
                        </button>
                        <button type="button" className="tbtn tbtn-s" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-paper-plane"></i>
                          Submit to Shore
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
                <div className={ov('modal-record-training')} id="modal-record-training" onClick={onBackdropClick}>
                  <div className="modal modal-lg">
                    <div className="mh">
                      <h3>
                        <i className="fa-solid fa-chalkboard-user"></i>
                        Record New Training / Drill
                      </h3>
                      <span className="mx" onClick={() => onCloseModal()}>
                        &times;
                      </span>
                    </div>
                    <div className="mb">
                      <div className="form-row">
                        <div className="fi">
                          <label>Type</label>
                          <select defaultValue="Onboard Training">
                            <option>Onboard Training</option>
                            <option>Safety Drill</option>
                            <option>Familiarization</option>
                            <option>CBT Completion</option>
                            <option>Toolbox Talk</option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>Subject / Drill Name</label>
                          <select defaultValue="Fire Drill">
                            <option>Fire Drill</option>
                            <option>Abandon Ship</option>
                            <option>MOB Drill</option>
                            <option>Oil Spill (SOPEP)</option>
                            <option>Enclosed Space Entry</option>
                            <option>ISPS Security</option>
                            <option>Cargo Emergency</option>
                            <option>Steering Gear Failure</option>
                            <option>Helicopter Operations</option>
                            <option>Medical Emergency</option>
                            <option>Custom — Enter Below</option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>Date</label>
                          <input type="date" defaultValue="2026-06-03" />
                        </div>
                        <div className="fi">
                          <label>Duration (minutes)</label>
                          <input type="number" placeholder="e.g., 45" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>Conducted By</label>
                          <select defaultValue="Master — Capt. Mehta">
                            <option>Master — Capt. Mehta</option>
                            <option>C/O Raghavan</option>
                            <option>C/E Rajendra</option>
                            <option>2/O Tanaka</option>
                            <option>3/O Fernandez</option>
                            <option>SSO/CSO</option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>Participants</label>
                          <select defaultValue="All Crew">
                            <option>All Crew</option>
                            <option>Officers Only</option>
                            <option>Deck Department</option>
                            <option>Engine Department</option>
                            <option>Catering</option>
                            <option>Selected — Specify Below</option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>Rating</label>
                          <select defaultValue="Excellent">
                            <option>Excellent</option>
                            <option>Good</option>
                            <option>Satisfactory</option>
                            <option>Fair</option>
                            <option>Needs Improvement</option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>Scenario / Description</label>
                          <textarea placeholder="Describe the drill scenario or training content..." />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>Observations &amp; Lessons Learned</label>
                          <textarea placeholder="Note any observations, areas for improvement, or corrective actions..." />
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <button type="button" className="tbtn tbtn-p" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-save"></i>
                          Save Record
                        </button>
                        <button type="button" className="tbtn tbtn-s" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-paper-plane"></i>
                          Submit to Shore
                        </button>
                        <button type="button" className="tbtn tbtn-s" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-print"></i>
                          Print Report
                        </button>
                        <button type="button" className="tbtn" onClick={() => onCloseModal()}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={ov('modal-issue-ptw')} id="modal-issue-ptw" onClick={onBackdropClick}>
                  <div className="modal modal-lg">
                    <div className="mh">
                      <h3>
                        <i className="fa-solid fa-helmet-safety"></i>
                        Issue New Permit to Work
                      </h3>
                      <span className="mx" onClick={() => onCloseModal()}>
                        &times;
                      </span>
                    </div>
                    <div className="mb">
                      <div className="info-bar">
                        <i className="fa-solid fa-circle-info"></i>
                        <strong>Permit Issuance:</strong>
                        All Permits to Work require Master&apos;s approval before commencement. Complete every section accurately — the permit is only valid for the time, location and personnel stated.
                      </div>
                      <h5 style={{ margin: '14px 0 8px', fontSize: '11px', fontWeight: 700, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '.5px' }}>
                        1. Permit Details
                      </h5>
                      <div className="form-row">
                        <div className="fi">
                          <label>Permit Type</label>
                          <select defaultValue="Hot Work (Welding/Cutting/Grinding)">
                            <option>Hot Work (Welding/Cutting/Grinding)</option>
                            <option>Enclosed Space Entry</option>
                            <option>Working Aloft</option>
                            <option>Working Over Side</option>
                            <option>Electrical Isolation</option>
                            <option>Cold Work</option>
                            <option>Diving Operations</option>
                            <option>Helicopter Operations</option>
                            <option>Use of Open Flame</option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>Location</label>
                          <input type="text" placeholder="e.g., Engine Room, Ballast Tank 3S" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>Date &amp; Start Time</label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fi">
                          <label>Valid Until</label>
                          <input type="datetime-local" />
                        </div>
                      </div>
                      <h5 style={{ margin: '18px 0 8px', fontSize: '11px', fontWeight: 700, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '.5px' }}>
                        2. Personnel
                      </h5>
                      <div className="form-row">
                        <div className="fi">
                          <label>Responsible Person</label>
                          <select defaultValue="C/O Raghavan">
                            <option>C/O Raghavan</option>
                            <option>C/E Rajendra</option>
                            <option>2/O Tanaka</option>
                            <option>3/O Fernandez</option>
                            <option>2/E Hassan</option>
                            <option>3/E Petrov</option>
                            <option>Bosun Osei</option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>Workers Involved</label>
                          <input type="text" placeholder="e.g., Fitter R. Prasad, Oiler Ramos" />
                        </div>
                        <div className="fi">
                          <label>Number of Persons</label>
                          <input type="number" min="1" defaultValue="2" />
                        </div>
                      </div>
                      <h5 style={{ margin: '18px 0 8px', fontSize: '11px', fontWeight: 700, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '.5px' }}>
                        3. Risk Assessment &amp; Precautions
                      </h5>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>Hazards Identified</label>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))', gap: '8px 14px', padding: '12px 14px', border: '1px solid var(--border)', borderRadius: '6px', background: '#fafbfc' }}>
                            {['Fire / Explosion', 'Oxygen Deficiency', 'Toxic Gases', 'Fall from Height', 'Electrical Shock', 'Falling Objects', 'Confined Space', 'Hot Surfaces'].map((label) => (
                              <label key={label} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 400, letterSpacing: 0, textTransform: 'none', color: 'var(--text)', margin: 0 }}>
                                <input type="checkbox" />
                                {label}
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>Risk Level</label>
                          <select defaultValue="Medium">
                            <option>Low</option>
                            <option>Medium</option>
                            <option>High</option>
                            <option>Critical</option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>Risk Assessment Ref</label>
                          <input type="text" placeholder="e.g., RA-2026-018" />
                        </div>
                      </div>
                      <h5 style={{ margin: '18px 0 8px', fontSize: '11px', fontWeight: 700, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '.5px' }}>
                        4. Atmosphere / Gas Test Readings{' '}
                        <span style={{ fontWeight: 400, textTransform: 'none', letterSpacing: 0, color: 'var(--text2)' }}>
                          (if enclosed space or hot work)
                        </span>
                      </h5>
                      <div className="form-row">
                        <div className="fi">
                          <label>O₂ (%)</label>
                          <input type="number" step="0.1" placeholder="20.9" />
                        </div>
                        <div className="fi">
                          <label>LEL (%)</label>
                          <input type="number" step="0.1" placeholder="0" />
                        </div>
                        <div className="fi">
                          <label>H₂S (ppm)</label>
                          <input type="number" step="1" placeholder="0" />
                        </div>
                        <div className="fi">
                          <label>CO (ppm)</label>
                          <input type="number" step="1" placeholder="0" />
                        </div>
                      </div>
                      <h5 style={{ margin: '18px 0 8px', fontSize: '11px', fontWeight: 700, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '.5px' }}>
                        5. Pre-Work Checklist
                      </h5>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '6px 24px', padding: '12px 14px', border: '1px solid var(--border)', borderRadius: '6px', background: '#fafbfc' }}>
                        {[
                          'Area inspected and safe',
                          'Gas testing completed (if enclosed space / hot work)',
                          'PPE verified and issued',
                          'Fire watch posted (if hot work)',
                          'Communication equipment tested',
                          'Rescue equipment at standby',
                          'Toolbox talk conducted',
                          'Adjacent spaces checked',
                        ].map((label) => (
                          <label key={label} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', padding: '6px 0', cursor: 'pointer', margin: 0 }}>
                            <input type="checkbox" />
                            {label}
                          </label>
                        ))}
                      </div>
                      <div className="form-row" style={{ marginTop: '14px' }}>
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>Additional Precautions / Special Instructions</label>
                          <textarea rows="3" placeholder="List any additional precautions or special instructions..." />
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', flexWrap: 'wrap', marginTop: '14px', paddingTop: '14px', borderTop: '1px solid var(--border)' }}>
                        <button type="button" className="tbtn" onClick={() => onCloseModal()}>
                          Reset
                        </button>
                        <button type="button" className="tbtn tbtn-s" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-print"></i>
                          Print Permit
                        </button>
                        <button type="button" className="tbtn tbtn-s" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-save"></i>
                          Save Draft
                        </button>
                        <button type="button" className="tbtn tbtn-p" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-file-signature"></i>
                          Issue Permit (Master Approval)
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={ov('modal-new-risk')} id="modal-new-risk" onClick={onBackdropClick}>
                  <div className="modal modal-lg">
                    <div className="mh">
                      <h3>
                        <i className="fa-solid fa-triangle-exclamation"></i>
                        Create New Risk Assessment
                      </h3>
                      <span className="mx" onClick={() => onCloseModal()}>
                        &times;
                      </span>
                    </div>
                    <div className="mb">
                      <div className="form-row">
                        <div className="fi">
                          <label>Activity / Task</label>
                          <input type="text" placeholder="e.g., Cargo tank cleaning" />
                        </div>
                        <div className="fi">
                          <label>Category</label>
                          <select defaultValue="Deck Operations">
                            <option>Deck Operations</option>
                            <option>Cargo Operations</option>
                            <option>Engine Room Work</option>
                            <option>Navigation</option>
                            <option>Mooring / Anchoring</option>
                            <option>Maintenance</option>
                            <option>Enclosed Space</option>
                            <option>Hot Work</option>
                            <option>Working at Height</option>
                            <option>Bunkering</option>
                            <option>STS Operations</option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>Location</label>
                          <input type="text" placeholder="e.g., Cargo tank 2C" />
                        </div>
                        <div className="fi">
                          <label>Date</label>
                          <input type="date" defaultValue="2026-06-03" />
                        </div>
                      </div>
                      <h4 style={{ marginTop: '14px', marginBottom: '10px' }}>
                        Hazard Identification &amp; Risk Matrix
                      </h4>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>Hazard</th>
                            <th>Consequence</th>
                            <th>Likelihood</th>
                            <th>Severity</th>
                            <th>Risk Level</th>
                            <th>Control Measures</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[1, 2, 3].map((n) => (
                            <tr key={n}>
                              <td>
                                <input type="text" placeholder={`Hazard ${n}`} />
                              </td>
                              <td>
                                <select defaultValue="Injury">
                                  <option>Injury</option>
                                  <option>Fatality</option>
                                  <option>Pollution</option>
                                  <option>Property Damage</option>
                                  <option>Fire/Explosion</option>
                                </select>
                              </td>
                              <td>
                                <select defaultValue="Rare">
                                  <option>Rare</option>
                                  <option>Unlikely</option>
                                  <option>Possible</option>
                                  <option>Likely</option>
                                  <option>Almost Certain</option>
                                </select>
                              </td>
                              <td>
                                <select defaultValue="Negligible">
                                  <option>Negligible</option>
                                  <option>Minor</option>
                                  <option>Moderate</option>
                                  <option>Major</option>
                                  <option>Catastrophic</option>
                                </select>
                              </td>
                              <td>
                                <span className="b yl">Auto-calc</span>
                              </td>
                              <td>
                                <input type="text" placeholder="Control measures..." />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <div className="form-row" style={{ marginTop: '14px' }}>
                        <div className="fi">
                          <label>Overall Risk Level</label>
                          <select defaultValue="Low">
                            <option>Low</option>
                            <option>Medium</option>
                            <option>High</option>
                            <option>Critical — Master Must Approve</option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>PPE Required</label>
                          <input type="text" placeholder="e.g., Hard hat, safety shoes, gloves, goggles" />
                        </div>
                        <div className="fi">
                          <label>Approved By</label>
                          <select defaultValue="Master">
                            <option>Master</option>
                            <option>C/O</option>
                            <option>C/E</option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>Residual Risk &amp; Additional Notes</label>
                          <textarea placeholder="Describe any residual risks and additional precautions..." />
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <button type="button" className="tbtn tbtn-p" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-check"></i>
                          Approve &amp; Issue
                        </button>
                        <button type="button" className="tbtn tbtn-s" onClick={() => onCloseModal()}>
                          Save Draft
                        </button>
                        <button type="button" className="tbtn" onClick={() => onCloseModal()}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={ov('modal-noon-report')} id="modal-noon-report" onClick={onBackdropClick}>
                  <div className="modal modal-lg">
                    <div className="mh">
                      <h3>
                        <i className="fa-solid fa-sun"></i>
                        Daily Noon Position Report
                      </h3>
                      <span className="mx" onClick={() => onCloseModal()}>
                        &times;
                      </span>
                    </div>
                    <div className="mb">
                      <div className="info-bar" style={{ background: '#FFF3E0', borderColor: '#FF9800' }}>
                        <i className="fa-solid fa-clock" style={{ color: '#E65100' }}></i>
                        Noon report due by 1200 LT daily. Transmitted to shore office and charterers.
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>Date</label>
                          <input type="date" defaultValue="2026-06-03" />
                        </div>
                        <div className="fi">
                          <label>Time (LT)</label>
                          <input type="time" defaultValue="12:00" />
                        </div>
                        <div className="fi">
                          <label>Time Zone (UTC±)</label>
                          <select defaultValue="UTC+4">
                            <option>UTC+4</option>
                            <option>UTC+3</option>
                            <option>UTC+5</option>
                            <option>UTC+5:30</option>
                            <option>UTC+8</option>
                          </select>
                        </div>
                      </div>
                      <h4 style={{ marginTop: '14px', marginBottom: '10px' }}>Position &amp; Navigation</h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>Latitude</label>
                          <input type="text" defaultValue="25°12.3'N" />
                        </div>
                        <div className="fi">
                          <label>Longitude</label>
                          <input type="text" defaultValue="55°16.8'E" />
                        </div>
                        <div className="fi">
                          <label>Course (°T)</label>
                          <input type="number" defaultValue="145" />
                        </div>
                        <div className="fi">
                          <label>Speed Made Good (kts)</label>
                          <input type="number" step="0.1" defaultValue="12.4" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>Distance Run (NM)</label>
                          <input type="number" defaultValue="298" />
                        </div>
                        <div className="fi">
                          <label>Distance to Go (NM)</label>
                          <input type="number" defaultValue="62" />
                        </div>
                        <div className="fi">
                          <label>Slip (%)</label>
                          <input type="number" step="0.1" defaultValue="3.2" />
                        </div>
                        <div className="fi">
                          <label>RPM</label>
                          <input type="number" defaultValue="85" />
                        </div>
                      </div>
                      <h4 style={{ marginTop: '14px', marginBottom: '10px' }}>Weather &amp; Sea</h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>Wind Direction</label>
                          <select defaultValue="S">
                            <option>N</option>
                            <option>NE</option>
                            <option>E</option>
                            <option>SE</option>
                            <option>S</option>
                            <option>SW</option>
                            <option>W</option>
                            <option>NW</option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>Wind Force (BF)</label>
                          <select defaultValue="3">
                            <option>0</option>
                            <option>1</option>
                            <option>2</option>
                            <option>3</option>
                            <option>4</option>
                            <option>5</option>
                            <option>6</option>
                            <option>7</option>
                            <option>8+</option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>Sea State (Douglas)</label>
                          <select defaultValue="2 — Slight">
                            <option>0 — Calm</option>
                            <option>1 — Smooth</option>
                            <option>2 — Slight</option>
                            <option>3 — Moderate</option>
                            <option>4 — Rough</option>
                            <option>5 — Very Rough</option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>Swell Direction</label>
                          <select defaultValue="E">
                            <option>N</option>
                            <option>NE</option>
                            <option>E</option>
                            <option>SE</option>
                            <option>S</option>
                            <option>SW</option>
                            <option>W</option>
                            <option>NW</option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>Swell Height (m)</label>
                          <input type="number" step="0.1" defaultValue="1.2" />
                        </div>
                        <div className="fi">
                          <label>Current Dir</label>
                          <input type="text" defaultValue="SE" />
                        </div>
                        <div className="fi">
                          <label>Current Speed (kts)</label>
                          <input type="number" step="0.1" defaultValue="0.5" />
                        </div>
                        <div className="fi">
                          <label>Visibility (NM)</label>
                          <input type="number" defaultValue="10" />
                        </div>
                      </div>
                      <h4 style={{ marginTop: '14px', marginBottom: '10px' }}>Bunker ROB</h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>HFO ROB (MT)</label>
                          <input type="number" defaultValue="1245" />
                        </div>
                        <div className="fi">
                          <label>LSMGO ROB (MT)</label>
                          <input type="number" defaultValue="180" />
                        </div>
                        <div className="fi">
                          <label>VLSFO ROB (MT)</label>
                          <input type="number" defaultValue="320" />
                        </div>
                        <div className="fi">
                          <label>FW ROB (MT)</label>
                          <input type="number" defaultValue="85" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>HFO Consumption (MT/day)</label>
                          <input type="number" step="0.1" defaultValue="22.5" />
                        </div>
                        <div className="fi">
                          <label>MGO Consumption (MT/day)</label>
                          <input type="number" step="0.1" defaultValue="2.1" />
                        </div>
                        <div className="fi">
                          <label>Draft F (m)</label>
                          <input type="number" step="0.01" defaultValue="6.80" />
                        </div>
                        <div className="fi">
                          <label>Draft A (m)</label>
                          <input type="number" step="0.01" defaultValue="7.20" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>Master&apos;s Remarks</label>
                          <textarea placeholder="Any remarks about weather, routing, machinery, events..." />
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <button type="button" className="tbtn tbtn-p" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-paper-plane"></i>
                          Submit Noon Report
                        </button>
                        <button type="button" className="tbtn tbtn-s" onClick={() => onCloseModal()}>
                          Save Draft
                        </button>
                        <button type="button" className="tbtn tbtn-s" onClick={() => onCloseModal()}>
                          <i className="fa-solid fa-print"></i>
                          Print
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
