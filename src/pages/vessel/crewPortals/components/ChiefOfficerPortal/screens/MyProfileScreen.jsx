import React from 'react';

const MyProfileScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-user" style={{ color: 'var(--am)' }}></i>
                    My Profile
                  </h3>
                </div>
                <div className="portal-profile-shell">
                  <div className="portal-profile-side">
                    <div className="portal-profile-ava">
                      SR
                    </div>
                    <h4>
                      S. Raghavan
                    </h4>
                    <div className="portal-profile-rank">
                      Chief Officer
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
                          <input type="text" value="S. Raghavan" readOnly />
                        </div>
                        <div className="fi">
                          <label>
                            Rank
                          </label>
                          <input type="text" value="Chief Officer" readOnly />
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
                          <input type="email" value="s.raghavan@dexcentral.net" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            CDC Number
                          </label>
                          <input type="text" value="IND-89012" readOnly />
                        </div>
                        <div className="fi">
                          <label>
                            Passport No.
                          </label>
                          <input type="text" value="T7654321" readOnly />
                        </div>
                        <div className="fi">
                          <label>
                            Seaman Book
                          </label>
                          <input type="text" value="SB-IN-2019-4521" readOnly />
                        </div>
                        <div className="fi">
                          <label>
                            RBAC Role
                          </label>
                          <input type="text" value="Chief Officer" readOnly />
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
                            CoC — Chief Mate Unlimited
                          </td>
                          <td>
                            IND-CM-44521
                          </td>
                          <td>
                            Jan 2022
                          </td>
                          <td>
                            Jan 2027
                          </td>
                          <td>
                            <span className="b gn">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            GMDSS — GOC
                          </td>
                          <td>
                            GOC-8810
                          </td>
                          <td>
                            Mar 2023
                          </td>
                          <td>
                            Mar 2028
                          </td>
                          <td>
                            <span className="b gn">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Medical Certificate
                          </td>
                          <td>
                            MED-2026-112
                          </td>
                          <td>
                            Mar 2026
                          </td>
                          <td>
                            Mar 2028
                          </td>
                          <td>
                            <span className="b gn">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Flag Endorsement (Marshall Is.)
                          </td>
                          <td>
                            MI-FE-33421
                          </td>
                          <td>
                            Feb 2026
                          </td>
                          <td>
                            Feb 2027
                          </td>
                          <td>
                            <span className="b gn">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Advanced Fire Fighting
                          </td>
                          <td>
                            AFF-5540
                          </td>
                          <td>
                            Aug 2023
                          </td>
                          <td>
                            Aug 2028
                          </td>
                          <td>
                            <span className="b gn">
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
                            MV DexCentral Pioneer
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
                            01 Sep 2026
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Months On Board
                            </strong>
                          </td>
                          <td>
                            2.0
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
