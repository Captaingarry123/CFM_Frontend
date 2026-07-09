import React from 'react';

const NavEquipScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-satellite-dish" style={{ color: 'var(--tl)' }}></i>
                      Navigation Equipment
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['ne'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ne', 0)}>
                      Equipment Status
                    </button>
                    <button type="button" className={`tb${(activeTabs['ne'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ne', 1)}>
                      GPS / GNSS
                    </button>
                    <button type="button" className={`tb${(activeTabs['ne'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ne', 2)}>
                      Radar Systems
                    </button>
                    <button type="button" className={`tb${(activeTabs['ne'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ne', 3)}>
                      Compass & Heading
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['ne'] ?? 0) === 0 ? ' active' : ''}`} id="ne-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Equipment
                          </th>
                          <th>
                            Manufacturer
                          </th>
                          <th>
                            Model
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Last Tested
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            ECDIS #1 (Primary)
                          </td>
                          <td>
                            Furuno
                          </td>
                          <td>
                            FMD-3200
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            ECDIS #2 (Backup)
                          </td>
                          <td>
                            Furuno
                          </td>
                          <td>
                            FMD-3200
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            X-Band Radar
                          </td>
                          <td>
                            Furuno
                          </td>
                          <td>
                            FAR-2228
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            S-Band Radar
                          </td>
                          <td>
                            Furuno
                          </td>
                          <td>
                            FAR-2238S
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            GPS #1
                          </td>
                          <td>
                            Furuno
                          </td>
                          <td>
                            GP-170
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Gyro Compass
                          </td>
                          <td>
                            Yokogawa
                          </td>
                          <td>
                            CMZ-900
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Magnetic Compass
                          </td>
                          <td>
                            Cassens & Plath
                          </td>
                          <td>
                            Reflecta II
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Echo Sounder
                          </td>
                          <td>
                            Furuno
                          </td>
                          <td>
                            FE-800
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            AIS
                          </td>
                          <td>
                            Furuno
                          </td>
                          <td>
                            FA-170
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Speed Log
                          </td>
                          <td>
                            Consilium
                          </td>
                          <td>
                            SAL R2T
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            NAVTEX
                          </td>
                          <td>
                            Furuno
                          </td>
                          <td>
                            NX-700B
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Record Equipment Test
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Equipment
                        </label>
                        <select>
                          <option>
                            ECDIS #1
                          </option>
                          <option>
                            ECDIS #2
                          </option>
                          <option>
                            X-Band Radar
                          </option>
                          <option>
                            S-Band Radar
                          </option>
                          <option>
                            GPS #1
                          </option>
                          <option>
                            GPS #2
                          </option>
                          <option>
                            Gyro Compass
                          </option>
                          <option>
                            Magnetic Compass
                          </option>
                          <option>
                            Echo Sounder
                          </option>
                          <option>
                            AIS
                          </option>
                          <option>
                            Speed Log
                          </option>
                          <option>
                            NAVTEX
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Test Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Result
                        </label>
                        <select>
                          <option>
                            Operational — No defects
                          </option>
                          <option>
                            Operational — Minor defect noted
                          </option>
                          <option>
                            Defective — Workaround available
                          </option>
                          <option>
                            Defective — Out of service
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Remarks
                        </label>
                        <textarea placeholder="Test observations, readings, defects..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Tested By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Test Record
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['ne'] ?? 0) === 1 ? ' active' : ''}`} id="ne-1">
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          GPS #1
                        </h4>
                        <div className="value">
                          3D Fix
                        </div>
                        <div className="sub">
                          12 satellites, HDOP 0.8
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          GPS #2
                        </h4>
                        <div className="value">
                          3D Fix
                        </div>
                        <div className="sub">
                          11 satellites, HDOP 0.9
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Position
                        </h4>
                        <div className="value">
                          33°15'N
                        </div>
                        <div className="sub">
                          127°42'E
                        </div>
                      </div>
                      <div className="kpi-card purple">
                        <h4>
                          DGPS
                        </h4>
                        <div className="value">
                          Active
                        </div>
                        <div className="sub">
                          Accuracy: ±2m
                        </div>
                      </div>
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      GPS Comparison Check
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Parameter
                          </th>
                          <th>
                            GPS #1
                          </th>
                          <th>
                            GPS #2
                          </th>
                          <th>
                            Difference
                          </th>
                          <th>
                            Limit
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Latitude
                          </td>
                          <td>
                            33°15.235'N
                          </td>
                          <td>
                            33°15.238'N
                          </td>
                          <td>
                            0.003'
                          </td>
                          <td>
                            0.05'
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Longitude
                          </td>
                          <td>
                            127°42.118'E
                          </td>
                          <td>
                            127°42.121'E
                          </td>
                          <td>
                            0.003'
                          </td>
                          <td>
                            0.05'
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            SOG
                          </td>
                          <td>
                            13.2 kn
                          </td>
                          <td>
                            13.1 kn
                          </td>
                          <td>
                            0.1 kn
                          </td>
                          <td>
                            0.5 kn
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            COG
                          </td>
                          <td>
                            068.5°
                          </td>
                          <td>
                            068.7°
                          </td>
                          <td>
                            0.2°
                          </td>
                          <td>
                            1.0°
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
                  <div className={`tp${(activeTabs['ne'] ?? 0) === 2 ? ' active' : ''}`} id="ne-2">
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          X-Band Radar
                        </h4>
                        <div className="value">
                          Normal
                        </div>
                        <div className="sub">
                          Range: 12nm | Heading-up
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          S-Band Radar
                        </h4>
                        <div className="value">
                          Normal
                        </div>
                        <div className="sub">
                          Range: 24nm | North-up
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          ARPA Targets
                        </h4>
                        <div className="value">
                          8
                        </div>
                        <div className="sub">
                          Being tracked
                        </div>
                      </div>
                      <div className="kpi-card purple">
                        <h4>
                          Magnetron Hours
                        </h4>
                        <div className="value">
                          4,250
                        </div>
                        <div className="sub">
                          X-Band (max 10,000)
                        </div>
                      </div>
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      Radar Performance Check
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Check Item
                          </th>
                          <th>
                            X-Band
                          </th>
                          <th>
                            S-Band
                          </th>
                          <th>
                            Standard
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Performance Monitor
                          </td>
                          <td>
                            92%
                          </td>
                          <td>
                            94%
                          </td>
                          <td>
                            >80%
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Bearing Accuracy
                          </td>
                          <td>
                            ±0.3°
                          </td>
                          <td>
                            ±0.4°
                          </td>
                          <td>
                            ±1.0°
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Range Accuracy
                          </td>
                          <td>
                            ±0.02nm
                          </td>
                          <td>
                            ±0.03nm
                          </td>
                          <td>
                            ±0.05nm
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Heading Marker
                          </td>
                          <td>
                            Aligned
                          </td>
                          <td>
                            Aligned
                          </td>
                          <td>
                            ±0.5°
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
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          Gyro Heading
                        </h4>
                        <div className="value">
                          068.5°
                        </div>
                        <div className="sub">
                          Error: +0.2° High
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Magnetic Heading
                        </h4>
                        <div className="value">
                          063.0°
                        </div>
                        <div className="sub">
                          Variation: 5.5°W
                        </div>
                      </div>
                      <div className="kpi-card purple">
                        <h4>
                          Gyro Error
                        </h4>
                        <div className="value">
                          +0.2°
                        </div>
                        <div className="sub">
                          Last checked: 14 Jun
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Deviation
                        </h4>
                        <div className="value">
                          0.5° E
                        </div>
                        <div className="sub">
                          On current heading
                        </div>
                      </div>
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      Compass Error Log
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Time
                          </th>
                          <th>
                            Method
                          </th>
                          <th>
                            True Brg
                          </th>
                          <th>
                            Gyro Brg
                          </th>
                          <th>
                            Error
                          </th>
                          <th>
                            By
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            12:00
                          </td>
                          <td>
                            Sun azimuth
                          </td>
                          <td>
                            175.2°
                          </td>
                          <td>
                            175.4°
                          </td>
                          <td>
                            +0.2° High
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            18:30
                          </td>
                          <td>
                            Celestial (Polaris)
                          </td>
                          <td>
                            000.5°
                          </td>
                          <td>
                            000.8°
                          </td>
                          <td>
                            +0.3° High
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            06:00
                          </td>
                          <td>
                            Sun amplitude
                          </td>
                          <td>
                            065.8°
                          </td>
                          <td>
                            066.0°
                          </td>
                          <td>
                            +0.2° High
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Record Compass Error
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Time (UTC)
                        </label>
                        <input type="time" />
                      </div>
                      <div className="form-group">
                        <label>
                          Method
                        </label>
                        <select>
                          <option>
                            Sun azimuth
                          </option>
                          <option>
                            Sun amplitude
                          </option>
                          <option>
                            Celestial (Polaris)
                          </option>
                          <option>
                            Celestial (Star)
                          </option>
                          <option>
                            Transit bearing
                          </option>
                          <option>
                            Terrestrial
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          True Bearing (°)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 175.2" />
                      </div>
                      <div className="form-group">
                        <label>
                          Gyro Bearing (°)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 175.4" />
                      </div>
                      <div className="form-group">
                        <label>
                          Gyro Error
                        </label>
                        <input type="text" placeholder="Auto-calculated" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Observed By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Compass Error
                      </button>
                    </div>
                  </div>
                </div>
    </>
  );
};

export default NavEquipScreen;
