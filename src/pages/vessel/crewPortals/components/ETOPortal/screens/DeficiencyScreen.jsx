import React from 'react';

const DeficiencyScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-clipboard-question" style={{ color: 'var(--am)' }}></i>
                  Deficiency Tracking
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('df', 0)}>
                  Open Deficiencies
                </button>
                <button type="button" className={`tb${(activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('df', 1)}>
                  Rectification Plan
                </button>
                <button type="button" className={`tb${(activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('df', 2)}>
                  Closed
                </button>
                <button type="button" className={`tb${(activeTabs['df'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('df', 3)}>
                  Report New
                </button>
              </div>
              <div className={`tp${(activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} id="df-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Def #
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Source
                      </th>
                      <th>
                        Priority
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        DEF-EL-015
                      </td>
                      <td>
                        ER Vent Fan Motor #2
                      </td>
                      <td>
                        Low insulation resistance (0.8MÎ©)
                      </td>
                      <td>
                        Routine IR Test
                      </td>
                      <td>
                        <span className="status status-danger">
                          Urgent
                        </span>
                      </td>
                      <td>
                        <span className="status status-warning">
                          In Progress
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Update
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DEF-EL-014
                      </td>
                      <td>
                        X-band Radar
                      </td>
                      <td>
                        Magnetron output degraded â€” calibration overdue
                      </td>
                      <td>
                        Performance Check
                      </td>
                      <td>
                        <span className="status status-danger">
                          Urgent
                        </span>
                      </td>
                      <td>
                        <span className="status status-warning">
                          Awaiting Parts
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Update
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DEF-EL-013
                      </td>
                      <td>
                        UPS-05 (Server Room)
                      </td>
                      <td>
                        Battery Bank B capacity 72%
                      </td>
                      <td>
                        Capacity Test
                      </td>
                      <td>
                        <span className="status status-warning">
                          High
                        </span>
                      </td>
                      <td>
                        <span className="status status-info">
                          Planned
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Update
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DEF-EL-012
                      </td>
                      <td>
                        MSB MCCB-11
                      </td>
                      <td>
                        Elevated temperature at terminal (58Â°C)
                      </td>
                      <td>
                        Thermo Survey
                      </td>
                      <td>
                        <span className="status status-info">
                          Normal
                        </span>
                      </td>
                      <td>
                        <span className="status status-info">
                          Planned
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Update
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} id="df-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Def #
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Planned Action
                      </th>
                      <th>
                        Parts Needed
                      </th>
                      <th>
                        Target Date
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        DEF-EL-015
                      </td>
                      <td>
                        ER Vent Fan Motor #2
                      </td>
                      <td>
                        Assess winding â†’ rewind or replace motor
                      </td>
                      <td>
                        Spare motor ordered (REQ-EL-091)
                      </td>
                      <td>
                        16 Jun
                      </td>
                      <td>
                        <span className="status status-warning">
                          Assessing
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DEF-EL-014
                      </td>
                      <td>
                        X-band Radar
                      </td>
                      <td>
                        Replace magnetron + full calibration
                      </td>
                      <td>
                        Magnetron (REQ-EL-089) â€” ETA Busan
                      </td>
                      <td>
                        18 Jun
                      </td>
                      <td>
                        <span className="status status-warning">
                          Parts in transit
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DEF-EL-013
                      </td>
                      <td>
                        UPS-05
                      </td>
                      <td>
                        Replace Battery Bank B
                      </td>
                      <td>
                        Batteries (REQ-EL-090) â€” under review
                      </td>
                      <td>
                        Next Port
                      </td>
                      <td>
                        <span className="status status-info">
                          Ordered
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DEF-EL-012
                      </td>
                      <td>
                        MSB MCCB-11
                      </td>
                      <td>
                        Re-torque terminals, re-survey
                      </td>
                      <td>
                        None â€” tools onboard
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        <span className="status status-warning">
                          Today
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} id="df-2">
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Period
                    </label>
                    <select>
                      <option>
                        Last 6 Months
                      </option>
                      <option>
                        This Year
                      </option>
                      <option>
                        All
                      </option>
                    </select>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Def #
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Opened
                      </th>
                      <th>
                        Closed
                      </th>
                      <th>
                        Resolution
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        DEF-EL-011
                      </td>
                      <td>
                        DG2 AVR
                      </td>
                      <td>
                        AVR capacitor failure causing voltage instability
                      </td>
                      <td>
                        15 Feb
                      </td>
                      <td>
                        16 Feb
                      </td>
                      <td>
                        AVR replaced, tested OK
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DEF-EL-010
                      </td>
                      <td>
                        Navigation Light â€” Masthead Fwd
                      </td>
                      <td>
                        LED unit intermittent
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        LED unit replaced
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DEF-EL-009
                      </td>
                      <td>
                        Fire Detection Loop 3
                      </td>
                      <td>
                        Detector head contaminated â€” false alarms
                      </td>
                      <td>
                        1 May
                      </td>
                      <td>
                        3 May
                      </td>
                      <td>
                        Detector cleaned and tested
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['df'] ?? 0) === 3 ? ' active' : ''}`} id="df-3">
                <h4 style={{ marginBottom: '12px' }}>
                  Report New Deficiency
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Equipment
                    </label>
                    <input type="text" placeholder="e.g., UPS-03" />
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        Electrical
                      </option>
                      <option>
                        Electronics
                      </option>
                      <option>
                        Navigation
                      </option>
                      <option>
                        Communication
                      </option>
                      <option>
                        Automation
                      </option>
                      <option>
                        IT
                      </option>
                      <option>
                        Safety Systems
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Description
                    </label>
                    <textarea placeholder="Describe the deficiency..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Found During
                    </label>
                    <select>
                      <option>
                        Routine Inspection
                      </option>
                      <option>
                        Testing
                      </option>
                      <option>
                        Operation
                      </option>
                      <option>
                        PMS Job
                      </option>
                      <option>
                        PSC / Audit
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Priority
                    </label>
                    <select>
                      <option>
                        Normal
                      </option>
                      <option>
                        High
                      </option>
                      <option>
                        Urgent
                      </option>
                      <option>
                        Critical
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Proposed Action
                    </label>
                    <textarea placeholder="What needs to be done..."></textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Submit Deficiency
                  </button>
                </div>
              </div>
            </div>
    </>
  );
};

export default DeficiencyScreen;
