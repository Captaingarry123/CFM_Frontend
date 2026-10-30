import React from 'react';

const DashboardScreen = ({ portalHandlers }) => {
  const { onOpenModal } = portalHandlers;

  return (
  <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Dashboard — 3/O Safety Overview
                    </h3>
                    <div className="ca">
                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => onOpenModal('m-emergency')}
                      >
                        <i className="fa-solid fa-exclamation-triangle"></i>
                        Emergency
                      </button>
                    </div>
                  </div>
                  <div style={{ padding: '20px 22px' }}>
                    <div className="kpi-grid">
                      <div className="kpi-card red">
                        <h4>
                          Safety Drills
                        </h4>
                        <div className="value">
                          3
                        </div>
                        <div className="sub">
                          Due this week
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          LSA Status
                        </h4>
                        <div className="value">
                          98%
                        </div>
                        <div className="sub">
                          Equipment ready
                        </div>
                      </div>
                      <div className="kpi-card amber">
                        <h4>
                          FFA Status
                        </h4>
                        <div className="value">
                          94%
                        </div>
                        <div className="sub">
                          2 items expiring
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          ISPS Level
                        </h4>
                        <div className="value">
                          1
                        </div>
                        <div className="sub">
                          Normal security
                        </div>
                      </div>
                      <div className="kpi-card purple">
                        <h4>
                          Open Permits
                        </h4>
                        <div className="value">
                          4
                        </div>
                        <div className="sub">
                          Active PTW
                        </div>
                      </div>
                      <div className="kpi-card teal">
                        <h4>
                          Risk Assessments
                        </h4>
                        <div className="value">
                          12
                        </div>
                        <div className="sub">
                          This month
                        </div>
                      </div>
                    </div>
                    <div className="alert-box alert-danger">
                      <i className="fa-solid fa-fire-extinguisher"></i>
                      <div>
                        <strong>
                          FFA Alert:
                        </strong>
                        CO2 system hydrostatic test due in 14 days. Schedule with Classification Society.
                      </div>
                    </div>
                    <div className="alert-box alert-warning">
                      <i className="fa-solid fa-burst"></i>
                      <div>
                        <strong>
                          Pyrotechnics:
                        </strong>
                        4 parachute flares expiring 15-Jul-2026. Order replacements.
                      </div>
                    </div>
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-person-running"></i>
                      <div>
                        <strong>
                          Drill Schedule:
                        </strong>
                        Abandon ship drill due 22-Jun-2026. Fire drill due 25-Jun-2026.
                      </div>
                    </div>
                    <div className="card">
                      <div className="ch">
                        <h3>
                          Pending Actions
                        </h3>
                      </div>
                      <div style={{ padding: '0' }}>
                        <table>
                          <thead>
                            <tr>
                              <th>
                                Task
                              </th>
                              <th>
                                Category
                              </th>
                              <th>
                                Priority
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
                                Abandon Ship Drill
                              </td>
                              <td>
                                <span className="status status-danger">
                                  Safety
                                </span>
                              </td>
                              <td>
                                <span className="status status-danger">
                                  High
                                </span>
                              </td>
                              <td>
                                22-Jun-2026
                              </td>
                              <td>
                                <button className="btn btn-sm btn-primary">
                                  Go
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                CO2 System Hydrostatic Test
                              </td>
                              <td>
                                <span className="status status-warning">
                                  FFA
                                </span>
                              </td>
                              <td>
                                <span className="status status-danger">
                                  High
                                </span>
                              </td>
                              <td>
                                03-Jul-2026
                              </td>
                              <td>
                                <button className="btn btn-sm btn-primary">
                                  Go
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Replace Expiring Pyrotechnics
                              </td>
                              <td>
                                <span className="status status-purple">
                                  Pyro
                                </span>
                              </td>
                              <td>
                                <span className="status status-warning">
                                  Medium
                                </span>
                              </td>
                              <td>
                                15-Jul-2026
                              </td>
                              <td>
                                <button className="btn btn-sm btn-primary">
                                  Go
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                ISPS Security Round
                              </td>
                              <td>
                                <span className="status status-info">
                                  Security
                                </span>
                              </td>
                              <td>
                                <span className="status status-info">
                                  Normal
                                </span>
                              </td>
                              <td>
                                Today
                              </td>
                              <td>
                                <button className="btn btn-sm btn-primary">
                                  Go
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Enclosed Space Entry Permit
                              </td>
                              <td>
                                <span className="status status-warning">
                                  Permit
                                </span>
                              </td>
                              <td>
                                <span className="status status-warning">
                                  Medium
                                </span>
                              </td>
                              <td>
                                20-Jun-2026
                              </td>
                              <td>
                                <button className="btn btn-sm btn-primary">
                                  Go
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                PPE Inventory Check
                              </td>
                              <td>
                                <span className="status status-good">
                                  PPE
                                </span>
                              </td>
                              <td>
                                <span className="status status-info">
                                  Normal
                                </span>
                              </td>
                              <td>
                                25-Jun-2026
                              </td>
                              <td>
                                <button className="btn btn-sm btn-primary">
                                  Go
                                </button>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
  </>
  );
};

export default DashboardScreen;
