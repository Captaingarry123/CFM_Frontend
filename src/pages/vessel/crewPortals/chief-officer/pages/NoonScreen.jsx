import React from 'react';

const NoonScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-clock" style={{ color: 'var(--tl)' }}></i>
                    Noon Report
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['nr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('nr', 0)}>
                    Today's Report
                  </button>
                  <button type="button" className={`tb${(activeTabs['nr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('nr', 1)}>
                    Submit Report
                  </button>
                  <button type="button" className={`tb${(activeTabs['nr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('nr', 2)}>
                    History
                  </button>
                </div>
                <div className={`tp${(activeTabs['nr'] ?? 0) === 0 ? ' active' : ''}`} id="nr-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Noon Report — 11 Jun 2026
                  </h4>
                  <table className="tbl">
                    <tr>
                      <td>
                        <strong>
                          Position
                        </strong>
                      </td>
                      <td>
                        22°45.0N, 59°30.0E
                      </td>
                      <td>
                        <strong>
                          Course
                        </strong>
                      </td>
                      <td>
                        285°
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Speed Made Good
                        </strong>
                      </td>
                      <td>
                        12.3 kts
                      </td>
                      <td>
                        <strong>
                          Distance 24h
                        </strong>
                      </td>
                      <td>
                        295 NM
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Distance to Go
                        </strong>
                      </td>
                      <td>
                        4,820 NM
                      </td>
                      <td>
                        <strong>
                          ETA Rotterdam
                        </strong>
                      </td>
                      <td>
                        28 Jun 12:00
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Wind
                        </strong>
                      </td>
                      <td>
                        SW 15 kts
                      </td>
                      <td>
                        <strong>
                          Sea State
                        </strong>
                      </td>
                      <td>
                        Moderate (Bf 4)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Swell
                        </strong>
                      </td>
                      <td>
                        SW 2.0m
                      </td>
                      <td>
                        <strong>
                          Visibility
                        </strong>
                      </td>
                      <td>
                        Good (>10 NM)
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Fuel Consumption (24h)
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Fuel Type
                      </th>
                      <th>
                        M/E
                      </th>
                      <th>
                        A/E
                      </th>
                      <th>
                        Boiler
                      </th>
                      <th>
                        Total
                      </th>
                      <th>
                        ROB
                      </th>
                    </tr>
                    <tr>
                      <td>
                        VLSFO 0.5%
                      </td>
                      <td>
                        28.5 MT
                      </td>
                      <td>
                        3.2 MT
                      </td>
                      <td>
                        0.8 MT
                      </td>
                      <td>
                        32.5 MT
                      </td>
                      <td>
                        620 MT
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MGO
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        85 MT
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['nr'] ?? 0) === 1 ? ' active' : ''}`} id="nr-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Submit Noon Report
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Time (LT)
                      </label>
                      <input type="time" value="12:00" />
                    </div>
                    <div className="fi">
                      <label>
                        Time Zone
                      </label>
                      <input type="text" placeholder="e.g., UTC+4" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Latitude
                      </label>
                      <input type="text" placeholder="e.g., 22°45.0N" />
                    </div>
                    <div className="fi">
                      <label>
                        Longitude
                      </label>
                      <input type="text" placeholder="e.g., 59°30.0E" />
                    </div>
                    <div className="fi">
                      <label>
                        Course
                      </label>
                      <input type="number" placeholder="285" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Speed (kts)
                      </label>
                      <input type="number" step="0.1" placeholder="12.3" />
                    </div>
                    <div className="fi">
                      <label>
                        RPM
                      </label>
                      <input type="number" placeholder="85" />
                    </div>
                    <div className="fi">
                      <label>
                        Slip (%)
                      </label>
                      <input type="number" step="0.1" placeholder="3.2" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Wind Dir/Force
                      </label>
                      <input type="text" placeholder="SW 15 kts" />
                    </div>
                    <div className="fi">
                      <label>
                        Sea State (Bf)
                      </label>
                      <select>
                        <option>
                          0 — Calm
                        </option>
                        <option>
                          1 — Light air
                        </option>
                        <option>
                          2 — Light breeze
                        </option>
                        <option>
                          3 — Gentle breeze
                        </option>
                        <option selected>
                          4 — Moderate
                        </option>
                        <option>
                          5 — Fresh breeze
                        </option>
                        <option>
                          6 — Strong breeze
                        </option>
                        <option>
                          7 — Near gale
                        </option>
                      </select>
                    </div>
                  </div>
                  <h4 style={{ margin: '12px 0 8px' }}>
                    Fuel (24h)
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        M/E VLSFO (MT)
                      </label>
                      <input type="number" step="0.1" />
                    </div>
                    <div className="fi">
                      <label>
                        A/E VLSFO (MT)
                      </label>
                      <input type="number" step="0.1" />
                    </div>
                    <div className="fi">
                      <label>
                        Boiler (MT)
                      </label>
                      <input type="number" step="0.1" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        ROB VLSFO (MT)
                      </label>
                      <input type="number" step="0.1" />
                    </div>
                    <div className="fi">
                      <label>
                        ROB MGO (MT)
                      </label>
                      <input type="number" step="0.1" />
                    </div>
                    <div className="fi">
                      <label>
                        FW ROB (MT)
                      </label>
                      <input type="number" step="0.1" />
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit Noon Report
                  </button>
                </div>
                <div className={`tp${(activeTabs['nr'] ?? 0) === 2 ? ' active' : ''}`} id="nr-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Noon Report History
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Position
                      </th>
                      <th>
                        Dist (NM)
                      </th>
                      <th>
                        Speed
                      </th>
                      <th>
                        FO Cons
                      </th>
                      <th>
                        Weather
                      </th>
                    </tr>
                    <tr>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        22°45N 59°30E
                      </td>
                      <td>
                        295
                      </td>
                      <td>
                        12.3
                      </td>
                      <td>
                        32.5
                      </td>
                      <td>
                        Bf 4 SW
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        24°10N 56°20E
                      </td>
                      <td>
                        302
                      </td>
                      <td>
                        12.6
                      </td>
                      <td>
                        33.1
                      </td>
                      <td>
                        Bf 3 S
                      </td>
                    </tr>
                    <tr>
                      <td>
                        09 Jun
                      </td>
                      <td>
                        25°00N 55°06E
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        8.2
                      </td>
                      <td>
                        Bf 2 SE
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default NoonScreen;
