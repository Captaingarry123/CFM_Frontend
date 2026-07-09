import React from 'react';

const EmergSwitchboardScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-car-battery" style={{ color: 'var(--rd)' }}></i>
                  Emergency Switchboard & Generator
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['es'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('es', 0)}>
                  Status
                </button>
                <button type="button" className={`tb${(activeTabs['es'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('es', 1)}>
                  Auto-Start Test
                </button>
                <button type="button" className={`tb${(activeTabs['es'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('es', 2)}>
                  Load Test Records
                </button>
                <button type="button" className={`tb${(activeTabs['es'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('es', 3)}>
                  Maintenance
                </button>
              </div>
              <div className={`tp${(activeTabs['es'] ?? 0) === 0 ? ' active' : ''}`} id="es-0">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      Emergency Generator
                    </h4>
                    <div className="value">
                      STANDBY
                    </div>
                    <div className="sub">
                      Auto-start armed
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Running Hours
                    </h4>
                    <div className="value">
                      2,450
                    </div>
                    <div className="sub">
                      Since last overhaul
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      Battery Voltage
                    </h4>
                    <div className="value">
                      24.8V
                    </div>
                    <div className="sub">
                      Starting batteries OK
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      Last Test
                    </h4>
                    <div className="value">
                      7 Jun
                    </div>
                    <div className="sub">
                      Weekly load test
                    </div>
                  </div>
                </div>
                <h4 style={{ margin: '12px 0 8px' }}>
                  Emergency Switchboard Feeders
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Feeder
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Rating
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Emergency Category
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        ESB-01
                      </td>
                      <td>
                        Emergency Lighting
                      </td>
                      <td>
                        50A
                      </td>
                      <td>
                        <span className="status status-">
                          Active
                        </span>
                      </td>
                      <td>
                        SOLAS â€” Mandatory
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ESB-02
                      </td>
                      <td>
                        Navigation Lights
                      </td>
                      <td>
                        30A
                      </td>
                      <td>
                        <span className="status status-">
                          Active
                        </span>
                      </td>
                      <td>
                        SOLAS â€” Mandatory
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ESB-03
                      </td>
                      <td>
                        Steering Gear
                      </td>
                      <td>
                        200A
                      </td>
                      <td>
                        <span className="status status-">
                          Active
                        </span>
                      </td>
                      <td>
                        SOLAS â€” Mandatory
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ESB-04
                      </td>
                      <td>
                        Fire Detection
                      </td>
                      <td>
                        20A
                      </td>
                      <td>
                        <span className="status status-">
                          Active
                        </span>
                      </td>
                      <td>
                        SOLAS â€” Mandatory
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ESB-05
                      </td>
                      <td>
                        GMDSS Equipment
                      </td>
                      <td>
                        30A
                      </td>
                      <td>
                        <span className="status status-">
                          Active
                        </span>
                      </td>
                      <td>
                        SOLAS â€” Mandatory
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ESB-06
                      </td>
                      <td>
                        General Alarm
                      </td>
                      <td>
                        10A
                      </td>
                      <td>
                        <span className="status status-">
                          Active
                        </span>
                      </td>
                      <td>
                        SOLAS â€” Mandatory
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['es'] ?? 0) === 1 ? ' active' : ''}`} id="es-1">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  <strong>
                    SOLAS Reg II-1/44:
                  </strong>
                  Emergency generator must auto-start within 45 seconds of main power failure. Test weekly.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Test Date
                      </th>
                      <th>
                        Start Time
                      </th>
                      <th>
                        Voltage Pickup
                      </th>
                      <th>
                        Load Transfer
                      </th>
                      <th>
                        Result
                      </th>
                      <th>
                        Tested By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        7 Jun
                      </td>
                      <td>
                        8.2 sec
                      </td>
                      <td>
                        12.5 sec
                      </td>
                      <td>
                        14.1 sec
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        31 May
                      </td>
                      <td>
                        8.5 sec
                      </td>
                      <td>
                        13.0 sec
                      </td>
                      <td>
                        14.8 sec
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        24 May
                      </td>
                      <td>
                        7.9 sec
                      </td>
                      <td>
                        12.2 sec
                      </td>
                      <td>
                        13.5 sec
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Record Auto-Start Test
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Test Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Start Time (seconds)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 8.2" />
                  </div>
                  <div className="form-group">
                    <label>
                      Voltage Pickup (seconds)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 12.5" />
                  </div>
                  <div className="form-group">
                    <label>
                      Load Transfer (seconds)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 14.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      Result
                    </label>
                    <select>
                      <option>
                        PASS
                      </option>
                      <option>
                        FAIL
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Remarks
                    </label>
                    <textarea placeholder="Any observations..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Tested By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Test Record
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['es'] ?? 0) === 2 ? ' active' : ''}`} id="es-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Duration
                      </th>
                      <th>
                        Load (kW)
                      </th>
                      <th>
                        Load %
                      </th>
                      <th>
                        Voltage
                      </th>
                      <th>
                        Freq
                      </th>
                      <th>
                        Fuel Cons.
                      </th>
                      <th>
                        Result
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        7 Jun
                      </td>
                      <td>
                        30 min
                      </td>
                      <td>
                        180
                      </td>
                      <td>
                        75%
                      </td>
                      <td>
                        440V
                      </td>
                      <td>
                        60.1 Hz
                      </td>
                      <td>
                        45 L
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        31 May
                      </td>
                      <td>
                        30 min
                      </td>
                      <td>
                        175
                      </td>
                      <td>
                        73%
                      </td>
                      <td>
                        441V
                      </td>
                      <td>
                        60.0 Hz
                      </td>
                      <td>
                        44 L
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        24 May
                      </td>
                      <td>
                        30 min
                      </td>
                      <td>
                        180
                      </td>
                      <td>
                        75%
                      </td>
                      <td>
                        440V
                      </td>
                      <td>
                        60.0 Hz
                      </td>
                      <td>
                        46 L
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Record Load Test
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Test Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Duration (minutes)
                    </label>
                    <input type="number" placeholder="e.g., 30" />
                  </div>
                  <div className="form-group">
                    <label>
                      Load (kW)
                    </label>
                    <input type="number" placeholder="e.g., 180" />
                  </div>
                  <div className="form-group">
                    <label>
                      Load %
                    </label>
                    <input type="number" placeholder="e.g., 75" />
                  </div>
                  <div className="form-group">
                    <label>
                      Voltage (V)
                    </label>
                    <input type="number" placeholder="e.g., 440" />
                  </div>
                  <div className="form-group">
                    <label>
                      Frequency (Hz)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 60.0" />
                  </div>
                  <div className="form-group">
                    <label>
                      Fuel Consumption (L)
                    </label>
                    <input type="number" placeholder="e.g., 45" />
                  </div>
                  <div className="form-group">
                    <label>
                      Result
                    </label>
                    <select>
                      <option>
                        PASS
                      </option>
                      <option>
                        FAIL
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Remarks
                    </label>
                    <textarea placeholder="Observations during test..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Tested By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Load Test
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['es'] ?? 0) === 3 ? ' active' : ''}`} id="es-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Work Done
                      </th>
                      <th>
                        Next Due
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        LO & filter change, coolant check
                      </td>
                      <td>
                        1 Sep (500 hrs)
                      </td>
                      <td>
                        ETO + 4/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        15 May
                      </td>
                      <td>
                        Starting battery SG check & top-up
                      </td>
                      <td>
                        15 Jun
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 Apr
                      </td>
                      <td>
                        Governor & AVR calibration
                      </td>
                      <td>
                        1 Oct (6 monthly)
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        15 Mar
                      </td>
                      <td>
                        Injector overhaul
                      </td>
                      <td>
                        15 Mar 2025 (yearly)
                      </td>
                      <td>
                        Shore tech
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Log Maintenance
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Work Done
                    </label>
                    <textarea placeholder="Describe maintenance work..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        LO & Filter Change
                      </option>
                      <option>
                        Battery Maintenance
                      </option>
                      <option>
                        Governor / AVR
                      </option>
                      <option>
                        Injector Overhaul
                      </option>
                      <option>
                        General Inspection
                      </option>
                      <option>
                        Other
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      By
                    </label>
                    <input type="text" value="ETO" />
                  </div>
                  <div className="form-group">
                    <label>
                      Next Due
                    </label>
                    <input type="date" />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Maintenance Log
                  </button>
                </div>
              </div>
            </div>
    </>
  );
};

export default EmergSwitchboardScreen;
