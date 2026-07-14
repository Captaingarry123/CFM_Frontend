import React from 'react';

const IncidentsScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal, onCloseModal } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Incident Reporting
                    </h3>
                    <div className="ca">
                      <button
                        type="button"
                        className="btn btn-danger"
                        data-action="open-modal"
                        onClick={() => onOpenModal('m-reportincident')}
                      >
                        <i className="fa-solid fa-plus"></i>
                        Report Incident
                      </button>
                    </div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['ir'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ir', 0)}>
                      Recent Incidents
                    </button>
                    <button type="button" className={`tb${(activeTabs['ir'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ir', 1)}>
                      Close Incident
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['ir'] ?? 0) === 0 ? ' active' : ''}`} id="ir-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Inc. No.
                          </th>
                          <th>
                            Date
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Description
                          </th>
                          <th>
                            Severity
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
                            INC-2026-008
                          </td>
                          <td>
                            17-Jun-2026
                          </td>
                          <td>
                            <span className="status status-warning">
                              Near Miss
                            </span>
                          </td>
                          <td>
                            Crew member slipped on wet deck — no injury
                          </td>
                          <td>
                            <span className="status status-info">
                              Low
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
                          </td>
                        </tr>
                        <tr>
                          <td>
                            INC-2026-007
                          </td>
                          <td>
                            12-Jun-2026
                          </td>
                          <td>
                            <span className="status status-warning">
                              Near Miss
                            </span>
                          </td>
                          <td>
                            Unsecured tool fell from height during mast work
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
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
                        <tr>
                          <td>
                            INC-2026-006
                          </td>
                          <td>
                            05-Jun-2026
                          </td>
                          <td>
                            <span className="status status-danger">
                              Injury
                            </span>
                          </td>
                          <td>
                            AB cut hand while splicing wire — first aid given
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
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
                  <div className={`tp${(activeTabs['ir'] ?? 0) === 1 ? ' active' : ''}`} id="ir-1">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-clipboard-check"></i>
                      <div>
                        <strong>
                          Close Incident:
                        </strong>
                        After investigation and corrective actions are completed, close the incident with full documentation and submit to C/O for acknowledgment.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Incident No.
                        </label>
                        <select>
                          <option>
                            Select open incident...
                          </option>
                          <option>
                            INC-2026-008 — Crew slipped on wet deck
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
                          Investigation Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Closure Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Investigation Summary
                    </h4>
                    <div className="form-group">
                      <label>
                        Root Cause Analysis
                      </label>
                      <textarea placeholder="What was the confirmed root cause of the incident?" style={{ minHeight: '80px' }}></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Corrective Actions Taken
                      </label>
                      <textarea placeholder="What corrective actions were implemented to prevent recurrence?"></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Preventive Measures
                      </label>
                      <textarea placeholder="What additional preventive measures were put in place?"></textarea>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Root cause analysis completed
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Corrective actions implemented
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Safety bulletin issued to crew (if applicable)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Lessons learned shared at safety meeting
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Follow-up inspection completed
                    </div>
                    <div className="form-group" style={{ marginTop: '14px' }}>
                      <label>
                        Evidence
                      </label>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Investigation Report
                        </label>
                        <button className="btn btn-outline">
                          <i className="fa-solid fa-paperclip"></i>
                          Attach Report
                        </button>
                      </div>
                      <div className="form-group">
                        <label>
                          Photo Evidence
                        </label>
                        <button className="btn btn-outline">
                          <i className="fa-solid fa-camera"></i>
                          Upload Photos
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
                        Submit Incident Closure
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

export default IncidentsScreen;
