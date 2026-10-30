import React from 'react';

const AiAlertsScreen = () => (
  <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      AI Alerts
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div style={{ padding: '20px 22px' }}>
                    <div className="kpi-grid">
                      <div className="kpi-card red">
                        <h4>
                          Critical Alerts
                        </h4>
                        <div className="value">
                          1
                        </div>
                        <div className="sub">
                          Action required
                        </div>
                      </div>
                      <div className="kpi-card amber">
                        <h4>
                          Warnings
                        </h4>
                        <div className="value">
                          3
                        </div>
                        <div className="sub">
                          Review recommended
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Info
                        </h4>
                        <div className="value">
                          5
                        </div>
                        <div className="sub">
                          For awareness
                        </div>
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Alert Type
                          </th>
                          <th>
                            Message
                          </th>
                          <th>
                            Priority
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
                            19-Jun-2026
                          </td>
                          <td>
                            <span className="status status-danger">
                              Expiry
                            </span>
                          </td>
                          <td>
                            Pyrotechnics (4 parachute flares) expiring in 26 days — order replacements
                          </td>
                          <td>
                            <span className="status status-danger">
                              Critical
                            </span>
                          </td>
                          <td>
                            <span className="status status-">
                              Active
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
                            19-Jun-2026
                          </td>
                          <td>
                            <span className="status status-warning">
                              Schedule
                            </span>
                          </td>
                          <td>
                            CO2 system hydrostatic test due in 14 days — coordinate with Class
                          </td>
                          <td>
                            <span className="status status-warning">
                              High
                            </span>
                          </td>
                          <td>
                            <span className="status status-">
                              Active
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
                            18-Jun-2026
                          </td>
                          <td>
                            <span className="status status-warning">
                              Compliance
                            </span>
                          </td>
                          <td>
                            Abandon ship drill overdue — schedule within 3 days
                          </td>
                          <td>
                            <span className="status status-warning">
                              High
                            </span>
                          </td>
                          <td>
                            <span className="status status-">
                              Active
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
                            18-Jun-2026
                          </td>
                          <td>
                            <span className="status status-warning">
                              HoR
                            </span>
                          </td>
                          <td>
                            Rest hours review: AB Santos approaching 14h work on 16-Jun — monitor
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
                          </td>
                          <td>
                            <span className="status status-good">
                              Acknowledged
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
                            17-Jun-2026
                          </td>
                          <td>
                            <span className="status status-info">
                              Reminder
                            </span>
                          </td>
                          <td>
                            Security drill due within 13 days (30-Jun deadline)
                          </td>
                          <td>
                            <span className="status status-info">
                              Normal
                            </span>
                          </td>
                          <td>
                            <span className="status status-good">
                              Noted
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
                            16-Jun-2026
                          </td>
                          <td>
                            <span className="status status-info">
                              AI Insight
                            </span>
                          </td>
                          <td>
                            Drill performance trend: response times improving over last 3 months
                          </td>
                          <td>
                            <span className="status status-info">
                              Low
                            </span>
                          </td>
                          <td>
                            <span className="status status-good">
                              Read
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
  </>
);

export default AiAlertsScreen;
