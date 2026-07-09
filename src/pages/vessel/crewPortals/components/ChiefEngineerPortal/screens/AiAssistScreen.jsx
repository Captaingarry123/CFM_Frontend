import React from 'react';

const AiAssistScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-wand-magic-sparkles" style={{ color: 'var(--brand)' }}></i>
                        DexCopilot Assistant
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['as'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('as', 0)}>
                        DexCopilot Chat
                      </button>
                      <button type="button" className={`tb${(activeTabs['as'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('as', 1)}>
                        Quick Queries
                      </button>
                      <button type="button" className={`tb${(activeTabs['as'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('as', 2)}>
                        Knowledge Base
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['as'] ?? 0) === 0 ? ' active' : ''}`} id="as-0">
                      <div className="section-title">
                        <i className="fa-solid fa-message-bot"></i>
                        DexCopilot — AI Engineering Assistant
                      </div>
                      <div className="chat-panel">
                        <div className="chat-thread">
                          <div className="chat-msg chat-msg--in">
                            <div className="chat-meta">
                              <span className="chat-role">
                                DexCopilot
                              </span>
                              · Today, 06:00
                            </div>
                            <div className="chat-bubble">
                              Good morning Chief. I've analyzed overnight data: ME T/C vibration stable at 4.2 mm/s, all other parameters normal. FO Sep #1 running smoothly. 3 work orders due today (CDX/JOB/202606-0089, -0090, -0091). Would you like me to brief you on today's priorities?
                            </div>
                          </div>
                          <div className="chat-msg chat-msg--out">
                            <div className="chat-meta">
                              Today, 06:05 ·
                              <span className="chat-role">
                                C/E Rajesh Kumar
                              </span>
                            </div>
                            <div className="chat-bubble">
                              Yes, brief me. Also, what's the latest on the T/C bearing kit delivery?
                            </div>
                          </div>
                          <div className="chat-msg chat-msg--in">
                            <div className="chat-meta">
                              <span className="chat-role">
                                DexCopilot
                              </span>
                              · Today, 06:05
                            </div>
                            <div className="chat-bubble">
                              <strong>
                                Today's Priorities:
                              </strong>
                              <br />
                              1. CDX/JOB/202606-0089: ME scavenge space inspection (3/E, 2h) — due today
                              <br />
                              2. CDX/JOB/202606-0090: AE #3 fuel filter change (4/E, 1h) — due today
                              <br />
                              3. CDX/JOB/202606-0091: OWS monthly calibration (3/E, 1h) — due today
                              <br />
                              4. FO Sep #2 welding repair continues (PTW-087 active)
                              <br />
                              <br />
                              <strong>
                                T/C Bearing Kit:
                              </strong>
                              REQ-2026-0231 ($12,800) — status: quoted, pending Supt. approval. I've flagged it as urgent with shore. ETA if approved today: delivery Fujairah 11-12 Jun. Recommend following up with Supt. Chen.
                            </div>
                          </div>
                        </div>
                        <div className="chat-compose">
                          <input type="text" placeholder="Ask DexCopilot anything about your vessel..." />
                          <button type="button" className="tbtn tbtn-p" title="Send message">
                            <i className="fa-solid fa-paper-plane"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['as'] ?? 0) === 1 ? ' active' : ''}`} id="as-1">
                      <div className="section-title">
                        <i className="fa-solid fa-bolt"></i>
                        Quick Queries
                      </div>
                      <div className="dex-query-grid">
                        <button type="button" className="tbtn tbtn-s dex-query-btn" type="button" data-query="overdue">
                          <i className="fa-solid fa-list-check"></i>
                          What's overdue?
                        </button>
                        <button type="button" className="tbtn tbtn-s dex-query-btn" type="button" data-query="defects">
                          <i className="fa-solid fa-wrench"></i>
                          Show active defects
                        </button>
                        <button type="button" className="tbtn tbtn-s dex-query-btn" type="button" data-query="pmsTrend">
                          <i className="fa-solid fa-chart-line"></i>
                          PMS compliance trend
                        </button>
                        <button type="button" className="tbtn tbtn-s dex-query-btn" type="button" data-query="dueWeek">
                          <i className="fa-solid fa-calendar"></i>
                          What's due this week?
                        </button>
                        <button type="button" className="tbtn tbtn-s dex-query-btn" type="button" data-query="vesselStatus">
                          <i className="fa-solid fa-ship"></i>
                          Vessel status summary
                        </button>
                        <button type="button" className="tbtn tbtn-s dex-query-btn" type="button" data-query="fuelRob">
                          <i className="fa-solid fa-gas-pump"></i>
                          Fuel ROB & range
                        </button>
                        <button type="button" className="tbtn tbtn-s dex-query-btn" type="button" data-query="runningHours">
                          <i className="fa-solid fa-clock"></i>
                          Running hours summary
                        </button>
                        <button type="button" className="tbtn tbtn-s dex-query-btn" type="button" data-query="spares">
                          <i className="fa-solid fa-tools"></i>
                          Spare parts status
                        </button>
                        <button type="button" className="tbtn tbtn-s dex-query-btn" type="button" data-query="nextPort">
                          <i className="fa-solid fa-anchor"></i>
                          Next port activities
                        </button>
                        <button type="button" className="tbtn tbtn-s dex-query-btn" type="button" data-query="safety">
                          <i className="fa-solid fa-triangle-exclamation"></i>
                          Safety alerts
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['as'] ?? 0) === 2 ? ' active' : ''}`} id="as-2">
                      <div className="section-title">
                        <i className="fa-solid fa-book"></i>
                        Knowledge Base
                      </div>
                      <div className="fg">
                        <label>
                          Search Knowledge Base
                        </label>
                        <input type="text" placeholder="Search manuals, procedures, technical references..." />
                      </div>
                      <div className="sub-title" style={{ marginTop: '16px' }}>
                        Recently Accessed
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Document
                            </th>
                            <th>
                              Category
                            </th>
                            <th>
                              Last Accessed
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              MAN B&W 6S50ME-C8.5 — Operating Manual
                            </td>
                            <td>
                              ME Documentation
                            </td>
                            <td>
                              05 Jun
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Alfa Laval Separator — Maintenance Guide
                            </td>
                            <td>
                              Equipment Manual
                            </td>
                            <td>
                              05 Jun
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Company SMS — Emergency Procedures
                            </td>
                            <td>
                              SMS
                            </td>
                            <td>
                              03 Jun
                            </td>
                          </tr>
                          <tr>
                            <td>
                              MARPOL Annex I — Operational Guidance
                            </td>
                            <td>
                              Regulatory
                            </td>
                            <td>
                              03 Jun
                            </td>
                          </tr>
                          <tr>
                            <td>
                              PTW Procedure — CDX-P-PTW-001
                            </td>
                            <td>
                              Procedures
                            </td>
                            <td>
                              06 Jun
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
    </>
  );
};

export default AiAssistScreen;
