import React from 'react';

const NightOrdersScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-moon" style={{ color: 'var(--purple)' }}></i>
                      Night Orders
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['no'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('no', 0)}>
                      Current Night Orders
                    </button>
                    <button type="button" className={`tb${(activeTabs['no'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('no', 1)}>
                      Issue Night Orders
                    </button>
                    <button type="button" className={`tb${(activeTabs['no'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('no', 2)}>
                      History
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['no'] ?? 0) === 0 ? ' active' : ''}`} id="no-0">
                    <div className="alert-box alert-purple">
                      <i className="fa-solid fa-moon"></i>
                      <strong>
                        Night Orders:
                      </strong>
                      Issued by Master — 14 Jun 2024, 20:00 UTC. Valid until sunrise.
                    </div>
                    <div style={{ padding: '8px 0' }}>
                      <h4 style={{ margin: '0 0 10px' }}>
                        Standing Orders
                      </h4>
                      <div className="checklist-item">
                        <input type="checkbox" />
                        <span>
                          Call Master if visibility drops below 3 nm
                        </span>
                      </div>
                      <div className="checklist-item">
                        <input type="checkbox" />
                        <span>
                          Call Master if wind exceeds BF 7
                        </span>
                      </div>
                      <div className="checklist-item">
                        <input type="checkbox" />
                        <span>
                          Call Master if CPA less than 2 nm with any vessel
                        </span>
                      </div>
                      <div className="checklist-item">
                        <input type="checkbox" />
                        <span>
                          Call Master if course alteration greater than 10° required
                        </span>
                      </div>
                      <div className="checklist-item">
                        <input type="checkbox" />
                        <span>
                          Call Master if any doubt about safety of navigation
                        </span>
                      </div>
                    </div>
                    <div style={{ padding: '8px 0' }}>
                      <h4 style={{ margin: '0 0 10px' }}>
                        Specific Night Orders for Tonight
                      </h4>
                      <div className="checklist-item">
                        <input type="checkbox" />
                        <span>
                          Monitor Korean Strait TSS carefully — heavy traffic expected
                        </span>
                      </div>
                      <div className="checklist-item">
                        <input type="checkbox" />
                        <span>
                          Expect increased swell from NE from midnight — monitor vessel motion
                        </span>
                      </div>
                      <div className="checklist-item">
                        <input type="checkbox" />
                        <span>
                          Fishing vessel concentration expected around 34°N 128°E — extra lookout
                        </span>
                      </div>
                      <div className="checklist-item">
                        <input type="checkbox" />
                        <span>
                          Next waypoint (WPT 05) — call Master 30 min before arrival
                        </span>
                      </div>
                    </div>
                    <div className="form-grid" style={{ marginTop: '14px' }}>
                      <div className="form-group">
                        <label>
                          Watch Officer Acknowledgement
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                      <div className="form-group">
                        <label>
                          Acknowledged At
                        </label>
                        <input type="time" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-check"></i>
                        Acknowledge Night Orders
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['no'] ?? 0) === 1 ? ' active' : ''}`} id="no-1">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Draft Night Orders (Master Only)
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Expected Weather
                        </label>
                        <textarea placeholder="Wind, sea state, visibility forecast..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Navigation Concerns
                        </label>
                        <textarea placeholder="Traffic, shoals, TSS, waypoints..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Special Instructions
                        </label>
                        <textarea placeholder="Any specific orders for tonight's watch officers..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Call Master Conditions (additional)
                        </label>
                        <textarea placeholder="Any additional conditions beyond standing orders..."></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Issue Night Orders
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['no'] ?? 0) === 2 ? ' active' : ''}`} id="no-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Key Points
                          </th>
                          <th>
                            Acknowledged By
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            Korean Strait TSS, NE swell, fishing vessels, WPT 05 call
                          </td>
                          <td>
                            2/O, 3/O, C/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            Open sea — routine passage, monitor weather
                          </td>
                          <td>
                            2/O, 3/O, C/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            Shanghai departure — traffic separation, pilot drop
                          </td>
                          <td>
                            2/O, 3/O, C/O
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
    </>
  );
};

export default NightOrdersScreen;
