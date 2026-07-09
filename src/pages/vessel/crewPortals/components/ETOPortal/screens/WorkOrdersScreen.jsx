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
                  <button className="btn btn-sm btn-primary">
                    <i className="fa-solid fa-plus"></i>
                    New WO
                  </button>
                </div>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['wo'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('wo', 0)}>
                  Active Work Orders
                </button>
                <button type="button" className={`tb${(activeTabs['wo'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('wo', 1)}>
                  Create New
                </button>
                <button type="button" className={`tb${(activeTabs['wo'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('wo', 2)}>
                  Completed
                </button>
                <button type="button" className={`tb${(activeTabs['wo'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('wo', 3)}>
                  Templates
                </button>
              </div>
              <div className={`tp${(activeTabs['wo'] ?? 0) === 0 ? ' active' : ''}`} id="wo-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        WO #
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Task
                      </th>
                      <th>
                        Priority
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Due
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        EL-WO-041
                      </td>
                      <td>
                        ER Vent Fan Motor #2
                      </td>
                      <td>
                        Investigate low IR, rewind or replace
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
                        16 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-WO-042
                      </td>
                      <td>
                        X-band Radar
                      </td>
                      <td>
                        Magnetron replacement & calibration
                      </td>
                      <td>
                        <span className="status status-danger">
                          Urgent
                        </span>
                      </td>
                      <td>
                        <span className="status status-warning">
                          Pending Parts
                        </span>
                      </td>
                      <td>
                        18 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-WO-043
                      </td>
                      <td>
                        UPS-05 (Server Room)
                      </td>
                      <td>
                        Replace battery bank B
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
                        Next Port
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-WO-044
                      </td>
                      <td>
                        MSB MCCB-11
                      </td>
                      <td>
                        Re-torque terminals after thermo survey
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
                        20 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-WO-045
                      </td>
                      <td>
                        Emergency Generator
                      </td>
                      <td>
                        Load test & battery SG check
                      </td>
                      <td>
                        <span className="status status-warning">
                          High
                        </span>
                      </td>
                      <td>
                        <span className="status status-info">
                          Scheduled
                        </span>
                      </td>
                      <td>
                        16 Jun
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-WO-046
                      </td>
                      <td>
                        PLC â€” PMS Controller
                      </td>
                      <td>
                        Monthly software backup
                      </td>
                      <td>
                        <span className="status status-info">
                          Normal
                        </span>
                      </td>
                      <td>
                        <span className="status status-info">
                          Scheduled
                        </span>
                      </td>
                      <td>
                        1 Jul
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-WO-047
                      </td>
                      <td>
                        Boat Deck Lighting
                      </td>
                      <td>
                        Replace faulty LED panel â€” corridor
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
                        22 Jun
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
              <div className={`tp${(activeTabs['wo'] ?? 0) === 1 ? ' active' : ''}`} id="wo-1">
                <h4 style={{ marginBottom: '12px' }}>
                  Create New Work Order
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Equipment
                    </label>
                    <input type="text" placeholder="e.g., ER Vent Fan Motor #2" />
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
                        Automation
                      </option>
                      <option>
                        IT/Comms
                      </option>
                      <option>
                        Navigation
                      </option>
                      <option>
                        Safety Systems
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Task Description
                    </label>
                    <textarea placeholder="Describe the work required..."></textarea>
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
                        Emergency
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Planned Date
                    </label>
                    <input type="date" />
                  </div>
                  <div className="form-group">
                    <label>
                      Estimated Hours
                    </label>
                    <input type="number" placeholder="e.g., 4" />
                  </div>
                  <div className="form-group">
                    <label>
                      Spare Parts Required
                    </label>
                    <textarea placeholder="List parts needed..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Risk Assessment Required
                    </label>
                    <select>
                      <option>
                        No
                      </option>
                      <option>
                        Yes
                      </option>
                    </select>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Create Work Order
                  </button>
                  <button className="btn btn-outline">
                    Save as Draft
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
                        Last 30 Days
                      </option>
                      <option>
                        Last 90 Days
                      </option>
                      <option>
                        This Year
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
                        Equipment
                      </th>
                      <th>
                        Task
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
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        EL-WO-040
                      </td>
                      <td>
                        DG4
                      </td>
                      <td>
                        AVR calibration & return to service
                      </td>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-WO-039
                      </td>
                      <td>
                        Navigation Lights
                      </td>
                      <td>
                        Replace Masthead Fwd LED unit
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-WO-038
                      </td>
                      <td>
                        AMS Controller
                      </td>
                      <td>
                        Add scrubber alarm points
                      </td>
                      <td>
                        1 Apr
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        ETO + Shore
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
                        Category
                      </th>
                      <th>
                        Est. Hours
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Motor IR Testing
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ACB Maintenance
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PLC Software Backup
                      </td>
                      <td>
                        Automation
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        GMDSS Monthly Test
                      </td>
                      <td>
                        Communications
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS Battery Capacity Test
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Emergency Lighting Test
                      </td>
                      <td>
                        Electrical
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Use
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
