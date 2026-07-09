import React from 'react';

const DashboardScreen = () => (
  <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-gauge-high" style={{ color: 'var(--brand)' }}></i>
                  ETO Dashboard
                </h3>
                <div className="ca">
                  <button className="btn btn-sm btn-outline">
                    <i className="fa-solid fa-sync"></i>
                    Refresh
                  </button>
                </div>
              </div>
              <div className="kpi-grid">
                <div className="kpi-card purple">
                  <h4>
                    Power Load
                  </h4>
                  <div className="value">
                    68%
                  </div>
                  <div className="sub">
                    3 generators online
                  </div>
                </div>
                <div className="kpi-card green">
                  <h4>
                    PMS Compliance
                  </h4>
                  <div className="value">
                    96.1%
                  </div>
                  <div className="sub">
                    Electrical dept
                  </div>
                </div>
                <div className="kpi-card blue">
                  <h4>
                    Active Alarms
                  </h4>
                  <div className="value">
                    2
                  </div>
                  <div className="sub">
                    1 critical, 1 warning
                  </div>
                </div>
                <div className="kpi-card amber">
                  <h4>
                    Open Work Orders
                  </h4>
                  <div className="value">
                    7
                  </div>
                  <div className="sub">
                    2 urgent priority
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
                    Navigation radar cal.
                  </div>
                </div>
                <div className="kpi-card teal">
                  <h4>
                    Network Uptime
                  </h4>
                  <div className="value">
                    99.8%
                  </div>
                  <div className="sub">
                    Last 30 days
                  </div>
                </div>
                <div className="kpi-card purple">
                  <h4>
                    GMDSS Status
                  </h4>
                  <div className="value">
                    OK
                  </div>
                  <div className="sub">
                    All stations operational
                  </div>
                </div>
                <div className="kpi-card green">
                  <h4>
                    Calibrations Due
                  </h4>
                  <div className="value">
                    3
                  </div>
                  <div className="sub">
                    Within 30 days
                  </div>
                </div>
              </div>
              <h4 className="dash-section-title dash-section-alerts">
                <i className="fa-solid fa-bell" aria-hidden />
                Active Alerts
              </h4>
              <div className="alert-box alert-danger">
                <i className="fa-solid fa-exclamation-triangle"></i>
                <strong>
                  Critical:
                </strong>
                Insulation resistance low on ER ventilation fan motor #2 (0.8 MÎ©). Investigate immediately.
              </div>
              <div className="alert-box alert-warning">
                <i className="fa-solid fa-exclamation-circle"></i>
                <strong>
                  Warning:
                </strong>
                UPS Battery Bank B â€” capacity degraded to 72%. Schedule replacement.
              </div>
              <h4 className="dash-section-title dash-section-actions">
                <i className="fa-solid fa-tasks" aria-hidden />
                Pending Actions
              </h4>
              <div className="dash-table-wrap">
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
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      Calibrate X-band radar
                    </td>
                    <td>
                      Nav Electronics
                    </td>
                    <td>
                      <span className="status status-danger">
                        Overdue
                      </span>
                    </td>
                    <td>
                      10 Jun
                    </td>
                  </tr>
                  <tr>
                    <td>
                      UPS battery test â€” bridge
                    </td>
                    <td>
                      UPS & Batteries
                    </td>
                    <td>
                      <span className="status status-warning">
                        Urgent
                      </span>
                    </td>
                    <td>
                      15 Jun
                    </td>
                  </tr>
                  <tr>
                    <td>
                      PLC software backup
                    </td>
                    <td>
                      Automation
                    </td>
                    <td>
                      <span className="status status-info">
                        Normal
                      </span>
                    </td>
                    <td>
                      18 Jun
                    </td>
                  </tr>
                  <tr>
                    <td>
                      VSAT antenna alignment check
                    </td>
                    <td>
                      Communication
                    </td>
                    <td>
                      <span className="status status-info">
                        Normal
                      </span>
                    </td>
                    <td>
                      20 Jun
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Emergency generator load test
                    </td>
                    <td>
                      Emergency SB
                    </td>
                    <td>
                      <span className="status status-warning">
                        Urgent
                      </span>
                    </td>
                    <td>
                      16 Jun
                    </td>
                  </tr>
                </tbody>
              </table>
              </div>
            </div>
  </>
);

export default DashboardScreen;
