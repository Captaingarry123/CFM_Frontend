import React from 'react';

const RiskScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--am)' }}></i>
                    Risk Assessment
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-plus"></i>
                      New RA
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['ra'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ra', 0)}>
                    Active Assessments
                  </button>
                  <button type="button" className={`tb${(activeTabs['ra'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ra', 1)}>
                    New Assessment
                  </button>
                  <button type="button" className={`tb${(activeTabs['ra'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ra', 2)}>
                    Risk Register
                  </button>
                  <button type="button" className={`tb${(activeTabs['ra'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ra', 3)}>
                    Templates
                  </button>
                </div>
                <div className={`tp${(activeTabs['ra'] ?? 0) === 0 ? ' active' : ''}`} id="ra-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Active Risk Assessments
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        RA #
                      </th>
                      <th>
                        Activity
                      </th>
                      <th>
                        Risk Level
                      </th>
                      <th>
                        Created
                      </th>
                      <th>
                        Valid Until
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                    <tr>
                      <td>
                        RA-156
                      </td>
                      <td>
                        Loading bulk wheat — cargo operations
                      </td>
                      <td>
                        <span className="b am">
                          Medium
                        </span>
                      </td>
                      <td>
                        07 Jun
                      </td>
                      <td>
                        Voyage end
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-155
                      </td>
                      <td>
                        Mooring winch brake band replacement
                      </td>
                      <td>
                        <span className="b rd">
                          High
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Task completion
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-154
                      </td>
                      <td>
                        Painting at height — mast
                      </td>
                      <td>
                        <span className="b am">
                          Medium
                        </span>
                      </td>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        15 Jun
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['ra'] ?? 0) === 1 ? ' active' : ''}`} id="ra-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    New Risk Assessment
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Activity / Task
                      </label>
                      <input type="text" placeholder="e.g., Enclosed space entry — Hold 4 bilge inspection" />
                    </div>
                    <div className="fi">
                      <label>
                        Location
                      </label>
                      <input type="text" placeholder="e.g., Cargo Hold 4" />
                    </div>
                    <div className="fi">
                      <label>
                        Assessment Date
                      </label>
                      <input type="date" />
                    </div>
                  </div>
                  <h4 style={{ margin: '12px 0 8px' }}>
                    Hazard Identification
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Hazard
                      </th>
                      <th>
                        Likelihood (1-5)
                      </th>
                      <th>
                        Severity (1-5)
                      </th>
                      <th>
                        Risk Score
                      </th>
                      <th>
                        Control Measures
                      </th>
                    </tr>
                    <tr>
                      <td>
                        <input type="text" placeholder="e.g., Oxygen deficiency" />
                      </td>
                      <td>
                        <select>
                          <option>
                            1
                          </option>
                          <option>
                            2
                          </option>
                          <option selected>
                            3
                          </option>
                          <option>
                            4
                          </option>
                          <option>
                            5
                          </option>
                        </select>
                      </td>
                      <td>
                        <select>
                          <option>
                            1
                          </option>
                          <option>
                            2
                          </option>
                          <option>
                            3
                          </option>
                          <option selected>
                            4
                          </option>
                          <option>
                            5
                          </option>
                        </select>
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        <input type="text" placeholder="Gas testing, ventilation, BA standby" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input type="text" placeholder="e.g., Slip/trip/fall" />
                      </td>
                      <td>
                        <select>
                          <option>
                            1
                          </option>
                          <option selected>
                            2
                          </option>
                          <option>
                            3
                          </option>
                          <option>
                            4
                          </option>
                          <option>
                            5
                          </option>
                        </select>
                      </td>
                      <td>
                        <select>
                          <option>
                            1
                          </option>
                          <option>
                            2
                          </option>
                          <option selected>
                            3
                          </option>
                          <option>
                            4
                          </option>
                          <option>
                            5
                          </option>
                        </select>
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        <input type="text" placeholder="Non-slip boots, adequate lighting" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                      <td>
                        <select>
                          <option>
                            1
                          </option>
                          <option>
                            2
                          </option>
                          <option>
                            3
                          </option>
                          <option>
                            4
                          </option>
                          <option>
                            5
                          </option>
                        </select>
                      </td>
                      <td>
                        <select>
                          <option>
                            1
                          </option>
                          <option>
                            2
                          </option>
                          <option>
                            3
                          </option>
                          <option>
                            4
                          </option>
                          <option>
                            5
                          </option>
                        </select>
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                  </table>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Overall Risk Level
                      </label>
                      <select>
                        <option>
                          Low (1-4)
                        </option>
                        <option>
                          Medium (5-12)
                        </option>
                        <option>
                          High (13-19)
                        </option>
                        <option>
                          Extreme (20-25)
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Approved By
                      </label>
                      <select>
                        <option>
                          C/O S. Raghavan
                        </option>
                        <option>
                          Master — Capt. V. Mehta
                        </option>
                      </select>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Save Risk Assessment
                  </button>
                </div>
                <div className={`tp${(activeTabs['ra'] ?? 0) === 2 ? ' active' : ''}`} id="ra-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Risk Register — Deck Operations
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Risk
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Level
                      </th>
                      <th>
                        Controls
                      </th>
                      <th>
                        Owner
                      </th>
                      <th>
                        Review
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Mooring operations — snap-back injury
                      </td>
                      <td>
                        Deck Ops
                      </td>
                      <td>
                        <span className="b rd">
                          High
                        </span>
                      </td>
                      <td>
                        Snap-back zones marked, TBT, min personnel
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        Monthly
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Working at height — fall from height
                      </td>
                      <td>
                        Maintenance
                      </td>
                      <td>
                        <span className="b rd">
                          High
                        </span>
                      </td>
                      <td>
                        Harness, PTW, 2-man rule
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        Per job
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo operations — falling objects
                      </td>
                      <td>
                        Cargo
                      </td>
                      <td>
                        <span className="b am">
                          Medium
                        </span>
                      </td>
                      <td>
                        Hard hats, exclusion zones, signals
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        Per operation
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Enclosed space — oxygen deficiency
                      </td>
                      <td>
                        Safety
                      </td>
                      <td>
                        <span className="b rd">
                          High
                        </span>
                      </td>
                      <td>
                        PTW, gas test, BA standby, rescue plan
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        Per entry
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['ra'] ?? 0) === 3 ? ' active' : ''}`} id="ra-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Risk Assessment Templates
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Template
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Cargo Loading/Discharge — Bulk
                      </td>
                      <td>
                        Cargo
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-p">
                          Use Template
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring Operations
                      </td>
                      <td>
                        Deck Ops
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-p">
                          Use Template
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Working at Height
                      </td>
                      <td>
                        Maintenance
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-p">
                          Use Template
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Enclosed Space Entry
                      </td>
                      <td>
                        Safety
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-p">
                          Use Template
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hot Work — Open Deck
                      </td>
                      <td>
                        Maintenance
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-p">
                          Use Template
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Anchoring Operations
                      </td>
                      <td>
                        Deck Ops
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-p">
                          Use Template
                        </button>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default RiskScreen;
