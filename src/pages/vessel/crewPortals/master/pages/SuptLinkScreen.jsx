import React from 'react';

const SuptLinkScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-link" style={{ color: 'var(--bl)' }}></i>
                        Superintendent Direct Link — Capt. Nair (L6)
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['spt'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('spt', 0)}>
                        Messages
                      </button>
                      <button type="button" className={`tb${(activeTabs['spt'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('spt', 1)}>
                        Monthly Report Submission
                      </button>
                      <button type="button" className={`tb${(activeTabs['spt'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('spt', 2)}>
                        Technical Issues
                      </button>
                      <button type="button" className={`tb${(activeTabs['spt'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('spt', 3)}>
                        Vessel Performance
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['spt'] ?? 0) === 0 ? ' active' : ''}`} id="spt-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Direct Communication with Superintendent
                      </h4>
                      <div className="info-bar" style={{ background: '#E3F2FD', borderColor: '#0F2C5A' }}>
                        <i className="fa-solid fa-user-tie" style={{ color: '#06122B' }}></i>
                        <strong>
                          Superintendent:
                        </strong>
                        Capt. Arun Nair (L6) — Technical & Operational Oversight | Fleet: 6 vessels | Email: a.nair@dexcentral.net
                      </div>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Direction
                          </th>
                          <th>
                            Subject
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Jun 3
                          </td>
                          <td>
                            <span className="b bl">
                              Received
                            </span>
                          </td>
                          <td>
                            SIRE VIQ 8 — Navigation audit prep list
                          </td>
                          <td>
                            <span className="b yl">
                              Reply Pending
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm">
                              Reply
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            <span className="b gn">
                              Sent
                            </span>
                          </td>
                          <td>
                            Monthly Master's Report — May 2026
                          </td>
                          <td>
                            <span className="b gn">
                              Acknowledged
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 28
                          </td>
                          <td>
                            <span className="b bl">
                              Received
                            </span>
                          </td>
                          <td>
                            C/E relief arrangements confirmed for Jun 8
                          </td>
                          <td>
                            <span className="b gn">
                              Acknowledged
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Reply / Send Message
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Subject
                          </label>
                          <input type="text" placeholder="Subject" />
                        </div>
                        <div className="fi">
                          <label>
                            Priority
                          </label>
                          <select>
                            <option>
                              Normal
                            </option>
                            <option>
                              High
                            </option>
                            <option>
                              Urgent
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Message
                          </label>
                          <textarea rows="4" placeholder="Message to Superintendent..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-paper-plane"></i>
                        Send to Superintendent
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['spt'] ?? 0) === 1 ? ' active' : ''}`} id="spt-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Monthly Master's Report Submission
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Report Month
                          </label>
                          <select defaultValue={"June 2026"}>
                            <option>
                              June 2026
                            </option>
                            <option>
                              May 2026
                            </option>
                            <option>
                              April 2026
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Report Type
                          </label>
                          <select>
                            <option>
                              Monthly Master's Report
                            </option>
                            <option>
                              Quarterly Safety Review
                            </option>
                            <option>
                              Budget Summary
                            </option>
                            <option>
                              PMS Status
                            </option>
                          </select>
                        </div>
                      </div>
                      <h4 style={{ marginTop: '14px' }}>
                        Report Sections
                      </h4>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Operations Summary
                          </label>
                          <textarea placeholder="Voyages completed, cargo handled, ports visited..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Safety Summary
                          </label>
                          <textarea placeholder="Drills conducted, incidents/near misses, PSC/SIRE status..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Crew Matters
                          </label>
                          <textarea placeholder="Crew changes, performance, welfare, training..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Technical / Maintenance
                          </label>
                          <textarea placeholder="PMS status, repairs done, outstanding issues..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Master's Comments
                          </label>
                          <textarea placeholder="General observations, recommendations, concerns..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Report to Superintendent
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['spt'] ?? 0) === 2 ? ' active' : ''}`} id="spt-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Technical Issues Reported to Superintendent
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Issue
                          </th>
                          <th>
                            Priority
                          </th>
                          <th>
                            Supt Response
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                        <tr>
                          <td>
                            May 28
                          </td>
                          <td>
                            ME cylinder liner wear — need assessment
                          </td>
                          <td>
                            <span className="b yl">
                              Medium
                            </span>
                          </td>
                          <td>
                            Oil analysis ordered. Monitor until next port.
                          </td>
                          <td>
                            <span className="b bl">
                              Monitoring
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 20
                          </td>
                          <td>
                            Bilge alarm sensor recalibration needed
                          </td>
                          <td>
                            <span className="b bl">
                              Low
                            </span>
                          </td>
                          <td>
                            Service engineer arranged at Fujairah
                          </td>
                          <td>
                            <span className="b gn">
                              Planned
                            </span>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Report Technical Issue
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Equipment / System
                          </label>
                          <input type="text" placeholder="e.g., Main Engine, Steering Gear" />
                        </div>
                        <div className="fi">
                          <label>
                            Priority
                          </label>
                          <select>
                            <option>
                              Low
                            </option>
                            <option>
                              Medium
                            </option>
                            <option>
                              High
                            </option>
                            <option>
                              Critical
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Class Impact?
                          </label>
                          <select>
                            <option>
                              No
                            </option>
                            <option>
                              Yes — Condition of Class
                            </option>
                            <option>
                              Possible
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Issue Description
                          </label>
                          <textarea placeholder="Describe the technical issue..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-paper-plane"></i>
                        Report to Superintendent
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['spt'] ?? 0) === 3 ? ' active' : ''}`} id="spt-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Vessel Performance Review from Superintendent
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Area
                          </th>
                          <th>
                            Rating
                          </th>
                          <th>
                            Supt Comments
                          </th>
                          <th>
                            Last Review
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Safety Culture
                          </td>
                          <td>
                            <span className="b gn">
                              Excellent
                            </span>
                          </td>
                          <td>
                            Good near-miss reporting. Continue promoting safety culture.
                          </td>
                          <td>
                            May 2026
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Maintenance (PMS)
                          </td>
                          <td>
                            <span className="b gn">
                              Very Good
                            </span>
                          </td>
                          <td>
                            PMS compliance at 94%. Target 95%.
                          </td>
                          <td>
                            May 2026
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Fuel Efficiency
                          </td>
                          <td>
                            <span className="b gn">
                              Good
                            </span>
                          </td>
                          <td>
                            Below charter party allowance. CII rating B — maintain.
                          </td>
                          <td>
                            May 2026
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Crew Retention
                          </td>
                          <td>
                            <span className="b gn">
                              Very Good
                            </span>
                          </td>
                          <td>
                            Low crew turnover. Good feedback from appraisals.
                          </td>
                          <td>
                            May 2026
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                  </div>
    </>
  );
};

export default SuptLinkScreen;
