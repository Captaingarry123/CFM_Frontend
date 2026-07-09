import React from 'react';

const StabilityScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-scale-balanced" style={{ color: 'var(--bl)' }}></i>
                    Stability & Ballast Management
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['sb'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('sb', 0)}>
                    Current Condition
                  </button>
                  <button type="button" className={`tb${(activeTabs['sb'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('sb', 1)}>
                    Ballast Tanks
                  </button>
                  <button type="button" className={`tb${(activeTabs['sb'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('sb', 2)}>
                    Stability Calculator
                  </button>
                  <button type="button" className={`tb${(activeTabs['sb'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('sb', 3)}>
                    Ballast Water Management
                  </button>
                </div>
                <div className={`tp${(activeTabs['sb'] ?? 0) === 0 ? ' active' : ''}`} id="sb-0">
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        GM
                      </h4>
                      <div className="val" style={{ color: 'var(--gn)' }}>
                        1.48m
                      </div>
                      <div className="sub">
                        Min required: 0.15m ✓
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Trim
                      </h4>
                      <div className="val" style={{ color: 'var(--bl)' }}>
                        0.9m
                      </div>
                      <div className="sub">
                        By stern — acceptable
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                      <h4>
                        Heel
                      </h4>
                      <div className="val" style={{ color: 'var(--am)' }}>
                        0.2°
                      </div>
                      <div className="sub">
                        Port — within limits
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--tl)' }}>
                      <h4>
                        Displacement
                      </h4>
                      <div className="val" style={{ color: 'var(--tl)' }}>
                        52,400
                      </div>
                      <div className="sub">
                        MT — summer mark: 55,800 MT
                      </div>
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    Current Stability Summary
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Parameter
                      </th>
                      <th>
                        Value
                      </th>
                      <th>
                        Limit
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        GM (metacentric height)
                      </td>
                      <td>
                        1.48m
                      </td>
                      <td>
                        ≥ 0.15m
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        GZ at 30°
                      </td>
                      <td>
                        0.52m
                      </td>
                      <td>
                        ≥ 0.20m
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Area under GZ 0-30°
                      </td>
                      <td>
                        0.082 m·rad
                      </td>
                      <td>
                        ≥ 0.055
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Area under GZ 30-40°
                      </td>
                      <td>
                        0.034 m·rad
                      </td>
                      <td>
                        ≥ 0.030
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Maximum GZ angle
                      </td>
                      <td>
                        38°
                      </td>
                      <td>
                        ≥ 25°
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Free surface correction
                      </td>
                      <td>
                        0.08m
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="b bl">
                          Info
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['sb'] ?? 0) === 1 ? ' active' : ''}`} id="sb-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Ballast Tank Status
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Tank
                      </th>
                      <th>
                        Capacity (m³)
                      </th>
                      <th>
                        Current (m³)
                      </th>
                      <th>
                        Fill %
                      </th>
                      <th>
                        SG
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Fore Peak
                      </td>
                      <td>
                        450
                      </td>
                      <td>
                        320
                      </td>
                      <td>
                        71%
                      </td>
                      <td>
                        1.025
                      </td>
                      <td>
                        <span className="b gn">
                          Stable
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Aft Peak
                      </td>
                      <td>
                        380
                      </td>
                      <td>
                        280
                      </td>
                      <td>
                        74%
                      </td>
                      <td>
                        1.025
                      </td>
                      <td>
                        <span className="b gn">
                          Stable
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        No.1 DB (P)
                      </td>
                      <td>
                        620
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        0%
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="b gy">
                          Empty
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        No.1 DB (S)
                      </td>
                      <td>
                        620
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        0%
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="b gy">
                          Empty
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        No.2 DB (P)
                      </td>
                      <td>
                        580
                      </td>
                      <td>
                        200
                      </td>
                      <td>
                        34%
                      </td>
                      <td>
                        1.025
                      </td>
                      <td>
                        <span className="b am">
                          Partial
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        No.2 DB (S)
                      </td>
                      <td>
                        580
                      </td>
                      <td>
                        200
                      </td>
                      <td>
                        34%
                      </td>
                      <td>
                        1.025
                      </td>
                      <td>
                        <span className="b am">
                          Partial
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        No.3 Topside (P)
                      </td>
                      <td>
                        420
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        0%
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="b gy">
                          Empty
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        No.3 Topside (S)
                      </td>
                      <td>
                        420
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        0%
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="b gy">
                          Empty
                        </span>
                      </td>
                    </tr>
                  </table>
                  <p style={{ fontSize: '12px', color: 'var(--text2)', marginTop: '8px' }}>
                    <strong>
                      Total ballast:
                    </strong>
                    1,000 m³ of 4,070 m³ capacity (24.6%)
                  </p>
                </div>
                <div className={`tp${(activeTabs['sb'] ?? 0) === 2 ? ' active' : ''}`} id="sb-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Stability Calculator
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Lightship Weight (MT)
                      </label>
                      <input type="number" value="9800" />
                    </div>
                    <div className="fi">
                      <label>
                        Cargo (MT)
                      </label>
                      <input type="number" value="33200" />
                    </div>
                    <div className="fi">
                      <label>
                        Ballast (MT)
                      </label>
                      <input type="number" value="1025" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Fuel Oil (MT)
                      </label>
                      <input type="number" value="1850" />
                    </div>
                    <div className="fi">
                      <label>
                        Diesel Oil (MT)
                      </label>
                      <input type="number" value="320" />
                    </div>
                    <div className="fi">
                      <label>
                        Fresh Water (MT)
                      </label>
                      <input type="number" value="180" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Stores & Provisions (MT)
                      </label>
                      <input type="number" value="45" />
                    </div>
                    <div className="fi">
                      <label>
                        Constant (MT)
                      </label>
                      <input type="number" value="150" />
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-calculator"></i>
                      Calculate Stability
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-file-export"></i>
                      Export to Loading Computer
                    </button>
                  </div>
                </div>
                <div className={`tp${(activeTabs['sb'] ?? 0) === 3 ? ' active' : ''}`} id="sb-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Ballast Water Management Plan (BWMP)
                  </h4>
                  <div className="info-bar" style={{ background: '#E0F2F1', borderColor: 'var(--tl)' }}>
                    <i className="fa-solid fa-leaf" style={{ color: 'var(--tl)' }}></i>
                    BWM Convention D-2 standard. BWTS: Alfa Laval PureBallast — installed and operational.
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Tank
                      </th>
                      <th>
                        Water Origin
                      </th>
                      <th>
                        Lat/Long
                      </th>
                      <th>
                        Date Loaded
                      </th>
                      <th>
                        Treated (BWTS)
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Fore Peak
                      </td>
                      <td>
                        Jebel Ali
                      </td>
                      <td>
                        25.0°N 55.1°E
                      </td>
                      <td>
                        08 Jun 2026
                      </td>
                      <td>
                        <span className="b gn">
                          Yes
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          Compliant
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Aft Peak
                      </td>
                      <td>
                        Singapore
                      </td>
                      <td>
                        1.3°N 103.8°E
                      </td>
                      <td>
                        25 May 2026
                      </td>
                      <td>
                        <span className="b gn">
                          Yes
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          Compliant
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        No.2 DB (P/S)
                      </td>
                      <td>
                        Jebel Ali
                      </td>
                      <td>
                        25.0°N 55.1°E
                      </td>
                      <td>
                        09 Jun 2026
                      </td>
                      <td>
                        <span className="b gn">
                          Yes
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          Compliant
                        </span>
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Add Ballast Operation Entry
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Operation
                      </label>
                      <select>
                        <option>
                          Ballast intake
                        </option>
                        <option>
                          Ballast discharge
                        </option>
                        <option>
                          Internal transfer
                        </option>
                        <option>
                          BWTS treatment
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Tank
                      </label>
                      <select>
                        <option>
                          Fore Peak
                        </option>
                        <option>
                          Aft Peak
                        </option>
                        <option>
                          No.1 DB (P)
                        </option>
                        <option>
                          No.1 DB (S)
                        </option>
                        <option>
                          No.2 DB (P)
                        </option>
                        <option>
                          No.2 DB (S)
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Date/Time
                      </label>
                      <input type="datetime-local" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Volume (m³)
                      </label>
                      <input type="number" placeholder="Volume" />
                    </div>
                    <div className="fi">
                      <label>
                        Position (Lat/Long)
                      </label>
                      <input type="text" placeholder="e.g., 25.0°N 55.1°E" />
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Record Operation
                  </button>
                </div>
              </div>
    </>
  );
};

export default StabilityScreen;
