import React from 'react';

const NoonScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-sun" style={{ color: 'var(--yl)' }}></i>
                        Noon Reports
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-p tbtn-sm">
                          <i className="fa-solid fa-paper-plane"></i>
                          Submit Report
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['noon'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('noon', 0)}>
                        Submit Report
                      </button>
                      <button type="button" className={`tb${(activeTabs['noon'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('noon', 1)}>
                        Report History
                      </button>
                      <button type="button" className={`tb${(activeTabs['noon'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('noon', 2)}>
                        Bunker Tracking
                      </button>
                      <button type="button" className={`tb${(activeTabs['noon'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('noon', 3)}>
                        Performance
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['noon'] ?? 0) === 0 ? ' active' : ''}`} id="noon-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Daily Noon Position Report
                      </h4>
                      <div className="info-bar" style={{ background: '#FFF3E0', borderColor: '#FF9800' }}>
                        <i className="fa-solid fa-clock" style={{ color: '#E65100' }}></i>
                        Noon report due by 1200 LT daily. Transmitted to shore office and charterers.
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Date
                          </label>
                          <input type="date" value="2026-06-03" />
                        </div>
                        <div className="fi">
                          <label>
                            Time (LT)
                          </label>
                          <input type="time" value="12:00" />
                        </div>
                        <div className="fi">
                          <label>
                            Time Zone (UTC±)
                          </label>
                          <select>
                            <option selected>
                              UTC+4
                            </option>
                            <option>
                              UTC+3
                            </option>
                            <option>
                              UTC+5
                            </option>
                            <option>
                              UTC+5:30
                            </option>
                            <option>
                              UTC+8
                            </option>
                          </select>
                        </div>
                      </div>
                      <h4 style={{ marginTop: '14px' }}>
                        Position & Navigation
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Latitude
                          </label>
                          <input type="text" value="25°12.3'N" />
                        </div>
                        <div className="fi">
                          <label>
                            Longitude
                          </label>
                          <input type="text" value="55°16.8'E" />
                        </div>
                        <div className="fi">
                          <label>
                            Course (°T)
                          </label>
                          <input type="number" value="145" />
                        </div>
                        <div className="fi">
                          <label>
                            Speed Made Good (kts)
                          </label>
                          <input type="number" step="0.1" value="12.4" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Distance Run (NM)
                          </label>
                          <input type="number" value="298" />
                        </div>
                        <div className="fi">
                          <label>
                            Distance to Go (NM)
                          </label>
                          <input type="number" value="62" />
                        </div>
                        <div className="fi">
                          <label>
                            Slip (%)
                          </label>
                          <input type="number" step="0.1" value="3.2" />
                        </div>
                        <div className="fi">
                          <label>
                            RPM
                          </label>
                          <input type="number" value="85" />
                        </div>
                      </div>
                      <h4 style={{ marginTop: '14px' }}>
                        Weather & Sea
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Wind Direction
                          </label>
                          <select>
                            <option>
                              N
                            </option>
                            <option>
                              NE
                            </option>
                            <option>
                              E
                            </option>
                            <option>
                              SE
                            </option>
                            <option selected>
                              S
                            </option>
                            <option>
                              SW
                            </option>
                            <option>
                              W
                            </option>
                            <option>
                              NW
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Wind Force (BF)
                          </label>
                          <select>
                            <option>
                              0
                            </option>
                            <option>
                              1
                            </option>
                            <option>
                              2
                            </option>
                            <option selected>
                              3
                            </option>
                            <option>
                              4
                            </option>
                            <option>
                              5
                            </option>
                            <option>
                              6
                            </option>
                            <option>
                              7
                            </option>
                            <option>
                              8+
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Sea State (Douglas)
                          </label>
                          <select>
                            <option>
                              0 — Calm
                            </option>
                            <option>
                              1 — Smooth
                            </option>
                            <option selected>
                              2 — Slight
                            </option>
                            <option>
                              3 — Moderate
                            </option>
                            <option>
                              4 — Rough
                            </option>
                            <option>
                              5 — Very Rough
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Swell Direction
                          </label>
                          <select>
                            <option>
                              N
                            </option>
                            <option>
                              NE
                            </option>
                            <option selected>
                              E
                            </option>
                            <option>
                              SE
                            </option>
                            <option>
                              S
                            </option>
                            <option>
                              SW
                            </option>
                            <option>
                              W
                            </option>
                            <option>
                              NW
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Swell Height (m)
                          </label>
                          <input type="number" step="0.1" value="1.2" />
                        </div>
                        <div className="fi">
                          <label>
                            Current Dir
                          </label>
                          <input type="text" value="SE" />
                        </div>
                        <div className="fi">
                          <label>
                            Current Speed (kts)
                          </label>
                          <input type="number" step="0.1" value="0.5" />
                        </div>
                        <div className="fi">
                          <label>
                            Visibility (NM)
                          </label>
                          <input type="number" value="10" />
                        </div>
                      </div>
                      <h4 style={{ marginTop: '14px' }}>
                        Bunker ROB
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            HFO ROB (MT)
                          </label>
                          <input type="number" value="1245" />
                        </div>
                        <div className="fi">
                          <label>
                            LSMGO ROB (MT)
                          </label>
                          <input type="number" value="180" />
                        </div>
                        <div className="fi">
                          <label>
                            VLSFO ROB (MT)
                          </label>
                          <input type="number" value="320" />
                        </div>
                        <div className="fi">
                          <label>
                            FW ROB (MT)
                          </label>
                          <input type="number" value="85" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            HFO Consumption (MT/day)
                          </label>
                          <input type="number" step="0.1" value="22.5" />
                        </div>
                        <div className="fi">
                          <label>
                            MGO Consumption (MT/day)
                          </label>
                          <input type="number" step="0.1" value="2.1" />
                        </div>
                        <div className="fi">
                          <label>
                            Draft F (m)
                          </label>
                          <input type="number" step="0.01" value="6.80" />
                        </div>
                        <div className="fi">
                          <label>
                            Draft A (m)
                          </label>
                          <input type="number" step="0.01" value="7.20" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Master's Remarks
                          </label>
                          <textarea placeholder="Any remarks about weather, routing, machinery, events..."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-paper-plane"></i>
                          Submit Noon Report
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          Save Draft
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-print"></i>
                          Print
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['noon'] ?? 0) === 1 ? ' active' : ''}`} id="noon-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Noon Report History — V-2026/14
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Position
                          </th>
                          <th>
                            Course
                          </th>
                          <th>
                            Speed
                          </th>
                          <th>
                            Dist Run
                          </th>
                          <th>
                            Weather
                          </th>
                          <th>
                            HFO ROB
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Jun 3
                          </td>
                          <td>
                            25°12'N 55°17'E
                          </td>
                          <td>
                            145°T
                          </td>
                          <td>
                            12.4
                          </td>
                          <td>
                            298
                          </td>
                          <td>
                            BF 3, Slight
                          </td>
                          <td>
                            1,245
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 2
                          </td>
                          <td>
                            25°04'N 55°06'E
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            BF 2, Calm
                          </td>
                          <td>
                            1,268
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            25°04'N 55°05'E
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            BF 2, Calm
                          </td>
                          <td>
                            1,282
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['noon'] ?? 0) === 2 ? ' active' : ''}`} id="noon-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Bunker Consumption Tracker
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            HFO (MT)
                          </th>
                          <th>
                            LSMGO (MT)
                          </th>
                          <th>
                            VLSFO (MT)
                          </th>
                          <th>
                            Total (MT)
                          </th>
                          <th>
                            Mode
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Jun 3
                          </td>
                          <td>
                            22.5
                          </td>
                          <td>
                            2.1
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            24.6
                          </td>
                          <td>
                            Sea Passage
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 2
                          </td>
                          <td>
                            14.0
                          </td>
                          <td>
                            1.8
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            15.8
                          </td>
                          <td>
                            Port + Departure
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            8.0
                          </td>
                          <td>
                            1.5
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            9.5
                          </td>
                          <td>
                            In Port
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 31
                          </td>
                          <td>
                            8.5
                          </td>
                          <td>
                            1.5
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            10.0
                          </td>
                          <td>
                            In Port
                          </td>
                        </tr>
                      </table>
                      <h4 style={{ marginTop: '16px' }}>
                        Record Bunkering
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Date
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fi">
                          <label>
                            Port
                          </label>
                          <input type="text" placeholder="e.g., Fujairah" />
                        </div>
                        <div className="fi">
                          <label>
                            Fuel Type
                          </label>
                          <select>
                            <option>
                              HFO 380
                            </option>
                            <option>
                              LSMGO
                            </option>
                            <option>
                              VLSFO
                            </option>
                            <option>
                              Lube Oil
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Quantity Received (MT)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Supplier
                          </label>
                          <input type="text" placeholder="Supplier name" />
                        </div>
                        <div className="fi">
                          <label>
                            BDN Number
                          </label>
                          <input type="text" placeholder="Bunker Delivery Note #" />
                        </div>
                        <div className="fi">
                          <label>
                            Sulphur Content (%)
                          </label>
                          <input type="number" step="0.01" placeholder="e.g., 0.50" />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Record Bunkering
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['noon'] ?? 0) === 3 ? ' active' : ''}`} id="noon-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Vessel Performance Summary
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th>
                            Metric
                          </th>
                          <th>
                            This Voyage
                          </th>
                          <th>
                            Month Avg
                          </th>
                          <th>
                            Quarter Avg
                          </th>
                          <th>
                            Target
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Avg Speed (kts)
                          </td>
                          <td>
                            12.4
                          </td>
                          <td>
                            12.2
                          </td>
                          <td>
                            12.0
                          </td>
                          <td>
                            12.0
                          </td>
                        </tr>
                        <tr>
                          <td>
                            HFO Consumption (MT/day)
                          </td>
                          <td>
                            22.5
                          </td>
                          <td>
                            23.0
                          </td>
                          <td>
                            23.5
                          </td>
                          <td>
                            24.0
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Slip (%)
                          </td>
                          <td>
                            3.2
                          </td>
                          <td>
                            3.5
                          </td>
                          <td>
                            3.8
                          </td>
                          <td>
                            &lt;5.0
                          </td>
                        </tr>
                        <tr>
                          <td>
                            ME RPM
                          </td>
                          <td>
                            85
                          </td>
                          <td>
                            84
                          </td>
                          <td>
                            83
                          </td>
                          <td>
                            85
                          </td>
                        </tr>
                        <tr>
                          <td>
                            CII Rating
                          </td>
                          <td>
                            B
                          </td>
                          <td>
                            B
                          </td>
                          <td>
                            B
                          </td>
                          <td>
                            B or better
                          </td>
                        </tr>
                      </table>
                    </div>
                  </div>
    </>
  );
};

export default NoonScreen;
