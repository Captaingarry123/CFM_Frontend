import React from 'react';

const MainEngScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-gears" style={{ color: 'var(--brand)' }}></i>
                        Main Engine
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['me'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('me', 0)}>
                        Engine Overview
                      </button>
                      <button type="button" className={`tb${(activeTabs['me'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('me', 1)}>
                        Cylinder Data
                      </button>
                      <button type="button" className={`tb${(activeTabs['me'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('me', 2)}>
                        Performance Log
                      </button>
                      <button type="button" className={`tb${(activeTabs['me'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('me', 3)}>
                        Crankshaft Deflection
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['me'] ?? 0) === 0 ? ' active' : ''}`} id="me-0">
                      <div className="section-title">
                        <i className="fa-solid fa-gears"></i>
                        Main Engine — MAN B&W 6S50ME-C8.5
                      </div>
                      <div className="fg-row">
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              Maker
                            </span>
                            <span>
                              MAN Energy Solutions
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Type
                            </span>
                            <span>
                              6S50ME-C8.5 (2-Stroke)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              MCR
                            </span>
                            <span>
                              7,700 kW @ 127 RPM
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Bore × Stroke
                            </span>
                            <span>
                              500mm × 2,000mm
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Cylinders
                            </span>
                            <span>
                              6
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Fuel
                            </span>
                            <span>
                              VLSFO / LSMGO (dual)
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              Running Hours
                            </span>
                            <span style={{ fontWeight: '700' }}>
                              14,872
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Current RPM
                            </span>
                            <span>
                              78.2
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Current Load
                            </span>
                            <span>
                              72.4% MCR
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              SFOC
                            </span>
                            <span>
                              168.2 g/kWh
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Last Major OVH
                            </span>
                            <span>
                              Mar 2024 (delivery)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Next Major OVH
                            </span>
                            <span>
                              DD 2027 (CDX/DMO/2026-0001)
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['me'] ?? 0) === 1 ? ' active' : ''}`} id="me-1">
                      <div className="section-title">
                        <i className="fa-solid fa-table-cells"></i>
                        Cylinder Data — Latest Readings
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Parameter
                            </th>
                            <th>
                              Cyl 1
                            </th>
                            <th>
                              Cyl 2
                            </th>
                            <th>
                              Cyl 3
                            </th>
                            <th>
                              Cyl 4
                            </th>
                            <th>
                              Cyl 5
                            </th>
                            <th>
                              Cyl 6
                            </th>
                            <th>
                              Avg
                            </th>
                            <th>
                              Limit
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              Exhaust Gas Temp (°C)
                            </td>
                            <td>
                              345
                            </td>
                            <td>
                              348
                            </td>
                            <td>
                              352
                            </td>
                            <td>
                              346
                            </td>
                            <td>
                              350
                            </td>
                            <td>
                              347
                            </td>
                            <td>
                              348
                            </td>
                            <td>
                              420
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Jacket CW Out (°C)
                            </td>
                            <td>
                              78
                            </td>
                            <td>
                              79
                            </td>
                            <td>
                              80
                            </td>
                            <td>
                              78
                            </td>
                            <td>
                              79
                            </td>
                            <td>
                              79
                            </td>
                            <td>
                              78.8
                            </td>
                            <td>
                              85
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Piston CO Out (°C)
                            </td>
                            <td>
                              52
                            </td>
                            <td>
                              54
                            </td>
                            <td>
                              56
                            </td>
                            <td>
                              53
                            </td>
                            <td>
                              55
                            </td>
                            <td>
                              54
                            </td>
                            <td>
                              54.0
                            </td>
                            <td>
                              65
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Fuel Pump Index
                            </td>
                            <td>
                              62
                            </td>
                            <td>
                              63
                            </td>
                            <td>
                              64
                            </td>
                            <td>
                              62
                            </td>
                            <td>
                              63
                            </td>
                            <td>
                              62
                            </td>
                            <td>
                              62.7
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                          <tr>
                            <td>
                              VIT Position
                            </td>
                            <td>
                              8
                            </td>
                            <td>
                              8
                            </td>
                            <td>
                              8
                            </td>
                            <td>
                              8
                            </td>
                            <td>
                              8
                            </td>
                            <td>
                              8
                            </td>
                            <td>
                              8.0
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Pmax (bar)
                            </td>
                            <td>
                              142
                            </td>
                            <td>
                              144
                            </td>
                            <td>
                              145
                            </td>
                            <td>
                              143
                            </td>
                            <td>
                              144
                            </td>
                            <td>
                              143
                            </td>
                            <td>
                              143.5
                            </td>
                            <td>
                              155
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Compression Press (bar)
                            </td>
                            <td>
                              128
                            </td>
                            <td>
                              130
                            </td>
                            <td>
                              131
                            </td>
                            <td>
                              129
                            </td>
                            <td>
                              130
                            </td>
                            <td>
                              129
                            </td>
                            <td>
                              129.5
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          Enter New Cylinder Reading
                        </label>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fg">
                          <label>
                            ME RPM
                          </label>
                          <input type="number" placeholder="RPM" />
                        </div>
                        <div className="fg">
                          <label>
                            ME Load %
                          </label>
                          <input type="number" placeholder="%" />
                        </div>
                      </div>
                      <div className="fg-row" style={{ marginTop: '8px' }}>
                        <div className="fg">
                          <label>
                            Cyl 1 EGT (°C)
                          </label>
                          <input type="number" />
                        </div>
                        <div className="fg">
                          <label>
                            Cyl 2 EGT (°C)
                          </label>
                          <input type="number" />
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Cyl 3 EGT (°C)
                          </label>
                          <input type="number" />
                        </div>
                        <div className="fg">
                          <label>
                            Cyl 4 EGT (°C)
                          </label>
                          <input type="number" />
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Cyl 5 EGT (°C)
                          </label>
                          <input type="number" />
                        </div>
                        <div className="fg">
                          <label>
                            Cyl 6 EGT (°C)
                          </label>
                          <input type="number" />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                        <i className="fa-solid fa-save"></i>
                        Save Cylinder Data
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['me'] ?? 0) === 2 ? ' active' : ''}`} id="me-2">
                      <div className="section-title">
                        <i className="fa-solid fa-chart-bar"></i>
                        ME Performance Log
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              RH
                            </th>
                            <th>
                              RPM
                            </th>
                            <th>
                              Load %
                            </th>
                            <th>
                              SFOC
                            </th>
                            <th>
                              EGT Avg
                            </th>
                            <th>
                              Scav Air
                            </th>
                            <th>
                              FO Press
                            </th>
                            <th>
                              LO Press
                            </th>
                            <th>
                              T/C Vib
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              06 Jun
                            </td>
                            <td>
                              14,872
                            </td>
                            <td>
                              78.2
                            </td>
                            <td>
                              72.4%
                            </td>
                            <td>
                              168.2
                            </td>
                            <td>
                              348°C
                            </td>
                            <td>
                              2.1 bar
                            </td>
                            <td>
                              8.2
                            </td>
                            <td>
                              3.8
                            </td>
                            <td style={{ color: 'var(--warn)' }}>
                              4.2
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              14,856
                            </td>
                            <td>
                              78.0
                            </td>
                            <td>
                              72.0%
                            </td>
                            <td>
                              168.5
                            </td>
                            <td>
                              347°C
                            </td>
                            <td>
                              2.1 bar
                            </td>
                            <td>
                              8.2
                            </td>
                            <td>
                              3.8
                            </td>
                            <td>
                              4.1
                            </td>
                          </tr>
                          <tr>
                            <td>
                              04 Jun
                            </td>
                            <td>
                              14,840
                            </td>
                            <td>
                              78.4
                            </td>
                            <td>
                              72.8%
                            </td>
                            <td>
                              167.9
                            </td>
                            <td>
                              349°C
                            </td>
                            <td>
                              2.1 bar
                            </td>
                            <td>
                              8.3
                            </td>
                            <td>
                              3.8
                            </td>
                            <td>
                              4.1
                            </td>
                          </tr>
                          <tr>
                            <td>
                              03 Jun
                            </td>
                            <td>
                              14,823
                            </td>
                            <td>
                              77.8
                            </td>
                            <td>
                              71.6%
                            </td>
                            <td>
                              168.8
                            </td>
                            <td>
                              346°C
                            </td>
                            <td>
                              2.1 bar
                            </td>
                            <td>
                              8.2
                            </td>
                            <td>
                              3.9
                            </td>
                            <td>
                              4.0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              02 Jun
                            </td>
                            <td>
                              14,807
                            </td>
                            <td>
                              78.0
                            </td>
                            <td>
                              72.2%
                            </td>
                            <td>
                              168.4
                            </td>
                            <td>
                              348°C
                            </td>
                            <td>
                              2.1 bar
                            </td>
                            <td>
                              8.2
                            </td>
                            <td>
                              3.8
                            </td>
                            <td>
                              4.0
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['me'] ?? 0) === 3 ? ' active' : ''}`} id="me-3">
                      <div className="section-title">
                        <i className="fa-solid fa-ruler-combined"></i>
                        Crankshaft Deflection Measurements
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '14px' }}>
                        Class PMS item. Last measurement: 15 Apr 2026 at 13,543 RH. Next due: every 6 months or at DD.
                      </p>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Position
                            </th>
                            <th>
                              Cyl 1
                            </th>
                            <th>
                              Cyl 2
                            </th>
                            <th>
                              Cyl 3
                            </th>
                            <th>
                              Cyl 4
                            </th>
                            <th>
                              Cyl 5
                            </th>
                            <th>
                              Cyl 6
                            </th>
                            <th>
                              Limit
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              Top (mm)
                            </td>
                            <td>
                              +0.02
                            </td>
                            <td>
                              +0.01
                            </td>
                            <td>
                              -0.01
                            </td>
                            <td>
                              +0.02
                            </td>
                            <td>
                              +0.01
                            </td>
                            <td>
                              0.00
                            </td>
                            <td>
                              ±0.10
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Bottom (mm)
                            </td>
                            <td>
                              -0.03
                            </td>
                            <td>
                              -0.02
                            </td>
                            <td>
                              +0.01
                            </td>
                            <td>
                              -0.02
                            </td>
                            <td>
                              -0.01
                            </td>
                            <td>
                              -0.02
                            </td>
                            <td>
                              ±0.10
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Port (mm)
                            </td>
                            <td>
                              +0.01
                            </td>
                            <td>
                              0.00
                            </td>
                            <td>
                              +0.01
                            </td>
                            <td>
                              +0.01
                            </td>
                            <td>
                              0.00
                            </td>
                            <td>
                              +0.01
                            </td>
                            <td>
                              ±0.10
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Stbd (mm)
                            </td>
                            <td>
                              -0.01
                            </td>
                            <td>
                              +0.01
                            </td>
                            <td>
                              -0.01
                            </td>
                            <td>
                              0.00
                            </td>
                            <td>
                              +0.01
                            </td>
                            <td>
                              0.00
                            </td>
                            <td>
                              ±0.10
                            </td>
                          </tr>
                          <tr style={{ fontWeight: '600' }}>
                            <td>
                              Deflection
                            </td>
                            <td>
                              0.05
                            </td>
                            <td>
                              0.03
                            </td>
                            <td>
                              0.02
                            </td>
                            <td>
                              0.04
                            </td>
                            <td>
                              0.02
                            </td>
                            <td>
                              0.02
                            </td>
                            <td>
                              0.10 max
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div style={{ marginTop: '12px' }}>
                        <span className="sts sts-g">
                          All within limits
                        </span>
                        — No class action required.
                      </div>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          Enter New Deflection Reading
                        </label>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fg">
                          <label>
                            ME Running Hours
                          </label>
                          <input type="number" />
                        </div>
                        <div className="fg">
                          <label>
                            Measured By
                          </label>
                          <select>
                            <option>
                              C/E
                            </option>
                            <option>
                              2/E
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Readings (one row per cylinder)
                        </label>
                        <textarea placeholder="Enter deflection values for each cylinder at T, B, P, S positions..."></textarea>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Submit Deflection Report
                      </button>
                    </div>
                  </div>
    </>
  );
};

export default MainEngScreen;
