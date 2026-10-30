import React from 'react';

const DeckCrewScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-users" style={{ color: 'var(--am)' }}></i>
                    Deck Crew Overview
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-plus"></i>
                      Add Note
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['dc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('dc', 0)}>
                    All Deck Crew
                  </button>
                  <button type="button" className={`tb${(activeTabs['dc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('dc', 1)}>
                    Watch Assignment
                  </button>
                  <button type="button" className={`tb${(activeTabs['dc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('dc', 2)}>
                    Certificates & Endorsements
                  </button>
                  <button type="button" className={`tb${(activeTabs['dc'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('dc', 3)}>
                    Crew Profile
                  </button>
                </div>
                <div className={`tp${(activeTabs['dc'] ?? 0) === 0 ? ' active' : ''}`} id="dc-0">
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                      <h4>
                        Total Deck Crew
                      </h4>
                      <div className="val" style={{ color: 'var(--am)' }}>
                        12
                      </div>
                      <div className="sub">
                        Including C/O
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        Fit for Duty
                      </h4>
                      <div className="val" style={{ color: 'var(--gn)' }}>
                        12
                      </div>
                      <div className="sub">
                        All crew operational
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Avg Contract
                      </h4>
                      <div className="val" style={{ color: 'var(--bl)' }}>
                        4.2m
                      </div>
                      <div className="sub">
                        Months remaining
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--rd)' }}>
                      <h4>
                        Certs Expiring
                      </h4>
                      <div className="val" style={{ color: 'var(--rd)' }}>
                        2
                      </div>
                      <div className="sub">
                        Within 30 days
                      </div>
                    </div>
                  </div>
                  <table className="tbl dc-crew-table">
                    <tr>
                      <th>
                        Rank
                      </th>
                      <th>
                        Name
                      </th>
                      <th>
                        Nationality
                      </th>
                      <th>
                        Join Date
                      </th>
                      <th>
                        Contract End
                      </th>
                      <th>
                        Watch
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr className="dc-crew-row" data-crew-id="co-raghavan" style={{ background: '#FFF3E0' }}>
                      <td>
                        <strong>
                          C/O
                        </strong>
                      </td>
                      <td>
                        S. Raghavan
                      </td>
                      <td>
                        Indian
                      </td>
                      <td>
                        01 Mar 2026
                      </td>
                      <td>
                        01 Sep 2026
                      </td>
                      <td>
                        04-08
                      </td>
                      <td>
                        <span className="b gn">
                          On Board
                        </span>
                      </td>
                    </tr>
                    <tr className="dc-crew-row" data-crew-id="2o-tanaka">
                      <td>
                        2/O
                      </td>
                      <td>
                        K. Tanaka
                      </td>
                      <td>
                        Japanese
                      </td>
                      <td>
                        15 Feb 2026
                      </td>
                      <td>
                        15 Aug 2026
                      </td>
                      <td>
                        12-04
                      </td>
                      <td>
                        <span className="b gn">
                          On Board
                        </span>
                      </td>
                    </tr>
                    <tr className="dc-crew-row" data-crew-id="3o-fernandez">
                      <td>
                        3/O
                      </td>
                      <td>
                        R. Fernandez
                      </td>
                      <td>
                        Filipino
                      </td>
                      <td>
                        20 Mar 2026
                      </td>
                      <td>
                        20 Sep 2026
                      </td>
                      <td>
                        08-12
                      </td>
                      <td>
                        <span className="b gn">
                          On Board
                        </span>
                      </td>
                    </tr>
                    <tr className="dc-crew-row" data-crew-id="bosun-osei">
                      <td>
                        Bosun
                      </td>
                      <td>
                        B. Osei
                      </td>
                      <td>
                        Ghanaian
                      </td>
                      <td>
                        10 Jan 2026
                      </td>
                      <td>
                        10 Jul 2026
                      </td>
                      <td>
                        Day Work
                      </td>
                      <td>
                        <span className="b gn">
                          On Board
                        </span>
                      </td>
                    </tr>
                    <tr className="dc-crew-row" data-crew-id="ab-volkov">
                      <td>
                        AB 1
                      </td>
                      <td>
                        M. Volkov
                      </td>
                      <td>
                        Ukrainian
                      </td>
                      <td>
                        05 Apr 2026
                      </td>
                      <td>
                        05 Oct 2026
                      </td>
                      <td>
                        04-08
                      </td>
                      <td>
                        <span className="b gn">
                          On Board
                        </span>
                      </td>
                    </tr>
                    <tr className="dc-crew-row" data-crew-id="ab-santos">
                      <td>
                        AB 2
                      </td>
                      <td>
                        J. Santos
                      </td>
                      <td>
                        Filipino
                      </td>
                      <td>
                        12 Mar 2026
                      </td>
                      <td>
                        12 Sep 2026
                      </td>
                      <td>
                        12-04
                      </td>
                      <td>
                        <span className="b gn">
                          On Board
                        </span>
                      </td>
                    </tr>
                    <tr className="dc-crew-row" data-crew-id="ab-popov">
                      <td>
                        AB 3
                      </td>
                      <td>
                        A. Popov
                      </td>
                      <td>
                        Russian
                      </td>
                      <td>
                        01 May 2026
                      </td>
                      <td>
                        01 Nov 2026
                      </td>
                      <td>
                        08-12
                      </td>
                      <td>
                        <span className="b gn">
                          On Board
                        </span>
                      </td>
                    </tr>
                    <tr className="dc-crew-row" data-crew-id="os-mensah">
                      <td>
                        OS 1
                      </td>
                      <td>
                        D. Mensah
                      </td>
                      <td>
                        Ghanaian
                      </td>
                      <td>
                        15 Apr 2026
                      </td>
                      <td>
                        15 Oct 2026
                      </td>
                      <td>
                        04-08
                      </td>
                      <td>
                        <span className="b gn">
                          On Board
                        </span>
                      </td>
                    </tr>
                    <tr className="dc-crew-row" data-crew-id="os-nguyen">
                      <td>
                        OS 2
                      </td>
                      <td>
                        L. Nguyen
                      </td>
                      <td>
                        Vietnamese
                      </td>
                      <td>
                        20 May 2026
                      </td>
                      <td>
                        20 Nov 2026
                      </td>
                      <td>
                        12-04
                      </td>
                      <td>
                        <span className="b gn">
                          On Board
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['dc'] ?? 0) === 1 ? ' active' : ''}`} id="dc-1">
                  <div className="section-title">
                    <i className="fa-solid fa-clock"></i>
                    Deck Watch Rotation
                  </div>
                  <div className="watch-grid">
                    <div className="watch-card watch-card--am">
                      <div className="watch-card-time">
                        04:00 – 08:00 Watch
                      </div>
                      <div className="watch-card-officer">
                        C/O S. Raghavan
                      </div>
                      <div className="watch-card-crew">
                        AB M. Volkov + OS D. Mensah
                      </div>
                    </div>
                    <div className="watch-card watch-card--bl">
                      <div className="watch-card-time">
                        12:00 – 04:00 Watch
                      </div>
                      <div className="watch-card-officer">
                        2/O K. Tanaka
                      </div>
                      <div className="watch-card-crew">
                        AB J. Santos + OS L. Nguyen
                      </div>
                    </div>
                    <div className="watch-card watch-card--gn">
                      <div className="watch-card-time">
                        08:00 – 12:00 Watch
                      </div>
                      <div className="watch-card-officer">
                        3/O R. Fernandez
                      </div>
                      <div className="watch-card-crew">
                        AB A. Popov
                      </div>
                    </div>
                  </div>
                  <div className="watch-day-workers">
                    <div className="watch-day-workers-title">
                      Day Workers
                    </div>
                    <p>
                      Bosun B. Osei — 08:00 to 17:00 (deck maintenance, cargo ops, stores)
                    </p>
                  </div>
                </div>
                <div className={`tp${(activeTabs['dc'] ?? 0) === 2 ? ' active' : ''}`} id="dc-2">
                  <div className="section-title">
                    <i className="fa-solid fa-certificate"></i>
                    Certificate Status — Deck Department
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Crew
                      </th>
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
                        S. Raghavan
                      </td>
                      <td>
                        CoC — Chief Mate (Unlimited)
                      </td>
                      <td>
                        MUM-CM-2019-4521
                      </td>
                      <td>
                        15 Mar 2019
                      </td>
                      <td>
                        14 Mar 2029
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        K. Tanaka
                      </td>
                      <td>
                        CoC — OOW (Unlimited)
                      </td>
                      <td>
                        JPN-OOW-2021-7832
                      </td>
                      <td>
                        01 Jun 2021
                      </td>
                      <td>
                        31 May 2031
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        R. Fernandez
                      </td>
                      <td>
                        CoC — OOW (Unlimited)
                      </td>
                      <td>
                        PHL-OOW-2022-1456
                      </td>
                      <td>
                        15 Jan 2022
                      </td>
                      <td>
                        14 Jan 2027
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        B. Osei
                      </td>
                      <td>
                        STCW — AB Certificate
                      </td>
                      <td>
                        GHA-AB-2018-3367
                      </td>
                      <td>
                        01 Aug 2018
                      </td>
                      <td>
                        31 Jul 2026
                      </td>
                      <td>
                        <span className="b am">
                          Expiring Soon
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M. Volkov
                      </td>
                      <td>
                        STCW — AB Certificate
                      </td>
                      <td>
                        UKR-AB-2020-8812
                      </td>
                      <td>
                        10 Oct 2020
                      </td>
                      <td>
                        09 Jul 2026
                      </td>
                      <td>
                        <span className="b rd">
                          Expiring &lt;30d
                        </span>
                      </td>
                    </tr>
                  </table>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-download"></i>
                      Export Certificate Matrix
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-envelope"></i>
                      Notify Crewing Office
                    </button>
                  </div>
                </div>
                <div className={`tp${(activeTabs['dc'] ?? 0) === 3 ? ' active' : ''}`} id="dc-3">
                  <div className="section-title">
                    <i className="fa-solid fa-user"></i>
                    Crew Profile View
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Select Crew Member
                      </label>
                      <select id="dc-crew-select">
                        <option value="">
                          Select...
                        </option>
                        <option value="co-raghavan">
                          C/O S. Raghavan
                        </option>
                        <option value="2o-tanaka">
                          2/O K. Tanaka
                        </option>
                        <option value="3o-fernandez">
                          3/O R. Fernandez
                        </option>
                        <option value="bosun-osei">
                          Bosun B. Osei
                        </option>
                        <option value="ab-volkov">
                          AB 1 M. Volkov
                        </option>
                        <option value="ab-santos">
                          AB 2 J. Santos
                        </option>
                        <option value="ab-popov">
                          AB 3 A. Popov
                        </option>
                        <option value="os-mensah">
                          OS 1 D. Mensah
                        </option>
                        <option value="os-nguyen">
                          OS 2 L. Nguyen
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="info-bar dc-profile-hint" id="dc-profile-hint">
                    <i className="fa-solid fa-info-circle" style={{ color: 'var(--am)' }}></i>
                    Select a crew member to view their full profile, sea service, certificates, and appraisal history.
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Full Name
                      </label>
                      <input type="text" id="dc-profile-name" readOnly placeholder="—" />
                    </div>
                    <div className="fi">
                      <label>
                        Rank
                      </label>
                      <input type="text" id="dc-profile-rank" readOnly placeholder="—" />
                    </div>
                    <div className="fi">
                      <label>
                        Nationality
                      </label>
                      <input type="text" id="dc-profile-nationality" readOnly placeholder="—" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Passport No.
                      </label>
                      <input type="text" id="dc-profile-passport" readOnly placeholder="—" />
                    </div>
                    <div className="fi">
                      <label>
                        Seaman Book No.
                      </label>
                      <input type="text" id="dc-profile-seaman" readOnly placeholder="—" />
                    </div>
                    <div className="fi">
                      <label>
                        CDC No.
                      </label>
                      <input type="text" id="dc-profile-cdc" readOnly placeholder="—" />
                    </div>
                  </div>
                </div>
              </div>
    </>
  );
};

export default DeckCrewScreen;
