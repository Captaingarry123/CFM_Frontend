import React from 'react';

const UpsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-battery-full" style={{ color: 'var(--gn)' }}></i>
                  UPS & Battery Systems
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['up'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('up', 0)}>
                  Status Overview
                </button>
                <button type="button" className={`tb${(activeTabs['up'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('up', 1)}>
                  Battery Log
                </button>
                <button type="button" className={`tb${(activeTabs['up'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('up', 2)}>
                  Capacity Tests
                </button>
                <button type="button" className={`tb${(activeTabs['up'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('up', 3)}>
                  Maintenance
                </button>
              </div>
              <div className={`tp${(activeTabs['up'] ?? 0) === 0 ? ' active' : ''}`} id="up-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        UPS Unit
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Capacity
                      </th>
                      <th>
                        Load
                      </th>
                      <th>
                        Battery
                      </th>
                      <th>
                        Runtime
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        UPS-01
                      </td>
                      <td>
                        Bridge
                      </td>
                      <td>
                        10 kVA
                      </td>
                      <td>
                        4.2 kW (42%)
                      </td>
                      <td>
                        98%
                      </td>
                      <td>
                        45 min
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS-02
                      </td>
                      <td>
                        GMDSS Station
                      </td>
                      <td>
                        5 kVA
                      </td>
                      <td>
                        1.8 kW (36%)
                      </td>
                      <td>
                        100%
                      </td>
                      <td>
                        60 min
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS-03
                      </td>
                      <td>
                        ECR
                      </td>
                      <td>
                        10 kVA
                      </td>
                      <td>
                        5.5 kW (55%)
                      </td>
                      <td>
                        95%
                      </td>
                      <td>
                        35 min
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS-04
                      </td>
                      <td>
                        Fire Detection
                      </td>
                      <td>
                        3 kVA
                      </td>
                      <td>
                        0.8 kW (27%)
                      </td>
                      <td>
                        100%
                      </td>
                      <td>
                        90 min
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS-05
                      </td>
                      <td>
                        Server Room
                      </td>
                      <td>
                        6 kVA
                      </td>
                      <td>
                        3.1 kW (52%)
                      </td>
                      <td>
                        72%
                      </td>
                      <td>
                        18 min
                      </td>
                      <td>
                        <span className="status status-warning">
                          Degraded
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="alert-box alert-warning">
                  <i className="fa-solid fa-exclamation-triangle"></i>
                  <strong>
                    UPS-05 (Server Room):
                  </strong>
                  Battery Bank B capacity degraded to 72%. Replacement recommended at next port.
                </div>
              </div>
              <div className={`tp${(activeTabs['up'] ?? 0) === 1 ? ' active' : ''}`} id="up-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        UPS
                      </th>
                      <th>
                        Voltage (V)
                      </th>
                      <th>
                        SG / %
                      </th>
                      <th>
                        Temp (Â°C)
                      </th>
                      <th>
                        Electrolyte
                      </th>
                      <th>
                        Condition
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        UPS-01
                      </td>
                      <td>
                        54.2
                      </td>
                      <td>
                        98%
                      </td>
                      <td>
                        24
                      </td>
                      <td>
                        OK
                      </td>
                      <td>
                        <span className="status status-good">
                          Good
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        UPS-02
                      </td>
                      <td>
                        27.1
                      </td>
                      <td>
                        100%
                      </td>
                      <td>
                        23
                      </td>
                      <td>
                        OK
                      </td>
                      <td>
                        <span className="status status-good">
                          Good
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        UPS-03
                      </td>
                      <td>
                        54.0
                      </td>
                      <td>
                        95%
                      </td>
                      <td>
                        25
                      </td>
                      <td>
                        OK
                      </td>
                      <td>
                        <span className="status status-good">
                          Good
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        UPS-05
                      </td>
                      <td>
                        53.5
                      </td>
                      <td>
                        72%
                      </td>
                      <td>
                        26
                      </td>
                      <td>
                        OK
                      </td>
                      <td>
                        <span className="status status-warning">
                          Degraded
                        </span>
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Record Battery Check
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
                      UPS Unit
                    </label>
                    <select>
                      <option>
                        UPS-01 (Bridge)
                      </option>
                      <option>
                        UPS-02 (GMDSS)
                      </option>
                      <option>
                        UPS-03 (ECR)
                      </option>
                      <option>
                        UPS-04 (Fire Det.)
                      </option>
                      <option>
                        UPS-05 (Server Room)
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Voltage (V)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 54.2" />
                  </div>
                  <div className="form-group">
                    <label>
                      Capacity / SG (%)
                    </label>
                    <input type="number" placeholder="e.g., 98" />
                  </div>
                  <div className="form-group">
                    <label>
                      Temperature (Â°C)
                    </label>
                    <input type="number" placeholder="e.g., 24" />
                  </div>
                  <div className="form-group">
                    <label>
                      Electrolyte Level
                    </label>
                    <select>
                      <option>
                        OK
                      </option>
                      <option>
                        Low â€” Topped Up
                      </option>
                      <option>
                        Low â€” Needs Top Up
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Condition
                    </label>
                    <select>
                      <option>
                        Good
                      </option>
                      <option>
                        Degraded
                      </option>
                      <option>
                        Replace
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Checked By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Battery Check
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['up'] ?? 0) === 2 ? ' active' : ''}`} id="up-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        UPS
                      </th>
                      <th>
                        Test Type
                      </th>
                      <th>
                        Load (kW)
                      </th>
                      <th>
                        Duration
                      </th>
                      <th>
                        Start V
                      </th>
                      <th>
                        End V
                      </th>
                      <th>
                        Capacity
                      </th>
                      <th>
                        Result
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        UPS-01
                      </td>
                      <td>
                        Full discharge
                      </td>
                      <td>
                        4.0
                      </td>
                      <td>
                        42 min
                      </td>
                      <td>
                        54.0
                      </td>
                      <td>
                        43.2
                      </td>
                      <td>
                        95%
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        UPS-05
                      </td>
                      <td>
                        Full discharge
                      </td>
                      <td>
                        3.0
                      </td>
                      <td>
                        15 min
                      </td>
                      <td>
                        53.5
                      </td>
                      <td>
                        44.0
                      </td>
                      <td>
                        72%
                      </td>
                      <td>
                        <span className="status status-danger">
                          FAIL
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Record Capacity Test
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
                      UPS Unit
                    </label>
                    <select>
                      <option>
                        UPS-01 (Bridge)
                      </option>
                      <option>
                        UPS-02 (GMDSS)
                      </option>
                      <option>
                        UPS-03 (ECR)
                      </option>
                      <option>
                        UPS-04 (Fire Det.)
                      </option>
                      <option>
                        UPS-05 (Server Room)
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Test Type
                    </label>
                    <select>
                      <option>
                        Full discharge
                      </option>
                      <option>
                        Partial discharge (50%)
                      </option>
                      <option>
                        Timed load test
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Load (kW)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 4.0" />
                  </div>
                  <div className="form-group">
                    <label>
                      Duration (min)
                    </label>
                    <input type="number" placeholder="e.g., 42" />
                  </div>
                  <div className="form-group">
                    <label>
                      Start Voltage (V)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 54.0" />
                  </div>
                  <div className="form-group">
                    <label>
                      End Voltage (V)
                    </label>
                    <input type="number" step="0.1" placeholder="e.g., 43.2" />
                  </div>
                  <div className="form-group">
                    <label>
                      Capacity (%)
                    </label>
                    <input type="number" placeholder="e.g., 95" />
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
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Capacity Test
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['up'] ?? 0) === 3 ? ' active' : ''}`} id="up-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        UPS
                      </th>
                      <th>
                        Battery Type
                      </th>
                      <th>
                        Installed
                      </th>
                      <th>
                        Expected Life
                      </th>
                      <th>
                        Next Replacement
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        UPS-01
                      </td>
                      <td>
                        VRLA 12VÃ—4
                      </td>
                      <td>
                        Jan 2023
                      </td>
                      <td>
                        5 years
                      </td>
                      <td>
                        Jan 2028
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS-02
                      </td>
                      <td>
                        VRLA 12VÃ—2
                      </td>
                      <td>
                        Mar 2023
                      </td>
                      <td>
                        5 years
                      </td>
                      <td>
                        Mar 2028
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS-03
                      </td>
                      <td>
                        VRLA 12VÃ—4
                      </td>
                      <td>
                        Jan 2023
                      </td>
                      <td>
                        5 years
                      </td>
                      <td>
                        Jan 2028
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS-04
                      </td>
                      <td>
                        VRLA 12VÃ—2
                      </td>
                      <td>
                        Jun 2023
                      </td>
                      <td>
                        5 years
                      </td>
                      <td>
                        Jun 2028
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS-05
                      </td>
                      <td>
                        VRLA 12VÃ—4
                      </td>
                      <td>
                        Sep 2021
                      </td>
                      <td>
                        5 years
                      </td>
                      <td>
                        <strong>
                          OVERDUE
                        </strong>
                      </td>
                      <td>
                        <span className="status status-danger">
                          Replace
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Log Battery Replacement / Maintenance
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
                      UPS Unit
                    </label>
                    <select>
                      <option>
                        UPS-01 (Bridge)
                      </option>
                      <option>
                        UPS-02 (GMDSS)
                      </option>
                      <option>
                        UPS-03 (ECR)
                      </option>
                      <option>
                        UPS-04 (Fire Det.)
                      </option>
                      <option>
                        UPS-05 (Server Room)
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Work Type
                    </label>
                    <select>
                      <option>
                        Battery Replacement
                      </option>
                      <option>
                        Charger Maintenance
                      </option>
                      <option>
                        Fan Replacement
                      </option>
                      <option>
                        Firmware Update
                      </option>
                      <option>
                        General Service
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Work Done
                    </label>
                    <textarea placeholder="Describe work performed..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Parts Used
                    </label>
                    <input type="text" placeholder="e.g., 4x VRLA 12V batteries" />
                  </div>
                  <div className="form-group">
                    <label>
                      Next Due
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Done By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Maintenance
                  </button>
                </div>
              </div>
            </div>
    </>
  );
};

export default UpsScreen;
