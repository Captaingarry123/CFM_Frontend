import React from 'react';

const DashboardScreen = () => (
  <>
<div className="kpi-grid">
                <div className="kpi-card teal">
                  <h4>
                    Running Hours (M/E)
                  </h4>
                  <div className="value">
                    12,847
                  </div>
                  <div className="sub">
                    Since last overhaul
                  </div>
                </div>
                <div className="kpi-card red">
                  <h4>
                    Open Work Orders
                  </h4>
                  <div className="value">
                    18
                  </div>
                  <div className="sub">
                    5 critical priority
                  </div>
                </div>
                <div className="kpi-card amber">
                  <h4>
                    PMS Compliance
                  </h4>
                  <div className="value">
                    94.2%
                  </div>
                  <div className="sub">
                    Target: 95%
                  </div>
                </div>
                <div className="kpi-card blue">
                  <h4>
                    Fuel ROB (MT)
                  </h4>
                  <div className="value">
                    485.6
                  </div>
                  <div className="sub">
                    HFO + MDO combined
                  </div>
                </div>
                <div className="kpi-card green">
                  <h4>
                    Engine Crew
                  </h4>
                  <div className="value">
                    12
                  </div>
                  <div className="sub">
                    All certified
                  </div>
                </div>
                <div className="kpi-card amber">
                  <h4>
                    Next Survey Due
                  </h4>
                  <div className="value">
                    45 days
                  </div>
                  <div className="sub">
                    Intermediate survey
                  </div>
                </div>
                <div className="kpi-card teal">
                  <h4>
                    Lube Oil ROB (L)
                  </h4>
                  <div className="value">
                    8,420
                  </div>
                  <div className="sub">
                    ME Cyl + System
                  </div>
                </div>
                <div className="kpi-card red">
                  <h4>
                    Overdue Maintenance
                  </h4>
                  <div className="value">
                    3
                  </div>
                  <div className="sub">
                    Action required
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-list-check" style={{ color: 'var(--brand)' }}></i>
                    My Pending Actions
                  </h3>
                </div>
                <div style={{ padding: '16px 20px' }}>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Action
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
                          Complete M/E FO pump overhaul
                        </td>
                        <td>
                          Work Order
                        </td>
                        <td>
                          <span className="status status-danger">
                            Critical
                          </span>
                        </td>
                        <td>
                          Today
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Action
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Submit weekly maintenance report
                        </td>
                        <td>
                          Reporting
                        </td>
                        <td>
                          <span className="status status-warning">
                            High
                          </span>
                        </td>
                        <td>
                          Today
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Action
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Review 3/E watch handover notes
                        </td>
                        <td>
                          Crew
                        </td>
                        <td>
                          <span className="status status-info">
                            Medium
                          </span>
                        </td>
                        <td>
                          Tomorrow
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Action
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Approve spare parts requisition #R-2847
                        </td>
                        <td>
                          Procurement
                        </td>
                        <td>
                          <span className="status status-warning">
                            High
                          </span>
                        </td>
                        <td>
                          Tomorrow
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Action
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Update condition monitoring log - A/E #2
                        </td>
                        <td>
                          Monitoring
                        </td>
                        <td>
                          <span className="status status-info">
                            Medium
                          </span>
                        </td>
                        <td>
                          13 Jun
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Action
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          PTW renewal - hot work engine room
                        </td>
                        <td>
                          Safety
                        </td>
                        <td>
                          <span className="status status-warning">
                            High
                          </span>
                        </td>
                        <td>
                          14 Jun
                        </td>
                        <td>
                          <button className="btn btn-sm btn-primary">
                            Action
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-bell" style={{ color: 'var(--am)' }}></i>
                    Recent Alerts
                  </h3>
                </div>
                <div style={{ padding: '16px 20px' }}>
                  <div className="alert-box alert-danger">
                    <i className="fa-solid fa-circle-info"></i>
                    M/E Cyl #3 exhaust temp deviation +25°C above mean — investigate immediately
                  </div>
                  <div className="alert-box alert-warning">
                    <i className="fa-solid fa-circle-info"></i>
                    A/E #2 lube oil pressure trending low — schedule filter change
                  </div>
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-circle-info"></i>
                    Purifier #1 maintenance due in 48 hours per PMS schedule
                  </div>
                  <div className="alert-box alert-success">
                    <i className="fa-solid fa-circle-info"></i>
                    Stern tube seal inspection completed — all parameters normal
                  </div>
                </div>
              </div>
  </>
);

export default DashboardScreen;
