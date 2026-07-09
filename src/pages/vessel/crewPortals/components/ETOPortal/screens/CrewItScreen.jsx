import React from 'react';

const CrewItScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-wifi" style={{ color: 'var(--tl)' }}></i>
                  Crew IT / Entertainment
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['ci'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ci', 0)}>
                  Wi-Fi Status
                </button>
                <button type="button" className={`tb${(activeTabs['ci'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ci', 1)}>
                  Crew Internet Usage
                </button>
                <button type="button" className={`tb${(activeTabs['ci'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ci', 2)}>
                  Entertainment System
                </button>
                <button type="button" className={`tb${(activeTabs['ci'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ci', 3)}>
                  IT Support Log
                </button>
              </div>
              <div className={`tp${(activeTabs['ci'] ?? 0) === 0 ? ' active' : ''}`} id="ci-0">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      Wi-Fi APs
                    </h4>
                    <div className="value">
                      8 / 8
                    </div>
                    <div className="sub">
                      All online
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Connected Users
                    </h4>
                    <div className="value">
                      18
                    </div>
                    <div className="sub">
                      Active sessions
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      Bandwidth Used
                    </h4>
                    <div className="value">
                      4.2 Mbps
                    </div>
                    <div className="sub">
                      of 8 Mbps VSAT
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      Crew Plan
                    </h4>
                    <div className="value">
                      2 GB/crew
                    </div>
                    <div className="sub">
                      Monthly allowance
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Access Point
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Users
                      </th>
                      <th>
                        Signal
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        AP-01
                      </td>
                      <td>
                        Bridge Deck
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        Strong
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AP-02
                      </td>
                      <td>
                        Boat Deck â€” Officers
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        Strong
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AP-03
                      </td>
                      <td>
                        Upper Deck â€” Crew
                      </td>
                      <td>
                        5
                      </td>
                      <td>
                        Strong
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AP-04
                      </td>
                      <td>
                        Main Deck â€” Crew
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AP-05
                      </td>
                      <td>
                        Mess Room
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        Strong
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AP-06
                      </td>
                      <td>
                        Recreation Room
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        Strong
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AP-07
                      </td>
                      <td>
                        ECR
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        Strong
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AP-08
                      </td>
                      <td>
                        Gym
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['ci'] ?? 0) === 1 ? ' active' : ''}`} id="ci-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Crew Member
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        Data Used (GB)
                      </th>
                      <th>
                        Allowance
                      </th>
                      <th>
                        Remaining
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Master
                      </td>
                      <td>
                        Master
                      </td>
                      <td>
                        1.2
                      </td>
                      <td>
                        5.0
                      </td>
                      <td>
                        3.8
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        C/O
                      </td>
                      <td>
                        Chief Officer
                      </td>
                      <td>
                        1.8
                      </td>
                      <td>
                        3.0
                      </td>
                      <td>
                        1.2
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ETO
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        2.5
                      </td>
                      <td>
                        3.0
                      </td>
                      <td>
                        0.5
                      </td>
                      <td>
                        <span className="status status-warning">
                          Low
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AB Singh
                      </td>
                      <td>
                        AB
                      </td>
                      <td>
                        1.9
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        0.1
                      </td>
                      <td>
                        <span className="status status-danger">
                          Almost used
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['ci'] ?? 0) === 2 ? ' active' : ''}`} id="ci-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        System
                      </th>
                      <th>
                        Details
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        TV Distribution
                      </td>
                      <td>
                        IPTV â€” 45 channels + VOD library
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Movie Server
                      </td>
                      <td>
                        NAS â€” 850 movies, updated monthly
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Karaoke System
                      </td>
                      <td>
                        Recreation room
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Gym TV
                      </td>
                      <td>
                        Smart TV â€” streaming via crew Wi-Fi
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['ci'] ?? 0) === 3 ? ' active' : ''}`} id="ci-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Issue
                      </th>
                      <th>
                        Reporter
                      </th>
                      <th>
                        Resolution
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        Cannot connect to Wi-Fi â€” cabin 208
                      </td>
                      <td>
                        3/O
                      </td>
                      <td>
                        Reset AP-02, re-authenticated
                      </td>
                      <td>
                        <span className="status status-good">
                          Resolved
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Movie server buffering
                      </td>
                      <td>
                        Bosun
                      </td>
                      <td>
                        Restarted NAS service
                      </td>
                      <td>
                        <span className="status status-good">
                          Resolved
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Printer not printing â€” ship office
                      </td>
                      <td>
                        Master
                      </td>
                      <td>
                        Cleared print queue, replaced toner
                      </td>
                      <td>
                        <span className="status status-good">
                          Resolved
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Log IT Support Issue
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Reporter
                    </label>
                    <input type="text" placeholder="e.g., 3/O" />
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        Wi-Fi / Internet
                      </option>
                      <option>
                        Printer
                      </option>
                      <option>
                        Computer / Laptop
                      </option>
                      <option>
                        TV / Entertainment
                      </option>
                      <option>
                        Email
                      </option>
                      <option>
                        Software
                      </option>
                      <option>
                        Hardware
                      </option>
                      <option>
                        Other
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Issue Description
                    </label>
                    <textarea placeholder="Describe the IT issue..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Location
                    </label>
                    <input type="text" placeholder="e.g., Cabin 208, Bridge" />
                  </div>
                  <div className="form-group">
                    <label>
                      Priority
                    </label>
                    <select>
                      <option>
                        Low
                      </option>
                      <option>
                        Normal
                      </option>
                      <option>
                        High
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Date Reported
                    </label>
                    <input type="date" />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save IT Issue
                  </button>
                </div>
              </div>
            </div>
    </>
  );
};

export default CrewItScreen;
