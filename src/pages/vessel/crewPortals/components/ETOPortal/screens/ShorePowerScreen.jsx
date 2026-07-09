import React from 'react';

const ShorePowerScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-plug" style={{ color: 'var(--bl)' }}></i>
                  Shore Power Connection
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['sp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('sp', 0)}>
                  Connection Status
                </button>
                <button type="button" className={`tb${(activeTabs['sp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('sp', 1)}>
                  Changeover Procedure
                </button>
                <button type="button" className={`tb${(activeTabs['sp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('sp', 2)}>
                  History
                </button>
                <button type="button" className={`tb${(activeTabs['sp'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('sp', 3)}>
                  Safety Checklist
                </button>
              </div>
              <div className={`tp${(activeTabs['sp'] ?? 0) === 0 ? ' active' : ''}`} id="sp-0">
                <div className="kpi-grid">
                  <div className="kpi-card blue">
                    <h4>
                      Shore Power
                    </h4>
                    <div className="value">
                      DISCONNECTED
                    </div>
                    <div className="sub">
                      Vessel at sea
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      Shore Socket
                    </h4>
                    <div className="value">
                      N/A
                    </div>
                    <div className="sub">
                      Not in port
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      Last Connection
                    </h4>
                    <div className="value">
                      5 Jun
                    </div>
                    <div className="sub">
                      Port of Singapore
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      Next Port ETA
                    </h4>
                    <div className="value">
                      18 Jun
                    </div>
                    <div className="sub">
                      Busan, Korea
                    </div>
                  </div>
                </div>
                <h4 style={{ margin: '12px 0 8px' }}>
                  Shore Power Specifications
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Parameter
                      </th>
                      <th>
                        Ship Requirement
                      </th>
                      <th>
                        Notes
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Voltage
                      </td>
                      <td>
                        440V 3-phase
                      </td>
                      <td>
                        Step-down transformer available for 6.6kV
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Frequency
                      </td>
                      <td>
                        60 Hz
                      </td>
                      <td>
                        50 Hz compatible with freq converter
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Maximum Load
                      </td>
                      <td>
                        1,500 kW
                      </td>
                      <td>
                        Shore connection panel rated capacity
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cable Type
                      </td>
                      <td>
                        4-core 240mmÂ²
                      </td>
                      <td>
                        Ship-side connection box on main deck
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Connection Point
                      </td>
                      <td>
                        Port side, main deck
                      </td>
                      <td>
                        Frame 85
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['sp'] ?? 0) === 1 ? ' active' : ''}`} id="sp-1">
                <h4 style={{ marginBottom: '10px' }}>
                  Shore Power Changeover Procedure
                </h4>
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  <strong>
                    Reference:
                  </strong>
                  SMS Procedure SP-012 â€” Shore Power Connection & Disconnection
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Step
                      </th>
                      <th>
                        Action
                      </th>
                      <th>
                        Responsible
                      </th>
                      <th>
                        Check
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        1
                      </td>
                      <td>
                        Verify shore supply voltage & frequency
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        2
                      </td>
                      <td>
                        Connect shore cable â€” check phase sequence
                      </td>
                      <td>
                        ETO + AB
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        3
                      </td>
                      <td>
                        Synchronize shore supply with ship bus
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        4
                      </td>
                      <td>
                        Transfer load to shore supply
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5
                      </td>
                      <td>
                        Stop generators sequentially
                      </td>
                      <td>
                        ETO / 2/E
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        6
                      </td>
                      <td>
                        Verify shore supply stable â€” monitor for 15 min
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        7
                      </td>
                      <td>
                        Log changeover in electrical log
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['sp'] ?? 0) === 2 ? ' active' : ''}`} id="sp-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Port
                      </th>
                      <th>
                        Connected
                      </th>
                      <th>
                        Disconnected
                      </th>
                      <th>
                        Shore Voltage
                      </th>
                      <th>
                        Max Load
                      </th>
                      <th>
                        Issues
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Singapore
                      </td>
                      <td>
                        06:30
                      </td>
                      <td>
                        8 Jun 14:00
                      </td>
                      <td>
                        440V / 60Hz
                      </td>
                      <td>
                        1,250 kW
                      </td>
                      <td>
                        None
                      </td>
                    </tr>
                    <tr>
                      <td>
                        28 May
                      </td>
                      <td>
                        Hong Kong
                      </td>
                      <td>
                        08:15
                      </td>
                      <td>
                        31 May 05:00
                      </td>
                      <td>
                        440V / 50Hz
                      </td>
                      <td>
                        1,100 kW
                      </td>
                      <td>
                        Freq converter used
                      </td>
                    </tr>
                    <tr>
                      <td>
                        20 May
                      </td>
                      <td>
                        Shanghai
                      </td>
                      <td>
                        07:00
                      </td>
                      <td>
                        23 May 16:00
                      </td>
                      <td>
                        440V / 50Hz
                      </td>
                      <td>
                        1,300 kW
                      </td>
                      <td>
                        None
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['sp'] ?? 0) === 3 ? ' active' : ''}`} id="sp-3">
                <h4 style={{ marginBottom: '10px' }}>
                  Pre-Connection Safety Checklist
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Check
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Shore cable visual inspection â€” no damage
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td></td>
                    </tr>
                    <tr>
                      <td>
                        Earth continuity verified
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td></td>
                    </tr>
                    <tr>
                      <td>
                        Phase sequence confirmed correct
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td></td>
                    </tr>
                    <tr>
                      <td>
                        Voltage & frequency within limits
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td></td>
                    </tr>
                    <tr>
                      <td>
                        Shore-side circuit breaker identified
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td></td>
                    </tr>
                    <tr>
                      <td>
                        Communication with shore electrician established
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td></td>
                    </tr>
                    <tr>
                      <td>
                        Emergency generator on auto-standby
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td></td>
                    </tr>
                    <tr>
                      <td>
                        C/E informed & permission obtained
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td></td>
                    </tr>
                  </tbody>
                </table>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-check"></i>
                    Submit Checklist
                  </button>
                </div>
              </div>
            </div>
    </>
  );
};

export default ShorePowerScreen;
