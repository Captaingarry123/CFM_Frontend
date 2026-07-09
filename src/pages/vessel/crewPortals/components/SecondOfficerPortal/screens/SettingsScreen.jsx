import React from 'react';

const SettingsScreen = () => (
  <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-cog" style={{ color: 'var(--gy)' }}></i>
                      Settings
                    </h3>
                  </div>
                  <div style={{ padding: '20px 22px' }}>
                    <h4 style={{ margin: '0 0 12px' }}>
                      Notification Preferences
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Chart correction alerts (NTM received)
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Weather warnings and advisories
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Safety equipment expiry alerts
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Drill schedule reminders
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Medical follow-up reminders
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        PMS job due alerts
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Certificate expiry warnings (90 days)
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Shore office messages (non-urgent)
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Rest hours compliance alerts
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Crew movement notifications
                      </span>
                    </div>
                    <div className="form-actions" style={{ marginTop: '14px' }}>
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Preferences
                      </button>
                    </div>
                  </div>
                </div>
  </>
);

export default SettingsScreen;
