import React from 'react';

const MotorsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-fan" style={{ color: 'var(--tl)' }}></i>
                  Motor Control & Starters
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['mc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('mc', 0)}>
                  Motor Register
                </button>
                <button type="button" className={`tb${(activeTabs['mc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('mc', 1)}>
                  Starter Status
                </button>
                <button type="button" className={`tb${(activeTabs['mc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('mc', 2)}>
                  Insulation Tests
                </button>
                <button type="button" className={`tb${(activeTabs['mc'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('mc', 3)}>
                  Vibration Log
                </button>
              </div>
              <div className={`tp${(activeTabs['mc'] ?? 0) === 0 ? ' active' : ''}`} id="mc-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Motor
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        kW
                      </th>
                      <th>
                        Voltage
                      </th>
                      <th>
                        Starter Type
                      </th>
                      <th>
                        RPM
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        M-001
                      </td>
                      <td>
                        M/E LO Pump #1
                      </td>
                      <td>
                        55
                      </td>
                      <td>
                        440V
                      </td>
                      <td>
                        DOL
                      </td>
                      <td>
                        1,750
                      </td>
                      <td>
                        <span className="status status-">
                          Running
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M-002
                      </td>
                      <td>
                        M/E LO Pump #2
                      </td>
                      <td>
                        55
                      </td>
                      <td>
                        440V
                      </td>
                      <td>
                        DOL
                      </td>
                      <td>
                        1,750
                      </td>
                      <td>
                        <span className="status status-info">
                          Standby
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M-010
                      </td>
                      <td>
                        ER Vent Fan #1
                      </td>
                      <td>
                        45
                      </td>
                      <td>
                        440V
                      </td>
                      <td>
                        Star-Delta
                      </td>
                      <td>
                        1,450
                      </td>
                      <td>
                        <span className="status status-">
                          Running
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M-011
                      </td>
                      <td>
                        ER Vent Fan #2
                      </td>
                      <td>
                        45
                      </td>
                      <td>
                        440V
                      </td>
                      <td>
                        Star-Delta
                      </td>
                      <td>
                        1,450
                      </td>
                      <td>
                        <span className="status status-danger">
                          Isolated
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M-020
                      </td>
                      <td>
                        FW Pump
                      </td>
                      <td>
                        15
                      </td>
                      <td>
                        440V
                      </td>
                      <td>
                        DOL
                      </td>
                      <td>
                        2,900
                      </td>
                      <td>
                        <span className="status status-">
                          Running
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M-030
                      </td>
                      <td>
                        Bow Thruster
                      </td>
                      <td>
                        750
                      </td>
                      <td>
                        440V
                      </td>
                      <td>
                        VFD
                      </td>
                      <td>
                        Variable
                      </td>
                      <td>
                        <span className="status status-info">
                          Standby
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M-040
                      </td>
                      <td>
                        Steering Motor #1
                      </td>
                      <td>
                        30
                      </td>
                      <td>
                        440V
                      </td>
                      <td>
                        DOL
                      </td>
                      <td>
                        1,750
                      </td>
                      <td>
                        <span className="status status-">
                          Running
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M-041
                      </td>
                      <td>
                        Steering Motor #2
                      </td>
                      <td>
                        30
                      </td>
                      <td>
                        440V
                      </td>
                      <td>
                        DOL
                      </td>
                      <td>
                        1,750
                      </td>
                      <td>
                        <span className="status status-info">
                          Standby
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['mc'] ?? 0) === 1 ? ' active' : ''}`} id="mc-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Starter ID
                      </th>
                      <th>
                        Motor
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Contactor
                      </th>
                      <th>
                        Overload Setting
                      </th>
                      <th>
                        Last Serviced
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        ST-001
                      </td>
                      <td>
                        M/E LO Pump #1
                      </td>
                      <td>
                        DOL
                      </td>
                      <td>
                        Schneider LC1D80
                      </td>
                      <td>
                        62A
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ST-010
                      </td>
                      <td>
                        ER Vent Fan #1
                      </td>
                      <td>
                        Star-Delta
                      </td>
                      <td>
                        ABB A75-30
                      </td>
                      <td>
                        52A
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ST-011
                      </td>
                      <td>
                        ER Vent Fan #2
                      </td>
                      <td>
                        Star-Delta
                      </td>
                      <td>
                        ABB A75-30
                      </td>
                      <td>
                        52A
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        VFD-030
                      </td>
                      <td>
                        Bow Thruster
                      </td>
                      <td>
                        VFD
                      </td>
                      <td>
                        ABB ACS880
                      </td>
                      <td>
                        N/A
                      </td>
                      <td>
                        Jan 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['mc'] ?? 0) === 2 ? ' active' : ''}`} id="mc-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Motor
                      </th>
                      <th>
                        IR (MÎ©)
                      </th>
                      <th>
                        Min Std
                      </th>
                      <th>
                        PI (10min/1min)
                      </th>
                      <th>
                        Result
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        ER Vent Fan #2
                      </td>
                      <td>
                        0.8
                      </td>
                      <td>
                        1.0
                      </td>
                      <td>
                        1.2
                      </td>
                      <td>
                        <span className="status status-danger">
                          FAIL
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        FW Pump
                      </td>
                      <td>
                        52.0
                      </td>
                      <td>
                        1.0
                      </td>
                      <td>
                        3.5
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
                        10 Jun
                      </td>
                      <td>
                        Steering Motor #1
                      </td>
                      <td>
                        85.0
                      </td>
                      <td>
                        1.0
                      </td>
                      <td>
                        4.2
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
                        10 Jun
                      </td>
                      <td>
                        Bow Thruster
                      </td>
                      <td>
                        125.0
                      </td>
                      <td>
                        1.0
                      </td>
                      <td>
                        5.1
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
                  Record Insulation Resistance Test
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
                      Motor / Equipment
                    </label>
                    <input type="text" placeholder="e.g., ER Vent Fan #2" />
                  </div>
                  <div className="form-group">
                    <label>
                      Test Voltage
                    </label>
                    <select>
                      <option>
                        500V
                      </option>
                      <option>
                        1000V
                      </option>
                      <option>
                        2500V
                      </option>
                      <option>
                        5000V
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      IR Value (MÎ©)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 52.0" />
                  </div>
                  <div className="form-group">
                    <label>
                      Min Standard (MÎ©)
                    </label>
                    <input type="number" step="0.1" value="1.0" />
                  </div>
                  <div className="form-group">
                    <label>
                      PI (10min/1min ratio)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 3.5" />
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
                      Tested By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                  <div className="form-group">
                    <label>
                      Remarks
                    </label>
                    <textarea placeholder="Any observations..."></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save IR Test
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['mc'] ?? 0) === 3 ? ' active' : ''}`} id="mc-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Motor
                      </th>
                      <th>
                        DE Bearing
                      </th>
                      <th>
                        NDE Bearing
                      </th>
                      <th>
                        Overall
                      </th>
                      <th>
                        Limit
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        M/E LO Pump #1
                      </td>
                      <td>
                        2.1 mm/s
                      </td>
                      <td>
                        1.8 mm/s
                      </td>
                      <td>
                        2.1 mm/s
                      </td>
                      <td>
                        4.5
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        ER Vent Fan #1
                      </td>
                      <td>
                        3.2 mm/s
                      </td>
                      <td>
                        2.9 mm/s
                      </td>
                      <td>
                        3.2 mm/s
                      </td>
                      <td>
                        4.5
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        FW Pump
                      </td>
                      <td>
                        1.5 mm/s
                      </td>
                      <td>
                        1.3 mm/s
                      </td>
                      <td>
                        1.5 mm/s
                      </td>
                      <td>
                        4.5
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Steering Motor #1
                      </td>
                      <td>
                        1.8 mm/s
                      </td>
                      <td>
                        1.6 mm/s
                      </td>
                      <td>
                        1.8 mm/s
                      </td>
                      <td>
                        4.5
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Record Vibration Measurement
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
                      Motor / Equipment
                    </label>
                    <input type="text" placeholder="e.g., M/E LO Pump #1" />
                  </div>
                  <div className="form-group">
                    <label>
                      DE Bearing (mm/s)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 2.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      NDE Bearing (mm/s)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 1.8" />
                  </div>
                  <div className="form-group">
                    <label>
                      Overall (mm/s)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 2.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      Limit (mm/s)
                    </label>
                    <input type="number" step="0.1" value="4.5" />
                  </div>
                  <div className="form-group">
                    <label>
                      Status
                    </label>
                    <select>
                      <option>
                        OK
                      </option>
                      <option>
                        Warning
                      </option>
                      <option>
                        Alarm
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Measured By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Vibration Data
                  </button>
                </div>
              </div>
            </div>
    </>
  );
};

export default MotorsScreen;
