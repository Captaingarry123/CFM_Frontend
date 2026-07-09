import React from 'react';

const SparePartsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-boxes-stacked" style={{ color: 'var(--am)' }}></i>
                  Spare Parts (Electrical)
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['se'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('se', 0)}>
                  Stock Overview
                </button>
                <button type="button" className={`tb${(activeTabs['se'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('se', 1)}>
                  Critical Spares
                </button>
                <button type="button" className={`tb${(activeTabs['se'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('se', 2)}>
                  Search
                </button>
                <button type="button" className={`tb${(activeTabs['se'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('se', 3)}>
                  Min/Max Report
                </button>
              </div>
              <div className={`tp${(activeTabs['se'] ?? 0) === 0 ? ' active' : ''}`} id="se-0">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      Total Items
                    </h4>
                    <div className="value">
                      342
                    </div>
                    <div className="sub">
                      Electrical spare parts
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      Stock Value
                    </h4>
                    <div className="value">
                      $85K
                    </div>
                    <div className="sub">
                      Estimated
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      Below Minimum
                    </h4>
                    <div className="value">
                      4
                    </div>
                    <div className="sub">
                      Reorder required
                    </div>
                  </div>
                  <div className="kpi-card red">
                    <h4>
                      Critical Out
                    </h4>
                    <div className="value">
                      1
                    </div>
                    <div className="sub">
                      Radar magnetron
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Category
                      </th>
                      <th>
                        Items
                      </th>
                      <th>
                        Value
                      </th>
                      <th>
                        Below Min
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Switchboard Components
                      </td>
                      <td>
                        45
                      </td>
                      <td>
                        $18,500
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
                        Motors & Windings
                      </td>
                      <td>
                        28
                      </td>
                      <td>
                        $12,000
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-warning">
                          Low
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Navigation Electronics
                      </td>
                      <td>
                        35
                      </td>
                      <td>
                        $22,000
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-danger">
                          Critical
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Lighting (bulbs, drivers)
                      </td>
                      <td>
                        60
                      </td>
                      <td>
                        $4,500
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
                        UPS Batteries
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        $8,000
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-warning">
                          Low
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cable & Connectors
                      </td>
                      <td>
                        85
                      </td>
                      <td>
                        $6,000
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
                        PLC & Automation
                      </td>
                      <td>
                        22
                      </td>
                      <td>
                        $9,000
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
                        Communication
                      </td>
                      <td>
                        18
                      </td>
                      <td>
                        $5,000
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-warning">
                          Low
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['se'] ?? 0) === 1 ? ' active' : ''}`} id="se-1">
                <div className="alert-box alert-danger">
                  <i className="fa-solid fa-exclamation-circle"></i>
                  <strong>
                    1 critical spare not in stock:
                  </strong>
                  X-band radar magnetron. Requisition submitted â€” expected delivery at Busan.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Part
                      </th>
                      <th>
                        For Equipment
                      </th>
                      <th>
                        Stock
                      </th>
                      <th>
                        Min
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        ETA
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        X-band Magnetron
                      </td>
                      <td>
                        Furuno FAR-2228
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-danger">
                          OUT
                        </span>
                      </td>
                      <td>
                        Busan 18 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AVR Module
                      </td>
                      <td>
                        All generators
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        â€”
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ACB Contact Kit
                      </td>
                      <td>
                        Main Switchboard
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        â€”
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Governor Actuator
                      </td>
                      <td>
                        Emergency Gen
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        â€”
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PLC CPU Module
                      </td>
                      <td>
                        ABB AC800M
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        â€”
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EPIRB Battery
                      </td>
                      <td>
                        McMurdo E8
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        â€”
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['se'] ?? 0) === 2 ? ' active' : ''}`} id="se-2">
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Search Parts
                    </label>
                    <input type="text" placeholder="Part name, number, or equipment..." />
                  </div>
                  <div className="form-group">
                    <label>
                      Category
                    </label>
                    <select>
                      <option>
                        All Categories
                      </option>
                      <option>
                        Switchboard
                      </option>
                      <option>
                        Motors
                      </option>
                      <option>
                        Navigation
                      </option>
                      <option>
                        Lighting
                      </option>
                      <option>
                        UPS
                      </option>
                      <option>
                        Cable
                      </option>
                      <option>
                        PLC
                      </option>
                      <option>
                        Communication
                      </option>
                    </select>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Part #
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        For Equipment
                      </th>
                      <th>
                        Stock
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        EL-SP-0121
                      </td>
                      <td>
                        Contactor LC1D80 (Schneider)
                      </td>
                      <td>
                        Motor starters
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        Elec Store A3
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Details
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-SP-0122
                      </td>
                      <td>
                        Overload relay LRD-340 (Schneider)
                      </td>
                      <td>
                        Motor starters
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        Elec Store A3
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Details
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EL-SP-0201
                      </td>
                      <td>
                        LED panel 600Ã—600 40W
                      </td>
                      <td>
                        Accommodation
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        Elec Store B1
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Details
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['se'] ?? 0) === 3 ? ' active' : ''}`} id="se-3">
                <div className="alert-box alert-warning">
                  <i className="fa-solid fa-exclamation-triangle"></i>
                  <strong>
                    4 items below minimum stock level.
                  </strong>
                  Requisitions should be raised.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Part
                      </th>
                      <th>
                        Stock
                      </th>
                      <th>
                        Minimum
                      </th>
                      <th>
                        Deficit
                      </th>
                      <th>
                        Requisition
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        X-band Magnetron
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        REQ-EL-089
                      </td>
                      <td>
                        <span className="status status-warning">
                          Ordered â€” ETA Busan
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS Battery 12V 18Ah
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        REQ-EL-090
                      </td>
                      <td>
                        <span className="status status-warning">
                          Ordered
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        VHF antenna cable (per m)
                      </td>
                      <td>
                        5
                      </td>
                      <td>
                        10
                      </td>
                      <td>
                        5
                      </td>
                      <td>
                        â€”
                      </td>
                      <td>
                        <span className="status status-danger">
                          Not ordered
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Motor bearing 6208-2RS
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        â€”
                      </td>
                      <td>
                        <span className="status status-danger">
                          Not ordered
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

export default SparePartsScreen;
