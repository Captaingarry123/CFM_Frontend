import React from 'react';

const MarpolScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-leaf" style={{ color: 'var(--gn)' }}></i>
                  MARPOL / Environmental
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['mp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Oil Record Book
                </button>
                <button type="button" className={`tb${(activeTabs['mp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Garbage Record
                </button>
                <button type="button" className={`tb${(activeTabs['mp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  OWS Status
                </button>
                <button type="button" className={`tb${(activeTabs['mp'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  SOPEP Equipment
                </button>
              </div>
              <div className={`tp${(activeTabs['mp'] ?? 0) === 0 ? ' active' : ''}`} id="mp-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-book"></i>
                  Oil Record Book Part I — Machinery Space Operations. 2/E entries for engine department.
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <strong>
                    ORB Part I Entries
                  </strong>
                  <button className="btn btn-primary" data-form-target="mp-orb-form">
                    <i className="fa-solid fa-plus"></i>
                    New Entry
                  </button>
                </div>
                <div className="se-form-panel se-form-panel--hidden" id="mp-orb-form">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="form-group">
                      <label>
                        Code
                      </label>
                      <select>
                        <option>
                          (C) Collection of oil residues
                        </option>
                        <option>
                          (D) Disposal of oil residues
                        </option>
                        <option>
                          (E) Discharge overboard through OWS
                        </option>
                        <option>
                          (G) Bunkering operations
                        </option>
                        <option>
                          (H) Condition of OWS
                        </option>
                        <option>
                          (I) Accidental discharge
                        </option>
                      </select>
                    </div>
                    <div className="form-group full">
                      <label>
                        Item Details
                      </label>
                      <textarea placeholder="Entry per MARPOL format..."></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Position
                      </label>
                      <input type="text" placeholder="Lat/Long or At Sea/Port" />
                    </div>
                    <div className="form-group">
                      <label>
                        Signed By
                      </label>
                      <input type="text" value="2/E - S. Kumar" readOnly />
                    </div>
                  </div>
                  <div className="form-actions">
                    <button className="btn btn-primary">
                      Save ORB Entry
                    </button>
                    <button className="btn btn-outline" data-form-target="mp-orb-form">
                      Cancel
                    </button>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Code
                      </th>
                      <th>
                        Details
                      </th>
                      <th>
                        Position
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        (C)
                      </td>
                      <td>
                        Bilge water collected from ER bilge wells — 2.5 m³ to slop tank
                      </td>
                      <td>
                        At Sea
                      </td>
                      <td>
                        2/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        (C)
                      </td>
                      <td>
                        Sludge from FO purifier — 0.8 m³ to sludge tank
                      </td>
                      <td>
                        At Sea
                      </td>
                      <td>
                        2/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        (G)
                      </td>
                      <td>
                        Received 450 MT VLSFO + 80 MT MDO, Fujairah
                      </td>
                      <td>
                        26°N 056°E
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['mp'] ?? 0) === 1 ? ' active' : ''}`} id="mp-1">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <strong>
                    Garbage Record Book
                  </strong>
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-plus"></i>
                    New Entry
                  </button>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Est. Amount
                      </th>
                      <th>
                        Method
                      </th>
                      <th>
                        Position
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        E (Machinery waste, oily rags)
                      </td>
                      <td>
                        0.2 m³
                      </td>
                      <td>
                        Retained onboard
                      </td>
                      <td>
                        At Sea
                      </td>
                      <td>
                        Wiper
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        E (Oil filters, gaskets)
                      </td>
                      <td>
                        0.3 m³
                      </td>
                      <td>
                        Landed ashore
                      </td>
                      <td>
                        Fujairah
                      </td>
                      <td>
                        2/E
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['mp'] ?? 0) === 2 ? ' active' : ''}`} id="mp-2">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      OWS Status
                    </h4>
                    <div className="value">
                      Operational
                    </div>
                    <div className="sub">
                      15 ppm alarm tested 8 Jun
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      Oil Content Monitor
                    </h4>
                    <div className="value">
                      Working
                    </div>
                    <div className="sub">
                      Calibrated May 2026
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Last Tested
                      </th>
                      <th>
                        Result
                      </th>
                      <th>
                        Next Test
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        OWS Operation Test
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Pass
                      </td>
                      <td>
                        22 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        15 ppm Alarm
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Triggered at 12 ppm
                      </td>
                      <td>
                        22 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        3-Way Valve
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Auto-close OK
                      </td>
                      <td>
                        22 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        OCM Calibration
                      </td>
                      <td>
                        15 May
                      </td>
                      <td>
                        Pass
                      </td>
                      <td>
                        15 Aug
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
              <div className={`tp${(activeTabs['mp'] ?? 0) === 3 ? ' active' : ''}`} id="mp-3">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-ship"></i>
                  SOPEP equipment maintained by 2/E — checked quarterly.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Qty
                      </th>
                      <th>
                        Last Checked
                      </th>
                      <th>
                        Condition
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Oil Absorbent Pads
                      </td>
                      <td>
                        ER Store #2
                      </td>
                      <td>
                        50 pads
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Good
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Oil Absorbent Booms
                      </td>
                      <td>
                        Deck Store
                      </td>
                      <td>
                        4 x 3m
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Good
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Portable Pump
                      </td>
                      <td>
                        ER Upper Platform
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Tested OK
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Oil Dispersant
                      </td>
                      <td>
                        ER Store #2
                      </td>
                      <td>
                        40 L
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Good, exp 2028
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Sawdust / Sand
                      </td>
                      <td>
                        ER Store #2
                      </td>
                      <td>
                        25 kg
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Dry, available
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SOPEP Manual
                      </td>
                      <td>
                        ECR + Bridge
                      </td>
                      <td>
                        2 copies
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Current Rev
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
    </>
  );
};

export default MarpolScreen;
