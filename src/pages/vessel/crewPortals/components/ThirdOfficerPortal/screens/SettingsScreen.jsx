import React from 'react';

const SettingsScreen = () => (
  <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Settings
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div style={{ padding: '20px 22px' }}>
                    <h4 style={{ marginBottom: '14px', fontSize: '14px' }}>
                      Profile
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Name
                        </label>
                        <input type="text" value="Park, Min-jun" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Rank
                        </label>
                        <input type="text" value="3rd Officer (Safety)" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Vessel
                        </label>
                        <input type="text" value="MV Pacific Voyager" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Company
                        </label>
                        <input type="text" value="Pacific Shipping Co. Ltd" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Employee ID
                        </label>
                        <input type="text" value="PSC-2024-0887" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Email
                        </label>
                        <input type="text" value="park.minjun@pacific-shipping.com" readOnly />
                      </div>
                    </div>
                    <h4 style={{ margin: '20px 0 14px', fontSize: '14px' }}>
                      Notification Preferences
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Equipment Expiry Alerts
                        </label>
                        <select>
                          <option selected>
                            30 days before
                          </option>
                          <option>
                            14 days before
                          </option>
                          <option>
                            7 days before
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Drill Schedule Reminders
                        </label>
                        <select>
                          <option selected>
                            7 days before
                          </option>
                          <option>
                            3 days before
                          </option>
                          <option>
                            1 day before
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          PTW Expiry Warning
                        </label>
                        <select>
                          <option>
                            2 hours before
                          </option>
                          <option selected>
                            1 hour before
                          </option>
                          <option>
                            30 minutes before
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Security Round Reminders
                        </label>
                        <select>
                          <option selected>
                            15 minutes before
                          </option>
                          <option>
                            30 minutes before
                          </option>
                          <option>
                            Off
                          </option>
                        </select>
                      </div>
                    </div>
                    <h4 style={{ margin: '20px 0 14px', fontSize: '14px' }}>
                      Display Settings
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Time Format
                        </label>
                        <select>
                          <option selected>
                            24-hour (UTC)
                          </option>
                          <option>
                            24-hour (Local)
                          </option>
                          <option>
                            12-hour (Local)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Date Format
                        </label>
                        <select>
                          <option selected>
                            DD-MMM-YYYY
                          </option>
                          <option>
                            YYYY-MM-DD
                          </option>
                          <option>
                            MM/DD/YYYY
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Language
                        </label>
                        <select>
                          <option selected>
                            English
                          </option>
                          <option>
                            Korean (한국어)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Theme
                        </label>
                        <select>
                          <option selected>
                            Teal (Safety)
                          </option>
                          <option>
                            Dark Mode
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Settings
                      </button>
                    </div>
                  </div>
                </div>
  </>
);

export default SettingsScreen;
