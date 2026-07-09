import React from 'react';

const WatchScheduleScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal, onCloseModal } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Watch Schedule
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['ws'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ws', 0)}>
                      Current Schedule
                    </button>
                    <button type="button" className={`tb${(activeTabs['ws'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ws', 1)}>
                      Watch Handover
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['ws'] ?? 0) === 0 ? ' active' : ''}`} id="ws-0">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-clock"></i>
                      <div>
                        <strong>
                          3/O Watch:
                        </strong>
                        0800-1200 & 2000-0000. Current watch: 0800-1200 (Day Watch). Bridge team: 3/O Park + AB Lee.
                      </div>
                    </div>
                    <h4 style={{ marginBottom: '10px', fontSize: '14px' }}>
                      Bridge Watch Schedule — June 2026
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Watch
                          </th>
                          <th>
                            OOW
                          </th>
                          <th>
                            Helmsman/Lookout
                          </th>
                          <th>
                            Period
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
                            0000-0400
                          </td>
                          <td>
                            2/O Johnson
                          </td>
                          <td>
                            AB Kim Seung-ho
                          </td>
                          <td>
                            Night
                          </td>
                          <td>
                            <span className="status status-good">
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
                            0400-0800
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            AB Santos Pedro
                          </td>
                          <td>
                            Morning
                          </td>
                          <td>
                            <span className="status status-good">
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
                          <td style={{ fontWeight: '600', color: 'var(--brand)' }}>
                            0800-1200
                          </td>
                          <td style={{ fontWeight: '600' }}>
                            3/O Park Min-jun
                          </td>
                          <td>
                            AB Lee Dong-wook
                          </td>
                          <td>
                            Day
                          </td>
                          <td>
                            <span className="status status-">
                              On Watch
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
                            1200-1600
                          </td>
                          <td>
                            2/O Johnson
                          </td>
                          <td>
                            AB Kim Seung-ho
                          </td>
                          <td>
                            Afternoon
                          </td>
                          <td>
                            <span className="status status-info">
                              Scheduled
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
                            1600-2000
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            AB Santos Pedro
                          </td>
                          <td>
                            Evening
                          </td>
                          <td>
                            <span className="status status-info">
                              Scheduled
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: '600', color: 'var(--brand)' }}>
                            2000-0000
                          </td>
                          <td style={{ fontWeight: '600' }}>
                            3/O Park Min-jun
                          </td>
                          <td>
                            OS Ramos Juan
                          </td>
                          <td>
                            First Watch
                          </td>
                          <td>
                            <span className="status status-info">
                              Scheduled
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
                  <div className={`tp${(activeTabs['ws'] ?? 0) === 1 ? ' active' : ''}`} id="ws-1">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Handing Over
                        </label>
                        <input type="text" value="3/O Park, Min-jun" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Taking Over
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            2/O Johnson
                          </option>
                          <option>
                            C/O Williams
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Date/Time
                        </label>
                        <input type="datetime-local" value="2026-06-19T12:00" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Handover Checklist
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Course and speed briefed
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Traffic situation explained
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Weather conditions and forecast briefed
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Nav equipment status confirmed
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Master's night/standing orders reviewed
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Any ongoing operations or special circumstances
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Compass error checked and recorded
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Position verified on ECDIS and chart
                    </div>
                    <div className="form-group" style={{ marginTop: '14px' }}>
                      <label>
                        Handover Notes
                      </label>
                      <textarea placeholder="Key information for relieving officer..."></textarea>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Complete Handover
                      </button>
                    </div>
                  </div>
                </div>
    </>
  );
};

export default WatchScheduleScreen;
