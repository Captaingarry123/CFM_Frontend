import React from 'react';

const RiskAssessScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal, onCloseModal } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Risk Assessment
                    </h3>
                    <div className="ca">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => onTab('ra', 1)}
                      >
                        <i className="fa-solid fa-plus"></i>
                        New Assessment
                      </button>
                    </div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['ra'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ra', 0)}>
                      Active Assessments
                    </button>
                    <button type="button" className={`tb${(activeTabs['ra'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ra', 1)}>
                      New Assessment
                    </button>
                    <button type="button" className={`tb${(activeTabs['ra'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ra', 2)}>
                      Close Assessment
                    </button>
                    <button type="button" className={`tb${(activeTabs['ra'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ra', 3)}>
                      Closed
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['ra'] ?? 0) === 0 ? ' active' : ''}`} id="ra-0">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <div>
                        <strong>
                          3/O Role:
                        </strong>
                        You prepare the risk assessment. C/O or Master reviews and approves before work commences.
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            RA No.
                          </th>
                          <th>
                            Task/Activity
                          </th>
                          <th>
                            Date
                          </th>
                          <th>
                            Risk Level
                          </th>
                          <th>
                            Controls
                          </th>
                          <th>
                            Reviewed By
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
                            RA-2026-045
                          </td>
                          <td>
                            Hot Work — Cargo Deck Repair
                          </td>
                          <td>
                            19-Jun-2026
                          </td>
                          <td>
                            <span className="status status-danger">
                              High
                            </span>
                          </td>
                          <td>
                            6 controls
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <span className="status status-good">
                              Approved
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
                            RA-2026-044
                          </td>
                          <td>
                            Working at Height — Mast Lights
                          </td>
                          <td>
                            18-Jun-2026
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
                          </td>
                          <td>
                            5 controls
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <span className="status status-good">
                              Approved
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
                            RA-2026-043
                          </td>
                          <td>
                            Enclosed Space Entry — Ballast Tank
                          </td>
                          <td>
                            17-Jun-2026
                          </td>
                          <td>
                            <span className="status status-danger">
                              High
                            </span>
                          </td>
                          <td>
                            8 controls
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            <span className="status status-good">
                              Approved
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
                            RA-2026-046
                          </td>
                          <td>
                            Lifeboat Lowering Drill
                          </td>
                          <td>
                            19-Jun-2026
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
                          </td>
                          <td>
                            5 controls
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending Review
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
                            RA-2026-042
                          </td>
                          <td>
                            Mooring Operations — Busan
                          </td>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
                          </td>
                          <td>
                            7 controls
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <span className="status status-good">
                              Completed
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
                  <div className={`tp${(activeTabs['ra'] ?? 0) === 1 ? ' active' : ''}`} id="ra-1">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <div>
                        Complete risk assessment before commencing any non-routine or high-risk task. Use 5x5 risk matrix methodology.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          RA Number
                        </label>
                        <input type="text" value="RA-2026-046" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Task / Activity
                        </label>
                        <input type="text" placeholder="e.g. Lifeboat lowering & recovery" />
                      </div>
                      <div className="form-group">
                        <label>
                          Location
                        </label>
                        <input type="text" placeholder="e.g. Boat Deck, Port Side" />
                      </div>
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Assessor
                        </label>
                        <input type="text" value="3/O Park, Min-jun" />
                      </div>
                      <div className="form-group">
                        <label>
                          Persons Involved
                        </label>
                        <input type="text" placeholder="e.g. Bosun, AB x2, OS x1" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Hazard Identification
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Hazard 1
                        </label>
                        <input type="text" placeholder="e.g. Fall from height" />
                      </div>
                      <div className="form-group">
                        <label>
                          Likelihood (1-5)
                        </label>
                        <select>
                          <option>
                            1 — Rare
                          </option>
                          <option>
                            2 — Unlikely
                          </option>
                          <option selected>
                            3 — Possible
                          </option>
                          <option>
                            4 — Likely
                          </option>
                          <option>
                            5 — Almost Certain
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Severity (1-5)
                        </label>
                        <select>
                          <option>
                            1 — Negligible
                          </option>
                          <option>
                            2 — Minor
                          </option>
                          <option>
                            3 — Moderate
                          </option>
                          <option selected>
                            4 — Major
                          </option>
                          <option>
                            5 — Catastrophic
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Control Measure
                        </label>
                        <input type="text" placeholder="e.g. Safety harness, toolbox talk" />
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Hazard 2
                        </label>
                        <input type="text" placeholder="e.g. Mechanical failure of davit" />
                      </div>
                      <div className="form-group">
                        <label>
                          Likelihood (1-5)
                        </label>
                        <select>
                          <option>
                            1 — Rare
                          </option>
                          <option selected>
                            2 — Unlikely
                          </option>
                          <option>
                            3 — Possible
                          </option>
                          <option>
                            4 — Likely
                          </option>
                          <option>
                            5 — Almost Certain
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Severity (1-5)
                        </label>
                        <select>
                          <option>
                            1 — Negligible
                          </option>
                          <option>
                            2 — Minor
                          </option>
                          <option>
                            3 — Moderate
                          </option>
                          <option selected>
                            4 — Major
                          </option>
                          <option>
                            5 — Catastrophic
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Control Measure
                        </label>
                        <input type="text" placeholder="e.g. PMS maintenance current, visual inspection" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Residual Risk Level
                      </label>
                      <select>
                        <option>
                          Low — Acceptable
                        </option>
                        <option selected>
                          Medium — Proceed with Caution
                        </option>
                        <option>
                          High — Additional Controls Required
                        </option>
                        <option>
                          Extreme — Stop Work, Escalate to Master
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Additional Comments
                      </label>
                      <textarea placeholder="Additional safety considerations, PPE requirements, etc."></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Submit To (Review & Approval)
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
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit for C/O Review
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-print"></i>
                        Print for Toolbox Talk
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['ra'] ?? 0) === 2 ? ' active' : ''}`} id="ra-2">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-clipboard-check"></i>
                      <div>
                        <strong>
                          Close Assessment:
                        </strong>
                        After the assessed task is completed, close the RA with completion notes, evidence, and submit to the reviewing officer for acknowledgment.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          RA Number
                        </label>
                        <select>
                          <option>
                            Select approved assessment...
                          </option>
                          <option>
                            RA-2026-045 — Hot Work (Cargo Deck Repair)
                          </option>
                          <option>
                            RA-2026-044 — Working at Height (Mast Lights)
                          </option>
                          <option>
                            RA-2026-043 — Enclosed Space Entry (Ballast Tank)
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
                          Task Start Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Task Completion Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Closure Verification
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      All identified hazards were controlled as planned
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      No additional hazards were encountered
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      All control measures were implemented
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      No incidents or near-misses during the task
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Work area restored to safe condition
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      All personnel debriefed
                    </div>
                    <div className="form-group" style={{ marginTop: '14px' }}>
                      <label>
                        Completion Summary
                      </label>
                      <textarea placeholder="Describe how the task was completed, whether controls were effective, and any lessons learned..." style={{ minHeight: '80px' }}></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Deviations from Risk Assessment
                      </label>
                      <textarea placeholder="Were there any deviations from the original RA? Any new hazards discovered?"></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Evidence / Photos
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
                        Submit Closure To (Reviewing Officer)
                      </label>
                      <select>
                        <option>
                          Select reviewing officer...
                        </option>
                        <option>
                          C/O — Mr. Williams (reviewed RA-044, RA-045)
                        </option>
                        <option>
                          Master — Capt. Anderson (reviewed RA-043)
                        </option>
                      </select>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit RA Closure
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['ra'] ?? 0) === 3 ? ' active' : ''}`} id="ra-3">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            RA No.
                          </th>
                          <th>
                            Task/Activity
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
                            RA-2026-042
                          </td>
                          <td>
                            Mooring Operations — Busan
                          </td>
                          <td>
                            16-Jun-2026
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
                            RA-2026-039
                          </td>
                          <td>
                            Cargo Hatch Cover Maintenance
                          </td>
                          <td>
                            12-Jun-2026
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
                            RA-2026-036
                          </td>
                          <td>
                            Anchor Windlass Brake Test
                          </td>
                          <td>
                            08-Jun-2026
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

export default RiskAssessScreen;
