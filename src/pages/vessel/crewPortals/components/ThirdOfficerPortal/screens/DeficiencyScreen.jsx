import React from 'react';

const DeficiencyScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal, onCloseModal } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Deficiency Log
                    </h3>
                    <div className="ca">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-plus"></i>
                        Report Deficiency
                      </button>
                    </div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('df', 0)}>
                      Open
                    </button>
                    <button type="button" className={`tb${(activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('df', 1)}>
                      Closed
                    </button>
                    <button type="button" className={`tb${(activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('df', 2)}>
                      Report New
                    </button>
                    <button type="button" className={`tb${(activeTabs['df'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('df', 3)}>
                      Close Deficiency
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} id="df-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Def. No.
                          </th>
                          <th>
                            Category
                          </th>
                          <th>
                            Description
                          </th>
                          <th>
                            Location
                          </th>
                          <th>
                            Reported
                          </th>
                          <th>
                            Priority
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
                            DEF-2026-045
                          </td>
                          <td>
                            <span className="status status-warning">
                              FFA
                            </span>
                          </td>
                          <td>
                            Fire extinguisher bracket loose — CO2 ext. #18
                          </td>
                          <td>
                            E/R Upper Platform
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
                            <span className="status status-">
                              Open
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                            <button className="btn btn-sm btn-primary">
                              Update
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            DEF-2026-042
                          </td>
                          <td>
                            <span className="status status-info">
                              LSA
                            </span>
                          </td>
                          <td>
                            Immersion suit #14 zipper needs repair
                          </td>
                          <td>
                            Cabin 14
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
                            <span className="status status-">
                              Open
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                            <button className="btn btn-sm btn-primary">
                              Update
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            DEF-2026-038
                          </td>
                          <td>
                            <span className="status status-danger">
                              Safety
                            </span>
                          </td>
                          <td>
                            Handrail loose on boat deck stbd side
                          </td>
                          <td>
                            Boat Deck Stbd
                          </td>
                          <td>
                            10-Jun-2026
                          </td>
                          <td>
                            <span className="status status-danger">
                              High
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              In Progress
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                            <button className="btn btn-sm btn-primary">
                              Update
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} id="df-1">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Def. No.
                          </th>
                          <th>
                            Category
                          </th>
                          <th>
                            Description
                          </th>
                          <th>
                            Reported
                          </th>
                          <th>
                            Closed
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            DEF-2026-035
                          </td>
                          <td>
                            <span className="status status-info">
                              EEBD
                            </span>
                          </td>
                          <td>
                            EEBD location sign faded — E/R lower platform
                          </td>
                          <td>
                            05-Jun-2026
                          </td>
                          <td>
                            08-Jun-2026
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            DEF-2026-030
                          </td>
                          <td>
                            <span className="status status-warning">
                              FFA
                            </span>
                          </td>
                          <td>
                            Fire hose nozzle damaged — station #8
                          </td>
                          <td>
                            28-May-2026
                          </td>
                          <td>
                            02-Jun-2026
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            DEF-2026-028
                          </td>
                          <td>
                            <span className="status status-info">
                              Security
                            </span>
                          </td>
                          <td>
                            CCTV camera #3 image quality poor
                          </td>
                          <td>
                            25-May-2026
                          </td>
                          <td>
                            30-May-2026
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
                  <div className={`tp${(activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} id="df-2">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Deficiency No.
                        </label>
                        <input type="text" value="DEF-2026-046" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Category
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            LSA
                          </option>
                          <option>
                            FFA
                          </option>
                          <option>
                            Safety — General
                          </option>
                          <option>
                            EEBD / BA
                          </option>
                          <option>
                            Security
                          </option>
                          <option>
                            Navigation
                          </option>
                          <option>
                            Structural
                          </option>
                          <option>
                            PPE
                          </option>
                          <option>
                            Other
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Location
                        </label>
                        <input type="text" placeholder="Exact location on vessel" />
                      </div>
                      <div className="form-group">
                        <label>
                          Priority
                        </label>
                        <select>
                          <option>
                            Low
                          </option>
                          <option selected>
                            Medium
                          </option>
                          <option>
                            High
                          </option>
                          <option>
                            Critical
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Date Found
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Reported By
                        </label>
                        <input type="text" value="3/O Park, Min-jun" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Description
                      </label>
                      <textarea placeholder="Describe the deficiency in detail..." style={{ minHeight: '80px' }}></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Immediate Action Taken
                      </label>
                      <textarea placeholder="Any immediate corrective action..."></textarea>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Submit Deficiency
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-camera"></i>
                        Attach Photo
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['df'] ?? 0) === 3 ? ' active' : ''}`} id="df-3">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-clipboard-check"></i>
                      <div>
                        <strong>
                          Close Deficiency:
                        </strong>
                        When a deficiency has been rectified, close it with evidence, notes on the corrective action taken, and submit to C/O for acknowledgment.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Deficiency No.
                        </label>
                        <select>
                          <option>
                            Select open deficiency...
                          </option>
                          <option>
                            DEF-2026-045 — Fire extinguisher bracket loose
                          </option>
                          <option>
                            DEF-2026-042 — Immersion suit #14 zipper
                          </option>
                          <option>
                            DEF-2026-038 — Handrail loose boat deck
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
                          Date Rectified
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Rectified By
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            Bosun Tanaka
                          </option>
                          <option>
                            AB Kim Seung-ho
                          </option>
                          <option>
                            AB Lee Dong-wook
                          </option>
                          <option>
                            ETO (electrical items)
                          </option>
                          <option>
                            Shore contractor
                          </option>
                        </select>
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Closure Details
                    </h4>
                    <div className="form-group">
                      <label>
                        Corrective Action Taken
                      </label>
                      <textarea placeholder="Describe exactly what was done to rectify the deficiency..." style={{ minHeight: '80px' }}></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Verification Notes
                      </label>
                      <textarea placeholder="How was the repair verified? Was it tested/inspected after repair?"></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Parts / Materials Used
                      </label>
                      <textarea placeholder="List any spare parts or materials used for the repair..."></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Evidence
                      </label>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Before Photo
                        </label>
                        <button className="btn btn-outline">
                          <i className="fa-solid fa-camera"></i>
                          Upload Before
                        </button>
                      </div>
                      <div className="form-group">
                        <label>
                          After Photo
                        </label>
                        <button className="btn btn-outline">
                          <i className="fa-solid fa-camera"></i>
                          Upload After
                        </button>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Submit Closure To
                      </label>
                      <select>
                        <option>
                          Select officer...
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
                        Submit Deficiency Closure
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

export default DeficiencyScreen;
