import React from 'react';

const FamiliarizationScreen = () => (
  <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Familiarization
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div style={{ padding: '20px 22px' }}>
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-chalkboard-user"></i>
                      <div>
                        <strong>
                          Familiarization Status:
                        </strong>
                        All mandatory familiarization items completed. Safety equipment familiarization due for new joiners at Busan crew change.
                      </div>
                    </div>
                    <h4 style={{ marginBottom: '10px', fontSize: '14px' }}>
                      My Familiarization Record
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Topic
                          </th>
                          <th>
                            Completed Date
                          </th>
                          <th>
                            Conducted By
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
                            Ship-Specific Safety Familiarization
                          </td>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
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
                            Emergency Duties & Muster Station
                          </td>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            Master Anderson
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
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
                            LSA Equipment Locations & Operation
                          </td>
                          <td>
                            02-Jun-2026
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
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
                            FFA Equipment & Fire Stations
                          </td>
                          <td>
                            02-Jun-2026
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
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
                            Bridge Equipment & ECDIS
                          </td>
                          <td>
                            03-Jun-2026
                          </td>
                          <td>
                            2/O Johnson
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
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
                            ISPS Security Procedures
                          </td>
                          <td>
                            03-Jun-2026
                          </td>
                          <td>
                            Master Anderson
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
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
                            SOPEP / SMPEP Procedures
                          </td>
                          <td>
                            04-Jun-2026
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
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
                            Enclosed Space Entry Procedures
                          </td>
                          <td>
                            04-Jun-2026
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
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
                    <h4 style={{ margin: '20px 0 10px', fontSize: '14px' }}>
                      Conduct Familiarization (for New Joiners)
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Crew Member
                        </label>
                        <select>
                          <option>
                            Select new joiner...
                          </option>
                          <option>
                            AB Nguyen, Tuan (joining Busan)
                          </option>
                          <option>
                            OS Garcia, Carlos (joining Busan)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Topic
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            LSA Equipment Locations & Operation
                          </option>
                          <option>
                            FFA Equipment & Fire Stations
                          </option>
                          <option>
                            Emergency Duties & Muster Station
                          </option>
                          <option>
                            EEBD & BA Set Operation
                          </option>
                          <option>
                            Safety Equipment Locations
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Conducted By
                        </label>
                        <input type="text" value="3/O Park, Min-jun" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Notes / Topics Covered
                      </label>
                      <textarea placeholder="Details of familiarization conducted..."></textarea>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Record Familiarization
                      </button>
                    </div>
                  </div>
                </div>
  </>
);

export default FamiliarizationScreen;
