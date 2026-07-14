import React from 'react';

const SettingsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear" style={{ color: 'var(--gy)' }}></i>
                    Settings
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['st'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('st', 0)}>
                    Profile
                  </button>
                  <button type="button" className={`tb${(activeTabs['st'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('st', 1)}>
                    Preferences
                  </button>
                  <button type="button" className={`tb${(activeTabs['st'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('st', 2)}>
                    About
                  </button>
                </div>
                <div className={`tp${(activeTabs['st'] ?? 0) === 0 ? ' active' : ''}`} id="st-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Officer Profile
                  </h4>
                  <table className="tbl">
                    <tr>
                      <td>
                        <strong>
                          Name
                        </strong>
                      </td>
                      <td>
                        S. Raghavan
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Rank
                        </strong>
                      </td>
                      <td>
                        Chief Officer
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          CDC No.
                        </strong>
                      </td>
                      <td>
                        IND-89012
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          COC
                        </strong>
                      </td>
                      <td>
                        Master (FG) — STCW II/2
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Joined Vessel
                        </strong>
                      </td>
                      <td>
                        15 Apr 2026
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Contract Ends
                        </strong>
                      </td>
                      <td>
                        15 Oct 2026
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['st'] ?? 0) === 1 ? ' active' : ''}`} id="st-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Preferences
                  </h4>
                  <table className="tbl">
                    <tr>
                      <td>
                        <strong>
                          Time Format
                        </strong>
                      </td>
                      <td>
                        <select>
                          <option selected>
                            24-hour
                          </option>
                          <option>
                            12-hour
                          </option>
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Date Format
                        </strong>
                      </td>
                      <td>
                        <select>
                          <option selected>
                            DD MMM YYYY
                          </option>
                          <option>
                            YYYY-MM-DD
                          </option>
                          <option>
                            MM/DD/YYYY
                          </option>
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Units
                        </strong>
                      </td>
                      <td>
                        <select>
                          <option selected>
                            Metric
                          </option>
                          <option>
                            Imperial
                          </option>
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Notifications
                        </strong>
                      </td>
                      <td>
                        <select>
                          <option selected>
                            All
                          </option>
                          <option>
                            Critical Only
                          </option>
                          <option>
                            None
                          </option>
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Theme
                        </strong>
                      </td>
                      <td>
                        <select>
                          <option selected>
                            Amber/Orange
                          </option>
                        </select>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['st'] ?? 0) === 2 ? ' active' : ''}`} id="st-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    About DexCentral
                  </h4>
                  <table className="tbl">
                    <tr>
                      <td>
                        <strong>
                          Application
                        </strong>
                      </td>
                      <td>
                        DexCentral Chief Officer Portal
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Version
                        </strong>
                      </td>
                      <td>
                        3.0.0
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Vessel
                        </strong>
                      </td>
                      <td>
                        MV DexCentral Pioneer
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          IMO
                        </strong>
                      </td>
                      <td>
                        9876543
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Built By
                        </strong>
                      </td>
                      <td>
                        DexCentral Maritime Solutions
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default SettingsScreen;
