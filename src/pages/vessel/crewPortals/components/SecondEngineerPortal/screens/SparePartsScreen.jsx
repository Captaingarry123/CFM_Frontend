import React from 'react';

const SparePartsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-puzzle-piece" style={{ color: 'var(--brand)' }}></i>
                  Spare Parts Inventory
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['sp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Stock Overview
                </button>
                <button type="button" className={`tb${(activeTabs['sp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Critical Spares
                </button>
                <button type="button" className={`tb${(activeTabs['sp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Search & Lookup
                </button>
                <button type="button" className={`tb${(activeTabs['sp'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Min/Max Report
                </button>
              </div>
              <div className={`tp${(activeTabs['sp'] ?? 0) === 0 ? ' active' : ''}`} id="sp-0">
                <div className="kpi-grid">
                  <div className="kpi-card teal">
                    <h4>
                      Total SKUs
                    </h4>
                    <div className="value">
                      1,842
                    </div>
                    <div className="sub">
                      Engine department
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      In Stock
                    </h4>
                    <div className="value">
                      1,756
                    </div>
                    <div className="sub">
                      95.3% availability
                    </div>
                  </div>
                  <div className="kpi-card red">
                    <h4>
                      Below Min
                    </h4>
                    <div className="value">
                      18
                    </div>
                    <div className="sub">
                      Reorder required
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      On Order
                    </h4>
                    <div className="value">
                      24
                    </div>
                    <div className="sub">
                      ETA various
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
                        Total Items
                      </th>
                      <th>
                        In Stock
                      </th>
                      <th>
                        Below Min
                      </th>
                      <th>
                        Value (USD)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Main Engine Spares
                      </td>
                      <td>
                        420
                      </td>
                      <td>
                        405
                      </td>
                      <td>
                        5
                      </td>
                      <td>
                        185,000
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Aux Engine Spares
                      </td>
                      <td>
                        310
                      </td>
                      <td>
                        298
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        92,000
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Purifier Parts
                      </td>
                      <td>
                        145
                      </td>
                      <td>
                        140
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        35,000
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Pump Spares
                      </td>
                      <td>
                        280
                      </td>
                      <td>
                        268
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        42,000
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Electrical Parts
                      </td>
                      <td>
                        220
                      </td>
                      <td>
                        215
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        28,000
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Gaskets & Seals
                      </td>
                      <td>
                        350
                      </td>
                      <td>
                        320
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        15,000
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bearings & Bushes
                      </td>
                      <td>
                        117
                      </td>
                      <td>
                        110
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        22,000
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['sp'] ?? 0) === 1 ? ' active' : ''}`} id="sp-1">
                <div className="alert-box alert-danger">
                  <i className="fa-solid fa-exclamation-triangle"></i>
                  8 critical spare items below minimum stock level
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
                        For
                      </th>
                      <th>
                        Min Qty
                      </th>
                      <th>
                        Current
                      </th>
                      <th>
                        On Order
                      </th>
                      <th>
                        ETA
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        ME-INJ-001
                      </td>
                      <td>
                        M/E Injector Nozzle
                      </td>
                      <td>
                        Main Engine
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        18 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ME-PLR-004
                      </td>
                      <td>
                        Piston Ring Set (Cyl)
                      </td>
                      <td>
                        Main Engine
                      </td>
                      <td>
                        2 sets
                      </td>
                      <td>
                        1 set
                      </td>
                      <td>
                        2 sets
                      </td>
                      <td>
                        18 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AE-FLT-002
                      </td>
                      <td>
                        LO Filter Element
                      </td>
                      <td>
                        Aux Engine
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        22 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PU-SEA-005
                      </td>
                      <td>
                        Purifier Seal Kit
                      </td>
                      <td>
                        FO Purifier
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        18 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PM-MSL-008
                      </td>
                      <td>
                        Mechanical Seal (Gen Svc Pump)
                      </td>
                      <td>
                        Pumps
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        25 Jun
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['sp'] ?? 0) === 2 ? ' active' : ''}`} id="sp-2">
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Search by Part Number
                    </label>
                    <input type="text" placeholder="Enter part number..." />
                  </div>
                  <div className="form-group">
                    <label>
                      Search by Description
                    </label>
                    <input type="text" placeholder="Enter keyword..." />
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
                        Main Engine
                      </option>
                      <option>
                        Aux Engine
                      </option>
                      <option>
                        Purifier
                      </option>
                      <option>
                        Pumps
                      </option>
                      <option>
                        Electrical
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      &nbsp;
                    </label>
                    <button className="btn btn-primary" style={{ width: '100%' }}>
                      <i className="fa-solid fa-search"></i>
                      Search
                    </button>
                  </div>
                </div>
                <div style={{ textAlign: 'center', padding: '30px', color: 'var(--text2)' }}>
                  <i className="fa-solid fa-search" style={{ fontSize: '36px', opacity: '0.2', display: 'block', marginBottom: '8px' }}></i>
                  Enter search criteria above to find spare parts
                </div>
              </div>
              <div className={`tp${(activeTabs['sp'] ?? 0) === 3 ? ' active' : ''}`} id="sp-3">
                <div className="alert-box alert-warning">
                  <i className="fa-solid fa-clipboard-list"></i>
                  Min/Max stock levels reviewed quarterly. Next review: Jul 2026
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Category
                      </th>
                      <th>
                        Items Below Min
                      </th>
                      <th>
                        Items at Min
                      </th>
                      <th>
                        Items Above Max
                      </th>
                      <th>
                        Action Required
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Main Engine
                      </td>
                      <td>
                        5
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        Reorder 5 items
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Aux Engine
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        Reorder 4, review max
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Purifiers
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        Reorder 2 items
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Pumps
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        10
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        Reorder 3 items
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Electrical
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        5
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        Reorder 1, review max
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
