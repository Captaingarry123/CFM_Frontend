import React from 'react';

const LightingScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-lightbulb" style={{ color: 'var(--am)' }}></i>
                  Lighting Systems
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['lt'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('lt', 0)}>
                  Navigation Lights
                </button>
                <button type="button" className={`tb${(activeTabs['lt'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('lt', 1)}>
                  Emergency Lighting
                </button>
                <button type="button" className={`tb${(activeTabs['lt'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('lt', 2)}>
                  General Lighting
                </button>
                <button type="button" className={`tb${(activeTabs['lt'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('lt', 3)}>
                  Test Records
                </button>
              </div>
              <div className={`tp${(activeTabs['lt'] ?? 0) === 0 ? ' active' : ''}`} id="lt-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  <strong>
                    COLREG:
                  </strong>
                  Navigation lights must be checked daily and logged. Spare bulbs kept in bridge store.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Light
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Last Tested
                      </th>
                      <th>
                        Spare Available
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Masthead Fwd
                      </td>
                      <td>
                        Foremast
                      </td>
                      <td>
                        LED 25W
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        Yes (2)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Masthead Aft
                      </td>
                      <td>
                        Mainmast
                      </td>
                      <td>
                        LED 25W
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        Yes (2)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Port Side
                      </td>
                      <td>
                        Bridge wing
                      </td>
                      <td>
                        LED 15W
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        Yes (1)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Starboard Side
                      </td>
                      <td>
                        Bridge wing
                      </td>
                      <td>
                        LED 15W
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        Yes (1)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Stern Light
                      </td>
                      <td>
                        Poop deck
                      </td>
                      <td>
                        LED 15W
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        Yes (1)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Anchor Light
                      </td>
                      <td>
                        Foremast
                      </td>
                      <td>
                        LED 25W
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        Yes (2)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        NUC Lights (pair)
                      </td>
                      <td>
                        Foremast
                      </td>
                      <td>
                        LED 25W
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        Yes (2)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['lt'] ?? 0) === 1 ? ' active' : ''}`} id="lt-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Area
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Battery Backup
                      </th>
                      <th>
                        Duration
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Last Tested
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Engine Room
                      </td>
                      <td>
                        Self-contained LED
                      </td>
                      <td>
                        NiCd
                      </td>
                      <td>
                        3 hours
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        1 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Accommodation corridors
                      </td>
                      <td>
                        Self-contained LED
                      </td>
                      <td>
                        NiCd
                      </td>
                      <td>
                        3 hours
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        1 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bridge
                      </td>
                      <td>
                        UPS fed
                      </td>
                      <td>
                        UPS-01
                      </td>
                      <td>
                        45 min
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        1 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Muster stations
                      </td>
                      <td>
                        Self-contained LED
                      </td>
                      <td>
                        NiCd
                      </td>
                      <td>
                        3 hours
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        1 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Lifeboat embarkation
                      </td>
                      <td>
                        Self-contained LED
                      </td>
                      <td>
                        NiCd
                      </td>
                      <td>
                        3 hours
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        1 Jun
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['lt'] ?? 0) === 2 ? ' active' : ''}`} id="lt-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Area / Deck
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Quantity
                      </th>
                      <th>
                        Faulty
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Bridge Deck
                      </td>
                      <td>
                        LED panel + spot
                      </td>
                      <td>
                        42
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Boat Deck
                      </td>
                      <td>
                        LED panel
                      </td>
                      <td>
                        28
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-warning">
                          1 faulty
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Upper Deck (Accom)
                      </td>
                      <td>
                        LED panel
                      </td>
                      <td>
                        56
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Main Deck
                      </td>
                      <td>
                        LED floodlight
                      </td>
                      <td>
                        24
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Engine Room
                      </td>
                      <td>
                        LED watertight
                      </td>
                      <td>
                        48
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        <span className="status status-warning">
                          2 faulty
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo holds
                      </td>
                      <td>
                        Ex-rated LED
                      </td>
                      <td>
                        32
                      </td>
                      <td>
                        0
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
              <div className={`tp${(activeTabs['lt'] ?? 0) === 3 ? ' active' : ''}`} id="lt-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Test Type
                      </th>
                      <th>
                        Area
                      </th>
                      <th>
                        Result
                      </th>
                      <th>
                        Findings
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
                        Navigation lights daily check
                      </td>
                      <td>
                        All
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                      <td>
                        All operational
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Emergency lighting monthly test
                      </td>
                      <td>
                        All areas
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                      <td>
                        All self-contained units OK
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 Mar
                      </td>
                      <td>
                        Emergency lighting 3-hour test
                      </td>
                      <td>
                        All areas
                      </td>
                      <td>
                        <span className="status status-good">
                          PASS
                        </span>
                      </td>
                      <td>
                        2 units replaced (ER corridor)
                      </td>
                      <td>
                        ETO
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  Record Lighting Test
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
                      Test Type
                    </label>
                    <select>
                      <option>
                        Navigation lights daily check
                      </option>
                      <option>
                        Emergency lighting monthly test
                      </option>
                      <option>
                        Emergency lighting 3-hour test
                      </option>
                      <option>
                        Deck lighting check
                      </option>
                      <option>
                        ER lighting check
                      </option>
                      <option>
                        Signal light test
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Area
                    </label>
                    <select>
                      <option>
                        All
                      </option>
                      <option>
                        All areas
                      </option>
                      <option>
                        Bridge
                      </option>
                      <option>
                        Engine Room
                      </option>
                      <option>
                        Accommodation
                      </option>
                      <option>
                        Deck
                      </option>
                      <option>
                        Muster Stations
                      </option>
                      <option>
                        Cargo Holds
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Result
                    </label>
                    <select>
                      <option>
                        PASS
                      </option>
                      <option>
                        FAIL
                      </option>
                      <option>
                        Partial â€” see findings
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Findings
                    </label>
                    <textarea placeholder="e.g., All operational, or describe defects found..."></textarea>
                  </div>
                  <div className="form-group">
                    <label>
                      Tested By
                    </label>
                    <input type="text" value="ETO" readOnly />
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-save"></i>
                    Save Test Record
                  </button>
                </div>
              </div>
            </div>
    </>
  );
};

export default LightingScreen;
