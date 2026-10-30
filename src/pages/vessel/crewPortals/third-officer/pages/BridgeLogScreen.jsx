import React from 'react';

const BridgeLogScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal, onCloseModal } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Bridge Log
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['bl'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('bl', 0)}>
                      Log Entries
                    </button>
                    <button type="button" className={`tb${(activeTabs['bl'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('bl', 1)}>
                      New Entry
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['bl'] ?? 0) === 0 ? ' active' : ''}`} id="bl-0">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-book"></i>
                      <div>
                        <strong>
                          Bridge Log:
                        </strong>
                        Record all significant events during watch. Entries are permanent and cannot be deleted.
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Time (UTC)
                          </th>
                          <th>
                            Event
                          </th>
                          <th>
                            Details
                          </th>
                          <th>
                            Position
                          </th>
                          <th>
                            OOW
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            11:30
                          </td>
                          <td>
                            Course Alteration
                          </td>
                          <td>
                            Altered course to 245°T for waypoint WP-15
                          </td>
                          <td>
                            35°04.2'N 129°12.5'E
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10:45
                          </td>
                          <td>
                            Vessel Sighted
                          </td>
                          <td>
                            Bulk carrier crossing ahead — CPA 1.2 NM
                          </td>
                          <td>
                            35°05.1'N 129°10.8'E
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10:00
                          </td>
                          <td>
                            Compass Check
                          </td>
                          <td>
                            Gyro error: 0.5°W, Magnetic var: 7°W
                          </td>
                          <td>
                            35°06.0'N 129°08.2'E
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            08:00
                          </td>
                          <td>
                            Watch Commenced
                          </td>
                          <td>
                            Took over watch from C/O Williams. Course 248°T, Speed 12.5 kts
                          </td>
                          <td>
                            35°08.5'N 129°02.1'E
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            04:00
                          </td>
                          <td>
                            Watch Commenced
                          </td>
                          <td>
                            C/O took over from 2/O. Visibility good, sea state 3
                          </td>
                          <td>
                            35°12.3'N 128°45.6'E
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
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['bl'] ?? 0) === 1 ? ' active' : ''}`} id="bl-1">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Time (UTC)
                        </label>
                        <input type="time" value="12:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          Event Type
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            Watch Commenced/Ended
                          </option>
                          <option>
                            Course Alteration
                          </option>
                          <option>
                            Speed Change
                          </option>
                          <option>
                            Vessel Sighted / Traffic
                          </option>
                          <option>
                            Weather Change
                          </option>
                          <option>
                            Position Fix
                          </option>
                          <option>
                            Compass Check
                          </option>
                          <option>
                            Navigation Equipment
                          </option>
                          <option>
                            Anchor Operations
                          </option>
                          <option>
                            Pilot Embarked/Disembarked
                          </option>
                          <option>
                            Safety Event
                          </option>
                          <option>
                            Master on Bridge
                          </option>
                          <option>
                            Other
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          OOW
                        </label>
                        <input type="text" value="3/O Park, Min-jun" />
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Latitude
                        </label>
                        <input type="text" placeholder="e.g. 35°04.2'N" />
                      </div>
                      <div className="form-group">
                        <label>
                          Longitude
                        </label>
                        <input type="text" placeholder="e.g. 129°12.5'E" />
                      </div>
                      <div className="form-group">
                        <label>
                          Course
                        </label>
                        <input type="text" placeholder="e.g. 245°T" />
                      </div>
                      <div className="form-group">
                        <label>
                          Speed (kts)
                        </label>
                        <input type="number" placeholder="12.5" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Log Entry
                      </label>
                      <textarea placeholder="Describe the event in detail..." style={{ minHeight: '80px' }}></textarea>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Record Entry
                      </button>
                    </div>
                  </div>
                </div>
    </>
  );
};

export default BridgeLogScreen;
