import React from 'react';

const PmsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-cogs" style={{ color: 'var(--brand)' }}></i>
                    TechDex PMS
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['pm'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                    PMS Dashboard
                  </button>
                  <button type="button" className={`tb${(activeTabs['pm'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                    Upcoming Jobs
                  </button>
                  <button type="button" className={`tb${(activeTabs['pm'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                    Overdue Items
                  </button>
                  <button type="button" className={`tb${(activeTabs['pm'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                    Job History
                  </button>
                </div>
                <div className={`tp${(activeTabs['pm'] ?? 0) === 0 ? ' active' : ''}`} id="pm-0">
                  <div className="kpi-grid">
                    <div className="kpi-card teal">
                      <h4>
                        Total Jobs (Monthly)
                      </h4>
                      <div className="value">
                        142
                      </div>
                      <div className="sub">
                        Planned maintenance
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Completed
                      </h4>
                      <div className="value">
                        128
                      </div>
                      <div className="sub">
                        90.1% completion
                      </div>
                    </div>
                    <div className="kpi-card amber">
                      <h4>
                        In Progress
                      </h4>
                      <div className="value">
                        11
                      </div>
                      <div className="sub">
                        On schedule
                      </div>
                    </div>
                    <div className="kpi-card red">
                      <h4>
                        Overdue
                      </h4>
                      <div className="value">
                        3
                      </div>
                      <div className="sub">
                        Action required
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '30px' }}>
                    <button type="button" className="launch-btn" data-action="launchPms">
                      <i className="fa-solid fa-external-link-alt"></i>
                      Launch TechDex PMS
                    </button>
                    <p style={{ marginTop: '12px', fontSize: '12px', color: 'var(--text2)' }}>
                      Opens standalone Planned Maintenance System
                    </p>
                  </div>
                </div>
                <div className={`tp${(activeTabs['pm'] ?? 0) === 1 ? ' active' : ''}`} id="pm-1">
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Job #
                        </th>
                        <th>
                          Component
                        </th>
                        <th>
                          Description
                        </th>
                        <th>
                          Due Date
                        </th>
                        <th>
                          Interval
                        </th>
                        <th>
                          Assigned
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          PMS-3021
                        </td>
                        <td>
                          M/E Cylinder #4
                        </td>
                        <td>
                          Piston ring inspection
                        </td>
                        <td>
                          15 Jun
                        </td>
                        <td>
                          4000 hrs
                        </td>
                        <td>
                          3/E
                        </td>
                        <td>
                          <span className="status status-scheduled">
                            Scheduled
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PMS-3022
                        </td>
                        <td>
                          A/E #1
                        </td>
                        <td>
                          Injector overhaul
                        </td>
                        <td>
                          16 Jun
                        </td>
                        <td>
                          6000 hrs
                        </td>
                        <td>
                          4/E
                        </td>
                        <td>
                          <span className="status status-scheduled">
                            Scheduled
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PMS-3023
                        </td>
                        <td>
                          FO Purifier #2
                        </td>
                        <td>
                          Bowl inspection & cleaning
                        </td>
                        <td>
                          17 Jun
                        </td>
                        <td>
                          3 months
                        </td>
                        <td>
                          Motorman
                        </td>
                        <td>
                          <span className="status status-scheduled">
                            Scheduled
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PMS-3024
                        </td>
                        <td>
                          Air Compressor #1
                        </td>
                        <td>
                          Valve overhaul
                        </td>
                        <td>
                          18 Jun
                        </td>
                        <td>
                          2500 hrs
                        </td>
                        <td>
                          3/E
                        </td>
                        <td>
                          <span className="status status-pending">
                            Pending
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PMS-3025
                        </td>
                        <td>
                          Stern Tube
                        </td>
                        <td>
                          Seal inspection
                        </td>
                        <td>
                          20 Jun
                        </td>
                        <td>
                          6 months
                        </td>
                        <td>
                          2/E
                        </td>
                        <td>
                          <span className="status status-pending">
                            Pending
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(activeTabs['pm'] ?? 0) === 2 ? ' active' : ''}`} id="pm-2">
                  <div className="alert-box alert-danger">
                    <i className="fa-solid fa-exclamation-triangle"></i>
                    3 overdue maintenance items require immediate attention
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Job #
                        </th>
                        <th>
                          Component
                        </th>
                        <th>
                          Description
                        </th>
                        <th>
                          Was Due
                        </th>
                        <th>
                          Days Overdue
                        </th>
                        <th>
                          Reason
                        </th>
                        <th>
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          PMS-2998
                        </td>
                        <td>
                          Boiler #1
                        </td>
                        <td>
                          Safety valve test
                        </td>
                        <td>
                          8 Jun
                        </td>
                        <td>
                          3
                        </td>
                        <td>
                          Spares awaited
                        </td>
                        <td>
                          <button className="btn btn-sm btn-danger">
                            Resolve
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PMS-3001
                        </td>
                        <td>
                          Bilge Pump #2
                        </td>
                        <td>
                          Overhaul
                        </td>
                        <td>
                          7 Jun
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          In progress
                        </td>
                        <td>
                          <button className="btn btn-sm btn-warning">
                            Update
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PMS-3005
                        </td>
                        <td>
                          FW Generator
                        </td>
                        <td>
                          Plate cleaning
                        </td>
                        <td>
                          5 Jun
                        </td>
                        <td>
                          6
                        </td>
                        <td>
                          Scheduled next port
                        </td>
                        <td>
                          <button className="btn btn-sm btn-danger">
                            Resolve
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(activeTabs['pm'] ?? 0) === 3 ? ' active' : ''}`} id="pm-3">
                  <div className="form-grid" style={{ marginBottom: '16px' }}>
                    <div className="form-group">
                      <label>
                        Date Range
                      </label>
                      <select>
                        <option>
                          Last 7 Days
                        </option>
                        <option>
                          Last 30 Days
                        </option>
                        <option>
                          Last 90 Days
                        </option>
                        <option>
                          Custom
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Component
                      </label>
                      <select>
                        <option>
                          All Components
                        </option>
                        <option>
                          Main Engine
                        </option>
                        <option>
                          Aux Engine
                        </option>
                        <option>
                          Purifiers
                        </option>
                        <option>
                          Compressors
                        </option>
                      </select>
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Job #
                        </th>
                        <th>
                          Component
                        </th>
                        <th>
                          Description
                        </th>
                        <th>
                          Completed
                        </th>
                        <th>
                          By
                        </th>
                        <th>
                          Running Hours
                        </th>
                        <th>
                          Report
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          PMS-2995
                        </td>
                        <td>
                          M/E Cyl #2
                        </td>
                        <td>
                          Piston overhaul
                        </td>
                        <td>
                          10 Jun
                        </td>
                        <td>
                          2/E + 3/E
                        </td>
                        <td>
                          12,800
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PMS-2990
                        </td>
                        <td>
                          A/E #3
                        </td>
                        <td>
                          Top-end overhaul
                        </td>
                        <td>
                          8 Jun
                        </td>
                        <td>
                          4/E
                        </td>
                        <td>
                          8,520
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PMS-2985
                        </td>
                        <td>
                          LO Purifier #1
                        </td>
                        <td>
                          Seal kit replacement
                        </td>
                        <td>
                          6 Jun
                        </td>
                        <td>
                          Motorman
                        </td>
                        <td>
                          N/A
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
              </div>
    </>
  );
};

export default PmsScreen;
