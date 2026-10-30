import React from 'react';

const SettingsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-gear" style={{ color: 'var(--text2)' }}></i>
                        Settings & Preferences
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['set'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('set', 0)}>
                        Profile
                      </button>
                      <button type="button" className={`tb${(activeTabs['set'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('set', 1)}>
                        Notifications
                      </button>
                      <button type="button" className={`tb${(activeTabs['set'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('set', 2)}>
                        System
                      </button>
                      <button type="button" className={`tb${(activeTabs['set'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('set', 3)}>
                        About
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['set'] ?? 0) === 0 ? ' active' : ''}`} id="set-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Master Profile
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Name
                          </label>
                          <input type="text" value="Capt. Vikram Mehta" readOnly />
                        </div>
                        <div className="fi">
                          <label>
                            Rank
                          </label>
                          <input type="text" value="Master" readOnly />
                        </div>
                        <div className="fi">
                          <label>
                            CDC Number
                          </label>
                          <input type="text" value="MUM-45672" readOnly />
                        </div>
                        <div className="fi">
                          <label>
                            Email
                          </label>
                          <input type="email" defaultValue="v.mehta@dexcentral.net" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Vessel
                          </label>
                          <input type="text" value="MV DexCentral Pioneer" readOnly />
                        </div>
                        <div className="fi">
                          <label>
                            IMO
                          </label>
                          <input type="text" value="9876543" readOnly />
                        </div>
                        <div className="fi">
                          <label>
                            Flag
                          </label>
                          <input type="text" value="Marshall Islands" readOnly />
                        </div>
                        <div className="fi">
                          <label>
                            RBAC Role
                          </label>
                          <input type="text" value="Vessel Master" readOnly />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Language
                          </label>
                          <select defaultValue={"English"}>
                            <option>
                              English
                            </option>
                            <option>
                              Hindi
                            </option>
                            <option>
                              Japanese
                            </option>
                            <option>
                              Filipino
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Time Format
                          </label>
                          <select defaultValue={"24-Hour"}>
                            <option>
                              24-Hour
                            </option>
                            <option>
                              12-Hour
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Date Format
                          </label>
                          <select defaultValue={"DD/MM/YYYY"}>
                            <option>
                              DD/MM/YYYY
                            </option>
                            <option>
                              MM/DD/YYYY
                            </option>
                            <option>
                              YYYY-MM-DD
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Units
                          </label>
                          <select defaultValue={"Metric (MT, meters)"}>
                            <option>
                              Metric (MT, meters)
                            </option>
                            <option>
                              Imperial
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Save Profile
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['set'] ?? 0) === 1 ? ' active' : ''}`} id="set-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Notification Preferences
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Alert Type
                          </th>
                          <th>
                            On Screen
                          </th>
                          <th>
                            Email
                          </th>
                          <th>
                            Sound
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Shore Messages (High Priority)
                          </td>
                          <td>
                            <select defaultValue={"Yes"}>
                              <option>
                                Yes
                              </option>
                              <option>
                                No
                              </option>
                            </select>
                          </td>
                          <td>
                            <select defaultValue={"Yes"}>
                              <option>
                                Yes
                              </option>
                              <option>
                                No
                              </option>
                            </select>
                          </td>
                          <td>
                            <select defaultValue={"Yes"}>
                              <option>
                                Yes
                              </option>
                              <option>
                                No
                              </option>
                            </select>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Shore Messages (Normal)
                          </td>
                          <td>
                            <select defaultValue={"Yes"}>
                              <option>
                                Yes
                              </option>
                              <option>
                                No
                              </option>
                            </select>
                          </td>
                          <td>
                            <select defaultValue={"No"}>
                              <option>
                                Yes
                              </option>
                              <option>
                                No
                              </option>
                            </select>
                          </td>
                          <td>
                            <select defaultValue={"No"}>
                              <option>
                                Yes
                              </option>
                              <option>
                                No
                              </option>
                            </select>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Certificate Expiry Alerts
                          </td>
                          <td>
                            <select defaultValue={"Yes"}>
                              <option>
                                Yes
                              </option>
                              <option>
                                No
                              </option>
                            </select>
                          </td>
                          <td>
                            <select defaultValue={"Yes"}>
                              <option>
                                Yes
                              </option>
                              <option>
                                No
                              </option>
                            </select>
                          </td>
                          <td>
                            <select defaultValue={"Yes"}>
                              <option>
                                Yes
                              </option>
                              <option>
                                No
                              </option>
                            </select>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PMS Overdue
                          </td>
                          <td>
                            <select defaultValue={"Yes"}>
                              <option>
                                Yes
                              </option>
                              <option>
                                No
                              </option>
                            </select>
                          </td>
                          <td>
                            <select defaultValue={"Yes"}>
                              <option>
                                Yes
                              </option>
                              <option>
                                No
                              </option>
                            </select>
                          </td>
                          <td>
                            <select defaultValue={"No"}>
                              <option>
                                Yes
                              </option>
                              <option>
                                No
                              </option>
                            </select>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Rest Hour Warnings
                          </td>
                          <td>
                            <select defaultValue={"Yes"}>
                              <option>
                                Yes
                              </option>
                              <option>
                                No
                              </option>
                            </select>
                          </td>
                          <td>
                            <select defaultValue={"Yes"}>
                              <option>
                                Yes
                              </option>
                              <option>
                                No
                              </option>
                            </select>
                          </td>
                          <td>
                            <select defaultValue={"Yes"}>
                              <option>
                                Yes
                              </option>
                              <option>
                                No
                              </option>
                            </select>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            AI Predictions
                          </td>
                          <td>
                            <select defaultValue={"Yes"}>
                              <option>
                                Yes
                              </option>
                              <option>
                                No
                              </option>
                            </select>
                          </td>
                          <td>
                            <select defaultValue={"No"}>
                              <option>
                                Yes
                              </option>
                              <option>
                                No
                              </option>
                            </select>
                          </td>
                          <td>
                            <select defaultValue={"No"}>
                              <option>
                                Yes
                              </option>
                              <option>
                                No
                              </option>
                            </select>
                          </td>
                        </tr>
                      </tbody></table>
                      <button type="button" className="tbtn tbtn-p" style={{ marginTop: '14px' }}>
                        <i className="fa-solid fa-save"></i>
                        Save Preferences
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['set'] ?? 0) === 2 ? ' active' : ''}`} id="set-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        System Information
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <td style={{ fontWeight: '600' }}>
                            Portal Version
                          </td>
                          <td>
                            DexCentral Vessel Master Portal v3.0
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: '600' }}>
                            Database Sync
                          </td>
                          <td>
                            <span className="b gn">
                              Connected
                            </span>
                            — Last sync: Jun 3, 2026 09:30
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: '600' }}>
                            Satellite Link
                          </td>
                          <td>
                            <span className="b gn">
                              Active
                            </span>
                            — VSAT 512 Kbps
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: '600' }}>
                            Offline Mode
                          </td>
                          <td>
                            <span className="b bl">
                              Available
                            </span>
                            — Data cached locally
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: '600' }}>
                            Storage Used
                          </td>
                          <td>
                            2.4 GB of 10 GB
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: '600' }}>
                            Connected Portals
                          </td>
                          <td>
                            Superintendent (L6), DPA (L4), CO (L7), Coordinator (L9), Fleet Dir (L2)
                          </td>
                        </tr>
                      </tbody></table>
                      <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-sync"></i>
                          Force Sync
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-download"></i>
                          Download Offline Data
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['set'] ?? 0) === 3 ? ' active' : ''}`} id="set-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        About DexCentral
                      </h4>
                      <div style={{ padding: '16px', background: '#F5F7FA', borderRadius: '8px' }}>
                        <h3 style={{ color: 'var(--brand)' }}>
                          <i className="fa-solid fa-ship"></i>
                          DexCentral Maritime Crew Management System
                        </h3>
                        <p style={{ marginTop: '8px', fontSize: '13px', color: 'var(--text2)' }}>
                          Comprehensive maritime crew management platform connecting shore offices with vessel operations. RBAC-enabled with 10-level hierarchy from MD to Vessel Master.
                        </p>
                        <table className="tbl" style={{ marginTop: '12px' }}><tbody>
                          <tr>
                            <td style={{ fontWeight: '600' }}>
                              Version
                            </td>
                            <td>
                              3.0.0
                            </td>
                          </tr>
                          <tr>
                            <td style={{ fontWeight: '600' }}>
                              Build
                            </td>
                            <td>
                              2026.06.03
                            </td>
                          </tr>
                          <tr>
                            <td style={{ fontWeight: '600' }}>
                              License
                            </td>
                            <td>
                              DexCentral Maritime Pvt Ltd
                            </td>
                          </tr>
                          <tr>
                            <td style={{ fontWeight: '600' }}>
                              Standards
                            </td>
                            <td>
                              ISM Code, STCW, MLC 2006, SOLAS, MARPOL, SIRE 2.0
                            </td>
                          </tr>
                          <tr>
                            <td style={{ fontWeight: '600' }}>
                              Vessel Type Support
                            </td>
                            <td>
                              Tankers, Offshore (AHTS/PSV), Bulk, Container — Universal
                            </td>
                          </tr>
                        </tbody></table>
                      </div>
                    </div>
                  </div>
    </>
  );
};

export default SettingsScreen;
