import React from 'react';

const MyProfileScreen = ({ portalHandlers, sessionInfo = {} }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-user" style={{ color: 'var(--brand)' }}></i>
                      My Profile
                    </h3>
                  </div>
                  <div className="portal-profile-shell">
                    <div className="portal-profile-side">
                      <div className="portal-profile-ava" id="so-myp-ava">
                        2O
                      </div>
                      <h4 id="so-myp-name">
                        2nd Officer
                      </h4>
                      <div className="portal-profile-rank" id="so-myp-rank-label">
                        2nd Officer
                      </div>
                      <span className="status status-good">
                        Active — On Board
                      </span>
                    </div>
                    <div className="portal-profile-main">
                      <div className="tabs">
                        <button type="button" className={`tb${(activeTabs['myp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('myp', 0)}>
                          Personal
                        </button>
                        <button type="button" className={`tb${(activeTabs['myp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('myp', 1)}>
                          Certificates
                        </button>
                        <button type="button" className={`tb${(activeTabs['myp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('myp', 2)}>
                          Contract
                        </button>
                      </div>
                      <div className={`tp${(activeTabs['myp'] ?? 0) === 0 ? ' active' : ''}`} id="myp-0">
                        <div className="form-grid">
                          <div className="form-group">
                            <label>
                              Full Name
                            </label>
                            <input type="text" id="so-myp-fullname" defaultValue={sessionInfo?.name || ''} />
                          </div>
                          <div className="form-group">
                            <label>
                              Rank
                            </label>
                            <input type="text" id="so-myp-rank" defaultValue={sessionInfo?.rank || ''} />
                          </div>
                          <div className="form-group">
                            <label>
                              Nationality
                            </label>
                            <input type="text" id="so-myp-nationality" value="Irish" readOnly />
                          </div>
                          <div className="form-group">
                            <label>
                              Email
                            </label>
                            <input type="email" id="so-myp-email" />
                          </div>
                          <div className="form-group">
                            <label>
                              CDC Number
                            </label>
                            <input type="text" id="so-myp-cdc" value="IE-2O-33821" readOnly />
                          </div>
                          <div className="form-group">
                            <label>
                              Passport No.
                            </label>
                            <input type="text" id="so-myp-passport" value="P9876543" readOnly />
                          </div>
                          <div className="form-group">
                            <label>
                              Seaman Book
                            </label>
                            <input type="text" id="so-myp-seaman" value="SB-IE-2019-4412" readOnly />
                          </div>
                          <div className="form-group">
                            <label>
                              RBAC Role
                            </label>
                            <input type="text" id="so-myp-rbac" readOnly />
                          </div>
                        </div>
                      </div>
                      <div className={`tp${(activeTabs['myp'] ?? 0) === 1 ? ' active' : ''}`} id="myp-1">
                        <table>
                          <thead>
                            <tr>
                              <th>
                                Certificate
                              </th>
                              <th>
                                Number
                              </th>
                              <th>
                                Issued
                              </th>
                              <th>
                                Expiry
                              </th>
                              <th>
                                Status
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>
                                CoC — Officer of the Watch (II/1)
                              </td>
                              <td>
                                IE-2O-33821
                              </td>
                              <td>
                                May 2022
                              </td>
                              <td>
                                May 2027
                              </td>
                              <td>
                                <span className="status status-good">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                GMDSS — GOC
                              </td>
                              <td>
                                GOC-5521
                              </td>
                              <td>
                                Aug 2023
                              </td>
                              <td>
                                Aug 2028
                              </td>
                              <td>
                                <span className="status status-good">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                ECDIS Generic Training
                              </td>
                              <td>
                                ECDIS-2024-112
                              </td>
                              <td>
                                Jan 2024
                              </td>
                              <td>
                                —
                              </td>
                              <td>
                                <span className="status status-good">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                ARPA / Radar Observer
                              </td>
                              <td>
                                ARPA-8834
                              </td>
                              <td>
                                Mar 2021
                              </td>
                              <td>
                                —
                              </td>
                              <td>
                                <span className="status status-good">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Medical Certificate
                              </td>
                              <td>
                                MED-2026-089
                              </td>
                              <td>
                                Mar 2026
                              </td>
                              <td>
                                Mar 2028
                              </td>
                              <td>
                                <span className="status status-good">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Flag Endorsement (Marshall Is.)
                              </td>
                              <td>
                                MI-FE-18450
                              </td>
                              <td>
                                Feb 2026
                              </td>
                              <td>
                                Feb 2027
                              </td>
                              <td>
                                <span className="status status-good">
                                  Valid
                                </span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className={`tp${(activeTabs['myp'] ?? 0) === 2 ? ' active' : ''}`} id="myp-2">
                        <table>
                          <tbody>
                            <tr>
                              <td>
                                <strong>
                                  Vessel
                                </strong>
                              </td>
                              <td id="so-myp-vessel">
                                MV DexCentral Voyager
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
                                  Flag
                                </strong>
                              </td>
                              <td>
                                Marshall Islands
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <strong>
                                  Joined Vessel
                                </strong>
                              </td>
                              <td>
                                10 May 2024
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <strong>
                                  Contract End
                                </strong>
                              </td>
                              <td>
                                10 Nov 2024
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <strong>
                                  Months On Board
                                </strong>
                              </td>
                              <td>
                                1.1
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <strong>
                                  Relief Due
                                </strong>
                              </td>
                              <td>
                                Not scheduled
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
    </>
  );
};

export default MyProfileScreen;
