import React from 'react';

const PscScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-magnifying-glass" style={{ color: 'var(--bl)' }}></i>
                  PSC Readiness
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['pc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Engine Dept Checklist
                </button>
                <button type="button" className={`tb${(activeTabs['pc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Common Deficiencies
                </button>
                <button type="button" className={`tb${(activeTabs['pc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Last PSC Report
                </button>
              </div>
              <div className={`tp${(activeTabs['pc'] ?? 0) === 0 ? ' active' : ''}`} id="pc-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-shield-halved"></i>
                  Engine department PSC readiness checklist — 2/E responsibility items.
                </div>
                <h4 style={{ marginBottom: '8px' }}>
                  Engine Room Items
                </h4>
                <div className="checklist-item">
                  <input type="checkbox" checked />
                  <span>
                    Oil Record Book Part I — up to date, no gaps
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked />
                  <span>
                    Engine room log book — current entries
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked />
                  <span>
                    M/E parameters logged and within limits
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked />
                  <span>
                    Oily water separator — operational, 15 ppm alarm tested
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked />
                  <span>
                    Bilge water management — no unauthorized discharges
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked />
                  <span>
                    Emergency generator — tested, starts within 45 seconds
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked />
                  <span>
                    Steering gear — tested, emergency changeover functional
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked />
                  <span>
                    Fire pumps — all operational, tested
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked />
                  <span>
                    Fuel changeover records (if in ECA)
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked />
                  <span>
                    BDN records available (3 years)
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" checked />
                  <span>
                    MARPOL equipment operational
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    Boiler safety valve test — overdue (DEF-089)
                  </span>
                </div>
              </div>
              <div className={`tp${(activeTabs['pc'] ?? 0) === 1 ? ' active' : ''}`} id="pc-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        #
                      </th>
                      <th>
                        Common PSC Finding
                      </th>
                      <th>
                        Area
                      </th>
                      <th>
                        Our Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        1
                      </td>
                      <td>
                        Oil Record Book entries incomplete
                      </td>
                      <td>
                        Documentation
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        2
                      </td>
                      <td>
                        OWS 15 ppm alarm malfunction
                      </td>
                      <td>
                        MARPOL
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        3
                      </td>
                      <td>
                        Emergency generator fails to start
                      </td>
                      <td>
                        Emergency Equip
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        4
                      </td>
                      <td>
                        Boiler safety valve overdue test
                      </td>
                      <td>
                        Boiler
                      </td>
                      <td>
                        <span className="status status-danger">
                          Action Req
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5
                      </td>
                      <td>
                        Steering gear emergency changeover
                      </td>
                      <td>
                        Steering
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        6
                      </td>
                      <td>
                        Fire pump pressure inadequate
                      </td>
                      <td>
                        Fire Safety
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
              <div className={`tp${(activeTabs['pc'] ?? 0) === 2 ? ' active' : ''}`} id="pc-2">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      Last PSC
                    </h4>
                    <div className="value">
                      Apr 2026
                    </div>
                    <div className="sub">
                      Jebel Ali, UAE
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      Result
                    </h4>
                    <div className="value">
                      0 Deficiencies
                    </div>
                    <div className="sub">
                      Clean inspection
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Inspection
                      </th>
                      <th>
                        Port
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Deficiencies
                      </th>
                      <th>
                        Detentions
                      </th>
                      <th>
                        Report
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        PSC
                      </td>
                      <td>
                        Jebel Ali
                      </td>
                      <td>
                        Apr 2026
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PSC
                      </td>
                      <td>
                        Singapore
                      </td>
                      <td>
                        Dec 2025
                      </td>
                      <td>
                        1 (observation)
                      </td>
                      <td>
                        0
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

export default PscScreen;
