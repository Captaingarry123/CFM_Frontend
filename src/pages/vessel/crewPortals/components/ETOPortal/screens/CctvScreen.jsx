import React from 'react';

const CctvScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-video" style={{ color: 'var(--gy)' }}></i>
                  CCTV & Access Control
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['cc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('cc', 0)}>
                  Camera Status
                </button>
                <button type="button" className={`tb${(activeTabs['cc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('cc', 1)}>
                  Access Control
                </button>
                <button type="button" className={`tb${(activeTabs['cc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('cc', 2)}>
                  Recording Status
                </button>
                <button type="button" className={`tb${(activeTabs['cc'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('cc', 3)}>
                  Maintenance
                </button>
              </div>
              <div className={`tp${(activeTabs['cc'] ?? 0) === 0 ? ' active' : ''}`} id="cc-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Camera
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Resolution
                      </th>
                      <th>
                        IR/Night
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        CAM-01
                      </td>
                      <td>
                        Bridge wing (P)
                      </td>
                      <td>
                        PTZ
                      </td>
                      <td>
                        1080p
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CAM-02
                      </td>
                      <td>
                        Bridge wing (S)
                      </td>
                      <td>
                        PTZ
                      </td>
                      <td>
                        1080p
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CAM-03
                      </td>
                      <td>
                        Forecastle
                      </td>
                      <td>
                        Fixed
                      </td>
                      <td>
                        1080p
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CAM-04
                      </td>
                      <td>
                        Poop deck
                      </td>
                      <td>
                        Fixed
                      </td>
                      <td>
                        1080p
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CAM-05
                      </td>
                      <td>
                        Engine room upper
                      </td>
                      <td>
                        Fixed
                      </td>
                      <td>
                        720p
                      </td>
                      <td>
                        No
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CAM-06
                      </td>
                      <td>
                        Engine room lower
                      </td>
                      <td>
                        Fixed
                      </td>
                      <td>
                        720p
                      </td>
                      <td>
                        No
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CAM-07
                      </td>
                      <td>
                        Main deck (P)
                      </td>
                      <td>
                        Fixed
                      </td>
                      <td>
                        1080p
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CAM-08
                      </td>
                      <td>
                        Main deck (S)
                      </td>
                      <td>
                        Fixed
                      </td>
                      <td>
                        1080p
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CAM-09
                      </td>
                      <td>
                        Accommodation entrance
                      </td>
                      <td>
                        Fixed
                      </td>
                      <td>
                        1080p
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CAM-10
                      </td>
                      <td>
                        Gangway
                      </td>
                      <td>
                        PTZ
                      </td>
                      <td>
                        1080p
                      </td>
                      <td>
                        Yes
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
              <div className={`tp${(activeTabs['cc'] ?? 0) === 1 ? ' active' : ''}`} id="cc-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Door / Area
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Method
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Last Entry
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Bridge
                      </td>
                      <td>
                        Magnetic lock
                      </td>
                      <td>
                        Keypad
                      </td>
                      <td>
                        <span className="status status-good">
                          Secured
                        </span>
                      </td>
                      <td>
                        14 Jun 05:50
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ECR
                      </td>
                      <td>
                        Magnetic lock
                      </td>
                      <td>
                        Keypad
                      </td>
                      <td>
                        <span className="status status-good">
                          Secured
                        </span>
                      </td>
                      <td>
                        14 Jun 06:00
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Server Room
                      </td>
                      <td>
                        Magnetic lock
                      </td>
                      <td>
                        Key card
                      </td>
                      <td>
                        <span className="status status-good">
                          Secured
                        </span>
                      </td>
                      <td>
                        13 Jun 14:00
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Stores
                      </td>
                      <td>
                        Deadbolt
                      </td>
                      <td>
                        Key
                      </td>
                      <td>
                        <span className="status status-good">
                          Locked
                        </span>
                      </td>
                      <td>
                        13 Jun 10:00
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Gangway
                      </td>
                      <td>
                        Manual gate
                      </td>
                      <td>
                        OOW control
                      </td>
                      <td>
                        <span className="status status-info">
                          At sea â€” N/A
                        </span>
                      </td>
                      <td>
                        â€”
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['cc'] ?? 0) === 2 ? ' active' : ''}`} id="cc-2">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      NVR Status
                    </h4>
                    <div className="value">
                      ONLINE
                    </div>
                    <div className="sub">
                      Recording active
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Storage Used
                    </h4>
                    <div className="value">
                      3.2 TB
                    </div>
                    <div className="sub">
                      of 8 TB (40%)
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      Retention
                    </h4>
                    <div className="value">
                      30 days
                    </div>
                    <div className="sub">
                      Auto-overwrite oldest
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      All Cameras
                    </h4>
                    <div className="value">
                      10 / 10
                    </div>
                    <div className="sub">
                      Recording normally
                    </div>
                  </div>
                </div>
              </div>
              <div className={`tp${(activeTabs['cc'] ?? 0) === 3 ? ' active' : ''}`} id="cc-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Camera
                      </th>
                      <th>
                        Work Done
                      </th>
                      <th>
                        By
                      </th>
                      <th>
                        Next Due
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        All cameras
                      </td>
                      <td>
                        Lens cleaning, check housing seals
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        1 Sep
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        NVR
                      </td>
                      <td>
                        Disk health check, firmware update
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        1 Sep
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 Mar
                      </td>
                      <td>
                        CAM-03, CAM-04
                      </td>
                      <td>
                        Replaced weatherproof housing gaskets
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        1 Mar 2025
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
    </>
  );
};

export default CctvScreen;
