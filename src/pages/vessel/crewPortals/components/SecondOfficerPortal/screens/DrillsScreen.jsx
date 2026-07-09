import React from 'react';

const DrillsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-person-running" style={{ color: 'var(--am)' }}></i>
                      Safety Drills
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['dr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('dr', 0)}>
                      Drill Schedule
                    </button>
                    <button type="button" className={`tb${(activeTabs['dr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('dr', 1)}>
                      Record Drill
                    </button>
                    <button type="button" className={`tb${(activeTabs['dr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('dr', 2)}>
                      Drill History
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['dr'] ?? 0) === 0 ? ' active' : ''}`} id="dr-0">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <strong>
                        SOLAS Requirements:
                      </strong>
                      Abandon ship & fire drill — monthly. Man overboard — every 3 months. Enclosed space rescue — quarterly.
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Drill Type
                          </th>
                          <th>
                            Frequency
                          </th>
                          <th>
                            Last Conducted
                          </th>
                          <th>
                            Next Due
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Abandon Ship
                          </td>
                          <td>
                            Monthly
                          </td>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            5 Jul
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Fire Drill
                          </td>
                          <td>
                            Monthly
                          </td>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            5 Jul
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Man Overboard
                          </td>
                          <td>
                            3 Monthly
                          </td>
                          <td>
                            10 May
                          </td>
                          <td>
                            10 Aug
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Enclosed Space Rescue
                          </td>
                          <td>
                            Quarterly
                          </td>
                          <td>
                            15 Apr
                          </td>
                          <td>
                            15 Jul
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Oil Spill Response
                          </td>
                          <td>
                            Monthly
                          </td>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            5 Jul
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Steering Gear Failure
                          </td>
                          <td>
                            3 Monthly
                          </td>
                          <td>
                            15 Apr
                          </td>
                          <td>
                            15 Jul
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Security (ISPS)
                          </td>
                          <td>
                            Quarterly
                          </td>
                          <td>
                            20 Mar
                          </td>
                          <td>
                            20 Jun
                          </td>
                          <td>
                            <span className="status status-warning">
                              Due Soon
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['dr'] ?? 0) === 1 ? ' active' : ''}`} id="dr-1">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Record Drill Conducted
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Drill Type
                        </label>
                        <select>
                          <option>
                            Abandon Ship
                          </option>
                          <option>
                            Fire Drill
                          </option>
                          <option>
                            Man Overboard
                          </option>
                          <option>
                            Enclosed Space Rescue
                          </option>
                          <option>
                            Oil Spill Response
                          </option>
                          <option>
                            Steering Gear Failure
                          </option>
                          <option>
                            Security (ISPS)
                          </option>
                          <option>
                            Cargo Emergency
                          </option>
                          <option>
                            Medical Emergency
                          </option>
                          <option>
                            Blackout Recovery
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
                          Time Started
                        </label>
                        <input type="time" />
                      </div>
                      <div className="form-group">
                        <label>
                          Duration (min)
                        </label>
                        <input type="number" placeholder="e.g., 45" />
                      </div>
                      <div className="form-group">
                        <label>
                          Participants
                        </label>
                        <input type="number" placeholder="e.g., 22 of 24 crew" />
                      </div>
                      <div className="form-group">
                        <label>
                          Scenario
                        </label>
                        <textarea placeholder="Brief description of drill scenario..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Observations
                        </label>
                        <textarea placeholder="Performance, timing, areas for improvement..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Deficiencies Found
                        </label>
                        <textarea placeholder="Any equipment or procedural issues..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Corrective Actions
                        </label>
                        <textarea placeholder="Actions to address deficiencies..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Conducted By
                        </label>
                        <input type="text" value="Master" readOnly />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Drill Record
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['dr'] ?? 0) === 2 ? ' active' : ''}`} id="dr-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Drill
                          </th>
                          <th>
                            Participants
                          </th>
                          <th>
                            Duration
                          </th>
                          <th>
                            Rating
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            Abandon Ship + Fire
                          </td>
                          <td>
                            22/24
                          </td>
                          <td>
                            45 min
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10 May
                          </td>
                          <td>
                            Man Overboard
                          </td>
                          <td>
                            20/24
                          </td>
                          <td>
                            30 min
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            5 May
                          </td>
                          <td>
                            Abandon Ship + Fire
                          </td>
                          <td>
                            24/24
                          </td>
                          <td>
                            50 min
                          </td>
                          <td>
                            <span className="status status-good">
                              Excellent
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            15 Apr
                          </td>
                          <td>
                            Enclosed Space Rescue
                          </td>
                          <td>
                            18/24
                          </td>
                          <td>
                            35 min
                          </td>
                          <td>
                            <span className="status status-info">
                              Satisfactory
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            5 Apr
                          </td>
                          <td>
                            Abandon Ship + Fire
                          </td>
                          <td>
                            23/24
                          </td>
                          <td>
                            40 min
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
    </>
  );
};

export default DrillsScreen;
