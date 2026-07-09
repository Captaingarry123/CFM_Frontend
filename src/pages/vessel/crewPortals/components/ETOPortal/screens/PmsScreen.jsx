import React from 'react';

const PmsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-gears" style={{ color: 'var(--brand)' }}></i>
                  TechDex PMS
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['pm'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('pm', 0)}>
                  PMS Dashboard
                </button>
                <button type="button" className={`tb${(activeTabs['pm'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('pm', 1)}>
                  Launch PMS
                </button>
              </div>
              <div className={`tp${(activeTabs['pm'] ?? 0) === 0 ? ' active' : ''}`} id="pm-0">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      Overall Compliance
                    </h4>
                    <div className="value">
                      96.1%
                    </div>
                    <div className="sub">
                      Electrical department
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Jobs This Month
                    </h4>
                    <div className="value">
                      18
                    </div>
                    <div className="sub">
                      14 completed, 4 pending
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      Due This Week
                    </h4>
                    <div className="value">
                      5
                    </div>
                    <div className="sub">
                      3 routine, 2 critical
                    </div>
                  </div>
                  <div className="kpi-card red">
                    <h4>
                      Overdue
                    </h4>
                    <div className="value">
                      1
                    </div>
                    <div className="sub">
                      Radar calibration
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Job Code
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Task
                      </th>
                      <th>
                        Due
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        EL-0401
                      </td>
                      <td>
                        Main Switchboard
                      </td>
                      <td>
                        Thermographic survey
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        <span className="status status-warning">
                          Due Today
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-0402
                      </td>
                      <td>
                        Emergency Generator
                      </td>
                      <td>
                        Load test & inspection
                      </td>
                      <td>
                        16 Jun
                      </td>
                      <td>
                        <span className="status status-info">
                          Scheduled
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-0403
                      </td>
                      <td>
                        Navigation Radar
                      </td>
                      <td>
                        Magnetron replacement & cal
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        <span className="status status-danger">
                          Overdue
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-0404
                      </td>
                      <td>
                        GMDSS Station
                      </td>
                      <td>
                        Monthly function test
                      </td>
                      <td>
                        18 Jun
                      </td>
                      <td>
                        <span className="status status-info">
                          Scheduled
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['pm'] ?? 0) === 1 ? ' active' : ''}`} id="pm-1">
                <div className="pms-launch">
                  <i className="fa-solid fa-gears"></i>
                  <h3>
                    TechDex Planned Maintenance System
                  </h3>
                  <p>
                    Access the full PMS for detailed job planning, component history, and maintenance records for all electrical and electronic equipment.
                  </p>
                  <button type="button" className="btn btn-primary pms-launch-btn" data-action="launchPms">
                    <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden />
                    Launch TechDex PMS
                  </button>
                </div>
              </div>
            </div>
    </>
  );
};

export default PmsScreen;
