import React from 'react';

const BridgeLogScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-book" style={{ color: 'var(--brand)' }}></i>
                      Bridge Log
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['bl'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('bl', 0)}>
                      Todays Entries
                    </button>
                    <button type="button" className={`tb${(activeTabs['bl'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('bl', 1)}>
                      Record Entry
                    </button>
                    <button type="button" className={`tb${(activeTabs['bl'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('bl', 2)}>
                      Log History
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['bl'] ?? 0) === 0 ? ' active' : ''}`} id="bl-0">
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
                            By
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            12:00
                          </td>
                          <td>
                            Weather observation
                          </td>
                          <td>
                            NE 18kn, sea 1.8m, vis 12nm, baro 1012
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            12:00
                          </td>
                          <td>
                            Noon position
                          </td>
                          <td>
                            33°15.2'N 127°42.1'E — DR vs GPS: 0.1nm
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            11:45
                          </td>
                          <td>
                            Watch takeover
                          </td>
                          <td>
                            2/O relieved 3/O, all systems normal
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10:30
                          </td>
                          <td>
                            Course alteration
                          </td>
                          <td>
                            Altered course from 065°T to 068°T — traffic avoidance
                          </td>
                          <td>
                            3/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            08:15
                          </td>
                          <td>
                            Compass error check
                          </td>
                          <td>
                            Gyro error +0.3° High by sun azimuth
                          </td>
                          <td>
                            3/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            08:00
                          </td>
                          <td>
                            Watch takeover
                          </td>
                          <td>
                            3/O relieved C/O, all in order
                          </td>
                          <td>
                            3/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            06:00
                          </td>
                          <td>
                            Weather observation
                          </td>
                          <td>
                            NE 12kn, sea 1.2m, vis 15nm, baro 1014
                          </td>
                          <td>
                            C/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            04:00
                          </td>
                          <td>
                            Watch takeover
                          </td>
                          <td>
                            C/O relieved 2/O, night orders complied
                          </td>
                          <td>
                            C/O
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['bl'] ?? 0) === 1 ? ' active' : ''}`} id="bl-1">
                    <h4 style={{ margin: '0 0 10px' }}>
                      New Bridge Log Entry
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date / Time (UTC)
                        </label>
                        <input type="datetime-local" />
                      </div>
                      <div className="form-group">
                        <label>
                          Event Type
                        </label>
                        <select>
                          <option>
                            Weather observation
                          </option>
                          <option>
                            Course alteration
                          </option>
                          <option>
                            Speed change
                          </option>
                          <option>
                            Watch takeover
                          </option>
                          <option>
                            Compass error check
                          </option>
                          <option>
                            Noon position
                          </option>
                          <option>
                            Traffic encounter
                          </option>
                          <option>
                            Navigation warning received
                          </option>
                          <option>
                            Equipment test
                          </option>
                          <option>
                            Master called / informed
                          </option>
                          <option>
                            Drill / Exercise
                          </option>
                          <option>
                            Port approach
                          </option>
                          <option>
                            Pilot boarding / disembarking
                          </option>
                          <option>
                            Anchoring
                          </option>
                          <option>
                            Berthing / Unberthing
                          </option>
                          <option>
                            Other
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Position (Lat/Long)
                        </label>
                        <input type="text" placeholder="e.g., 33°15.2'N 127°42.1'E" />
                      </div>
                      <div className="form-group">
                        <label>
                          Course (°T)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 068.5" />
                      </div>
                      <div className="form-group">
                        <label>
                          Speed (kn)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 13.2" />
                      </div>
                      <div className="form-group">
                        <label>
                          Details
                        </label>
                        <textarea placeholder="Full description of the event..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Entered By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Entry
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['bl'] ?? 0) === 2 ? ' active' : ''}`} id="bl-2">
                    <div className="form-grid" style={{ marginBottom: '12px' }}>
                      <div className="form-group">
                        <label>
                          Date Range
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Event Type
                        </label>
                        <select>
                          <option>
                            All Events
                          </option>
                          <option>
                            Weather
                          </option>
                          <option>
                            Course/Speed
                          </option>
                          <option>
                            Watch
                          </option>
                          <option>
                            Navigation
                          </option>
                        </select>
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Time
                          </th>
                          <th>
                            Event
                          </th>
                          <th>
                            Details
                          </th>
                          <th>
                            By
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            18:30
                          </td>
                          <td>
                            Compass error
                          </td>
                          <td>
                            Gyro error +0.3° High by Polaris
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            15:00
                          </td>
                          <td>
                            CPA traffic
                          </td>
                          <td>
                            Container vessel CPA 1.2nm — no action required
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            12:00
                          </td>
                          <td>
                            Noon position
                          </td>
                          <td>
                            31°45.0'N 124°30.0'E
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            06:15
                          </td>
                          <td>
                            Departure
                          </td>
                          <td>
                            Shanghai pilot disembarked — sea passage commenced
                          </td>
                          <td>
                            C/O
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
    </>
  );
};

export default BridgeLogScreen;
