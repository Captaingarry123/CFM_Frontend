import React from 'react';

const NoonScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-file-lines" style={{ color: 'var(--brand)' }}></i>
                  Noon Report (Engine)
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['nr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Submit Report
                </button>
                <button type="button" className={`tb${(activeTabs['nr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Report History
                </button>
              </div>
              <div className={`tp${(activeTabs['nr'] ?? 0) === 0 ? ' active' : ''}`} id="nr-0">
                <h4 style={{ marginBottom: '12px' }}>
                  Engine Noon Report — 11 Jun 2026
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Date
                    </label>
                    <input type="date" value="2026-06-11" />
                  </div>
                  <div className="form-group">
                    <label>
                      Time
                    </label>
                    <input type="time" value="12:00" />
                  </div>
                  <div className="form-group">
                    <label>
                      M/E Speed (RPM)
                    </label>
                    <input type="number" value="85" />
                  </div>
                  <div className="form-group">
                    <label>
                      M/E Power (kW)
                    </label>
                    <input type="number" value="8420" />
                  </div>
                  <div className="form-group">
                    <label>
                      M/E Running Hours (24h)
                    </label>
                    <input type="number" value="24" />
                  </div>
                  <div className="form-group">
                    <label>
                      Slip (%)
                    </label>
                    <input type="number" value="3.2" step="0.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      HFO Consumption (MT)
                    </label>
                    <input type="number" value="24.5" step="0.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      MDO Consumption (MT)
                    </label>
                    <input type="number" value="4.0" step="0.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      HFO ROB (MT)
                    </label>
                    <input type="number" value="385.2" step="0.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      MDO ROB (MT)
                    </label>
                    <input type="number" value="100.4" step="0.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      ME Cyl Oil Cons (L)
                    </label>
                    <input type="number" value="28" />
                  </div>
                  <div className="form-group">
                    <label>
                      ME System Oil ROB (L)
                    </label>
                    <input type="number" value="2800" />
                  </div>
                  <div className="form-group">
                    <label>
                      FW Produced (MT)
                    </label>
                    <input type="number" value="8.5" step="0.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      FW Consumed (MT)
                    </label>
                    <input type="number" value="6.5" step="0.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      FW ROB (MT)
                    </label>
                    <input type="number" value="80" step="0.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      Avg Exhaust Temp (°C)
                    </label>
                    <input type="number" value="358" />
                  </div>
                  <div className="form-group">
                    <label>
                      Scav Air Pressure (bar)
                    </label>
                    <input type="number" value="2.1" step="0.1" />
                  </div>
                  <div className="form-group">
                    <label>
                      A/E Running Hours (24h)
                    </label>
                    <input type="number" value="48" placeholder="All A/E combined" />
                  </div>
                  <div className="form-group full">
                    <label>
                      Engineer's Remarks
                    </label>
                    <textarea placeholder="Any notable events, machinery issues, maintenance conducted...">
                      M/E running steady at 85 RPM. Cyl #3 exhaust temp high — investigation in progress. FO pump (Stbd) overhaul ongoing.
                    </textarea>
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit Noon Report
                  </button>
                  <button className="btn btn-outline">
                    Save Draft
                  </button>
                </div>
              </div>
              <div className={`tp${(activeTabs['nr'] ?? 0) === 1 ? ' active' : ''}`} id="nr-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        ME RPM
                      </th>
                      <th>
                        HFO (MT)
                      </th>
                      <th>
                        MDO (MT)
                      </th>
                      <th>
                        HFO ROB
                      </th>
                      <th>
                        FW Prod
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        View
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        85
                      </td>
                      <td>
                        25.1
                      </td>
                      <td>
                        3.8
                      </td>
                      <td>
                        409.7
                      </td>
                      <td>
                        8.2
                      </td>
                      <td>
                        <span className="status status-good">
                          Submitted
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
                        9 Jun
                      </td>
                      <td>
                        85
                      </td>
                      <td>
                        24.8
                      </td>
                      <td>
                        4.2
                      </td>
                      <td>
                        434.8
                      </td>
                      <td>
                        8.5
                      </td>
                      <td>
                        <span className="status status-good">
                          Submitted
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
                        8 Jun
                      </td>
                      <td>
                        82
                      </td>
                      <td>
                        23.5
                      </td>
                      <td>
                        4.0
                      </td>
                      <td>
                        459.6
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-good">
                          Submitted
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
};

export default NoonScreen;
