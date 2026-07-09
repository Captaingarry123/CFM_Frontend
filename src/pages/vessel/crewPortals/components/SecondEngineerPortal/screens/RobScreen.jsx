import React from 'react';

const RobScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-boxes-stacked" style={{ color: 'var(--am)' }}></i>
                  ROB Status
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['rb'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Fuel & Lube Oil
                </button>
                <button type="button" className={`tb${(activeTabs['rb'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Freshwater
                </button>
                <button type="button" className={`tb${(activeTabs['rb'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Chemicals & Gases
                </button>
                <button type="button" className={`tb${(activeTabs['rb'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Sounding Record
                </button>
              </div>
              <div className={`tp${(activeTabs['rb'] ?? 0) === 0 ? ' active' : ''}`} id="rb-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Grade
                      </th>
                      <th>
                        ROB (MT/L)
                      </th>
                      <th>
                        Capacity
                      </th>
                      <th>
                        Fill %
                      </th>
                      <th>
                        Daily Cons
                      </th>
                      <th>
                        Days Left
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        HFO
                      </td>
                      <td>
                        VLSFO 0.5%
                      </td>
                      <td>
                        385.2 MT
                      </td>
                      <td>
                        1,200 MT
                      </td>
                      <td>
                        32%
                      </td>
                      <td>
                        24.5 MT
                      </td>
                      <td>
                        ~15
                      </td>
                      <td>
                        <span className="status status-warning">
                          Order Soon
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MDO
                      </td>
                      <td>
                        DMA
                      </td>
                      <td>
                        100.4 MT
                      </td>
                      <td>
                        250 MT
                      </td>
                      <td>
                        40%
                      </td>
                      <td>
                        4.0 MT
                      </td>
                      <td>
                        ~25
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ME Cyl Oil
                      </td>
                      <td>
                        BN 40
                      </td>
                      <td>
                        4,200 L
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        28 L
                      </td>
                      <td>
                        ~150
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ME System Oil
                      </td>
                      <td>
                        SAE 30
                      </td>
                      <td>
                        2,800 L
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        4 L
                      </td>
                      <td>
                        ~700
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AE Lube Oil
                      </td>
                      <td>
                        SAE 40
                      </td>
                      <td>
                        1,420 L
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        7 L
                      </td>
                      <td>
                        ~200
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hydraulic Oil
                      </td>
                      <td>
                        ISO 46
                      </td>
                      <td>
                        650 L
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        1 L
                      </td>
                      <td>
                        ~650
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
              <div className={`tp${(activeTabs['rb'] ?? 0) === 1 ? ' active' : ''}`} id="rb-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Tank
                      </th>
                      <th>
                        Capacity (MT)
                      </th>
                      <th>
                        ROB (MT)
                      </th>
                      <th>
                        Fill %
                      </th>
                      <th>
                        Quality
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        FW Tank (Port)
                      </td>
                      <td>
                        80
                      </td>
                      <td>
                        42
                      </td>
                      <td>
                        52%
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        FW Tank (Stbd)
                      </td>
                      <td>
                        80
                      </td>
                      <td>
                        38
                      </td>
                      <td>
                        48%
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Distilled Water
                      </td>
                      <td>
                        25
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        48%
                      </td>
                      <td>
                        Good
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
              <div className={`tp${(activeTabs['rb'] ?? 0) === 2 ? ' active' : ''}`} id="rb-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Chemical / Gas
                      </th>
                      <th>
                        ROB
                      </th>
                      <th>
                        Min Stock
                      </th>
                      <th>
                        Monthly Use
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Boiler Treatment
                      </td>
                      <td>
                        45 L
                      </td>
                      <td>
                        20 L
                      </td>
                      <td>
                        8 L
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CW Treatment
                      </td>
                      <td>
                        30 L
                      </td>
                      <td>
                        15 L
                      </td>
                      <td>
                        5 L
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Oxygen (Cutting)
                      </td>
                      <td>
                        2 bottles
                      </td>
                      <td>
                        1 bottle
                      </td>
                      <td>
                        0.5 bottle
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Acetylene
                      </td>
                      <td>
                        2 bottles
                      </td>
                      <td>
                        1 bottle
                      </td>
                      <td>
                        0.3 bottle
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Refrigerant R404A
                      </td>
                      <td>
                        15 kg
                      </td>
                      <td>
                        10 kg
                      </td>
                      <td>
                        1 kg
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
              <div className={`tp${(activeTabs['rb'] ?? 0) === 3 ? ' active' : ''}`} id="rb-3">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <strong>
                    Daily Sounding / Ullage Record
                  </strong>
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-plus"></i>
                    Record Soundings
                  </button>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Tank
                      </th>
                      <th>
                        Sounding (m)
                      </th>
                      <th>
                        Volume (m³)
                      </th>
                      <th>
                        ROB (MT)
                      </th>
                      <th>
                        Temp (°C)
                      </th>
                      <th>
                        Time
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        HFO Storage #1 (P)
                      </td>
                      <td>
                        4.85
                      </td>
                      <td>
                        218
                      </td>
                      <td>
                        195
                      </td>
                      <td>
                        42
                      </td>
                      <td>
                        08:00
                      </td>
                    </tr>
                    <tr>
                      <td>
                        HFO Storage #2 (S)
                      </td>
                      <td>
                        5.20
                      </td>
                      <td>
                        234
                      </td>
                      <td>
                        210
                      </td>
                      <td>
                        43
                      </td>
                      <td>
                        08:00
                      </td>
                    </tr>
                    <tr>
                      <td>
                        HFO Settling
                      </td>
                      <td>
                        3.80
                      </td>
                      <td>
                        42
                      </td>
                      <td>
                        38
                      </td>
                      <td>
                        68
                      </td>
                      <td>
                        08:00
                      </td>
                    </tr>
                    <tr>
                      <td>
                        HFO Service
                      </td>
                      <td>
                        2.90
                      </td>
                      <td>
                        25
                      </td>
                      <td>
                        22
                      </td>
                      <td>
                        98
                      </td>
                      <td>
                        08:00
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MDO Storage
                      </td>
                      <td>
                        5.10
                      </td>
                      <td>
                        112
                      </td>
                      <td>
                        95
                      </td>
                      <td>
                        28
                      </td>
                      <td>
                        08:00
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
    </>
  );
};

export default RobScreen;
