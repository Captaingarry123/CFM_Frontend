import React from 'react';

const WorkOrdersScreen = ({ portalHandlers }) => {
  const { activeTabs, onOpenModal } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-clipboard-list" style={{ color: 'var(--brand)' }}></i>
                    Work Orders / Job Cards
                  </h3>
                  <div className="ca">
                    <button type="button" className="btn btn-primary" onClick={() => onOpenModal('modal-new-work-order')}>
                      <i className="fa-solid fa-plus"></i>
                      New Work Order
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['wo'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                    Active Work Orders
                  </button>
                  <button type="button" className={`tb${(activeTabs['wo'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                    Completed
                  </button>
                  <button type="button" className={`tb${(activeTabs['wo'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                    Templates
                  </button>
                </div>
                <div className={`tp${(activeTabs['wo'] ?? 0) === 0 ? ' active' : ''}`} id="wo-0">
                  <div className="kpi-grid">
                    <div className="kpi-card red">
                      <h4>
                        Critical
                      </h4>
                      <div className="value">
                        3
                      </div>
                      <div className="sub">
                        Immediate action
                      </div>
                    </div>
                    <div className="kpi-card amber">
                      <h4>
                        High Priority
                      </h4>
                      <div className="value">
                        5
                      </div>
                      <div className="sub">
                        Within 48 hours
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Normal
                      </h4>
                      <div className="value">
                        8
                      </div>
                      <div className="sub">
                        Scheduled
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Low
                      </h4>
                      <div className="value">
                        2
                      </div>
                      <div className="sub">
                        When convenient
                      </div>
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          WO #
                        </th>
                        <th>
                          Description
                        </th>
                        <th>
                          Component
                        </th>
                        <th>
                          Priority
                        </th>
                        <th>
                          Assigned
                        </th>
                        <th>
                          Due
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
                          WO-2401
                        </td>
                        <td>
                          M/E FO pump overhaul (Stbd)
                        </td>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          <span className="status status-critical">
                            Critical
                          </span>
                        </td>
                        <td>
                          2/E + 3/E
                        </td>
                        <td>
                          Today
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
                          WO-2402
                        </td>
                        <td>
                          A/E #2 injector replacement
                        </td>
                        <td>
                          Aux Engine
                        </td>
                        <td>
                          <span className="status status-critical">
                            Critical
                          </span>
                        </td>
                        <td>
                          4/E
                        </td>
                        <td>
                          12 Jun
                        </td>
                        <td>
                          <span className="status status-pending">
                            Pending
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Start
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          WO-2403
                        </td>
                        <td>
                          Cyl #3 exhaust valve inspection
                        </td>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          <span className="status status-critical">
                            Critical
                          </span>
                        </td>
                        <td>
                          2/E
                        </td>
                        <td>
                          12 Jun
                        </td>
                        <td>
                          <span className="status status-pending">
                            Pending
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Start
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          WO-2404
                        </td>
                        <td>
                          Boiler safety valve test
                        </td>
                        <td>
                          Boiler
                        </td>
                        <td>
                          <span className="status status-warning">
                            High
                          </span>
                        </td>
                        <td>
                          3/E
                        </td>
                        <td>
                          13 Jun
                        </td>
                        <td>
                          <span className="status status-pending">
                            Pending
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Start
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          WO-2405
                        </td>
                        <td>
                          Bilge pump #2 overhaul
                        </td>
                        <td>
                          Bilge System
                        </td>
                        <td>
                          <span className="status status-warning">
                            High
                          </span>
                        </td>
                        <td>
                          Motorman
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
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(activeTabs['wo'] ?? 0) === 1 ? ' active' : ''}`} id="wo-1">
                  <div className="form-grid" style={{ marginBottom: '12px' }}>
                    <div className="form-group">
                      <label>
                        Period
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
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Component
                      </label>
                      <select>
                        <option>
                          All
                        </option>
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
                      </select>
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          WO #
                        </th>
                        <th>
                          Description
                        </th>
                        <th>
                          Component
                        </th>
                        <th>
                          Completed
                        </th>
                        <th>
                          Hours
                        </th>
                        <th>
                          By
                        </th>
                        <th>
                          Report
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          WO-2398
                        </td>
                        <td>
                          M/E Cyl #2 piston overhaul
                        </td>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          10 Jun
                        </td>
                        <td>
                          16
                        </td>
                        <td>
                          2/E + 3/E
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          WO-2395
                        </td>
                        <td>
                          A/E #3 top-end overhaul
                        </td>
                        <td>
                          Aux Engine
                        </td>
                        <td>
                          8 Jun
                        </td>
                        <td>
                          12
                        </td>
                        <td>
                          4/E
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            View
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          WO-2392
                        </td>
                        <td>
                          FO purifier seal replacement
                        </td>
                        <td>
                          Purifier
                        </td>
                        <td>
                          6 Jun
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          Motorman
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
                <div className={`tp${(activeTabs['wo'] ?? 0) === 2 ? ' active' : ''}`} id="wo-2">
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Template
                        </th>
                        <th>
                          Component
                        </th>
                        <th>
                          Est. Hours
                        </th>
                        <th>
                          Parts List
                        </th>
                        <th>
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Piston & Liner Overhaul
                        </td>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          16
                        </td>
                        <td>
                          Ring set, O-rings, gaskets
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Use Template
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Injector Overhaul
                        </td>
                        <td>
                          ME / AE
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          Nozzle, spring, O-rings
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Use Template
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Purifier Bowl Inspection
                        </td>
                        <td>
                          Purifiers
                        </td>
                        <td>
                          6
                        </td>
                        <td>
                          Seal kit, bowl ring
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Use Template
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Safety Valve Test
                        </td>
                        <td>
                          Boiler
                        </td>
                        <td>
                          2
                        </td>
                        <td>
                          Gaskets (if needed)
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Use Template
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Pump Overhaul (General)
                        </td>
                        <td>
                          Pumps
                        </td>
                        <td>
                          8
                        </td>
                        <td>
                          Mechanical seal, bearings
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Use Template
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

export default WorkOrdersScreen;
