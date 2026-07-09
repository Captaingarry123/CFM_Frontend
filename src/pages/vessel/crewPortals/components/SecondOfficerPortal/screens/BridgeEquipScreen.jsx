import React from 'react';

const BridgeEquipScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-desktop" style={{ color: 'var(--brand)' }}></i>
                      Bridge Equipment Status
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['be'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('be', 0)}>
                      Equipment Overview
                    </button>
                    <button type="button" className={`tb${(activeTabs['be'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('be', 1)}>
                      Signal Equipment
                    </button>
                    <button type="button" className={`tb${(activeTabs['be'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('be', 2)}>
                      Communication Equipment
                    </button>
                    <button type="button" className={`tb${(activeTabs['be'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('be', 3)}>
                      Defect Log
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['be'] ?? 0) === 0 ? ' active' : ''}`} id="be-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Equipment
                          </th>
                          <th>
                            Location
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Last Checked
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Autopilot
                          </td>
                          <td>
                            Helm console
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Steering — NFU
                          </td>
                          <td>
                            Bridge wings
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Engine Telegraph
                          </td>
                          <td>
                            Helm console
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            VDR
                          </td>
                          <td>
                            Bridge
                          </td>
                          <td>
                            <span className="status status-good">
                              Recording
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            BNWAS
                          </td>
                          <td>
                            Bridge
                          </td>
                          <td>
                            <span className="status status-good">
                              Armed
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Searchlight
                          </td>
                          <td>
                            Wheelhouse top
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Anemometer
                          </td>
                          <td>
                            Foremast
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Rudder Angle Indicator
                          </td>
                          <td>
                            Helm console
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['be'] ?? 0) === 1 ? ' active' : ''}`} id="be-1">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Equipment
                          </th>
                          <th>
                            Quantity
                          </th>
                          <th>
                            Expiry
                          </th>
                          <th>
                            Location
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
                            Rocket Parachute Flares
                          </td>
                          <td>
                            12
                          </td>
                          <td>
                            Mar 2027
                          </td>
                          <td>
                            Bridge wings
                          </td>
                          <td>
                            <span className="status status-good">
                              In Date
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Hand Flares (Red)
                          </td>
                          <td>
                            6
                          </td>
                          <td>
                            Mar 2027
                          </td>
                          <td>
                            Bridge
                          </td>
                          <td>
                            <span className="status status-good">
                              In Date
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Smoke Signals
                          </td>
                          <td>
                            6
                          </td>
                          <td>
                            Mar 2027
                          </td>
                          <td>
                            Bridge
                          </td>
                          <td>
                            <span className="status status-good">
                              In Date
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Flag Set (International)
                          </td>
                          <td>
                            1 set
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            Flag locker
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Aldis Lamp
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            Bridge wings
                          </td>
                          <td>
                            <span className="status status-good">
                              Working
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['be'] ?? 0) === 2 ? ' active' : ''}`} id="be-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Equipment
                          </th>
                          <th>
                            Model
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Battery Expiry
                          </th>
                          <th>
                            Annual Test
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            VHF DSC Radio
                          </td>
                          <td>
                            Furuno FM-8900S
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            Sep 2024
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            MF/HF DSC Radio
                          </td>
                          <td>
                            Furuno FS-1575
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            Sep 2024
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Inmarsat-C #1
                          </td>
                          <td>
                            Furuno FELCOM 19
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            Sep 2024
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            EPIRB
                          </td>
                          <td>
                            McMurdo E8
                          </td>
                          <td>
                            <span className="status status-danger">
                              Battery Due
                            </span>
                          </td>
                          <td>
                            Jun 2024
                          </td>
                          <td>
                            Sep 2024
                          </td>
                          <td>
                            <button className="btn btn-sm btn-danger">
                              <i className="fa-solid fa-exclamation-triangle"></i>
                              Action
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            SART #1
                          </td>
                          <td>
                            McMurdo S4
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            Jan 2027
                          </td>
                          <td>
                            Sep 2024
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            SART #2
                          </td>
                          <td>
                            McMurdo S4
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            Jan 2027
                          </td>
                          <td>
                            Sep 2024
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['be'] ?? 0) === 3 ? ' active' : ''}`} id="be-3">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Equipment
                          </th>
                          <th>
                            Defect
                          </th>
                          <th>
                            Action
                          </th>
                          <th>
                            Status
                          </th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            EPIRB
                          </td>
                          <td>
                            Battery due for renewal
                          </td>
                          <td>
                            Ordered — expected Busan
                          </td>
                          <td>
                            <span className="status status-warning">
                              Open
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10 Jun
                          </td>
                          <td>
                            Searchlight
                          </td>
                          <td>
                            Slight flicker on startup
                          </td>
                          <td>
                            Spare bulb available
                          </td>
                          <td>
                            <span className="status status-info">
                              Planned
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Log Equipment Defect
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
                          Equipment
                        </label>
                        <input type="text" placeholder="e.g., EPIRB" />
                      </div>
                      <div className="form-group">
                        <label>
                          Defect Description
                        </label>
                        <textarea placeholder="Describe the defect observed..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Impact on Operations
                        </label>
                        <select>
                          <option>
                            None — Workaround available
                          </option>
                          <option>
                            Reduced capability
                          </option>
                          <option>
                            Equipment out of service
                          </option>
                          <option>
                            Safety critical
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Action Taken / Planned
                        </label>
                        <textarea placeholder="Immediate actions and planned repairs..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Reported By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Defect
                      </button>
                    </div>
                  </div>
                </div>
    </>
  );
};

export default BridgeEquipScreen;
