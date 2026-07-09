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
                          97.2%
                        </div>
                        <div className="sub">
                          Navigation department
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Jobs This Month
                        </h4>
                        <div className="value">
                          12
                        </div>
                        <div className="sub">
                          10 completed, 2 pending
                        </div>
                      </div>
                      <div className="kpi-card amber">
                        <h4>
                          Due This Week
                        </h4>
                        <div className="value">
                          3
                        </div>
                        <div className="sub">
                          2 routine, 1 safety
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
                          EPIRB battery renewal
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
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            NV-0601
                          </td>
                          <td>
                            ECDIS
                          </td>
                          <td>
                            Software update check
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <span className="status status-info">
                              Scheduled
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
                            NV-0602
                          </td>
                          <td>
                            Magnetic Compass
                          </td>
                          <td>
                            Deviation card check
                          </td>
                          <td>
                            18 Jun
                          </td>
                          <td>
                            <span className="status status-info">
                              Scheduled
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
                            NV-0603
                          </td>
                          <td>
                            EPIRB
                          </td>
                          <td>
                            Battery renewal
                          </td>
                          <td>
                            10 Jun
                          </td>
                          <td>
                            <span className="status status-danger">
                              Overdue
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
                            NV-0604
                          </td>
                          <td>
                            Lifeboat #1
                          </td>
                          <td>
                            Engine monthly test & inspection
                          </td>
                          <td>
                            16 Jun
                          </td>
                          <td>
                            <span className="status status-warning">
                              Due Soon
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
                  <div className={`tp${(activeTabs['pm'] ?? 0) === 1 ? ' active' : ''}`} id="pm-1">
                    <div className="pms-launch">
                      <i className="fa-solid fa-gears"></i>
                      <h3>
                        TechDex Planned Maintenance System
                      </h3>
                      <p>
                        Access the full PMS for detailed job planning, component history, and maintenance records for all navigation and safety equipment.
                      </p>
                      <button type="button" className="pms-launch-btn" data-action="launchPms">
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
