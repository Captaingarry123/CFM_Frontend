import React from 'react';

const ItNetworkScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-network-wired" style={{ color: 'var(--brand)' }}></i>
                  IT Network & Cyber Security
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['it'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('it', 0)}>
                  Network Status
                </button>
                <button type="button" className={`tb${(activeTabs['it'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('it', 1)}>
                  Cyber Security
                </button>
                <button type="button" className={`tb${(activeTabs['it'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('it', 2)}>
                  Server Room
                </button>
                <button type="button" className={`tb${(activeTabs['it'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('it', 3)}>
                  Patch & Updates
                </button>
              </div>
              <div className={`tp${(activeTabs['it'] ?? 0) === 0 ? ' active' : ''}`} id="it-0">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      Network Uptime
                    </h4>
                    <div className="value">
                      99.8%
                    </div>
                    <div className="sub">
                      Last 30 days
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Devices Online
                    </h4>
                    <div className="value">
                      38
                    </div>
                    <div className="sub">
                      of 40 registered
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      VLAN Segments
                    </h4>
                    <div className="value">
                      4
                    </div>
                    <div className="sub">
                      OT / IT / Crew / Guest
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      Firewall
                    </h4>
                    <div className="value">
                      Active
                    </div>
                    <div className="sub">
                      Last updated 5 Jun
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Network Segment
                      </th>
                      <th>
                        VLAN
                      </th>
                      <th>
                        Devices
                      </th>
                      <th>
                        Switch
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        OT Network (Bridge/ER)
                      </td>
                      <td>
                        VLAN 10
                      </td>
                      <td>
                        15
                      </td>
                      <td>
                        Cisco IE-3000
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        IT Network (Admin)
                      </td>
                      <td>
                        VLAN 20
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        Cisco SG350
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Crew Network
                      </td>
                      <td>
                        VLAN 30
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        Cisco SG350
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Guest / Pilot
                      </td>
                      <td>
                        VLAN 40
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        Cisco SG350
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['it'] ?? 0) === 1 ? ' active' : ''}`} id="it-1">
                <div className="alert-box alert-purple">
                  <i className="fa-solid fa-shield-halved"></i>
                  <strong>
                    IMO MSC.428(98):
                  </strong>
                  Maritime cyber risk management in SMS. Last assessment: Jan 2024.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Security Control
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Last Updated
                      </th>
                      <th>
                        Notes
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Firewall (OT/IT separation)
                      </td>
                      <td>
                        <span className="status status-good">
                          Active
                        </span>
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Rules reviewed quarterly
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Antivirus (all workstations)
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Definitions auto-update via VSAT
                      </td>
                    </tr>
                    <tr>
                      <td>
                        USB port control
                      </td>
                      <td>
                        <span className="status status-good">
                          Enabled
                        </span>
                      </td>
                      <td>
                        Jan 2024
                      </td>
                      <td>
                        Whitelist policy
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Password policy
                      </td>
                      <td>
                        <span className="status status-good">
                          Enforced
                        </span>
                      </td>
                      <td>
                        Jan 2024
                      </td>
                      <td>
                        90-day rotation
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Network monitoring
                      </td>
                      <td>
                        <span className="status status-good">
                          Active
                        </span>
                      </td>
                      <td>
                        Continuous
                      </td>
                      <td>
                        Anomaly detection running
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Crew awareness training
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        Next due: Sep 2024
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['it'] ?? 0) === 2 ? ' active' : ''}`} id="it-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Function
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Temp
                      </th>
                      <th>
                        UPS
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Server #1
                      </td>
                      <td>
                        Ship management / PMS
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        32Â°C
                      </td>
                      <td>
                        UPS-05
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Server #2
                      </td>
                      <td>
                        ECDIS chart server
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        30Â°C
                      </td>
                      <td>
                        UPS-05
                      </td>
                    </tr>
                    <tr>
                      <td>
                        NAS Storage
                      </td>
                      <td>
                        File backup & media
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        28Â°C
                      </td>
                      <td>
                        UPS-05
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Core Switch
                      </td>
                      <td>
                        Network backbone
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        35Â°C
                      </td>
                      <td>
                        UPS-05
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Firewall Appliance
                      </td>
                      <td>
                        OT/IT separation
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        34Â°C
                      </td>
                      <td>
                        UPS-05
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Wi-Fi Controller
                      </td>
                      <td>
                        AP management
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        30Â°C
                      </td>
                      <td>
                        UPS-05
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Room AC Unit
                      </td>
                      <td>
                        Server room cooling
                      </td>
                      <td>
                        <span className="status status-good">
                          Running
                        </span>
                      </td>
                      <td>
                        â€”
                      </td>
                      <td>
                        â€”
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['it'] ?? 0) === 3 ? ' active' : ''}`} id="it-3">
                <table>
                  <thead>
                    <tr>
                      <th>
                        System
                      </th>
                      <th>
                        Current Version
                      </th>
                      <th>
                        Latest Available
                      </th>
                      <th>
                        Last Updated
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Windows Server
                      </td>
                      <td>
                        2019 (1809)
                      </td>
                      <td>
                        Current
                      </td>
                      <td>
                        May 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          Patched
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Antivirus Definitions
                      </td>
                      <td>
                        v24.06.10
                      </td>
                      <td>
                        v24.06.14
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        <span className="status status-warning">
                          Update pending
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Firewall Firmware
                      </td>
                      <td>
                        v7.4.2
                      </td>
                      <td>
                        v7.4.2
                      </td>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Switch Firmware
                      </td>
                      <td>
                        v3.1.0
                      </td>
                      <td>
                        v3.1.0
                      </td>
                      <td>
                        Jan 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ECDIS Software
                      </td>
                      <td>
                        v4.1.8
                      </td>
                      <td>
                        v4.1.8
                      </td>
                      <td>
                        Feb 2024
                      </td>
                      <td>
                        <span className="status status-good">
                          Current
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="form-actions">
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-sync"></i>
                    Check for Updates
                  </button>
                </div>
              </div>
            </div>
    </>
  );
};

export default ItNetworkScreen;
