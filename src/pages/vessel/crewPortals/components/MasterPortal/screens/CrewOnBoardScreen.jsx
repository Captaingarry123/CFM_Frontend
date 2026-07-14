import React from 'react';

const CrewOnBoardScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-users" style={{ color: 'var(--bl)' }}></i>
                        Crew On Board — MV DexCentral Pioneer
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-p tbtn-sm">
                          <i className="fa-solid fa-user-plus"></i>
                          Sign On
                        </button>
                        <button type="button" className="tbtn tbtn-d tbtn-sm">
                          <i className="fa-solid fa-user-minus"></i>
                          Sign Off
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['cob'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('cob', 0)}>
                        Manning List
                      </button>
                      <button type="button" className={`tb${(activeTabs['cob'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('cob', 1)}>
                        Department View
                      </button>
                      <button type="button" className={`tb${(activeTabs['cob'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('cob', 2)}>
                        Watch Allocation
                      </button>
                      <button type="button" className={`tb${(activeTabs['cob'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('cob', 3)}>
                        Add/Remove Crew
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['cob'] ?? 0) === 0 ? ' active' : ''}`} id="cob-0">
                      <div className="info-bar" style={{ background: '#E3F2FD', borderColor: '#0F2C5A' }}>
                        <i className="fa-solid fa-users" style={{ color: '#06122B' }}></i>
                        <strong>
                          Total On Board: 24
                        </strong>
                        — Safe Manning: 18 | Current: 24 | Max Capacity: 28 | Supernumerary: 0
                      </div>
                      <table className="tbl">
                        <tr>
                          <th>
                            #
                          </th>
                          <th>
                            Name
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Nationality
                          </th>
                          <th>
                            CDC No
                          </th>
                          <th>
                            Joined
                          </th>
                          <th>
                            Contract End
                          </th>
                          <th>
                            Months OB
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
                            1
                          </td>
                          <td>
                            <strong>
                              Capt. Vikram Mehta
                            </strong>
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            Indian
                          </td>
                          <td>
                            MUM-45672
                          </td>
                          <td>
                            Mar 15
                          </td>
                          <td>
                            Sep 14
                          </td>
                          <td>
                            2.6
                          </td>
                          <td>
                            <span className="b gn">
                              Active
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm" onClick={() => onNav('s-crewprofile')}>
                              Profile
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            2
                          </td>
                          <td>
                            S. Raghavan
                          </td>
                          <td>
                            Chief Officer
                          </td>
                          <td>
                            Indian
                          </td>
                          <td>
                            CHN-33210
                          </td>
                          <td>
                            Apr 2
                          </td>
                          <td>
                            Oct 1
                          </td>
                          <td>
                            2.0
                          </td>
                          <td>
                            <span className="b gn">
                              Active
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm" onClick={() => onNav('s-crewprofile')}>
                              Profile
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            3
                          </td>
                          <td>
                            K. Tanaka
                          </td>
                          <td>
                            2nd Officer
                          </td>
                          <td>
                            Japanese
                          </td>
                          <td>
                            TKY-88124
                          </td>
                          <td>
                            Jan 10
                          </td>
                          <td>
                            Jul 9
                          </td>
                          <td>
                            4.8
                          </td>
                          <td>
                            <span className="b gn">
                              Active
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm" onClick={() => onNav('s-crewprofile')}>
                              Profile
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            4
                          </td>
                          <td>
                            R. Fernandez
                          </td>
                          <td>
                            3rd Officer
                          </td>
                          <td>
                            Filipino
                          </td>
                          <td>
                            MNL-67890
                          </td>
                          <td>
                            May 1
                          </td>
                          <td>
                            Nov 1
                          </td>
                          <td>
                            1.1
                          </td>
                          <td>
                            <span className="b gn">
                              Active
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm" onClick={() => onNav('s-crewprofile')}>
                              Profile
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            5
                          </td>
                          <td>
                            P. Rajendra
                          </td>
                          <td>
                            Chief Engineer
                          </td>
                          <td>
                            Indian
                          </td>
                          <td>
                            MUM-22345
                          </td>
                          <td>
                            Dec 8
                          </td>
                          <td>
                            Jun 8
                          </td>
                          <td>
                            5.8
                          </td>
                          <td>
                            <span className="b rd">
                              Due Relief
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm" onClick={() => onNav('s-crewprofile')}>
                              Profile
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            6
                          </td>
                          <td>
                            M. Hassan
                          </td>
                          <td>
                            2nd Engineer
                          </td>
                          <td>
                            Egyptian
                          </td>
                          <td>
                            ALX-11234
                          </td>
                          <td>
                            Feb 20
                          </td>
                          <td>
                            Aug 20
                          </td>
                          <td>
                            3.4
                          </td>
                          <td>
                            <span className="b gn">
                              Active
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm" onClick={() => onNav('s-crewprofile')}>
                              Profile
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            7
                          </td>
                          <td>
                            A. Petrov
                          </td>
                          <td>
                            3rd Engineer
                          </td>
                          <td>
                            Russian
                          </td>
                          <td>
                            VLV-55678
                          </td>
                          <td>
                            Apr 15
                          </td>
                          <td>
                            Oct 14
                          </td>
                          <td>
                            1.6
                          </td>
                          <td>
                            <span className="b gn">
                              Active
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm" onClick={() => onNav('s-crewprofile')}>
                              Profile
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            8
                          </td>
                          <td>
                            J. Santos
                          </td>
                          <td>
                            ETO
                          </td>
                          <td>
                            Filipino
                          </td>
                          <td>
                            MNL-44321
                          </td>
                          <td>
                            Mar 1
                          </td>
                          <td>
                            Sep 1
                          </td>
                          <td>
                            3.1
                          </td>
                          <td>
                            <span className="b gn">
                              Active
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm" onClick={() => onNav('s-crewprofile')}>
                              Profile
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            9
                          </td>
                          <td>
                            B. Osei
                          </td>
                          <td>
                            Bosun
                          </td>
                          <td>
                            Ghanaian
                          </td>
                          <td>
                            ACC-77890
                          </td>
                          <td>
                            Jan 5
                          </td>
                          <td>
                            Jul 4
                          </td>
                          <td>
                            5.0
                          </td>
                          <td>
                            <span className="b yl">
                              4+ months
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm" onClick={() => onNav('s-crewprofile')}>
                              Profile
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10
                          </td>
                          <td>
                            D. Kumar
                          </td>
                          <td>
                            Pumpman
                          </td>
                          <td>
                            Indian
                          </td>
                          <td>
                            VIS-33456
                          </td>
                          <td>
                            Feb 15
                          </td>
                          <td>
                            Aug 14
                          </td>
                          <td>
                            3.6
                          </td>
                          <td>
                            <span className="b gn">
                              Active
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm" onClick={() => onNav('s-crewprofile')}>
                              Profile
                            </button>
                          </td>
                        </tr>
                      </table>
                      <div style={{ marginTop: '8px', fontSize: '11px', color: 'var(--text2)' }}>
                        Showing 10 of 24 crew. Scroll for full list.
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['cob'] ?? 0) === 1 ? ' active' : ''}`} id="cob-1">
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <div className="card" style={{ margin: '0' }}>
                          <div className="ch">
                            <h3 style={{ fontSize: '14px' }}>
                              <i className="fa-solid fa-compass" style={{ color: 'var(--bl)' }}></i>
                              Deck Department (12)
                            </h3>
                          </div>
                          <div style={{ padding: '12px' }}>
                            <table className="tbl">
                              <tr>
                                <th>
                                  Rank
                                </th>
                                <th>
                                  Name
                                </th>
                                <th>
                                  Status
                                </th>
                              </tr>
                              <tr>
                                <td>
                                  Master
                                </td>
                                <td>
                                  Capt. V. Mehta
                                </td>
                                <td>
                                  <span className="b gn">
                                    Active
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  Chief Officer
                                </td>
                                <td>
                                  S. Raghavan
                                </td>
                                <td>
                                  <span className="b gn">
                                    Active
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  2nd Officer
                                </td>
                                <td>
                                  K. Tanaka
                                </td>
                                <td>
                                  <span className="b gn">
                                    Active
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  3rd Officer
                                </td>
                                <td>
                                  R. Fernandez
                                </td>
                                <td>
                                  <span className="b gn">
                                    Active
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  Bosun
                                </td>
                                <td>
                                  B. Osei
                                </td>
                                <td>
                                  <span className="b yl">
                                    4+ months
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  AB x 4
                                </td>
                                <td>
                                  Various
                                </td>
                                <td>
                                  <span className="b gn">
                                    Active
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  OS x 2
                                </td>
                                <td>
                                  Various
                                </td>
                                <td>
                                  <span className="b gn">
                                    Active
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  Pumpman
                                </td>
                                <td>
                                  D. Kumar
                                </td>
                                <td>
                                  <span className="b gn">
                                    Active
                                  </span>
                                </td>
                              </tr>
                            </table>
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0' }}>
                          <div className="ch">
                            <h3 style={{ fontSize: '14px' }}>
                              <i className="fa-solid fa-gears" style={{ color: 'var(--yl)' }}></i>
                              Engine Department (8)
                            </h3>
                          </div>
                          <div style={{ padding: '12px' }}>
                            <table className="tbl">
                              <tr>
                                <th>
                                  Rank
                                </th>
                                <th>
                                  Name
                                </th>
                                <th>
                                  Status
                                </th>
                              </tr>
                              <tr>
                                <td>
                                  Chief Engineer
                                </td>
                                <td>
                                  P. Rajendra
                                </td>
                                <td>
                                  <span className="b rd">
                                    Due Relief
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  2nd Engineer
                                </td>
                                <td>
                                  M. Hassan
                                </td>
                                <td>
                                  <span className="b gn">
                                    Active
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  3rd Engineer
                                </td>
                                <td>
                                  A. Petrov
                                </td>
                                <td>
                                  <span className="b gn">
                                    Active
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  ETO
                                </td>
                                <td>
                                  J. Santos
                                </td>
                                <td>
                                  <span className="b gn">
                                    Active
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  Fitter
                                </td>
                                <td>
                                  R. Prasad
                                </td>
                                <td>
                                  <span className="b gn">
                                    Active
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  Oiler x 2
                                </td>
                                <td>
                                  Various
                                </td>
                                <td>
                                  <span className="b gn">
                                    Active
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  Wiper
                                </td>
                                <td>
                                  F. Ahmed
                                </td>
                                <td>
                                  <span className="b gn">
                                    Active
                                  </span>
                                </td>
                              </tr>
                            </table>
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0' }}>
                          <div className="ch">
                            <h3 style={{ fontSize: '14px' }}>
                              <i className="fa-solid fa-utensils" style={{ color: 'var(--pk)' }}></i>
                              Catering (4)
                            </h3>
                          </div>
                          <div style={{ padding: '12px' }}>
                            <table className="tbl">
                              <tr>
                                <th>
                                  Rank
                                </th>
                                <th>
                                  Name
                                </th>
                                <th>
                                  Status
                                </th>
                              </tr>
                              <tr>
                                <td>
                                  Chief Cook
                                </td>
                                <td>
                                  M. Reyes
                                </td>
                                <td>
                                  <span className="b gn">
                                    Active
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  2nd Cook
                                </td>
                                <td>
                                  S. Lim
                                </td>
                                <td>
                                  <span className="b gn">
                                    Active
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  Steward
                                </td>
                                <td>
                                  J. Cruz
                                </td>
                                <td>
                                  <span className="b gn">
                                    Active
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  Messman
                                </td>
                                <td>
                                  A. Villanueva
                                </td>
                                <td>
                                  <span className="b gn">
                                    Active
                                  </span>
                                </td>
                              </tr>
                            </table>
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0' }}>
                          <div className="ch">
                            <h3 style={{ fontSize: '14px' }}>
                              <i className="fa-solid fa-chart-pie" style={{ color: 'var(--cy)' }}></i>
                              Manning Summary
                            </h3>
                          </div>
                          <div style={{ padding: '12px' }}>
                            <table className="tbl">
                              <tr>
                                <th>
                                  Category
                                </th>
                                <th>
                                  Required
                                </th>
                                <th>
                                  On Board
                                </th>
                                <th>
                                  Status
                                </th>
                              </tr>
                              <tr>
                                <td>
                                  Officers (Deck)
                                </td>
                                <td>
                                  4
                                </td>
                                <td>
                                  4
                                </td>
                                <td>
                                  <span className="b gn">
                                    Full
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  Officers (Engine)
                                </td>
                                <td>
                                  4
                                </td>
                                <td>
                                  4
                                </td>
                                <td>
                                  <span className="b gn">
                                    Full
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  Ratings (Deck)
                                </td>
                                <td>
                                  7
                                </td>
                                <td>
                                  8
                                </td>
                                <td>
                                  <span className="b gn">
                                    +1
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  Ratings (Engine)
                                </td>
                                <td>
                                  3
                                </td>
                                <td>
                                  4
                                </td>
                                <td>
                                  <span className="b gn">
                                    +1
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  Catering
                                </td>
                                <td>
                                  3
                                </td>
                                <td>
                                  4
                                </td>
                                <td>
                                  <span className="b gn">
                                    +1
                                  </span>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  <strong>
                                    Total
                                  </strong>
                                </td>
                                <td>
                                  <strong>
                                    18
                                  </strong>
                                </td>
                                <td>
                                  <strong>
                                    24
                                  </strong>
                                </td>
                                <td>
                                  <span className="b gn">
                                    130%
                                  </span>
                                </td>
                              </tr>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['cob'] ?? 0) === 2 ? ' active' : ''}`} id="cob-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Bridge Watch Allocation
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th>
                            Watch
                          </th>
                          <th>
                            OOW
                          </th>
                          <th>
                            Helmsman/Lookout
                          </th>
                          <th>
                            Hours
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              0000–0400
                            </strong>
                          </td>
                          <td>
                            2/O K. Tanaka
                          </td>
                          <td>
                            AB Singh + OS Alam
                          </td>
                          <td>
                            4 hrs
                          </td>
                          <td>
                            <span className="b bl">
                              Night Watch
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              0400–0800
                            </strong>
                          </td>
                          <td>
                            3/O R. Fernandez
                          </td>
                          <td>
                            AB Mendoza + OS Chen
                          </td>
                          <td>
                            4 hrs
                          </td>
                          <td>
                            <span className="b yl">
                              Dawn Watch
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              0800–1200
                            </strong>
                          </td>
                          <td>
                            C/O S. Raghavan
                          </td>
                          <td>
                            AB Osei (Bosun) + AB Diaz
                          </td>
                          <td>
                            4 hrs
                          </td>
                          <td>
                            <span className="b gn">
                              Day Watch
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              1200–1600
                            </strong>
                          </td>
                          <td>
                            2/O K. Tanaka
                          </td>
                          <td>
                            AB Singh + OS Alam
                          </td>
                          <td>
                            4 hrs
                          </td>
                          <td>
                            <span className="b gn">
                              Day Watch
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              1600–2000
                            </strong>
                          </td>
                          <td>
                            3/O R. Fernandez
                          </td>
                          <td>
                            AB Mendoza + OS Chen
                          </td>
                          <td>
                            4 hrs
                          </td>
                          <td>
                            <span className="b yl">
                              Evening Watch
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              2000–0000
                            </strong>
                          </td>
                          <td>
                            C/O S. Raghavan
                          </td>
                          <td>
                            AB Diaz + AB Park
                          </td>
                          <td>
                            4 hrs
                          </td>
                          <td>
                            <span className="b bl">
                              Night Watch
                            </span>
                          </td>
                        </tr>
                      </table>
                      <h4 style={{ marginTop: '18px' }}>
                        Engine Watch Allocation
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th>
                            Watch
                          </th>
                          <th>
                            Duty Engineer
                          </th>
                          <th>
                            Oiler/Wiper
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              0000–0600
                            </strong>
                          </td>
                          <td>
                            3/E A. Petrov
                          </td>
                          <td>
                            Oiler Ramos
                          </td>
                          <td>
                            <span className="b bl">
                              UMS Monitoring
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              0600–1200
                            </strong>
                          </td>
                          <td>
                            2/E M. Hassan
                          </td>
                          <td>
                            Oiler Bakshi + Wiper Ahmed
                          </td>
                          <td>
                            <span className="b gn">
                              Day Watch
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              1200–1800
                            </strong>
                          </td>
                          <td>
                            3/E A. Petrov
                          </td>
                          <td>
                            Oiler Ramos
                          </td>
                          <td>
                            <span className="b gn">
                              Day Watch
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              1800–0000
                            </strong>
                          </td>
                          <td>
                            2/E M. Hassan
                          </td>
                          <td>
                            Oiler Bakshi
                          </td>
                          <td>
                            <span className="b bl">
                              UMS Monitoring
                            </span>
                          </td>
                        </tr>
                      </table>
                      <h4 style={{ marginTop: '16px' }}>
                        Modify Watch Allocation
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Select Crew
                          </label>
                          <select>
                            <option>
                              2/O K. Tanaka
                            </option>
                            <option>
                              3/O R. Fernandez
                            </option>
                            <option>
                              C/O S. Raghavan
                            </option>
                            <option>
                              2/E M. Hassan
                            </option>
                            <option>
                              3/E A. Petrov
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            New Watch Period
                          </label>
                          <select>
                            <option>
                              0000–0400
                            </option>
                            <option>
                              0400–0800
                            </option>
                            <option>
                              0800–1200
                            </option>
                            <option>
                              1200–1600
                            </option>
                            <option>
                              1600–2000
                            </option>
                            <option>
                              2000–0000
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Effective Date
                          </label>
                          <input type="date" value="2026-06-04" />
                        </div>
                        <div className="fi">
                          <label>
                            Reason
                          </label>
                          <select>
                            <option>
                              Routine Rotation
                            </option>
                            <option>
                              Crew Change
                            </option>
                            <option>
                              Port Stay
                            </option>
                            <option>
                              Cargo Watch
                            </option>
                            <option>
                              Special Operation
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Remarks
                          </label>
                          <textarea placeholder="Enter any special instructions for watch change..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-check"></i>
                        Update Watch Schedule
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['cob'] ?? 0) === 3 ? ' active' : ''}`} id="cob-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Register Crew Sign-On / Sign-Off
                      </h4>
                      <div className="info-bar" style={{ background: '#E3F2FD', borderColor: '#0F2C5A' }}>
                        <i className="fa-solid fa-info-circle" style={{ color: '#06122B' }}></i>
                        Use this form to record crew joining or leaving the vessel. This updates the on-board roster and notifies shore office automatically.
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Action Type
                          </label>
                          <select>
                            <option>
                              Sign-On (Joining)
                            </option>
                            <option>
                              Sign-Off (Leaving)
                            </option>
                            <option>
                              Supernumerary Embark
                            </option>
                            <option>
                              Supernumerary Disembark
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Crew Member
                          </label>
                          <select>
                            <option>
                              Select from shore roster...
                            </option>
                            <option>
                              2/E Ramesh Kumar (Expected Jun 4)
                            </option>
                            <option>
                              C/E Rajendra (Due Sign-Off Jun 8)
                            </option>
                            <option>
                              New — Manual Entry
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Rank/Position
                          </label>
                          <select>
                            <option>
                              Master
                            </option>
                            <option>
                              Chief Officer
                            </option>
                            <option>
                              2nd Officer
                            </option>
                            <option>
                              3rd Officer
                            </option>
                            <option>
                              Chief Engineer
                            </option>
                            <option>
                              2nd Engineer
                            </option>
                            <option>
                              3rd Engineer
                            </option>
                            <option>
                              ETO
                            </option>
                            <option>
                              Bosun
                            </option>
                            <option>
                              AB
                            </option>
                            <option>
                              OS
                            </option>
                            <option>
                              Oiler
                            </option>
                            <option>
                              Wiper
                            </option>
                            <option>
                              Fitter
                            </option>
                            <option>
                              Pumpman
                            </option>
                            <option>
                              Chief Cook
                            </option>
                            <option>
                              2nd Cook
                            </option>
                            <option>
                              Steward
                            </option>
                            <option>
                              Messman
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Date & Time
                          </label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fi">
                          <label>
                            Port / Location
                          </label>
                          <input type="text" placeholder="e.g., Fujairah OPL" />
                        </div>
                        <div className="fi">
                          <label>
                            Mode of Boarding
                          </label>
                          <select>
                            <option>
                              By Launch
                            </option>
                            <option>
                              Alongside (Gangway)
                            </option>
                            <option>
                              By Helicopter
                            </option>
                            <option>
                              By Tug
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            CDC / Passport Number
                          </label>
                          <input type="text" placeholder="CDC or Passport No." />
                        </div>
                        <div className="fi">
                          <label>
                            Medical Certificate Valid Until
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fi">
                          <label>
                            Flag Endorsement
                          </label>
                          <select>
                            <option>
                              Valid
                            </option>
                            <option>
                              Pending
                            </option>
                            <option>
                              Expired
                            </option>
                            <option>
                              N/A
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            STCW Certificates Verified?
                          </label>
                          <select>
                            <option>
                              Yes — All Valid
                            </option>
                            <option>
                              No — Missing Documents
                            </option>
                            <option>
                              Partial — See Remarks
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Drug & Alcohol Test
                          </label>
                          <select>
                            <option>
                              Passed
                            </option>
                            <option>
                              Pending
                            </option>
                            <option>
                              Failed
                            </option>
                            <option>
                              Not Applicable
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Familiarization Required?
                          </label>
                          <select>
                            <option>
                              Yes — New Joiner
                            </option>
                            <option>
                              Yes — Returning after 3+ months
                            </option>
                            <option>
                              No — Re-joining within 3 months
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Remarks / Notes
                          </label>
                          <textarea placeholder="Additional notes about this crew movement..."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-user-plus"></i>
                          Register & Notify Shore
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-print"></i>
                          Print Sign-On Declaration
                        </button>
                        <button type="button" className="tbtn tbtn-g">
                          <i className="fa-solid fa-chalkboard-user"></i>
                          Start Familiarization
                        </button>
                      </div>
                    </div>
                  </div>
    </>
  );
};

export default CrewOnBoardScreen;
