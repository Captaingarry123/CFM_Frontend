import React from 'react';

const PowerMgmtScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-chart-pie" style={{ color: 'var(--brand)' }}></i>
                  Power Management System
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('pw', 0)}>
                  Load Analysis
                </button>
                <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('pw', 1)}>
                  Generator Scheduling
                </button>
                <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('pw', 2)}>
                  Power Sharing
                </button>
                <button type="button" className={`tb${(activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('pw', 3)}>
                  Blackout Prevention
                </button>
              </div>
              <div className={`tp${(activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} id="pw-0">
                <div className="kpi-grid">
                  <div className="kpi-card purple">
                    <h4>
                      Total Available
                    </h4>
                    <div className="value">
                      2,720 kW
                    </div>
                    <div className="sub">
                      3 generators online
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Current Load
                    </h4>
                    <div className="value">
                      1,850 kW
                    </div>
                    <div className="sub">
                      68% utilization
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      Reserve
                    </h4>
                    <div className="value">
                      870 kW
                    </div>
                    <div className="sub">
                      32% headroom
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      Peak (24h)
                    </h4>
                    <div className="value">
                      2,180 kW
                    </div>
                    <div className="sub">
                      At 08:15 â€” cargo ops
                    </div>
                  </div>
                </div>
                <h4 style={{ margin: '12px 0 8px' }}>
                  Load Distribution by Consumer Group
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Consumer Group
                      </th>
                      <th>
                        Load (kW)
                      </th>
                      <th>
                        % of Total
                      </th>
                      <th>
                        Priority
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Main Engine Auxiliaries
                      </td>
                      <td>
                        420
                      </td>
                      <td>
                        22.7%
                      </td>
                      <td>
                        <span className="status status-danger">
                          Essential
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Navigation & Safety
                      </td>
                      <td>
                        85
                      </td>
                      <td>
                        4.6%
                      </td>
                      <td>
                        <span className="status status-danger">
                          Essential
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ER Ventilation & Cooling
                      </td>
                      <td>
                        310
                      </td>
                      <td>
                        16.8%
                      </td>
                      <td>
                        <span className="status status-warning">
                          Important
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Accommodation HVAC
                      </td>
                      <td>
                        280
                      </td>
                      <td>
                        15.1%
                      </td>
                      <td>
                        <span className="status status-info">
                          Non-essential
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Lighting
                      </td>
                      <td>
                        120
                      </td>
                      <td>
                        6.5%
                      </td>
                      <td>
                        <span className="status status-warning">
                          Important
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Deck Machinery
                      </td>
                      <td>
                        380
                      </td>
                      <td>
                        20.5%
                      </td>
                      <td>
                        <span className="status status-warning">
                          Important
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Galley & Laundry
                      </td>
                      <td>
                        155
                      </td>
                      <td>
                        8.4%
                      </td>
                      <td>
                        <span className="status status-info">
                          Non-essential
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Other
                      </td>
                      <td>
                        100
                      </td>
                      <td>
                        5.4%
                      </td>
                      <td>
                        <span className="status status-info">
                          Non-essential
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} id="pw-1">
                <div className="alert-box alert-purple">
                  <i className="fa-solid fa-info-circle"></i>
                  <strong>
                    Current Config:
                  </strong>
                  3-generator parallel operation. DG4 on hot standby for heavy weather / cargo operations.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Condition
                      </th>
                      <th>
                        Generators Required
                      </th>
                      <th>
                        Load Range
                      </th>
                      <th>
                        Auto Start/Stop
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Sea Passage â€” Normal
                      </td>
                      <td>
                        2 (DG1 + DG2)
                      </td>
                      <td>
                        800â€“1,400 kW
                      </td>
                      <td>
                        Auto-start DG3 at 85%
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Sea Passage â€” Heavy Weather
                      </td>
                      <td>
                        3 (DG1 + DG2 + DG3)
                      </td>
                      <td>
                        1,400â€“2,000 kW
                      </td>
                      <td>
                        Auto-start DG4 at 85%
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Port â€” Cargo Operations
                      </td>
                      <td>
                        3 (DG1 + DG2 + DG3)
                      </td>
                      <td>
                        1,600â€“2,200 kW
                      </td>
                      <td>
                        Auto-start DG4 at 85%
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Port â€” Idle
                      </td>
                      <td>
                        1 (any)
                      </td>
                      <td>
                        400â€“600 kW
                      </td>
                      <td>
                        Auto-start 2nd at 85%
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Maneuvering
                      </td>
                      <td>
                        3 (DG1 + DG2 + DG3)
                      </td>
                      <td>
                        1,800â€“2,700 kW
                      </td>
                      <td>
                        DG4 manual standby
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Update Generator Schedule
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Condition
                    </label>
                    <select>
                      <option>
                        Sea Passage â€” Normal
                      </option>
                      <option>
                        Sea Passage â€” Heavy Weather
                      </option>
                      <option>
                        Port â€” Cargo Operations
                      </option>
                      <option>
                        Port â€” Idle
                      </option>
                      <option>
                        Maneuvering
                      </option>
                      <option>
                        Custom
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Generators Required
                    </label>
                    <select>
                      <option>
                        1 (any)
                      </option>
                      <option>
                        2 (DG1 + DG2)
                      </option>
                      <option>
                        3 (DG1 + DG2 + DG3)
                      </option>
                      <option>
                        4 (All)
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Load Range (kW)
                    </label>
                    <input type="text" placeholder="e.g., 800-1400" />
                  </div>
                  <div className="form-group">
                    <label>
                      Auto Start/Stop Rule
                    </label>
                    <input type="text" placeholder="e.g., Auto-start DG3 at 85%" />
                  </div>
                  <div className="form-group">
                    <label>
                      Remarks
                    </label>
                    <textarea placeholder="Reason for schedule change..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Authorized By
                    </label>
                    <input type="text" value="ETO" />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Update Schedule
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} id="pw-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Generator
                      </th>
                      <th>
                        Active Power
                      </th>
                      <th>
                        Reactive Power
                      </th>
                      <th>
                        Power Factor
                      </th>
                      <th>
                        Sharing Error
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        DG #1
                      </td>
                      <td>
                        620 kW
                      </td>
                      <td>
                        185 kVAR
                      </td>
                      <td>
                        0.96
                      </td>
                      <td>
                        +0.8%
                      </td>
                      <td>
                        <span className="status status-good">
                          Balanced
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DG #2
                      </td>
                      <td>
                        615 kW
                      </td>
                      <td>
                        180 kVAR
                      </td>
                      <td>
                        0.96
                      </td>
                      <td>
                        -0.2%
                      </td>
                      <td>
                        <span className="status status-good">
                          Balanced
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DG #3
                      </td>
                      <td>
                        615 kW
                      </td>
                      <td>
                        182 kVAR
                      </td>
                      <td>
                        0.96
                      </td>
                      <td>
                        -0.6%
                      </td>
                      <td>
                        <span className="status status-good">
                          Balanced
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="alert-box alert-success">
                  <i className="fa-solid fa-check-circle"></i>
                  Power sharing within Â±2% tolerance. No adjustment required.
                </div>
              </div>
              <div className={`tp${(activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} id="pw-3">
                <h4 style={{ marginBottom: '10px' }}>
                  Preferential Trip Sequence
                </h4>
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-layer-group"></i>
                  <strong>
                    Trip Priority:
                  </strong>
                  When total load exceeds available capacity, non-essential consumers trip first (Stage 1), then important consumers (Stage 2). Essential consumers never trip.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Stage
                      </th>
                      <th>
                        Trip At
                      </th>
                      <th>
                        Consumers Shed
                      </th>
                      <th>
                        Load Shed (kW)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Stage 1
                      </td>
                      <td>
                        90%
                      </td>
                      <td>
                        Galley, Laundry, Accommodation HVAC
                      </td>
                      <td>
                        435
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Stage 2
                      </td>
                      <td>
                        95%
                      </td>
                      <td>
                        Non-essential lighting, Deck machinery (idle)
                      </td>
                      <td>
                        280
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Stage 3
                      </td>
                      <td>
                        100%
                      </td>
                      <td>
                        Selected ER ventilation fans
                      </td>
                      <td>
                        150
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Blackout Recovery Log
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Cause
                      </th>
                      <th>
                        Duration
                      </th>
                      <th>
                        Recovery
                      </th>
                      <th>
                        Investigation
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        15 Feb 2024
                      </td>
                      <td>
                        DG2 AVR failure â€” voltage collapse
                      </td>
                      <td>
                        4 min 20s
                      </td>
                      <td>
                        Auto â€” DG1 restart + sequential load
                      </td>
                      <td>
                        AVR replaced, tested OK
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Log Blackout Event
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Date / Time
                    </label>
                    <input type="datetime-local" />
                  </div>
                  <div className="form-group">
                    <label>
                      Cause
                    </label>
                    <input type="text" placeholder="e.g., DG2 AVR failure" />
                  </div>
                  <div className="form-group">
                    <label>
                      Duration
                    </label>
                    <input type="text" placeholder="e.g., 4 min 20s" />
                  </div>
                  <div className="form-group">
                    <label>
                      Recovery Method
                    </label>
                    <select>
                      <option>
                        Auto â€” Sequential restart
                      </option>
                      <option>
                        Manual â€” Single DG restart
                      </option>
                      <option>
                        Emergency generator takeover
                      </option>
                      <option>
                        Shore power switchover
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Investigation / Root Cause
                    </label>
                    <textarea placeholder="Describe investigation findings..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Corrective Action
                    </label>
                    <textarea placeholder="Actions taken to prevent recurrence..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Reported By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary btn-danger" style={{ background: 'var(--rd)' }}>
                    <i className="fa-solid fa-save"></i>
                    Log Blackout Event
                  </button>
                </div>
              </div>
            </div>
    </>
  );
};

export default PowerMgmtScreen;
