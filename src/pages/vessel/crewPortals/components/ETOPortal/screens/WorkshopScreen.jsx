import React from 'react';

const WorkshopScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-screwdriver-wrench" style={{ color: 'var(--tl)' }}></i>
                  Workshop (Electrical)
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['wk'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('wk', 0)}>
                  Workshop Status
                </button>
                <button type="button" className={`tb${(activeTabs['wk'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('wk', 1)}>
                  Test Equipment
                </button>
                <button type="button" className={`tb${(activeTabs['wk'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('wk', 2)}>
                  Electrical Tools
                </button>
                <button type="button" className={`tb${(activeTabs['wk'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('wk', 3)}>
                  Safety
                </button>
              </div>
              <div className={`tp${(activeTabs['wk'] ?? 0) === 0 ? ' active' : ''}`} id="wk-0">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      Workshop Status
                    </h4>
                    <div className="value">
                      Available
                    </div>
                    <div className="sub">
                      Clean & organized
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      Active Jobs
                    </h4>
                    <div className="value">
                      1
                    </div>
                    <div className="sub">
                      ER vent fan motor rewind assessment
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Test Equipment
                    </h4>
                    <div className="value">
                      All OK
                    </div>
                    <div className="sub">
                      8 items calibrated
                    </div>
                  </div>
                </div>
                <h4 style={{ margin: '12px 0 8px' }}>
                  Current Workshop Activities
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Job
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Started
                      </th>
                      <th>
                        Est. Completion
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Motor winding assessment
                      </td>
                      <td>
                        ER Vent Fan #2 motor
                      </td>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        15 Jun
                      </td>
                      <td>
                        <span className="status status-warning">
                          In Progress
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['wk'] ?? 0) === 1 ? ' active' : ''}`} id="wk-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Make / Model
                      </th>
                      <th>
                        Range
                      </th>
                      <th>
                        Cal. Due
                      </th>
                      <th>
                        Certificate
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Insulation Tester (Megger)
                      </td>
                      <td>
                        Megger MIT525
                      </td>
                      <td>
                        0-5kV / 20TÎ©
                      </td>
                      <td>
                        Sep 2024
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Calibrated
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Multimeter #1
                      </td>
                      <td>
                        Fluke 87V
                      </td>
                      <td>
                        Standard
                      </td>
                      <td>
                        Dec 2024
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Calibrated
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Multimeter #2
                      </td>
                      <td>
                        Fluke 87V
                      </td>
                      <td>
                        Standard
                      </td>
                      <td>
                        Dec 2024
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Calibrated
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Clamp Meter
                      </td>
                      <td>
                        Fluke 376 FC
                      </td>
                      <td>
                        0-1000A AC/DC
                      </td>
                      <td>
                        Dec 2024
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Calibrated
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Thermal Camera
                      </td>
                      <td>
                        FLIR E75
                      </td>
                      <td>
                        -20 to 650Â°C
                      </td>
                      <td>
                        Mar 2025
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Calibrated
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Earth Resistance Tester
                      </td>
                      <td>
                        Megger DET4TC2
                      </td>
                      <td>
                        0-2000Î©
                      </td>
                      <td>
                        Sep 2024
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-good">
                          Calibrated
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Phase Sequence Tester
                      </td>
                      <td>
                        Fluke 9040
                      </td>
                      <td>
                        120-400V
                      </td>
                      <td>
                        N/A
                      </td>
                      <td>
                        N/A
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Vibration Meter
                      </td>
                      <td>
                        SKF CMAS 100-SL
                      </td>
                      <td>
                        0-50 mm/s
                      </td>
                      <td>
                        Jun 2024
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <span className="status status-warning">
                          Due This Month
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['wk'] ?? 0) === 2 ? ' active' : ''}`} id="wk-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Tool / Material
                      </th>
                      <th>
                        Quantity
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Min Stock
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Crimping tool set
                      </td>
                      <td>
                        2 sets
                      </td>
                      <td>
                        ETO workshop
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Soldering station
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        ETO workshop
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cable lugs assorted
                      </td>
                      <td>
                        Various
                      </td>
                      <td>
                        Elec. store
                      </td>
                      <td>
                        â€”
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Heat shrink tubing
                      </td>
                      <td>
                        20m assorted
                      </td>
                      <td>
                        Elec. store
                      </td>
                      <td>
                        10m
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Insulation tape (various)
                      </td>
                      <td>
                        24 rolls
                      </td>
                      <td>
                        Elec. store
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fuse wire assorted
                      </td>
                      <td>
                        Full stock
                      </td>
                      <td>
                        Elec. store
                      </td>
                      <td>
                        â€”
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
              <div className={`tp${(activeTabs['wk'] ?? 0) === 3 ? ' active' : ''}`} id="wk-3">
                <div className="alert-box alert-danger">
                  <i className="fa-solid fa-bolt"></i>
                  <strong>
                    Electrical Safety:
                  </strong>
                  Always use LOTO procedures. Test before touch. Minimum PPE: insulated gloves, safety glasses, arc flash protection for switchboard work.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        PPE Item
                      </th>
                      <th>
                        Rating
                      </th>
                      <th>
                        Quantity
                      </th>
                      <th>
                        Expiry / Test Due
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Insulated Gloves (Class 0)
                      </td>
                      <td>
                        1000V
                      </td>
                      <td>
                        3 pairs
                      </td>
                      <td>
                        Sep 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Insulated Gloves (Class 2)
                      </td>
                      <td>
                        17kV
                      </td>
                      <td>
                        2 pairs
                      </td>
                      <td>
                        Sep 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Arc Flash Face Shield
                      </td>
                      <td>
                        Cal/cmÂ² 8
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        N/A
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Arc Flash Suit
                      </td>
                      <td>
                        Cal/cmÂ² 40
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        N/A
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Insulated Mat
                      </td>
                      <td>
                        1000V
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        N/A
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Voltage Detector (live/dead)
                      </td>
                      <td>
                        0-1000V
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        Cal: Dec 2024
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
            </div>
    </>
  );
};

export default WorkshopScreen;
