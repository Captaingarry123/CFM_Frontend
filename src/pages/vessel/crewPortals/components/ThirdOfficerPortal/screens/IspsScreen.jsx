import React from 'react';

const IspsScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal, onCloseModal } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      ISPS Security
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['is'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('is', 0)}>
                      Security Status
                    </button>
                    <button type="button" className={`tb${(activeTabs['is'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('is', 1)}>
                      Security Round
                    </button>
                    <button type="button" className={`tb${(activeTabs['is'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('is', 2)}>
                      Visitor Log
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['is'] ?? 0) === 0 ? ' active' : ''}`} id="is-0">
                    <div className="kpi-grid">
                      <div className="kpi-card blue">
                        <h4>
                          Security Level
                        </h4>
                        <div className="value">
                          Level 1
                        </div>
                        <div className="sub">
                          Normal operations
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Last Security Round
                        </h4>
                        <div className="value">
                          06:00
                        </div>
                        <div className="sub">
                          Today — All clear
                        </div>
                      </div>
                      <div className="kpi-card teal">
                        <h4>
                          Access Control
                        </h4>
                        <div className="value">
                          Active
                        </div>
                        <div className="sub">
                          Gangway watch posted
                        </div>
                      </div>
                      <div className="kpi-card purple">
                        <h4>
                          PFSO Contact
                        </h4>
                        <div className="value">
                          Current
                        </div>
                        <div className="sub">
                          Last contact: 18-Jun
                        </div>
                      </div>
                    </div>
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-lock"></i>
                      <div>
                        <strong>
                          ISPS Status:
                        </strong>
                        Security Level 1 — Normal. Maintain routine security measures. Next security drill due 30-Jun-2026.
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Security Round Schedule
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Round Time
                          </th>
                          <th>
                            Areas
                          </th>
                          <th>
                            Completed By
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
                            06:00
                          </td>
                          <td>
                            Full vessel patrol
                          </td>
                          <td>
                            3/O Park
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
                        <tr>
                          <td>
                            12:00
                          </td>
                          <td>
                            Deck + accommodation
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              Start
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            18:00
                          </td>
                          <td>
                            Full vessel patrol
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-info">
                              Scheduled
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
                            00:00
                          </td>
                          <td>
                            Deck + E/R exterior
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-info">
                              Scheduled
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
                  <div className={`tp${(activeTabs['is'] ?? 0) === 1 ? ' active' : ''}`} id="is-1">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Round Date/Time
                        </label>
                        <input type="datetime-local" value="2026-06-19T12:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          Officer on Duty
                        </label>
                        <input type="text" value="3/O Park, Min-jun" />
                      </div>
                      <div className="form-group">
                        <label>
                          Security Level
                        </label>
                        <select>
                          <option selected>
                            Level 1 — Normal
                          </option>
                          <option>
                            Level 2 — Heightened
                          </option>
                          <option>
                            Level 3 — Exceptional
                          </option>
                        </select>
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Security Round Checklist
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Gangway — access control in place, visitor log maintained
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Deck areas — no unauthorized persons, stores secure
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Accommodation — doors locked, no unauthorized access
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Engine room — access points secured
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Steering gear room — locked, no signs of tampering
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Bridge — secure, SSAS system operational
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Restricted areas — properly marked and secured
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      CCTV system — operational, recording
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Ship-shore interface — monitored
                    </div>
                    <div className="form-group" style={{ marginTop: '14px' }}>
                      <label>
                        Findings / Anomalies
                      </label>
                      <textarea placeholder="Record any security concerns or observations..."></textarea>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Complete Security Round
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['is'] ?? 0) === 2 ? ' active' : ''}`} id="is-2">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-id-card"></i>
                      <div>
                        All visitors must be recorded. Photo ID required. Visitors must be escorted at all times.
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Name
                          </th>
                          <th>
                            Company
                          </th>
                          <th>
                            Purpose
                          </th>
                          <th>
                            Time In
                          </th>
                          <th>
                            Time Out
                          </th>
                          <th>
                            Escorted By
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            19-Jun-2026
                          </td>
                          <td>
                            Mr. Choi, Sung-min
                          </td>
                          <td>
                            KR Classification
                          </td>
                          <td>
                            Annual Survey
                          </td>
                          <td>
                            08:30
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            19-Jun-2026
                          </td>
                          <td>
                            Mr. Hayashi, Kenji
                          </td>
                          <td>
                            Navi-Tech Co.
                          </td>
                          <td>
                            ECDIS Update
                          </td>
                          <td>
                            09:00
                          </td>
                          <td>
                            11:30
                          </td>
                          <td>
                            2/O Johnson
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            18-Jun-2026
                          </td>
                          <td>
                            Ms. Rodriguez, Ana
                          </td>
                          <td>
                            Ship Chandler
                          </td>
                          <td>
                            Provisions Delivery
                          </td>
                          <td>
                            14:00
                          </td>
                          <td>
                            15:30
                          </td>
                          <td>
                            AB Kim
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '20px 0 10px', fontSize: '14px' }}>
                      Register Visitor
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Visitor Name
                        </label>
                        <input type="text" placeholder="Full name" />
                      </div>
                      <div className="form-group">
                        <label>
                          Company / Organization
                        </label>
                        <input type="text" placeholder="Company name" />
                      </div>
                      <div className="form-group">
                        <label>
                          ID Type & Number
                        </label>
                        <input type="text" placeholder="e.g. Passport #KR123456" />
                      </div>
                      <div className="form-group">
                        <label>
                          Purpose of Visit
                        </label>
                        <input type="text" placeholder="e.g. Classification Survey" />
                      </div>
                      <div className="form-group">
                        <label>
                          Time In
                        </label>
                        <input type="time" value="09:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          Escorted By
                        </label>
                        <select>
                          <option>
                            Select crew member...
                          </option>
                          <option>
                            C/O Williams
                          </option>
                          <option>
                            2/O Johnson
                          </option>
                          <option>
                            3/O Park
                          </option>
                          <option>
                            Bosun Tanaka
                          </option>
                          <option>
                            AB Kim
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Register Visitor
                      </button>
                    </div>
                  </div>
                </div>
    </>
  );
};

export default IspsScreen;
