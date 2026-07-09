import React from 'react';

const DailyReportScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal, onCloseModal } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-file-lines" style={{ color: 'var(--brand)' }}></i>
                      Daily Report (3/O)
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['dy'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('dy', 0)}>
                      Today's Report
                    </button>
                    <button type="button" className={`tb${(activeTabs['dy'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('dy', 1)}>
                      History
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['dy'] ?? 0) === 0 ? ' active' : ''}`} id="dy-0">
                    <div className="dr-panel">
                      <div className="alert-box alert-info">
                        <i className="fa-solid fa-file-lines"></i>
                        <div>
                          <strong>3/O Daily Safety Report:</strong>
                          {' '}
                          Submit daily to C/O and Master summarizing safety activities, drills, inspections, and any issues.
                        </div>
                      </div>

                      <div className="dr-meta-grid">
                        <div className="dr-meta-field">
                          <label htmlFor="dr-date">
                            <i className="fa-solid fa-calendar-day" aria-hidden></i>
                            Report Date
                          </label>
                          <input id="dr-date" type="date" defaultValue="2026-06-19" />
                        </div>
                        <div className="dr-meta-field">
                          <label htmlFor="dr-by">
                            <i className="fa-solid fa-user" aria-hidden></i>
                            Reported By
                          </label>
                          <input id="dr-by" type="text" defaultValue="3/O Park, Min-jun" readOnly />
                        </div>
                        <div className="dr-meta-field">
                          <label htmlFor="dr-vessel">
                            <i className="fa-solid fa-ship" aria-hidden></i>
                            Vessel
                          </label>
                          <input id="dr-vessel" type="text" defaultValue="MV Pacific Voyager" readOnly />
                        </div>
                        <div className="dr-meta-field">
                          <label htmlFor="dr-voyage">
                            <i className="fa-solid fa-route" aria-hidden></i>
                            Voyage
                          </label>
                          <input id="dr-voyage" type="text" defaultValue="Busan → Shanghai" readOnly />
                        </div>
                      </div>

                      <div className="dr-section">
                        <h4 className="dr-section-title">
                          <i className="fa-solid fa-clipboard-check" aria-hidden></i>
                          Safety Activities Today
                        </h4>
                        <div className="dr-fields-grid">
                          <div className="dr-field">
                            <label htmlFor="dr-inspections">
                              <i className="fa-solid fa-magnifying-glass" aria-hidden></i>
                              Inspections Completed
                            </label>
                            <textarea
                              id="dr-inspections"
                              rows={3}
                              placeholder="e.g. Monthly LSA inspection — all items satisfactory. Fire hydrant check — all clear."
                            />
                          </div>
                          <div className="dr-field">
                            <label htmlFor="dr-drills">
                              <i className="fa-solid fa-person-running" aria-hidden></i>
                              Drills Conducted / Planned
                            </label>
                            <textarea
                              id="dr-drills"
                              rows={3}
                              placeholder="e.g. Abandon ship drill preparation for 22-Jun. Toolbox talk held for enclosed space entry."
                            />
                          </div>
                          <div className="dr-field">
                            <label htmlFor="dr-equipment">
                              <i className="fa-solid fa-fire-extinguisher" aria-hidden></i>
                              Safety Equipment Status
                            </label>
                            <textarea
                              id="dr-equipment"
                              rows={3}
                              placeholder="e.g. All LSA/FFA in good order. CO2 system hydro test due Jul-2026. 4 pyro flares expiring."
                            />
                          </div>
                          <div className="dr-field">
                            <label htmlFor="dr-security">
                              <i className="fa-solid fa-shield-halved" aria-hidden></i>
                              Security Status
                            </label>
                            <textarea
                              id="dr-security"
                              rows={3}
                              placeholder="e.g. ISPS Level 1. Security rounds at 0600 — all clear. 2 visitors embarked (KR surveyor, Nav tech)."
                            />
                          </div>
                          <div className="dr-field">
                            <label htmlFor="dr-incidents">
                              <i className="fa-solid fa-triangle-exclamation" aria-hidden></i>
                              Incidents / Near Misses
                            </label>
                            <textarea
                              id="dr-incidents"
                              rows={3}
                              placeholder="e.g. No incidents today. OR: Near miss — crew slipped on wet deck, area cordoned for cleaning."
                            />
                          </div>
                          <div className="dr-field">
                            <label htmlFor="dr-ptw">
                              <i className="fa-solid fa-file-signature" aria-hidden></i>
                              Permit to Work Status
                            </label>
                            <textarea
                              id="dr-ptw"
                              rows={3}
                              placeholder="e.g. 3 active PTWs: Hot work deck repair, cold work lighting, enclosed space DB tank."
                            />
                          </div>
                          <div className="dr-field dr-field--full">
                            <label htmlFor="dr-issues">
                              <i className="fa-solid fa-circle-exclamation" aria-hidden></i>
                              Issues / Concerns
                            </label>
                            <textarea
                              id="dr-issues"
                              rows={2}
                              placeholder="e.g. Immersion suit #14 still pending repair. Handrail repair in progress — expected completion tomorrow."
                            />
                          </div>
                        </div>
                      </div>

                      <div className="dr-actions">
                        <button type="button" className="dr-btn dr-btn--primary">
                          <i className="fa-solid fa-paper-plane" aria-hidden></i>
                          Submit Daily Report
                        </button>
                        <button type="button" className="dr-btn dr-btn--outline">
                          <i className="fa-solid fa-eye" aria-hidden></i>
                          Preview
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['dy'] ?? 0) === 1 ? ' active' : ''}`} id="dy-1">
                    <div className="dr-history-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Key Items
                          </th>
                          <th>
                            Incidents
                          </th>
                          <th>
                            PTW Active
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
                            18-Jun-2026
                          </td>
                          <td>
                            Fire hydrant inspection, visitor escort
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            2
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
                            17-Jun-2026
                          </td>
                          <td>
                            EEBD check, enclosed space permit issued
                          </td>
                          <td>
                            1 near miss
                          </td>
                          <td>
                            1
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
                            16-Jun-2026
                          </td>
                          <td>
                            BA set pressure checks, security drill prep
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            2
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
                            15-Jun-2026
                          </td>
                          <td>
                            Full LSA + FFA monthly inspection
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            1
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
                            14-Jun-2026
                          </td>
                          <td>
                            Pyrotechnics inventory, PPE issue to new AB
                          </td>
                          <td>
                            0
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
                </div>
    </>
  );
};

export default DailyReportScreen;
