import React from 'react';

const ConditionScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-wave-square" style={{ color: 'var(--brand)' }}></i>
                        Condition Monitoring
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['cn'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('cn', 0)}>
                        Overview
                      </button>
                      <button type="button" className={`tb${(activeTabs['cn'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('cn', 1)}>
                        Vibration Trends
                      </button>
                      <button type="button" className={`tb${(activeTabs['cn'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('cn', 2)}>
                        Oil Analysis Trends
                      </button>
                      <button type="button" className={`tb${(activeTabs['cn'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('cn', 3)}>
                        Enter Readings
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['cn'] ?? 0) === 0 ? ' active' : ''}`} id="cn-0">
                      <div className="section-title">
                        <i className="fa-solid fa-wave-square"></i>
                        Condition Monitoring Overview
                      </div>
                      <div className="kpi-grid">
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Equipment Monitored
                          </div>
                          <div className="kpi-val">
                            24
                          </div>
                          <div className="kpi-sub">
                            Active vibration + oil sensors
                          </div>
                        </div>
                        <div className="kpi kpi-warn">
                          <div className="kpi-label">
                            Advisory Alerts
                          </div>
                          <div className="kpi-val">
                            2
                          </div>
                          <div className="kpi-sub">
                            ME T/C vibration · ME LO Fe
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Alarms Active
                          </div>
                          <div className="kpi-val">
                            0
                          </div>
                          <div className="kpi-sub">
                            No alarm-level thresholds breached
                          </div>
                        </div>
                        <div className="kpi kpi-info">
                          <div className="kpi-label">
                            Auto-Defects (30d)
                          </div>
                          <div className="kpi-val">
                            1
                          </div>
                          <div className="kpi-sub">
                            CDX/DEF/202605-0008 (T/C vib)
                          </div>
                        </div>
                      </div>
                      <div className="sub-title">
                        Monitored Equipment Summary
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Equipment
                            </th>
                            <th>
                              Vibration
                            </th>
                            <th>
                              Oil Analysis
                            </th>
                            <th>
                              Temperature
                            </th>
                            <th>
                              Pressure
                            </th>
                            <th>
                              Overall
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              Main Engine
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Advisory
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Monitor
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Monitor
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              AE #1
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Normal
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              AE #2
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Normal
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              AE #3
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Normal
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              FO Separator #1
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              N/A
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Normal
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              FO Separator #2
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              N/A
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Defect
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Shaft Generator
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              N/A
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Normal
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['cn'] ?? 0) === 1 ? ' active' : ''}`} id="cn-1">
                      <div className="section-title">
                        <i className="fa-solid fa-chart-line"></i>
                        Vibration Trend — ME Turbocharger (Bearing DE)
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '14px' }}>
                        30-day trend. Advisory threshold: 3.5 mm/s · Alarm: 5.0 mm/s
                      </p>
                      <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px', textAlign: 'center', color: 'var(--muted)', marginBottom: '14px' }}>
                        <p style={{ fontSize: '13px' }}>
                          <i className="fa-solid fa-chart-line"></i>
                          Vibration Trend Chart
                        </p>
                        <p style={{ fontSize: '11px', marginTop: '8px' }}>
                          08 May: 3.2 → 12 May: 3.4 → 15 May: 3.6 → 18 May: 3.8 → 22 May: 3.9 → 26 May: 4.0 → 01 Jun: 4.1 → 06 Jun: 4.2 mm/s
                        </p>
                        <div style={{ marginTop: '8px', display: 'flex', justifyContent: 'space-between', fontSize: '10px' }}>
                          <span>
                            Advisory: 3.5 mm/s (crossed 15 May)
                          </span>
                          <span style={{ color: 'var(--danger)' }}>
                            Alarm: 5.0 mm/s (projected ~22 Jun at current rate)
                          </span>
                        </div>
                      </div>
                      <div className="alert-card ac-warn">
                        <i className="fa-solid fa-robot" style={{ color: 'var(--warn)' }}></i>
                        <div>
                          <strong>
                            DexCopilot Analysis:
                          </strong>
                          Linear regression projects alarm threshold breach at ~22 Jun (±3 days). Recommend scheduling T/C inspection during Fujairah port stay (12-14 Jun). Bearing replacement kit: ME-TC-BRG-001 — confirmed in stock.
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['cn'] ?? 0) === 2 ? ' active' : ''}`} id="cn-2">
                      <div className="section-title">
                        <i className="fa-solid fa-flask"></i>
                        Oil Analysis Trend — ME System LO
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '14px' }}>
                        Iron (Fe) content trend over last 6 samples. Limit: 45 ppm.
                      </p>
                      <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px', textAlign: 'center', color: 'var(--muted)', marginBottom: '14px' }}>
                        <p style={{ fontSize: '13px' }}>
                          <i className="fa-solid fa-chart-bar"></i>
                          Fe Content Trend
                        </p>
                        <p style={{ fontSize: '11px', marginTop: '8px' }}>
                          Nov 25: 28 → Jan 26: 32 → Mar 26: 38 → Apr 26: 42 → May 26: 58 ppm (limit: 45)
                        </p>
                      </div>
                      <div className="alert-card ac-warn">
                        <i className="fa-solid fa-flask" style={{ color: 'var(--warn)' }}></i>
                        <div>
                          <strong>
                            Analysis:
                          </strong>
                          Fe jumped from 42 to 58 between April and May samples — a 38% increase in one interval. This is unusual and suggests accelerated wear, possibly from ME main bearing #3 (closest to thrust bearing). Recommend: immediate follow-up sample, then visual inspection at 15,000 RH service.
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['cn'] ?? 0) === 3 ? ' active' : ''}`} id="cn-3">
                      <div className="section-title">
                        <i className="fa-solid fa-pen-to-square"></i>
                        Enter Condition Monitoring Reading
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date
                          </label>
                          <input type="date" value="2026-06-06" />
                        </div>
                        <div className="fg">
                          <label>
                            Equipment
                          </label>
                          <select>
                            <option>
                              Select...
                            </option>
                            <option>
                              ME Turbocharger — Bearing DE
                            </option>
                            <option>
                              ME Turbocharger — Bearing NDE
                            </option>
                            <option>
                              AE #1 — Bearing DE
                            </option>
                            <option>
                              AE #3 — Bearing DE
                            </option>
                            <option>
                              FO Sep #1 — Bowl
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Reading Type
                          </label>
                          <select>
                            <option>
                              Vibration (mm/s)
                            </option>
                            <option>
                              Temperature (°C)
                            </option>
                            <option>
                              Pressure (bar)
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Value
                            <span className="req">
                              *
                            </span>
                          </label>
                          <input type="number" step="0.1" placeholder="e.g. 4.2" />
                        </div>
                        <div className="fg">
                          <label>
                            Measured By
                          </label>
                          <select>
                            <option>
                              2/E
                            </option>
                            <option>
                              3/E
                            </option>
                            <option>
                              ETO
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Instrument Used
                        </label>
                        <input type="text" placeholder="e.g. SKF CMVL 3860 Vibration Meter, Serial #VIB-2021-045" />
                      </div>
                      <div className="fg">
                        <label>
                          Notes
                        </label>
                        <textarea placeholder="Any observations during measurement..."></textarea>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Submit Reading
                      </button>
                    </div>
                  </div>
    </>
  );
};

export default ConditionScreen;
