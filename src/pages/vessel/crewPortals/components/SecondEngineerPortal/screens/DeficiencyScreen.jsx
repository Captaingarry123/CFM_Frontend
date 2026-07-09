import React from 'react';

const DeficiencyScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
            <div className="ch">
              <h3>
                <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--am)' }}></i>
                Deficiency Tracking
              </h3>
            </div>
            <div className="tabs">
              <button type="button" className={`tb${(activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                Open Deficiencies
              </button>
              <button type="button" className={`tb${(activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                Rectification Plan
              </button>
              <button type="button" className={`tb${(activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                Closed Items
              </button>
              <button type="button" className={`tb${(activeTabs['df'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                Report New
              </button>
            </div>
                <div className={`tp${(activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} id="df-0">
          <div className="kpi-grid">
            <div className="kpi-card red">
              <h4>
                Open (Engine)
              </h4>
              <div className="value">
                4
              </div>
              <div className="sub">
                2/E responsible
              </div>
            </div>
            <div className="kpi-card amber">
              <h4>
                In Progress
              </h4>
              <div className="value">
                2
              </div>
              <div className="sub">
                Rectification ongoing
              </div>
            </div>
            <div className="kpi-card blue">
              <h4>
                Awaiting Spares
              </h4>
              <div className="value">
                1
              </div>
              <div className="sub">
                ETA: 18 Jun
              </div>
            </div>
            <div className="kpi-card green">
              <h4>
                Closed (This Month)
              </h4>
              <div className="value">
                6
              </div>
              <div className="sub">
                Good progress
              </div>
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th>
                  DEF #
                </th>
                <th>
                  Description
                </th>
                <th>
                  Source
                </th>
                <th>
                  Raised
                </th>
                <th>
                  Target Close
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
                  DEF-089
                </td>
                <td>
                  Boiler safety valve test overdue
                </td>
                <td>
                  Internal Audit
                </td>
                <td>
                  8 Jun
                </td>
                <td>
                  13 Jun
                </td>
                <td>
                  <span className="status status-warning">
                    In Progress
                  </span>
                </td>
                <td>
                  <button className="btn btn-sm btn-primary">
                    Update
                  </button>
                </td>
              </tr>
              <tr>
                <td>
                  DEF-087
                </td>
                <td>
                  FW generator plate fouling
                </td>
                <td>
                  Performance
                </td>
                <td>
                  5 Jun
                </td>
                <td>
                  Next Port
                </td>
                <td>
                  <span className="status status-pending">
                    Awaiting Spares
                  </span>
                </td>
                <td>
                  <button className="btn btn-sm btn-outline">
                    View
                  </button>
                </td>
              </tr>
              <tr>
                <td>
                  DEF-085
                </td>
                <td>
                  Bilge pump #2 low discharge pressure
                </td>
                <td>
                  Watch Report
                </td>
                <td>
                  3 Jun
                </td>
                <td>
                  14 Jun
                </td>
                <td>
                  <span className="status status-warning">
                    In Progress
                  </span>
                </td>
                <td>
                  <button className="btn btn-sm btn-primary">
                    Update
                  </button>
                </td>
              </tr>
              <tr>
                <td>
                  DEF-083
                </td>
                <td>
                  ER ventilation fan vibration
                </td>
                <td>
                  Condition Mon.
                </td>
                <td>
                  1 Jun
                </td>
                <td>
                  20 Jun
                </td>
                <td>
                  <span className="status status-pending">
                    Planned
                  </span>
                </td>
                <td>
                  <button className="btn btn-sm btn-outline">
                    View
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
                    DEF #
                  </th>
                  <th>
                    Root Cause
                  </th>
                  <th>
                    Corrective Action
                  </th>
                  <th>
                    Responsible
                  </th>
                  <th>
                    Target
                  </th>
                  <th>
                    Progress
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    DEF-089
                  </td>
                  <td>
                    Schedule oversight
                  </td>
                  <td>
                    Test boiler safety valve, recalibrate if needed
                  </td>
                  <td>
                    3/E
                  </td>
                  <td>
                    13 Jun
                  </td>
                  <td>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: '70%', background: 'var(--am)' }}></div>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    DEF-085
                  </td>
                  <td>
                    Worn impeller
                  </td>
                  <td>
                    Overhaul pump, replace impeller and mechanical seal
                  </td>
                  <td>
                    Motorman
                  </td>
                  <td>
                    14 Jun
                  </td>
                  <td>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: '50%', background: 'var(--am)' }}></div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className={`tp${(activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} id="df-2">
            <table>
              <thead>
                <tr>
                  <th>
                    DEF #
                  </th>
                  <th>
                    Description
                  </th>
                  <th>
                    Source
                  </th>
                  <th>
                    Raised
                  </th>
                  <th>
                    Closed
                  </th>
                  <th>
                    By
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    DEF-082
                  </td>
                  <td>
                    LO purifier excessive sludge
                  </td>
                  <td>
                    Watch Report
                  </td>
                  <td>
                    28 May
                  </td>
                  <td>
                    6 Jun
                  </td>
                  <td>
                    Motorman
                  </td>
                </tr>
                <tr>
                  <td>
                    DEF-080
                  </td>
                  <td>
                    A/E #3 exhaust manifold gasket leak
                  </td>
                  <td>
                    Watch Report
                  </td>
                  <td>
                    25 May
                  </td>
                  <td>
                    3 Jun
                  </td>
                  <td>
                    4/E
                  </td>
                </tr>
                <tr>
                  <td>
                    DEF-078
                  </td>
                  <td>
                    Steering gear oil filter ΔP high
                  </td>
                  <td>
                    Condition Mon.
                  </td>
                  <td>
                    20 May
                  </td>
                  <td>
                    1 Jun
                  </td>
                  <td>
                    Motorman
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
                  Title
                </label>
                <input type="text" placeholder="Brief description" />
              </div>
              <div className="form-group">
                <label>
                  Source
                </label>
                <select>
                  <option>
                    Watch Report
                  </option>
                  <option>
                    Internal Audit
                  </option>
                  <option>
                    PSC Inspection
                  </option>
                  <option>
                    Class Survey
                  </option>
                  <option>
                    Condition Monitoring
                  </option>
                  <option>
                    SIRE/CDI
                  </option>
                  <option>
                    Superintendent Visit
                  </option>
                </select>
              </div>
              <div className="form-group">
                <label>
                  Severity
                </label>
                <select>
                  <option>
                    Critical
                  </option>
                  <option>
                    Major
                  </option>
                  <option>
                    Minor
                  </option>
                  <option>
                    Observation
                  </option>
                </select>
              </div>
              <div className="form-group">
                <label>
                  Component / Area
                </label>
                <select>
                  <option>
                    Main Engine
                  </option>
                  <option>
                    Aux Engine
                  </option>
                  <option>
                    Boiler
                  </option>
                  <option>
                    Purifier
                  </option>
                  <option>
                    Pump
                  </option>
                  <option>
                    Compressor
                  </option>
                  <option>
                    Electrical
                  </option>
                  <option>
                    Piping
                  </option>
                  <option>
                    Other
                  </option>
                </select>
              </div>
              <div className="form-group full">
                <label>
                  Detailed Description
                </label>
                <textarea placeholder="Describe the deficiency, when noticed, impact on operations..."></textarea>
              </div>
              <div className="form-group">
                <label>
                  Target Rectification Date
                </label>
                <input type="date" />
              </div>
              <div className="form-group">
                <label>
                  Assigned To
                </label>
                <select data-se-crew-select="assigned">
                  <option>
                    2/E
                  </option>
                  <option>
                    3/E
                  </option>
                  <option>
                    4/E
                  </option>
                  <option>
                    Motorman
                  </option>
                </select>
              </div>
            </div>
            <div className="form-actions">
              <button className="btn btn-primary">
                <i className="fa-solid fa-plus"></i>
                Submit Deficiency
              </button>
              <button className="btn btn-outline">
                Cancel
              </button>
            </div>
          </div>
            </div>
    </>
  );
};

export default DeficiencyScreen;
