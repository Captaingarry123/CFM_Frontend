import React from 'react';

const DpaChannelScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-user-shield" style={{ color: 'var(--danger)' }}></i>
                        DPA Channel
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['dp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('dp', 0)}>
                        DPA Messages
                      </button>
                      <button type="button" className={`tb${(activeTabs['dp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('dp', 1)}>
                        ISM Compliance
                      </button>
                      <button type="button" className={`tb${(activeTabs['dp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('dp', 2)}>
                        Audit Status
                      </button>
                      <button type="button" className={`tb${(activeTabs['dp'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('dp', 3)}>
                        Report to DPA
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['dp'] ?? 0) === 0 ? ' active' : ''}`} id="dp-0">
                      <div className="section-title">
                        <i className="fa-solid fa-user-shield"></i>
                        DPA Channel — Capt. Maria Santos
                      </div>
                      <div className="alert-card ac-info">
                        <i className="fa-solid fa-info-circle" style={{ color: 'var(--info)' }}></i>
                        <div>
                          <strong>
                            Designated Person Ashore (DPA)
                          </strong>
                          — ISM Code §4. Confidential channel for safety concerns, non-conformity reporting, and ISM compliance matters. DPA has direct access to highest management level.
                        </div>
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              Subject
                            </th>
                            <th>
                              Type
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              04 Jun
                            </td>
                            <td>
                              Monthly Safety Compliance — Engine Dept May 2026
                            </td>
                            <td>
                              Routine Report
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Acknowledged
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              Safety Committee Meeting Minutes — Jun 2026
                            </td>
                            <td>
                              Meeting Minutes
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Acknowledged
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              22 May
                            </td>
                            <td>
                              First Aid Report — Minor Burn Incident
                            </td>
                            <td>
                              Incident Report
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Reviewed & Closed
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['dp'] ?? 0) === 1 ? ' active' : ''}`} id="dp-1">
                      <div className="section-title">
                        <i className="fa-solid fa-check-double"></i>
                        ISM Compliance Status
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              ISM Element
                            </th>
                            <th>
                              Description
                            </th>
                            <th>
                              Last Audit
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Findings
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              §1
                            </td>
                            <td>
                              General
                            </td>
                            <td>
                              Mar 2026
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              §5
                            </td>
                            <td>
                              Master's Responsibility
                            </td>
                            <td>
                              Mar 2026
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              §6
                            </td>
                            <td>
                              Resources & Personnel
                            </td>
                            <td>
                              Mar 2026
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              §7
                            </td>
                            <td>
                              Shipboard Operations
                            </td>
                            <td>
                              Mar 2026
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              §8
                            </td>
                            <td>
                              Emergency Preparedness
                            </td>
                            <td>
                              Mar 2026
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              §9
                            </td>
                            <td>
                              Non-Conformities
                            </td>
                            <td>
                              Mar 2026
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                            <td>
                              1 (obs — closed)
                            </td>
                          </tr>
                          <tr>
                            <td>
                              §10
                            </td>
                            <td>
                              Maintenance
                            </td>
                            <td>
                              Mar 2026
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              §11
                            </td>
                            <td>
                              Documentation
                            </td>
                            <td>
                              Mar 2026
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              §12
                            </td>
                            <td>
                              Verification & Review
                            </td>
                            <td>
                              Mar 2026
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['dp'] ?? 0) === 2 ? ' active' : ''}`} id="dp-2">
                      <div className="section-title">
                        <i className="fa-solid fa-clipboard-check"></i>
                        Audit Status
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Audit Type
                            </th>
                            <th>
                              Last
                            </th>
                            <th>
                              Next Due
                            </th>
                            <th>
                              Findings
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              ISM Internal Audit
                            </td>
                            <td>
                              Mar 2026
                            </td>
                            <td>
                              Sep 2026
                            </td>
                            <td>
                              1 observation (closed)
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Clear
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              ISM External (DOC)
                            </td>
                            <td>
                              Oct 2025
                            </td>
                            <td>
                              Oct 2027
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Valid
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              SIRE Inspection
                            </td>
                            <td>
                              15 May 2026
                            </td>
                            <td>
                              ~Nov 2026
                            </td>
                            <td>
                              3 observations (all closed)
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Clear
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              PSC Inspection
                            </td>
                            <td>
                              Jan 2026 (Singapore)
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              0 deficiencies
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Clear
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Flag State Inspection
                            </td>
                            <td>
                              Sep 2025
                            </td>
                            <td>
                              Sep 2027
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Valid
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['dp'] ?? 0) === 3 ? ' active' : ''}`} id="dp-3">
                      <div className="section-title">
                        <i className="fa-solid fa-file-signature"></i>
                        Report to DPA
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Report Type
                            <span className="req">
                              *
                            </span>
                          </label>
                          <select>
                            <option>
                              Routine Safety Report
                            </option>
                            <option>
                              Non-Conformity
                            </option>
                            <option>
                              Safety Concern (Confidential)
                            </option>
                            <option>
                              Incident Notification
                            </option>
                            <option>
                              Near-Miss (elevated)
                            </option>
                            <option>
                              ISM Non-Compliance
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Urgency
                          </label>
                          <select>
                            <option>
                              Normal (within 24h)
                            </option>
                            <option>
                              Priority (within 4h)
                            </option>
                            <option>
                              Emergency (immediate)
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Subject
                          <span className="req">
                            *
                          </span>
                        </label>
                        <input type="text" placeholder="Brief subject line" />
                      </div>
                      <div className="fg">
                        <label>
                          Details
                          <span className="req">
                            *
                          </span>
                        </label>
                        <textarea rows="6" placeholder="Provide full details of the safety concern, non-conformity, or report..."></textarea>
                      </div>
                      <div className="fg">
                        <label>
                          <input type="checkbox" />
                          Request confidential handling (DPA only — not shared with vessel management)
                        </label>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-lock"></i>
                        Submit to DPA
                      </button>
                    </div>
                  </div>
    </>
  );
};

export default DpaChannelScreen;
