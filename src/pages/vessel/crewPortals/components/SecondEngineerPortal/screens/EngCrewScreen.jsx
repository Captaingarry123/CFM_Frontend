import React from 'react';

const EngCrewScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-users-gear" style={{ color: 'var(--brand)' }}></i>
                  Engine Crew Overview
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['ec'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  All Engine Crew
                </button>
                <button type="button" className={`tb${(activeTabs['ec'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Certificates
                </button>
                <button type="button" className={`tb${(activeTabs['ec'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Sign-On/Off Schedule
                </button>
                <button type="button" className={`tb${(activeTabs['ec'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Contact List
                </button>
              </div>
              <div className={`tp${(activeTabs['ec'] ?? 0) === 0 ? ' active' : ''}`} id="ec-0">
                <table>
                  <thead>
                    <tr>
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
                        Joined
                      </th>
                      <th>
                        Contract End
                      </th>
                      <th>
                        Certificates
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Capt. R. Mendes
                      </td>
                      <td>
                        Chief Engineer
                      </td>
                      <td>
                        Indian
                      </td>
                      <td>
                        15 Mar 2026
                      </td>
                      <td>
                        15 Sep 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Valid
                        </span>
                      </td>
                      <td>
                        <span className="status status-">
                          Onboard
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        S. Kumar
                      </td>
                      <td>
                        Second Engineer
                      </td>
                      <td>
                        Indian
                      </td>
                      <td>
                        1 Apr 2026
                      </td>
                      <td>
                        1 Oct 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Valid
                        </span>
                      </td>
                      <td>
                        <span className="status status-">
                          Onboard
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        J. Park
                      </td>
                      <td>
                        Third Engineer
                      </td>
                      <td>
                        Korean
                      </td>
                      <td>
                        20 Mar 2026
                      </td>
                      <td>
                        20 Sep 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Valid
                        </span>
                      </td>
                      <td>
                        <span className="status status-">
                          Onboard
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M. Santos
                      </td>
                      <td>
                        Fourth Engineer
                      </td>
                      <td>
                        Filipino
                      </td>
                      <td>
                        10 Apr 2026
                      </td>
                      <td>
                        10 Oct 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Valid
                        </span>
                      </td>
                      <td>
                        <span className="status status-">
                          Onboard
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        R. Dela Cruz
                      </td>
                      <td>
                        Motorman
                      </td>
                      <td>
                        Filipino
                      </td>
                      <td>
                        1 Mar 2026
                      </td>
                      <td>
                        1 Sep 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Valid
                        </span>
                      </td>
                      <td>
                        <span className="status status-">
                          Onboard
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        A. Reyes
                      </td>
                      <td>
                        Motorman
                      </td>
                      <td>
                        Filipino
                      </td>
                      <td>
                        15 Mar 2026
                      </td>
                      <td>
                        15 Sep 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Valid
                        </span>
                      </td>
                      <td>
                        <span className="status status-">
                          Onboard
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        V. Petrov
                      </td>
                      <td>
                        Oiler
                      </td>
                      <td>
                        Russian
                      </td>
                      <td>
                        1 Apr 2026
                      </td>
                      <td>
                        1 Oct 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Valid
                        </span>
                      </td>
                      <td>
                        <span className="status status-">
                          Onboard
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        B. Nguyen
                      </td>
                      <td>
                        Oiler
                      </td>
                      <td>
                        Vietnamese
                      </td>
                      <td>
                        20 Apr 2026
                      </td>
                      <td>
                        20 Oct 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Valid
                        </span>
                      </td>
                      <td>
                        <span className="status status-">
                          Onboard
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        C. Ramos
                      </td>
                      <td>
                        Wiper
                      </td>
                      <td>
                        Filipino
                      </td>
                      <td>
                        1 May 2026
                      </td>
                      <td>
                        1 Nov 2026
                      </td>
                      <td>
                        <span className="status status-good">
                          Valid
                        </span>
                      </td>
                      <td>
                        <span className="status status-">
                          Onboard
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['ec'] ?? 0) === 1 ? ' active' : ''}`} id="ec-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Name
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        COC
                      </th>
                      <th>
                        COC Expiry
                      </th>
                      <th>
                        STCW
                      </th>
                      <th>
                        Medical
                      </th>
                      <th>
                        Passport
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        S. Kumar
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        II/2
                      </td>
                      <td>
                        Dec 2028
                      </td>
                      <td>
                        Valid
                      </td>
                      <td>
                        Mar 2028
                      </td>
                      <td>
                        Apr 2030
                      </td>
                      <td>
                        <span className="status status-good">
                          All Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        J. Park
                      </td>
                      <td>
                        3/E
                      </td>
                      <td>
                        III/2
                      </td>
                      <td>
                        Nov 2027
                      </td>
                      <td>
                        Valid
                      </td>
                      <td>
                        Feb 2028
                      </td>
                      <td>
                        Jun 2029
                      </td>
                      <td>
                        <span className="status status-good">
                          All Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M. Santos
                      </td>
                      <td>
                        4/E
                      </td>
                      <td>
                        III/3
                      </td>
                      <td>
                        Aug 2028
                      </td>
                      <td>
                        Valid
                      </td>
                      <td>
                        Jan 2028
                      </td>
                      <td>
                        May 2030
                      </td>
                      <td>
                        <span className="status status-good">
                          All Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        R. Dela Cruz
                      </td>
                      <td>
                        Motorman
                      </td>
                      <td>
                        III/4
                      </td>
                      <td>
                        Oct 2027
                      </td>
                      <td>
                        Valid
                      </td>
                      <td>
                        Apr 2028
                      </td>
                      <td>
                        Sep 2029
                      </td>
                      <td>
                        <span className="status status-good">
                          All Valid
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['ec'] ?? 0) === 2 ? ' active' : ''}`} id="ec-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Name
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        Contract End
                      </th>
                      <th>
                        Days Remaining
                      </th>
                      <th>
                        Reliever
                      </th>
                      <th>
                        Reliever ETA
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        R. Dela Cruz
                      </td>
                      <td>
                        Motorman
                      </td>
                      <td>
                        1 Sep 2026
                      </td>
                      <td>
                        82
                      </td>
                      <td>
                        TBN
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        C. Ramos
                      </td>
                      <td>
                        Wiper
                      </td>
                      <td>
                        1 Nov 2026
                      </td>
                      <td>
                        143
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="alert-box alert-info" style={{ marginTop: '12px' }}>
                  <i className="fa-solid fa-info-circle"></i>
                  No engine crew changes due within next 60 days.
                </div>
              </div>
              <div className={`tp${(activeTabs['ec'] ?? 0) === 3 ? ' active' : ''}`} id="ec-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Name
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        Cabin #
                      </th>
                      <th>
                        Extension
                      </th>
                      <th>
                        Emergency Role
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Capt. R. Mendes
                      </td>
                      <td>
                        C/E
                      </td>
                      <td>
                        A-12
                      </td>
                      <td>
                        201
                      </td>
                      <td>
                        Engine Room Team Leader
                      </td>
                    </tr>
                    <tr>
                      <td>
                        S. Kumar
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        A-14
                      </td>
                      <td>
                        202
                      </td>
                      <td>
                        ER Fire Party / Emergency Generator
                      </td>
                    </tr>
                    <tr>
                      <td>
                        J. Park
                      </td>
                      <td>
                        3/E
                      </td>
                      <td>
                        B-08
                      </td>
                      <td>
                        203
                      </td>
                      <td>
                        Fire Party Member
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M. Santos
                      </td>
                      <td>
                        4/E
                      </td>
                      <td>
                        B-10
                      </td>
                      <td>
                        204
                      </td>
                      <td>
                        Fire Party Member
                      </td>
                    </tr>
                    <tr>
                      <td>
                        R. Dela Cruz
                      </td>
                      <td>
                        Motorman
                      </td>
                      <td>
                        C-05
                      </td>
                      <td>
                        205
                      </td>
                      <td>
                        Boundary Cooling
                      </td>
                    </tr>
                    <tr>
                      <td>
                        A. Reyes
                      </td>
                      <td>
                        Motorman
                      </td>
                      <td>
                        C-06
                      </td>
                      <td>
                        206
                      </td>
                      <td>
                        Emergency Pump
                      </td>
                    </tr>
                    <tr>
                      <td>
                        V. Petrov
                      </td>
                      <td>
                        Oiler
                      </td>
                      <td>
                        C-07
                      </td>
                      <td>
                        207
                      </td>
                      <td>
                        Fire Hose Team
                      </td>
                    </tr>
                    <tr>
                      <td>
                        B. Nguyen
                      </td>
                      <td>
                        Oiler
                      </td>
                      <td>
                        C-08
                      </td>
                      <td>
                        208
                      </td>
                      <td>
                        Fire Hose Team
                      </td>
                    </tr>
                    <tr>
                      <td>
                        C. Ramos
                      </td>
                      <td>
                        Wiper
                      </td>
                      <td>
                        C-09
                      </td>
                      <td>
                        209
                      </td>
                      <td>
                        Muster Station
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
    </>
  );
};

export default EngCrewScreen;
