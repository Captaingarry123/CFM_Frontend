import React from 'react';

const WorkOrdersScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-clipboard-list" style={{ color: 'var(--brand)' }}></i>
                    Work Orders / Job Cards
                  </h3>
                  <div className="ca">
                    <button className="btn btn-primary">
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
                    Create New
                  </button>
                  <button type="button" className={`tb${(activeTabs['wo'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                    Completed
                  </button>
                  <button type="button" className={`tb${(activeTabs['wo'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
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
                  <h4 style={{ marginBottom: '12px' }}>
                    Create New Work Order
                  </h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Work Order Title
                      </label>
                      <input type="text" placeholder="Brief description of work" />
                    </div>
                    <div className="form-group">
                      <label>
                        Component / Equipment
                      </label>
                      <select>
                        <option>
                          Select...
                        </option>
                        <option>
                          Main Engine
                        </option>
                        <option>
                          Aux Engine #1
                        </option>
                        <option>
                          Aux Engine #2
                        </option>
                        <option>
                          Aux Engine #3
                        </option>
                        <option>
                          Boiler
                        </option>
                        <option>
                          Purifier
                        </option>
                        <option>
                          Compressor
                        </option>
                        <option>
                          Steering Gear
                        </option>
                        <option>
                          Refrigeration
                        </option>
                        <option>
                          Pumps
                        </option>
                        <option>
                          Electrical
                        </option>
                        <option>
                          Other
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Priority
                      </label>
                      <select>
                        <option>
                          Critical
                        </option>
                        <option>
                          High
                        </option>
                        <option>
                          Normal
                        </option>
                        <option>
                          Low
                        </option>
                      </select>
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
                        <option>
                          Oiler
                        </option>
                        <option>
                          Wiper
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Due Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="form-group">
                      <label>
                        Estimated Hours
                      </label>
                      <input type="number" placeholder="0" />
                    </div>
                    <div className="form-group full">
                      <label>
                        Detailed Description
                      </label>
                      <textarea placeholder="Describe the work to be performed, tools required, safety precautions..."></textarea>
                    </div>
                    <div className="form-group full">
                      <label>
                        Spare Parts Required
                      </label>
                      <textarea placeholder="List required spare parts and quantities..."></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        PTW Required?
                      </label>
                      <select>
                        <option>
                          No
                        </option>
                        <option>
                          Yes — Hot Work
                        </option>
                        <option>
                          Yes — Enclosed Space
                        </option>
                        <option>
                          Yes — Working Aloft
                        </option>
                        <option>
                          Yes — Electrical
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Risk Assessment
                      </label>
                      <select>
                        <option>
                          Standard RA exists
                        </option>
                        <option>
                          New RA required
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      <i className="fa-solid fa-plus"></i>
                      Create Work Order
                    </button>
                    <button className="btn btn-outline">
                      Save Draft
                    </button>
                  </div>
                </div>
                <div className={`tp${(activeTabs['wo'] ?? 0) === 2 ? ' active' : ''}`} id="wo-2">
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
                <div className={`tp${(activeTabs['wo'] ?? 0) === 3 ? ' active' : ''}`} id="wo-3">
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
