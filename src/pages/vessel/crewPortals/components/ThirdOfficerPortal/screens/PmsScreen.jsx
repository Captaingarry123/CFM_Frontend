import React from 'react';

const PmsScreen = () => (
  <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      TechDex PMS — Safety Module
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div style={{ padding: '20px 22px' }}>
                    <div className="pms-launch">
                      <i className="fa-solid fa-gears"></i>
                      <h3>
                        TechDex PMS — Safety Module
                      </h3>
                      <p>
                        Access the Planned Maintenance System for safety equipment jobs assigned to 3rd Officer
                      </p>
                      <button type="button" className="pms-launch-btn" data-action="launchPms">
                        <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden />
                        Launch TechDex PMS
                      </button>
                    </div>
                    <div className="card" style={{ marginTop: '20px' }}>
                      <div className="ch">
                        <h3>
                          My PMS Jobs Summary
                        </h3>
                      </div>
                      <div style={{ padding: '0' }}>
                        <table>
                          <thead>
                            <tr>
                              <th>
                                Job ID
                              </th>
                              <th>
                                Equipment
                              </th>
                              <th>
                                Task
                              </th>
                              <th>
                                Due Date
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
                                PMS-3O-0441
                              </td>
                              <td>
                                Lifeboat No.1
                              </td>
                              <td>
                                Monthly inspection & test
                              </td>
                              <td>
                                22-Jun-2026
                              </td>
                              <td>
                                <span className="status status-danger">
                                  Overdue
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
                                PMS-3O-0442
                              </td>
                              <td>
                                Fire Pump No.2
                              </td>
                              <td>
                                Quarterly performance test
                              </td>
                              <td>
                                25-Jun-2026
                              </td>
                              <td>
                                <span className="status status-warning">
                                  Due Soon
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
                                PMS-3O-0443
                              </td>
                              <td>
                                EPIRB
                              </td>
                              <td>
                                Monthly test & battery check
                              </td>
                              <td>
                                30-Jun-2026
                              </td>
                              <td>
                                <span className="status status-info">
                                  Scheduled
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
                                PMS-3O-0444
                              </td>
                              <td>
                                BA Set No.5
                              </td>
                              <td>
                                Annual cylinder hydrostatic test
                              </td>
                              <td>
                                05-Jul-2026
                              </td>
                              <td>
                                <span className="status status-info">
                                  Scheduled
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
                                PMS-3O-0445
                              </td>
                              <td>
                                CO2 Fixed System
                              </td>
                              <td>
                                Hydrostatic test (10-yearly)
                              </td>
                              <td>
                                03-Jul-2026
                              </td>
                              <td>
                                <span className="status status-warning">
                                  Due Soon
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
                    </div>
                  </div>
                </div>
  </>
);

export default PmsScreen;
