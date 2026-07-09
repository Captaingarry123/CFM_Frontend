import React from 'react';

const DashboardScreen = () => (
  <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gauge-high" style={{ color: 'var(--brand)' }}></i>
                    2/O Dashboard
                  </h3>
                  <div className="ca">
                    <button className="btn btn-sm btn-danger">
                      <i className="fa-solid fa-exclamation-triangle"></i>
                      Emergency
                    </button>
                    <button className="btn btn-sm btn-outline">
                      <i className="fa-solid fa-sync"></i>
                      Refresh
                    </button>
                  </div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="kpi-grid">
                    <div className="kpi-card blue">
                      <h4>
                        Current Watch
                      </h4>
                      <div className="value">
                        1200-1600
                      </div>
                      <div className="sub">
                        Bridge watch
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Charts Updated
                      </h4>
                      <div className="value">
                        98.5%
                      </div>
                      <div className="sub">
                        2 NTM corrections pending
                      </div>
                    </div>
                    <div className="kpi-card purple">
                      <h4>
                        Voyage Progress
                      </h4>
                      <div className="value">
                        67%
                      </div>
                      <div className="sub">
                        ETA: 18 Jun 14:00 LT
                      </div>
                    </div>
                    <div className="kpi-card amber">
                      <h4>
                        Medical Cases
                      </h4>
                      <div className="value">
                        1
                      </div>
                      <div className="sub">
                        Active treatment
                      </div>
                    </div>
                    <div className="kpi-card teal">
                      <h4>
                        PMS Compliance
                      </h4>
                      <div className="value">
                        97.2%
                      </div>
                      <div className="sub">
                        Navigation dept
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        LSA Status
                      </h4>
                      <div className="value">
                        OK
                      </div>
                      <div className="sub">
                        All equipment serviceable
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Crew Movement
                      </h4>
                      <div className="value">
                        2 / 1
                      </div>
                      <div className="sub">
                        Sign-on / Sign-off at Busan
                      </div>
                    </div>
                    <div className="kpi-card red">
                      <h4>
                        Overdue Tasks
                      </h4>
                      <div className="value">
                        1
                      </div>
                      <div className="sub">
                        EPIRB battery renewal
                      </div>
                    </div>
                  </div>
                  <h4 style={{ margin: '16px 0 10px' }}>
                    <i className="fa-solid fa-tasks" style={{ color: 'var(--brand)' }}></i>
                    Pending Actions
                  </h4>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Action
                        </th>
                        <th>
                          Module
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
                          Apply NTM Week 24/2024 corrections
                        </td>
                        <td>
                          Charts
                        </td>
                        <td>
                          <span className="status status-warning">
                            Urgent
                          </span>
                        </td>
                        <td>
                          15 Jun
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            <i className="fa-solid fa-arrow-right"></i>
                            Go
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          EPIRB battery renewal
                        </td>
                        <td>
                          LSA
                        </td>
                        <td>
                          <span className="status status-danger">
                            Overdue
                          </span>
                        </td>
                        <td>
                          10 Jun
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            <i className="fa-solid fa-arrow-right"></i>
                            Go
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Magnetic compass deviation check
                        </td>
                        <td>
                          Nav Equipment
                        </td>
                        <td>
                          <span className="status status-info">
                            Normal
                          </span>
                        </td>
                        <td>
                          18 Jun
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            <i className="fa-solid fa-arrow-right"></i>
                            Go
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Prepare cabin for incoming AB (Busan)
                        </td>
                        <td>
                          Crew Ops
                        </td>
                        <td>
                          <span className="status status-info">
                            Normal
                          </span>
                        </td>
                        <td>
                          18 Jun
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            <i className="fa-solid fa-arrow-right"></i>
                            Go
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Medical stores inventory — next port
                        </td>
                        <td>
                          Medical
                        </td>
                        <td>
                          <span className="status status-info">
                            Normal
                          </span>
                        </td>
                        <td>
                          18 Jun
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            <i className="fa-solid fa-arrow-right"></i>
                            Go
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Lifeboat engine monthly test
                        </td>
                        <td>
                          LSA
                        </td>
                        <td>
                          <span className="status status-warning">
                            Urgent
                          </span>
                        </td>
                        <td>
                          16 Jun
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            <i className="fa-solid fa-arrow-right"></i>
                            Go
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <h4 style={{ margin: '16px 0 10px' }}>
                    <i className="fa-solid fa-bell" style={{ color: 'var(--rd)' }}></i>
                    Active Alerts
                  </h4>
                  <div className="alert-box alert-warning">
                    <i className="fa-solid fa-exclamation-circle"></i>
                    <strong>
                      Navigation:
                    </strong>
                    NTM corrections Week 24/2024 received — 2 charts require update before arrival Busan.
                  </div>
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-info-circle"></i>
                    <strong>
                      Weather:
                    </strong>
                    Heavy weather advisory for Korean Strait — expect NE swell 2-3m from 17 Jun.
                  </div>
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-people-arrows"></i>
                    <strong>
                      Crew Change:
                    </strong>
                    2 sign-on, 1 sign-off scheduled at Busan. Cabin preparation required.
                  </div>
                </div>
              </div>
  </>
);

export default DashboardScreen;
