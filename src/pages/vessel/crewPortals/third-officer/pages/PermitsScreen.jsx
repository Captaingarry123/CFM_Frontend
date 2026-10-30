import React from 'react';

const PermitsScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal, onCloseModal } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Permit to Work
                    </h3>
                    <div className="ca">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => onOpenModal('m-newptw')}
                      >
                        <i className="fa-solid fa-plus"></i>
                        Request Permit
                      </button>
                    </div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('pw', 0)}>
                      Active Permits
                    </button>
                    <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('pw', 1)}>
                      Request Permit
                    </button>
                    <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('pw', 2)}>
                      Close Job
                    </button>
                    <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('pw', 3)}>
                      Closed Jobs
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} id="pw-0">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-file-shield"></i>
                      <div>
                        <strong>
                          Permit to Work:
                        </strong>
                        3/O prepares and requests permits. Approval is given by C/O or Master. No work shall commence without an approved permit.
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            PTW No.
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Work Description
                          </th>
                          <th>
                            Location
                          </th>
                          <th>
                            Valid Until
                          </th>
                          <th>
                            Approved By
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
                            PTW-2026-089
                          </td>
                          <td>
                            <span className="status status-danger">
                              Hot Work
                            </span>
                          </td>
                          <td>
                            Welding repair — deck scupper
                          </td>
                          <td>
                            Main Deck Fwd
                          </td>
                          <td>
                            19-Jun 18:00
                          </td>
                          <td>
                            Master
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
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PTW-2026-088
                          </td>
                          <td>
                            <span className="status status-warning">
                              Cold Work
                            </span>
                          </td>
                          <td>
                            Electrical maintenance — lighting
                          </td>
                          <td>
                            Accommodation A-Deck
                          </td>
                          <td>
                            20-Jun 08:00
                          </td>
                          <td>
                            C/O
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
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PTW-2026-087
                          </td>
                          <td>
                            <span className="status status-purple">
                              Enclosed Space
                            </span>
                          </td>
                          <td>
                            Ballast tank inspection
                          </td>
                          <td>
                            No.3 DB Tank P
                          </td>
                          <td>
                            19-Jun 16:00
                          </td>
                          <td>
                            Master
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
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PTW-2026-090
                          </td>
                          <td>
                            <span className="status status-info">
                              Working Aloft
                            </span>
                          </td>
                          <td>
                            Radar scanner inspection
                          </td>
                          <td>
                            Mast Top
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending Approval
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
                            PTW-2026-086
                          </td>
                          <td>
                            <span className="status status-info">
                              Working Aloft
                            </span>
                          </td>
                          <td>
                            Navigation light replacement
                          </td>
                          <td>
                            Foremast
                          </td>
                          <td>
                            18-Jun 17:00
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            <span className="status status-good">
                              Closed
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
                  <div className={`tp${(activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} id="pw-1">
                    <div className="alert-box alert-warning">
                      <i className="fa-solid fa-info-circle"></i>
                      <div>
                        <strong>
                          Request Only:
                        </strong>
                        As 3/O, you prepare the permit request with precautions checklist. The permit must be approved by C/O or Master before work commences.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Permit Type
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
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
                            Working Aloft / Over Side
                          </option>
                          <option>
                            Electrical Isolation
                          </option>
                          <option>
                            Diving Operations
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Work Description
                        </label>
                        <input type="text" placeholder="Describe the work to be done" />
                      </div>
                      <div className="form-group">
                        <label>
                          Location
                        </label>
                        <input type="text" placeholder="Exact location on vessel" />
                      </div>
                      <div className="form-group">
                        <label>
                          Start Date/Time
                        </label>
                        <input type="datetime-local" value="2026-06-19T08:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          End Date/Time
                        </label>
                        <input type="datetime-local" value="2026-06-19T16:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          Person in Charge
                        </label>
                        <input type="text" placeholder="Name and rank" />
                      </div>
                      <div className="form-group">
                        <label>
                          Requested By
                        </label>
                        <input type="text" value="3/O Park, Min-jun" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Related Risk Assessment
                        </label>
                        <input type="text" placeholder="e.g. RA-2026-046" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Precautions Checklist (Prepared by 3/O)
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Risk Assessment completed and attached
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Toolbox talk conducted with all personnel
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Area inspected and prepared
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Fire watch arranged (hot work)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Ventilation adequate
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      PPE verified for all personnel
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Atmosphere tested (enclosed space)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Communication arrangements in place
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Emergency rescue equipment standing by
                    </div>
                    <div className="form-group" style={{ marginTop: '14px' }}>
                      <label>
                        Special Precautions
                      </label>
                      <textarea placeholder="List any additional precautions specific to this task..."></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Request Approval From
                      </label>
                      <select>
                        <option>
                          Select...
                        </option>
                        <option>
                          C/O — Mr. Williams
                        </option>
                        <option>
                          Master — Capt. Anderson
                        </option>
                      </select>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Request for Approval
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} id="pw-2">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-clipboard-check"></i>
                      <div>
                        <strong>
                          Job Closure:
                        </strong>
                        After completing the permitted work, close the job with evidence, notes, and submit to the approving officer for their review and acknowledgment.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Permit No.
                        </label>
                        <select>
                          <option>
                            Select approved permit...
                          </option>
                          <option>
                            PTW-2026-089 — Hot Work (Welding deck scupper)
                          </option>
                          <option>
                            PTW-2026-088 — Cold Work (Electrical lighting)
                          </option>
                          <option>
                            PTW-2026-087 — Enclosed Space (DB Tank)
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
                          Work Start Time
                        </label>
                        <input type="datetime-local" value="2026-06-19T08:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          Work End Time
                        </label>
                        <input type="datetime-local" value="2026-06-19T15:30" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Closure Checklist
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      All work completed as per permit scope
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Work area cleaned and restored to safe condition
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      All tools and equipment removed from work area
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Fire watch maintained for required period (hot work)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Ventilation restored to normal (enclosed space)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      All personnel accounted for and withdrawn from space
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Isolation removed / systems restored to normal
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Final atmosphere test satisfactory (enclosed space)
                    </div>
                    <div className="form-group" style={{ marginTop: '14px' }}>
                      <label>
                        Work Completion Summary
                      </label>
                      <textarea placeholder="Describe what was done, any deviations from the plan, and final status of the work..." style={{ minHeight: '80px' }}></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Observations / Issues Found During Work
                      </label>
                      <textarea placeholder="Any unexpected findings, additional deficiencies discovered, or follow-up actions needed..."></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Evidence / Documentation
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
                          Supporting Documents
                        </label>
                        <button className="btn btn-outline">
                          <i className="fa-solid fa-paperclip"></i>
                          Attach Files
                        </button>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Submit Closure To (Approving Officer)
                      </label>
                      <select>
                        <option>
                          Select approving officer...
                        </option>
                        <option>
                          C/O — Mr. Williams (approved PTW-088, PTW-089)
                        </option>
                        <option>
                          Master — Capt. Anderson (approved PTW-087)
                        </option>
                      </select>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Job Closure
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} id="pw-3">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            PTW No.
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Work Description
                          </th>
                          <th>
                            Closed Date
                          </th>
                          <th>
                            Closed By
                          </th>
                          <th>
                            Submitted To
                          </th>
                          <th>
                            Acknowledged
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            PTW-2026-086
                          </td>
                          <td>
                            <span className="status status-info">
                              Working Aloft
                            </span>
                          </td>
                          <td>
                            Navigation light replacement
                          </td>
                          <td>
                            18-Jun-2026
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <span className="status status-good">
                              Acknowledged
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
                            PTW-2026-083
                          </td>
                          <td>
                            <span className="status status-danger">
                              Hot Work
                            </span>
                          </td>
                          <td>
                            Pipe welding — steering gear room
                          </td>
                          <td>
                            12-Jun-2026
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            <span className="status status-good">
                              Acknowledged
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
                            PTW-2026-080
                          </td>
                          <td>
                            <span className="status status-purple">
                              Enclosed Space
                            </span>
                          </td>
                          <td>
                            Fore peak tank inspection
                          </td>
                          <td>
                            10-Jun-2026
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            <span className="status status-good">
                              Acknowledged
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
                </div>
    </>
  );
};

export default PermitsScreen;
