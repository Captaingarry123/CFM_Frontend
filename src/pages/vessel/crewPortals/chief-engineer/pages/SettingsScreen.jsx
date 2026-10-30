import React from 'react';

const SettingsScreen = () => (
  <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-gear" style={{ color: 'var(--muted)' }}></i>
                        Settings
                      </h3>
                    </div>
                    <div style={{ padding: '20px' }}>
                      <div className="section-title">
                        <i className="fa-solid fa-bell"></i>
                        Notification Preferences
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Notification Type
                            </th>
                            <th>
                              In-App
                            </th>
                            <th>
                              Email
                            </th>
                            <th>
                              SMS
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              Critical Alarms (safety, trip)
                            </td>
                            <td>
                              <input type="checkbox" checked disabled />
                            </td>
                            <td>
                              <input type="checkbox" checked disabled />
                            </td>
                            <td>
                              <input type="checkbox" checked disabled />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              PM Task Due Reminders
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Overdue Task Alerts
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Defect Status Changes
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              <input type="checkbox" />
                            </td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Shore Approval Notifications
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Requisition Updates
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              <input type="checkbox" />
                            </td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              DexCopilot Recommendations
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              <input type="checkbox" />
                            </td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Company Circulars
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <button type="button" className="tbtn tbtn-p" style={{ marginTop: '12px' }}>
                        <i className="fa-solid fa-save"></i>
                        Save Preferences
                      </button>
                    </div>
                  </div>
  </>
);

export default SettingsScreen;
