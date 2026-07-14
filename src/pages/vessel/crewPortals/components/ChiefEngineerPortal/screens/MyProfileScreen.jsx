import React from 'react';

const MyProfileScreen = ({ portalHandlers }) => {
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
                        <div className="portal-profile-ava">
                          RK
                        </div>
                        <h4>
                          Rajesh Kumar
                        </h4>
                        <div className="portal-profile-rank">
                          Chief Engineer
                        </div>
                        <span className="b gn">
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
                          <div className="form-row">
                            <div className="fi">
                              <label>
                                Full Name
                              </label>
                              <input type="text" value="Rajesh Kumar" readOnly />
                            </div>
                            <div className="fi">
                              <label>
                                Rank
                              </label>
                              <input type="text" value="Chief Engineer" readOnly />
                            </div>
                            <div className="fi">
                              <label>
                                Nationality
                              </label>
                              <input type="text" value="Indian" readOnly />
                            </div>
                            <div className="fi">
                              <label>
                                Email
                              </label>
                              <input type="email" value="r.kumar@dexcentral.net" readOnly />
                            </div>
                          </div>
                          <div className="form-row">
                            <div className="fi">
                              <label>
                                CDC Number
                              </label>
                              <input type="text" value="IND-88341" readOnly />
                            </div>
                            <div className="fi">
                              <label>
                                Passport No.
                              </label>
                              <input type="text" value="P9876543" readOnly />
                            </div>
                            <div className="fi">
                              <label>
                                Seaman Book
                              </label>
                              <input type="text" value="SB-IN-2018-8834" readOnly />
                            </div>
                            <div className="fi">
                              <label>
                                RBAC Role
                              </label>
                              <input type="text" value="Chief Engineer" readOnly />
                            </div>
                          </div>
                        </div>
                        <div className={`tp${(activeTabs['myp'] ?? 0) === 1 ? ' active' : ''}`} id="myp-1">
                          <table className="tbl">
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
                            <tr>
                              <td>
                                CoC — MEO Class I
                              </td>
                              <td>
                                IND-MEO-8834
                              </td>
                              <td>
                                Mar 2018
                              </td>
                              <td>
                                Mar 2028
                              </td>
                              <td>
                                <span className="sts sts-g">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                High Voltage Training
                              </td>
                              <td>
                                HV-2024-112
                              </td>
                              <td>
                                Jan 2024
                              </td>
                              <td>
                                Jan 2029
                              </td>
                              <td>
                                <span className="sts sts-g">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Medical Certificate
                              </td>
                              <td>
                                MED-2026-087
                              </td>
                              <td>
                                Aug 2026
                              </td>
                              <td>
                                Aug 2027
                              </td>
                              <td>
                                <span className="sts sts-g">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Flag Endorsement (Panama)
                              </td>
                              <td>
                                PAN-FE-2241
                              </td>
                              <td>
                                Mar 2026
                              </td>
                              <td>
                                Mar 2027
                              </td>
                              <td>
                                <span className="sts sts-g">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Engine Room Resource Management
                              </td>
                              <td>
                                ERRM-5540
                              </td>
                              <td>
                                Jun 2023
                              </td>
                              <td>
                                —
                              </td>
                              <td>
                                <span className="sts sts-g">
                                  Valid
                                </span>
                              </td>
                            </tr>
                          </table>
                        </div>
                        <div className={`tp${(activeTabs['myp'] ?? 0) === 2 ? ' active' : ''}`} id="myp-2">
                          <table className="tbl">
                            <tr>
                              <td>
                                <strong>
                                  Vessel
                                </strong>
                              </td>
                              <td>
                                MV DexCentral Horizon
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <strong>
                                  IMO
                                </strong>
                              </td>
                              <td>
                                9887654
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <strong>
                                  Flag
                                </strong>
                              </td>
                              <td>
                                Panama
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <strong>
                                  Joined Vessel
                                </strong>
                              </td>
                              <td>
                                01 Mar 2026
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <strong>
                                  Contract End
                                </strong>
                              </td>
                              <td>
                                28 Aug 2026
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <strong>
                                  Months On Board
                                </strong>
                              </td>
                              <td>
                                3.2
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
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
    </>
  );
};

export default MyProfileScreen;
