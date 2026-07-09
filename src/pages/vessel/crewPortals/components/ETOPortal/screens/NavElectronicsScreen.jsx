import React from 'react';

const NavElectronicsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-satellite-dish" style={{ color: 'var(--bl)' }}></i>
                  Navigation Electronics
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['ne'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ne', 0)}>
                  Equipment Status
                </button>
                <button type="button" className={`tb${(activeTabs['ne'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ne', 1)}>
                  ECDIS & Radar
                </button>
                <button type="button" className={`tb${(activeTabs['ne'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ne', 2)}>
                  AIS & GPS
                </button>
                <button type="button" className={`tb${(activeTabs['ne'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ne', 3)}>
                  Calibration Schedule
                </button>
              </div>
              <div className={`tp${(activeTabs['ne'] ?? 0) === 0 ? ' active' : ''}`} id="ne-0">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      Nav Equipment
                    </h4>
                    <div className="value">
                      12 / 12
                    </div>
                    <div className="sub">
                      All operational
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      ECDIS
                    </h4>
                    <div className="value">
                      OK
                    </div>
                    <div className="sub">
                      Charts updated 10 Jun
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Radar
                    </h4>
                    <div className="value">
                      2 / 2
                    </div>
                    <div className="sub">
                      X-band + S-band
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      Calibrations Due
                    </h4>
                    <div className="value">
                      1
                    </div>
                    <div className="sub">
                      X-band radar overdue
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Make / Model
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Last Service
                      </th>
                      <th>
                        Next Due
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        ECDIS #1
                      </td>
                      <td>
                        JRC JAN-9201
                      </td>
                      <td>
                        Bridge center
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        10 Sep
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ECDIS #2
                      </td>
                      <td>
                        JRC JAN-9201
                      </td>
                      <td>
                        Bridge wing
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        10 Sep
                      </td>
                    </tr>
                    <tr>
                      <td>
                        X-band Radar
                      </td>
                      <td>
                        Furuno FAR-2228
                      </td>
                      <td>
                        Bridge
                      </td>
                      <td>
                        <span className="status status-warning">
                          Cal Due
                        </span>
                      </td>
                      <td>
                        10 Dec 2023
                      </td>
                      <td>
                        10 Jun (Overdue)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        S-band Radar
                      </td>
                      <td>
                        Furuno FAR-2238S
                      </td>
                      <td>
                        Bridge
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        1 May
                      </td>
                      <td>
                        1 Nov
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Magnetic Compass
                      </td>
                      <td>
                        C.Plath Jupiter
                      </td>
                      <td>
                        Monkey island
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        1 Jan
                      </td>
                      <td>
                        1 Jan 2025
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Gyro Compass
                      </td>
                      <td>
                        Sperry Marine
                      </td>
                      <td>
                        Bridge
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        15 Mar
                      </td>
                      <td>
                        15 Sep
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Echo Sounder
                      </td>
                      <td>
                        Furuno FE-800
                      </td>
                      <td>
                        Bridge
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        1 Apr
                      </td>
                      <td>
                        1 Oct
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Speed Log
                      </td>
                      <td>
                        JRC JLN-900
                      </td>
                      <td>
                        Bridge
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        1 Apr
                      </td>
                      <td>
                        1 Oct
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['ne'] ?? 0) === 1 ? ' active' : ''}`} id="ne-1">
                <h4 style={{ marginBottom: '10px' }}>
                  ECDIS Details
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Parameter
                      </th>
                      <th>
                        ECDIS #1
                      </th>
                      <th>
                        ECDIS #2
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Software Version
                      </td>
                      <td>
                        v4.1.8
                      </td>
                      <td>
                        v4.1.8
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Chart Database
                      </td>
                      <td>
                        Week 24/2024
                      </td>
                      <td>
                        Week 24/2024
                      </td>
                    </tr>
                    <tr>
                      <td>
                        T&P NMs Applied
                      </td>
                      <td>
                        Up to 10 Jun
                      </td>
                      <td>
                        Up to 10 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Backup
                      </td>
                      <td>
                        USB â€” 10 Jun
                      </td>
                      <td>
                        USB â€” 10 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Type Approval
                      </td>
                      <td>
                        IEC 61174
                      </td>
                      <td>
                        IEC 61174
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Radar Performance
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Parameter
                      </th>
                      <th>
                        X-band
                      </th>
                      <th>
                        S-band
                      </th>
                      <th>
                        Standard
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Magnetron Output
                      </td>
                      <td>
                        22 kW (82%)
                      </td>
                      <td>
                        28 kW (93%)
                      </td>
                      <td>
                        >75% nominal
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bearing Accuracy
                      </td>
                      <td>
                        Â±0.3Â°
                      </td>
                      <td>
                        Â±0.2Â°
                      </td>
                      <td>
                        Â±1.0Â°
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Range Accuracy
                      </td>
                      <td>
                        Â±25m
                      </td>
                      <td>
                        Â±20m
                      </td>
                      <td>
                        Â±1% or 30m
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Receiver Sensitivity
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        â€”
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['ne'] ?? 0) === 2 ? ' active' : ''}`} id="ne-2">
                <h4 style={{ marginBottom: '10px' }}>
                  AIS Transponder
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Parameter
                      </th>
                      <th>
                        Value
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        MMSI
                      </td>
                      <td>
                        123456789
                      </td>
                      <td>
                        <span className="status status-good">
                          Correct
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Transmission Power
                      </td>
                      <td>
                        12.5W
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        GPS Input
                      </td>
                      <td>
                        Active â€” HDOP 0.8
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Rate of Turn
                      </td>
                      <td>
                        Sensor connected
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Last Test
                      </td>
                      <td>
                        1 Jun 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  GPS Receivers
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Unit
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Position
                      </th>
                      <th>
                        Satellites
                      </th>
                      <th>
                        HDOP
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        GPS #1 (Primary)
                      </td>
                      <td>
                        Furuno GP-170
                      </td>
                      <td>
                        24Â°15.3N 120Â°45.2E
                      </td>
                      <td>
                        10
                      </td>
                      <td>
                        0.8
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        GPS #2 (Backup)
                      </td>
                      <td>
                        JRC JLR-7900
                      </td>
                      <td>
                        24Â°15.3N 120Â°45.2E
                      </td>
                      <td>
                        9
                      </td>
                      <td>
                        0.9
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DGPS
                      </td>
                      <td>
                        Furuno GP-170D
                      </td>
                      <td>
                        24Â°15.3N 120Â°45.2E
                      </td>
                      <td>
                        10
                      </td>
                      <td>
                        0.6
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
              <div className={`tp${(activeTabs['ne'] ?? 0) === 3 ? ' active' : ''}`} id="ne-3">
                <div className="alert-box alert-warning">
                  <i className="fa-solid fa-exclamation-triangle"></i>
                  <strong>
                    Overdue:
                  </strong>
                  X-band radar calibration was due 10 Jun 2024. Schedule immediately.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Calibration Type
                      </th>
                      <th>
                        Interval
                      </th>
                      <th>
                        Last Done
                      </th>
                      <th>
                        Next Due
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        X-band Radar
                      </td>
                      <td>
                        Magnetron + performance check
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        10 Dec 2023
                      </td>
                      <td>
                        10 Jun 2024
                      </td>
                      <td>
                        <span className="status status-danger">
                          Overdue
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        S-band Radar
                      </td>
                      <td>
                        Performance check
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        1 May 2024
                      </td>
                      <td>
                        1 Nov 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Gyro Compass
                      </td>
                      <td>
                        Error table + settling
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        15 Mar 2024
                      </td>
                      <td>
                        15 Sep 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Speed Log
                      </td>
                      <td>
                        Calibration
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        1 Apr 2024
                      </td>
                      <td>
                        1 Oct 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Echo Sounder
                      </td>
                      <td>
                        Transducer check
                      </td>
                      <td>
                        6 months
                      </td>
                      <td>
                        1 Apr 2024
                      </td>
                      <td>
                        1 Oct 2024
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
            </div>
    </>
  );
};

export default NavElectronicsScreen;
