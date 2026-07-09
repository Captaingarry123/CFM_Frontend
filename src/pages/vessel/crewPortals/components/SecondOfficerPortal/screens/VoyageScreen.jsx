import React from 'react';

const VoyageScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-route" style={{ color: 'var(--brand)' }}></i>
                      Voyage Planning
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['vp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('vp', 0)}>
                      Current Passage
                    </button>
                    <button type="button" className={`tb${(activeTabs['vp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('vp', 1)}>
                      Passage Plan
                    </button>
                    <button type="button" className={`tb${(activeTabs['vp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('vp', 2)}>
                      Waypoints
                    </button>
                    <button type="button" className={`tb${(activeTabs['vp'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('vp', 3)}>
                      Voyage History
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['vp'] ?? 0) === 0 ? ' active' : ''}`} id="vp-0">
                    <div className="kpi-grid">
                      <div className="kpi-card blue">
                        <h4>
                          From
                        </h4>
                        <div className="value">
                          Shanghai
                        </div>
                        <div className="sub">
                          Departed: 13 Jun 06:00 LT
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          To
                        </h4>
                        <div className="value">
                          Busan
                        </div>
                        <div className="sub">
                          ETA: 18 Jun 14:00 LT
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Distance
                        </h4>
                        <div className="value">
                          520 nm
                        </div>
                        <div className="sub">
                          348 nm completed
                        </div>
                      </div>
                      <div className="kpi-card purple">
                        <h4>
                          Avg Speed
                        </h4>
                        <div className="value">
                          13.2 kn
                        </div>
                        <div className="sub">
                          SOG last 24h
                        </div>
                      </div>
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      Voyage Summary
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Parameter
                          </th>
                          <th>
                            Planned
                          </th>
                          <th>
                            Actual
                          </th>
                          <th>
                            Variance
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Total Distance
                          </td>
                          <td>
                            520 nm
                          </td>
                          <td>
                            348 nm sailed
                          </td>
                          <td>
                            172 nm remaining
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Passage Time
                          </td>
                          <td>
                            40 hours
                          </td>
                          <td>
                            26 hours elapsed
                          </td>
                          <td>
                            14 hours remaining
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Average Speed
                          </td>
                          <td>
                            13.0 kn
                          </td>
                          <td>
                            13.2 kn
                          </td>
                          <td>
                            +0.2 kn
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Course (avg)
                          </td>
                          <td>
                            068° T
                          </td>
                          <td>
                            070° T
                          </td>
                          <td>
                            +2°
                          </td>
                        </tr>
                        <tr>
                          <td>
                            ETA Pilot Station
                          </td>
                          <td>
                            18 Jun 12:00
                          </td>
                          <td>
                            18 Jun 11:45
                          </td>
                          <td>
                            15 min early
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['vp'] ?? 0) === 1 ? ' active' : ''}`} id="vp-1">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <strong>
                        Passage Plan:
                      </strong>
                      Shanghai → Busan. Approved by Master 12 Jun 2024. Total 14 waypoints.
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            WPT
                          </th>
                          <th>
                            Name
                          </th>
                          <th>
                            Latitude
                          </th>
                          <th>
                            Longitude
                          </th>
                          <th>
                            Course
                          </th>
                          <th>
                            Dist (nm)
                          </th>
                          <th>
                            Speed
                          </th>
                          <th>
                            Notes
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            01
                          </td>
                          <td>
                            Shanghai Pilot Drop
                          </td>
                          <td>
                            31°23.5'N
                          </td>
                          <td>
                            122°05.2'E
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            Departure
                          </td>
                        </tr>
                        <tr>
                          <td>
                            02
                          </td>
                          <td>
                            Yangtze Fairway
                          </td>
                          <td>
                            31°10.0'N
                          </td>
                          <td>
                            122°30.0'E
                          </td>
                          <td>
                            135°
                          </td>
                          <td>
                            22
                          </td>
                          <td>
                            12 kn
                          </td>
                          <td>
                            TSS
                          </td>
                        </tr>
                        <tr>
                          <td>
                            03
                          </td>
                          <td>
                            Open Sea
                          </td>
                          <td>
                            30°45.0'N
                          </td>
                          <td>
                            123°00.0'E
                          </td>
                          <td>
                            112°
                          </td>
                          <td>
                            35
                          </td>
                          <td>
                            13 kn
                          </td>
                          <td>
                            Clear
                          </td>
                        </tr>
                        <tr>
                          <td>
                            04
                          </td>
                          <td>
                            East China Sea
                          </td>
                          <td>
                            30°00.0'N
                          </td>
                          <td>
                            124°30.0'E
                          </td>
                          <td>
                            095°
                          </td>
                          <td>
                            85
                          </td>
                          <td>
                            13 kn
                          </td>
                          <td></td>
                        </tr>
                        <tr>
                          <td>
                            05
                          </td>
                          <td>
                            Approach Korea Strait
                          </td>
                          <td>
                            34°00.0'N
                          </td>
                          <td>
                            128°30.0'E
                          </td>
                          <td>
                            052°
                          </td>
                          <td>
                            280
                          </td>
                          <td>
                            13 kn
                          </td>
                          <td>
                            TSS
                          </td>
                        </tr>
                        <tr>
                          <td>
                            06
                          </td>
                          <td>
                            Busan Pilot Station
                          </td>
                          <td>
                            35°03.0'N
                          </td>
                          <td>
                            129°02.0'E
                          </td>
                          <td>
                            020°
                          </td>
                          <td>
                            68
                          </td>
                          <td>
                            12 kn
                          </td>
                          <td>
                            Pilot
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Submit New Passage Plan
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          From Port
                        </label>
                        <input type="text" placeholder="e.g., Busan" />
                      </div>
                      <div className="form-group">
                        <label>
                          To Port
                        </label>
                        <input type="text" placeholder="e.g., Nagoya" />
                      </div>
                      <div className="form-group">
                        <label>
                          Planned ETD
                        </label>
                        <input type="datetime-local" />
                      </div>
                      <div className="form-group">
                        <label>
                          Planned ETA
                        </label>
                        <input type="datetime-local" />
                      </div>
                      <div className="form-group">
                        <label>
                          Total Distance (nm)
                        </label>
                        <input type="number" placeholder="e.g., 520" />
                      </div>
                      <div className="form-group">
                        <label>
                          Planned Speed (kn)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 13.0" />
                      </div>
                      <div className="form-group">
                        <label>
                          No. of Waypoints
                        </label>
                        <input type="number" placeholder="e.g., 14" />
                      </div>
                      <div className="form-group">
                        <label>
                          Special Notes
                        </label>
                        <textarea placeholder="TSS, restricted areas, weather routing notes..."></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit for Master Approval
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['vp'] ?? 0) === 2 ? ' active' : ''}`} id="vp-2">
                    <div className="alert-box alert-purple">
                      <i className="fa-solid fa-location-dot"></i>
                      <strong>
                        Active Waypoints:
                      </strong>
                      Current leg WPT 04 → WPT 05 | Course 052° T | Distance 280 nm | ETW: 17 Jun 18:00
                    </div>
                    <h4 style={{ margin: '12px 0 10px' }}>
                      Add Waypoint
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          WPT Number
                        </label>
                        <input type="number" placeholder="e.g., 7" />
                      </div>
                      <div className="form-group">
                        <label>
                          Name
                        </label>
                        <input type="text" placeholder="e.g., Diversion Point Alpha" />
                      </div>
                      <div className="form-group">
                        <label>
                          Latitude
                        </label>
                        <input type="text" placeholder="e.g., 34°30.0'N" />
                      </div>
                      <div className="form-group">
                        <label>
                          Longitude
                        </label>
                        <input type="text" placeholder="e.g., 128°45.0'E" />
                      </div>
                      <div className="form-group">
                        <label>
                          Planned Course (°T)
                        </label>
                        <input type="number" placeholder="e.g., 052" />
                      </div>
                      <div className="form-group">
                        <label>
                          Planned Speed (kn)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 13.0" />
                      </div>
                      <div className="form-group">
                        <label>
                          Remarks
                        </label>
                        <textarea placeholder="Reason for waypoint, navigation notes..."></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-plus"></i>
                        Add Waypoint
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['vp'] ?? 0) === 3 ? ' active' : ''}`} id="vp-3">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Voyage
                          </th>
                          <th>
                            From
                          </th>
                          <th>
                            To
                          </th>
                          <th>
                            Departed
                          </th>
                          <th>
                            Arrived
                          </th>
                          <th>
                            Distance
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            V-2024-042
                          </td>
                          <td>
                            Singapore
                          </td>
                          <td>
                            Shanghai
                          </td>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            1,620 nm
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            V-2024-041
                          </td>
                          <td>
                            Ho Chi Minh
                          </td>
                          <td>
                            Singapore
                          </td>
                          <td>
                            29 May
                          </td>
                          <td>
                            2 Jun
                          </td>
                          <td>
                            630 nm
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            V-2024-040
                          </td>
                          <td>
                            Hong Kong
                          </td>
                          <td>
                            Ho Chi Minh
                          </td>
                          <td>
                            22 May
                          </td>
                          <td>
                            26 May
                          </td>
                          <td>
                            880 nm
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            V-2024-039
                          </td>
                          <td>
                            Busan
                          </td>
                          <td>
                            Hong Kong
                          </td>
                          <td>
                            14 May
                          </td>
                          <td>
                            19 May
                          </td>
                          <td>
                            1,050 nm
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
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

export default VoyageScreen;
