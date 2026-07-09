import React from 'react';

const ConditionScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-wave-square" style={{ color: 'var(--tl)' }}></i>
                  Condition Monitoring
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['cm'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Vibration Analysis
                </button>
                <button type="button" className={`tb${(activeTabs['cm'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Oil Analysis
                </button>
                <button type="button" className={`tb${(activeTabs['cm'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Thermography
                </button>
                <button type="button" className={`tb${(activeTabs['cm'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Performance Trends
                </button>
              </div>
              <div className={`tp${(activeTabs['cm'] ?? 0) === 0 ? ' active' : ''}`} id="cm-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-wave-square"></i>
                  Vibration readings taken weekly on all rotating machinery. ISO 10816 limits applied.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Value (mm/s)
                      </th>
                      <th>
                        Alarm (mm/s)
                      </th>
                      <th>
                        Trend
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        M/E Turbocharger
                      </td>
                      <td>
                        Bearing DE
                      </td>
                      <td>
                        2.8
                      </td>
                      <td>
                        4.5
                      </td>
                      <td>
                        Stable
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        A/E #1
                      </td>
                      <td>
                        Bearing DE
                      </td>
                      <td>
                        3.2
                      </td>
                      <td>
                        4.5
                      </td>
                      <td>
                        Stable
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        A/E #3
                      </td>
                      <td>
                        Bearing NDE
                      </td>
                      <td>
                        3.8
                      </td>
                      <td>
                        4.5
                      </td>
                      <td>
                        ↑ Rising
                      </td>
                      <td>
                        <span className="status status-warning">
                          Monitor
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        FO Purifier #1
                      </td>
                      <td>
                        Motor DE
                      </td>
                      <td>
                        1.5
                      </td>
                      <td>
                        4.5
                      </td>
                      <td>
                        Stable
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Main Air Comp #1
                      </td>
                      <td>
                        Crankshaft
                      </td>
                      <td>
                        2.1
                      </td>
                      <td>
                        4.5
                      </td>
                      <td>
                        Stable
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ER Vent Fan #1
                      </td>
                      <td>
                        Motor DE
                      </td>
                      <td>
                        5.2
                      </td>
                      <td>
                        4.5
                      </td>
                      <td>
                        ↑ Rising
                      </td>
                      <td>
                        <span className="status status-critical">
                          High
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['cm'] ?? 0) === 1 ? ' active' : ''}`} id="cm-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Oil Type
                      </th>
                      <th>
                        Visc (cSt)
                      </th>
                      <th>
                        TBN
                      </th>
                      <th>
                        Fe (ppm)
                      </th>
                      <th>
                        Water %
                      </th>
                      <th>
                        Trend
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        M/E System
                      </td>
                      <td>
                        SAE 30
                      </td>
                      <td>
                        98.5
                      </td>
                      <td>
                        8.2
                      </td>
                      <td>
                        42
                      </td>
                      <td>
                        0.05
                      </td>
                      <td>
                        Stable
                      </td>
                      <td>
                        <span className="status status-good">
                          Normal
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        A/E #1
                      </td>
                      <td>
                        SAE 40
                      </td>
                      <td>
                        115.2
                      </td>
                      <td>
                        7.8
                      </td>
                      <td>
                        65
                      </td>
                      <td>
                        0.08
                      </td>
                      <td>
                        Fe rising
                      </td>
                      <td>
                        <span className="status status-warning">
                          Monitor
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        A/E #3
                      </td>
                      <td>
                        SAE 40
                      </td>
                      <td>
                        112.0
                      </td>
                      <td>
                        8.5
                      </td>
                      <td>
                        38
                      </td>
                      <td>
                        0.04
                      </td>
                      <td>
                        Stable
                      </td>
                      <td>
                        <span className="status status-good">
                          Normal
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Stern Tube
                      </td>
                      <td>
                        SAE 30
                      </td>
                      <td>
                        95.8
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        0.01
                      </td>
                      <td>
                        Stable
                      </td>
                      <td>
                        <span className="status status-good">
                          Normal
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hydraulic (SG)
                      </td>
                      <td>
                        ISO 46
                      </td>
                      <td>
                        44.8
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        18
                      </td>
                      <td>
                        0.02
                      </td>
                      <td>
                        Stable
                      </td>
                      <td>
                        <span className="status status-good">
                          Normal
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['cm'] ?? 0) === 2 ? ' active' : ''}`} id="cm-2">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <strong>
                    Infrared Thermography Log
                  </strong>
                  <button className="btn btn-primary" data-form-target="cm-therm-form">
                    <i className="fa-solid fa-plus"></i>
                    New Survey
                  </button>
                </div>
                <div className="se-form-panel se-form-panel--hidden" id="cm-therm-form">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Survey Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="form-group">
                      <label>
                        Area
                      </label>
                      <select>
                        <option>
                          Switchboard
                        </option>
                        <option>
                          Motor Connections
                        </option>
                        <option>
                          Exhaust System
                        </option>
                        <option>
                          Steam Lines
                        </option>
                        <option>
                          Bearings
                        </option>
                      </select>
                    </div>
                    <div className="form-group full">
                      <label>
                        Findings
                      </label>
                      <textarea placeholder="Describe any hot spots or anomalies..."></textarea>
                    </div>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      Save Survey
                    </button>
                    <button className="btn btn-outline" data-form-target="cm-therm-form">
                      Cancel
                    </button>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Area
                      </th>
                      <th>
                        Hot Spots Found
                      </th>
                      <th>
                        Max Temp
                      </th>
                      <th>
                        Action Taken
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Main Switchboard
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        45°C
                      </td>
                      <td>
                        All connections normal
                      </td>
                    </tr>
                    <tr>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Motor Connections
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        78°C (A/E #2 motor terminal)
                      </td>
                      <td>
                        Terminal tightened
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Exhaust System
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Lagging intact
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['cm'] ?? 0) === 3 ? ' active' : ''}`} id="cm-3">
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Equipment
                    </label>
                    <select>
                      <option>
                        Main Engine
                      </option>
                      <option>
                        Aux Engines
                      </option>
                      <option>
                        Turbocharger
                      </option>
                      <option>
                        Boiler
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Period
                    </label>
                    <select>
                      <option>
                        Last 30 Days
                      </option>
                      <option>
                        Last 90 Days
                      </option>
                      <option>
                        Last 6 Months
                      </option>
                    </select>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Parameter
                      </th>
                      <th>
                        Current
                      </th>
                      <th>
                        30-Day Avg
                      </th>
                      <th>
                        90-Day Avg
                      </th>
                      <th>
                        Baseline
                      </th>
                      <th>
                        Trend
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        M/E SFOC (g/kWh)
                      </td>
                      <td>
                        168.5
                      </td>
                      <td>
                        167.8
                      </td>
                      <td>
                        166.2
                      </td>
                      <td>
                        165.0
                      </td>
                      <td>
                        ↑ Slight increase
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M/E Pmax Deviation
                      </td>
                      <td>
                        ±3 bar
                      </td>
                      <td>
                        ±2.5 bar
                      </td>
                      <td>
                        ±2.0 bar
                      </td>
                      <td>
                        ±1.5 bar
                      </td>
                      <td>
                        ↑ Increasing spread
                      </td>
                    </tr>
                    <tr>
                      <td>
                        T/C Efficiency
                      </td>
                      <td>
                        72.5%
                      </td>
                      <td>
                        73.0%
                      </td>
                      <td>
                        73.8%
                      </td>
                      <td>
                        75.0%
                      </td>
                      <td>
                        ↓ Gradual decrease
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Scav Air Cooler ΔP
                      </td>
                      <td>
                        180 mmWC
                      </td>
                      <td>
                        175 mmWC
                      </td>
                      <td>
                        160 mmWC
                      </td>
                      <td>
                        120 mmWC
                      </td>
                      <td>
                        ↑ Fouling trend
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="alert-box alert-warning" style={{ marginTop: '12px' }}>
                  <i className="fa-solid fa-chart-line"></i>
                  Recommendation: Schedule scavenge air cooler cleaning at next opportunity. T/C water-wash recommended.
                </div>
              </div>
            </div>
    </>
  );
};

export default ConditionScreen;
