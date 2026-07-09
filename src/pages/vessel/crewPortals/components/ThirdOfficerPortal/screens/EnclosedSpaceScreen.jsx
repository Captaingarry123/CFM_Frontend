import React from 'react';

const EnclosedSpaceScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal, onCloseModal } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Enclosed Space Entry
                    </h3>
                    <div className="ca">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-plus"></i>
                        Request Entry Permit
                      </button>
                    </div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['es'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('es', 0)}>
                      Active Permits
                    </button>
                    <button type="button" className={`tb${(activeTabs['es'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('es', 1)}>
                      New Entry Permit
                    </button>
                    <button type="button" className={`tb${(activeTabs['es'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('es', 2)}>
                      Close Entry
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['es'] ?? 0) === 0 ? ' active' : ''}`} id="es-0">
                    <div className="alert-box alert-danger">
                      <i className="fa-solid fa-door-closed"></i>
                      <div>
                        <strong>
                          WARNING:
                        </strong>
                        Enclosed space entry is one of the highest-risk activities on board. NEVER enter without a valid permit, atmosphere testing, and rescue team standing by.
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Permit No.
                          </th>
                          <th>
                            Space
                          </th>
                          <th>
                            Purpose
                          </th>
                          <th>
                            Entry Team
                          </th>
                          <th>
                            Rescue Team
                          </th>
                          <th>
                            Valid Until
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            ESE-2026-012
                          </td>
                          <td>
                            No.3 DB Tank Port
                          </td>
                          <td>
                            Internal inspection
                          </td>
                          <td>
                            Bosun + AB Kim
                          </td>
                          <td>
                            3/O Park + AB Lee
                          </td>
                          <td>
                            19-Jun 16:00
                          </td>
                          <td>
                            <span className="status status-">
                              Active
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                            <button className="btn btn-sm btn-primary">
                              Close
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '20px 0 10px', fontSize: '14px' }}>
                      Recent Entries (Closed)
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Permit No.
                          </th>
                          <th>
                            Space
                          </th>
                          <th>
                            Date
                          </th>
                          <th>
                            Duration
                          </th>
                          <th>
                            Result
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            ESE-2026-011
                          </td>
                          <td>
                            Fore Peak Tank
                          </td>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            2h 15min
                          </td>
                          <td>
                            <span className="status status-good">
                              Safe
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            ESE-2026-010
                          </td>
                          <td>
                            Cargo Hold No.2
                          </td>
                          <td>
                            10-Jun-2026
                          </td>
                          <td>
                            3h 30min
                          </td>
                          <td>
                            <span className="status status-good">
                              Safe
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['es'] ?? 0) === 1 ? ' active' : ''}`} id="es-1">
                    <div className="alert-box alert-danger">
                      <i className="fa-solid fa-exclamation-triangle"></i>
                      <div>
                        <strong>
                          MANDATORY:
                        </strong>
                        Complete ALL sections. This permit requires Master's approval before any entry.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Permit No.
                        </label>
                        <input type="text" value="ESE-2026-013" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Space to be Entered
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            Ballast Tank
                          </option>
                          <option>
                            Cargo Hold
                          </option>
                          <option>
                            Fore Peak Tank
                          </option>
                          <option>
                            Aft Peak Tank
                          </option>
                          <option>
                            Chain Locker
                          </option>
                          <option>
                            Void Space
                          </option>
                          <option>
                            Cofferdam
                          </option>
                          <option>
                            Duct Keel
                          </option>
                          <option>
                            Pump Room
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Specific Location
                        </label>
                        <input type="text" placeholder="e.g. No.3 DB Tank Port" />
                      </div>
                      <div className="form-group">
                        <label>
                          Purpose of Entry
                        </label>
                        <input type="text" placeholder="e.g. Internal inspection, cleaning" />
                      </div>
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Estimated Duration
                        </label>
                        <input type="text" placeholder="e.g. 2 hours" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Pre-Entry Checks
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Space isolated (valves locked, blanked)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Space cleaned / gas-freed (if applicable)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Ventilation running (minimum 24 hours or as required)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Atmosphere tested — O2: ___% (20.9% required)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Atmosphere tested — HC: ___% LEL (&lt; 1% required)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Atmosphere tested — H2S: ___ ppm (&lt; 5 ppm required)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Atmosphere tested — CO: ___ ppm (&lt; 25 ppm required)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Risk Assessment completed
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Toolbox talk conducted
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Rescue team briefed and standing by
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Communication equipment tested
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      BA sets / EEBD at entry point
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Rescue harness and lifeline ready
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Lighting adequate
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Entry Team Leader
                        </label>
                        <input type="text" placeholder="Name and rank" />
                      </div>
                      <div className="form-group">
                        <label>
                          Entry Team Members
                        </label>
                        <input type="text" placeholder="Names and ranks" />
                      </div>
                      <div className="form-group">
                        <label>
                          Rescue Team Leader
                        </label>
                        <input type="text" placeholder="Name and rank" />
                      </div>
                      <div className="form-group">
                        <label>
                          Standby Person
                        </label>
                        <input type="text" placeholder="Name — remains at entry point" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Atmosphere Readings
                      </label>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          O2 (%)
                        </label>
                        <input type="number" step="0.1" placeholder="20.9" />
                      </div>
                      <div className="form-group">
                        <label>
                          HC (% LEL)
                        </label>
                        <input type="number" step="0.1" placeholder="0" />
                      </div>
                      <div className="form-group">
                        <label>
                          H2S (ppm)
                        </label>
                        <input type="number" step="0.1" placeholder="0" />
                      </div>
                      <div className="form-group">
                        <label>
                          CO (ppm)
                        </label>
                        <input type="number" step="0.1" placeholder="0" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Approved By
                      </label>
                      <select>
                        <option>
                          Master — Capt. Anderson
                        </option>
                      </select>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Submit for Master Approval
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-print"></i>
                        Print Permit
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['es'] ?? 0) === 2 ? ' active' : ''}`} id="es-2">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-clipboard-check"></i>
                      <div>
                        <strong>
                          Close Entry Permit:
                        </strong>
                        After all personnel have exited the space, close the permit with atmosphere readings, completion notes, evidence, and submit to Master for acknowledgment.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Permit No.
                        </label>
                        <select>
                          <option>
                            Select active permit...
                          </option>
                          <option>
                            ESE-2026-012 — No.3 DB Tank Port (Internal inspection)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Closed By
                        </label>
                        <input type="text" value="3/O Park, Min-jun" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Entry Start Time
                        </label>
                        <input type="datetime-local" value="2026-06-19T09:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          Entry End Time
                        </label>
                        <input type="datetime-local" value="2026-06-19T13:30" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Exit Verification Checklist
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      All personnel have exited the space
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      All personnel accounted for (headcount verified)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      All tools and equipment removed from space
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Space access secured and locked
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Ventilation stopped / restored to normal
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Entry point sealed / manhole cover replaced
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Rescue equipment stowed
                    </div>
                    <div className="form-group" style={{ marginTop: '14px' }}>
                      <label>
                        Final Atmosphere Readings (on exit)
                      </label>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          O2 (%)
                        </label>
                        <input type="number" step="0.1" placeholder="20.9" />
                      </div>
                      <div className="form-group">
                        <label>
                          HC (% LEL)
                        </label>
                        <input type="number" step="0.1" placeholder="0" />
                      </div>
                      <div className="form-group">
                        <label>
                          H2S (ppm)
                        </label>
                        <input type="number" step="0.1" placeholder="0" />
                      </div>
                      <div className="form-group">
                        <label>
                          CO (ppm)
                        </label>
                        <input type="number" step="0.1" placeholder="0" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Work Completion Summary
                      </label>
                      <textarea placeholder="Describe what was done inside the space, findings, condition of the space..." style={{ minHeight: '80px' }}></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Any Deficiencies / Follow-up Required
                      </label>
                      <textarea placeholder="Note any structural issues, coating damage, or follow-up work needed..."></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Evidence
                      </label>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Photo Evidence
                        </label>
                        <button className="btn btn-outline">
                          <i className="fa-solid fa-camera"></i>
                          Upload Photos
                        </button>
                      </div>
                      <div className="form-group">
                        <label>
                          Atmosphere Test Records
                        </label>
                        <button className="btn btn-outline">
                          <i className="fa-solid fa-paperclip"></i>
                          Attach Records
                        </button>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Submit Closure To
                      </label>
                      <select>
                        <option>
                          Master — Capt. Anderson
                        </option>
                      </select>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Entry Closure
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                    </div>
                  </div>
                </div>
    </>
  );
};

export default EnclosedSpaceScreen;
