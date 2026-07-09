import React from 'react';

const MainSwitchboardScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-table-cells" style={{ color: 'var(--brand)' }}></i>
                  Main Switchboard
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['ms'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ms', 0)}>
                  Breaker Status
                </button>
                <button type="button" className={`tb${(activeTabs['ms'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ms', 1)}>
                  Protection Settings
                </button>
                <button type="button" className={`tb${(activeTabs['ms'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ms', 2)}>
                  Thermographic Survey
                </button>
                <button type="button" className={`tb${(activeTabs['ms'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ms', 3)}>
                  Maintenance Log
                </button>
              </div>
              <div className={`tp${(activeTabs['ms'] ?? 0) === 0 ? ' active' : ''}`} id="ms-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Breaker
                      </th>
                      <th>
                        Feeder
                      </th>
                      <th>
                        Rating (A)
                      </th>
                      <th>
                        Current (A)
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Trip Settings
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        ACB-01
                      </td>
                      <td>
                        DG #1 Output
                      </td>
                      <td>
                        2000
                      </td>
                      <td>
                        815
                      </td>
                      <td>
                        <span className="status status-">
                          Closed
                        </span>
                      </td>
                      <td>
                        O/C: 2000A, S/C: 8000A
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ACB-02
                      </td>
                      <td>
                        DG #2 Output
                      </td>
                      <td>
                        2000
                      </td>
                      <td>
                        810
                      </td>
                      <td>
                        <span className="status status-">
                          Closed
                        </span>
                      </td>
                      <td>
                        O/C: 2000A, S/C: 8000A
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ACB-03
                      </td>
                      <td>
                        DG #3 Output
                      </td>
                      <td>
                        2000
                      </td>
                      <td>
                        808
                      </td>
                      <td>
                        <span className="status status-">
                          Closed
                        </span>
                      </td>
                      <td>
                        O/C: 2000A, S/C: 8000A
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ACB-04
                      </td>
                      <td>
                        DG #4 Output
                      </td>
                      <td>
                        2000
                      </td>
                      <td>
                        â€”
                      </td>
                      <td>
                        <span className="status status-info">
                          Open
                        </span>
                      </td>
                      <td>
                        O/C: 2000A, S/C: 8000A
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ACB-05
                      </td>
                      <td>
                        Bus Tie
                      </td>
                      <td>
                        3000
                      </td>
                      <td>
                        â€”
                      </td>
                      <td>
                        <span className="status status-info">
                          Open
                        </span>
                      </td>
                      <td>
                        O/C: 3000A, S/C: 12000A
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MCCB-10
                      </td>
                      <td>
                        Bow Thruster
                      </td>
                      <td>
                        800
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-info">
                          Open
                        </span>
                      </td>
                      <td>
                        O/C: 800A
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MCCB-11
                      </td>
                      <td>
                        ER Vent Fans
                      </td>
                      <td>
                        400
                      </td>
                      <td>
                        285
                      </td>
                      <td>
                        <span className="status status-">
                          Closed
                        </span>
                      </td>
                      <td>
                        O/C: 400A
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MCCB-12
                      </td>
                      <td>
                        Fire Pump
                      </td>
                      <td>
                        200
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-info">
                          Open
                        </span>
                      </td>
                      <td>
                        O/C: 200A
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['ms'] ?? 0) === 1 ? ' active' : ''}`} id="ms-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Protection
                      </th>
                      <th>
                        Setting
                      </th>
                      <th>
                        Delay
                      </th>
                      <th>
                        Last Tested
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Overcurrent (O/C)
                      </td>
                      <td>
                        110% rated
                      </td>
                      <td>
                        10s inverse
                      </td>
                      <td>
                        1 May 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Short Circuit (S/C)
                      </td>
                      <td>
                        4x rated
                      </td>
                      <td>
                        Instantaneous
                      </td>
                      <td>
                        1 May 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Earth Fault
                      </td>
                      <td>
                        5A / 0.5s
                      </td>
                      <td>
                        0.5s
                      </td>
                      <td>
                        1 May 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Under Voltage
                      </td>
                      <td>
                        85% nominal
                      </td>
                      <td>
                        3s
                      </td>
                      <td>
                        1 May 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Reverse Power
                      </td>
                      <td>
                        -10% rated
                      </td>
                      <td>
                        5s
                      </td>
                      <td>
                        1 May 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Preferential Trip
                      </td>
                      <td>
                        90% total
                      </td>
                      <td>
                        2s
                      </td>
                      <td>
                        1 May 2024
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
              <div className={`tp${(activeTabs['ms'] ?? 0) === 2 ? ' active' : ''}`} id="ms-2">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-camera-retro"></i>
                  <strong>
                    Thermographic Survey:
                  </strong>
                  Conduct every 6 months per SMS. Last survey: 15 Mar 2024. Next due: 15 Sep 2024.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Location
                      </th>
                      <th>
                        Component
                      </th>
                      <th>
                        Temp (Â°C)
                      </th>
                      <th>
                        Max Allowed
                      </th>
                      <th>
                        Finding
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        MSB Panel A
                      </td>
                      <td>
                        ACB-01 busbar connection
                      </td>
                      <td>
                        42
                      </td>
                      <td>
                        70
                      </td>
                      <td>
                        <span className="status status-good">
                          Normal
                        </span>
                      </td>
                      <td>
                        â€”
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MSB Panel A
                      </td>
                      <td>
                        ACB-02 busbar connection
                      </td>
                      <td>
                        45
                      </td>
                      <td>
                        70
                      </td>
                      <td>
                        <span className="status status-good">
                          Normal
                        </span>
                      </td>
                      <td>
                        â€”
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MSB Panel B
                      </td>
                      <td>
                        Bus tie connection
                      </td>
                      <td>
                        38
                      </td>
                      <td>
                        70
                      </td>
                      <td>
                        <span className="status status-good">
                          Normal
                        </span>
                      </td>
                      <td>
                        â€”
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MSB Panel C
                      </td>
                      <td>
                        MCCB-11 terminal
                      </td>
                      <td>
                        58
                      </td>
                      <td>
                        70
                      </td>
                      <td>
                        <span className="status status-warning">
                          Elevated
                        </span>
                      </td>
                      <td>
                        Re-torque terminals
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Record Survey Finding
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Survey Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Location / Panel
                    </label>
                    <select>
                      <option>
                        MSB Panel A
                      </option>
                      <option>
                        MSB Panel B
                      </option>
                      <option>
                        MSB Panel C
                      </option>
                      <option>
                        MSB Panel D
                      </option>
                      <option>
                        ESB Panel
                      </option>
                      <option>
                        Motor Starter Panel
                      </option>
                      <option>
                        Distribution Board
                      </option>
                      <option>
                        Other
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Component
                    </label>
                    <input type="text" placeholder="e.g., ACB-01 busbar connection" />
                  </div>
                  <div className="form-group">
                    <label>
                      Temperature (&deg;C)
                    </label>
                    <input type="number" placeholder="e.g., 42" />
                  </div>
                  <div className="form-group">
                    <label>
                      Max Allowed (&deg;C)
                    </label>
                    <input type="number" value="70" />
                  </div>
                  <div className="form-group">
                    <label>
                      Finding
                    </label>
                    <select>
                      <option>
                        Normal
                      </option>
                      <option>
                        Elevated
                      </option>
                      <option>
                        Hot Spot
                      </option>
                      <option>
                        Critical
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Action Required
                    </label>
                    <textarea placeholder="e.g., Re-torque terminals, schedule repair..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Surveyed By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Finding
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['ms'] ?? 0) === 3 ? ' active' : ''}`} id="ms-3">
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
                        Components
                      </th>
                      <th>
                        By
                      </th>
                      <th>
                        Next Due
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        15 Mar 2024
                      </td>
                      <td>
                        Thermographic survey â€” all panels
                      </td>
                      <td>
                        Full MSB
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        15 Sep 2024
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 May 2024
                      </td>
                      <td>
                        Protection relay testing
                      </td>
                      <td>
                        All relays
                      </td>
                      <td>
                        Shore tech + ETO
                      </td>
                      <td>
                        1 May 2025
                      </td>
                    </tr>
                    <tr>
                      <td>
                        20 Feb 2024
                      </td>
                      <td>
                        ACB maintenance â€” racking, contacts, arc chutes
                      </td>
                      <td>
                        ACB-01 to 05
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        20 Feb 2025
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jan 2024
                      </td>
                      <td>
                        Busbar insulation test & tightening
                      </td>
                      <td>
                        All busbars
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        10 Jan 2025
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Log Switchboard Maintenance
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
                    <textarea placeholder="Describe maintenance work performed..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Components
                    </label>
                    <input type="text" placeholder="e.g., ACB-01 to 05" />
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        Routine Maintenance
                      </option>
                      <option>
                        Protection Testing
                      </option>
                      <option>
                        Thermographic Survey
                      </option>
                      <option>
                        Breaker Overhaul
                      </option>
                      <option>
                        Busbar Maintenance
                      </option>
                      <option>
                        Emergency Repair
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

export default MainSwitchboardScreen;
