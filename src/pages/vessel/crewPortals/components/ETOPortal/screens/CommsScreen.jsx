import React from 'react';

const CommsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-tower-broadcast" style={{ color: 'var(--brand)' }}></i>
                  Communication Systems
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['co'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('co', 0)}>
                  GMDSS Status
                </button>
                <button type="button" className={`tb${(activeTabs['co'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('co', 1)}>
                  VSAT & Satellite
                </button>
                <button type="button" className={`tb${(activeTabs['co'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('co', 2)}>
                  VHF / MF-HF
                </button>
                <button type="button" className={`tb${(activeTabs['co'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('co', 3)}>
                  Radio Survey
                </button>
              </div>
              <div className={`tp${(activeTabs['co'] ?? 0) === 0 ? ' active' : ''}`} id="co-0">
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  <strong>
                    GMDSS Sea Area:
                  </strong>
                  A3 (Inmarsat + MF/HF). All mandatory equipment operational.
                </div>
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      GMDSS Status
                    </h4>
                    <div className="value">
                      FULL
                    </div>
                    <div className="sub">
                      All stations operational
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      VSAT
                    </h4>
                    <div className="value">
                      ONLINE
                    </div>
                    <div className="sub">
                      Ku-band â€” 8 Mbps
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      Inmarsat-C
                    </h4>
                    <div className="value">
                      OK
                    </div>
                    <div className="sub">
                      EGC receiving
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      Radio Survey
                    </h4>
                    <div className="value">
                      Valid
                    </div>
                    <div className="sub">
                      Expires: 15 Nov 2024
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Battery Backup
                      </th>
                      <th>
                        Last Test
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Inmarsat-C #1
                      </td>
                      <td>
                        JRC JUE-95SA
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        Yes â€” OK
                      </td>
                      <td>
                        1 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Inmarsat-C #2
                      </td>
                      <td>
                        JRC JUE-95SA
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        Yes â€” OK
                      </td>
                      <td>
                        1 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MF/HF DSC
                      </td>
                      <td>
                        JRC JSS-2500
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        N/A
                      </td>
                      <td>
                        1 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        VHF DSC (Ch70)
                      </td>
                      <td>
                        JRC JHS-800S
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        N/A
                      </td>
                      <td>
                        Daily
                      </td>
                    </tr>
                    <tr>
                      <td>
                        NAVTEX
                      </td>
                      <td>
                        JRC NCR-333
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        N/A
                      </td>
                      <td>
                        1 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EPIRB
                      </td>
                      <td>
                        McMurdo E8
                      </td>
                      <td>
                        <span className="status status-good">
                          Armed
                        </span>
                      </td>
                      <td>
                        Battery exp: 2026
                      </td>
                      <td>
                        Monthly
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SART Ã—2
                      </td>
                      <td>
                        McMurdo S8
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        Battery exp: 2025
                      </td>
                      <td>
                        Monthly
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['co'] ?? 0) === 1 ? ' active' : ''}`} id="co-1">
                <div className="kpi-grid">
                  <div className="kpi-card blue">
                    <h4>
                      VSAT Link
                    </h4>
                    <div className="value">
                      8 / 2 Mbps
                    </div>
                    <div className="sub">
                      Down / Up â€” Ku-band
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      Latency
                    </h4>
                    <div className="value">
                      580 ms
                    </div>
                    <div className="sub">
                      Normal for Ku
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      Data Used (MTD)
                    </h4>
                    <div className="value">
                      42 GB
                    </div>
                    <div className="sub">
                      of 100 GB plan
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      Fleet Broadband
                    </h4>
                    <div className="value">
                      Backup
                    </div>
                    <div className="sub">
                      Inmarsat L-band
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        System
                      </th>
                      <th>
                        Provider
                      </th>
                      <th>
                        Band
                      </th>
                      <th>
                        Speed
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Last Issue
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        VSAT Primary
                      </td>
                      <td>
                        KVH V7-HTS
                      </td>
                      <td>
                        Ku-band
                      </td>
                      <td>
                        8/2 Mbps
                      </td>
                      <td>
                        <span className="status status-good">
                          Online
                        </span>
                      </td>
                      <td>
                        None recent
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fleet Broadband
                      </td>
                      <td>
                        Inmarsat FB500
                      </td>
                      <td>
                        L-band
                      </td>
                      <td>
                        432 kbps
                      </td>
                      <td>
                        <span className="status status-info">
                          Standby
                        </span>
                      </td>
                      <td>
                        â€”
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Iridium
                      </td>
                      <td>
                        Iridium Certus
                      </td>
                      <td>
                        L-band
                      </td>
                      <td>
                        700 kbps
                      </td>
                      <td>
                        <span className="status status-info">
                          Standby
                        </span>
                      </td>
                      <td>
                        â€”
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['co'] ?? 0) === 2 ? ' active' : ''}`} id="co-2">
                <h4 style={{ marginBottom: '10px' }}>
                  VHF Radios
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Unit
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        DSC
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Last Test
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        VHF #1
                      </td>
                      <td>
                        Bridge center
                      </td>
                      <td>
                        Fixed
                      </td>
                      <td>
                        Yes (Ch70)
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        VHF #2
                      </td>
                      <td>
                        Bridge wing (P)
                      </td>
                      <td>
                        Fixed
                      </td>
                      <td>
                        No
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        VHF #3
                      </td>
                      <td>
                        Bridge wing (S)
                      </td>
                      <td>
                        Fixed
                      </td>
                      <td>
                        No
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Portable Ã—3
                      </td>
                      <td>
                        Bridge / Deck
                      </td>
                      <td>
                        Handheld
                      </td>
                      <td>
                        No
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        14 Jun
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4 style={{ margin: '16px 0 10px' }}>
                  MF/HF Radio
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Parameter
                      </th>
                      <th>
                        Value
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Transmitter Power
                      </td>
                      <td>
                        150W (MF) / 150W (HF)
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DSC Controller
                      </td>
                      <td>
                        Active â€” MMSI programmed
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Antenna Tuner
                      </td>
                      <td>
                        Auto-tune operational
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Last DSC Test
                      </td>
                      <td>
                        1 Jun 2024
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
              <div className={`tp${(activeTabs['co'] ?? 0) === 3 ? ' active' : ''}`} id="co-3">
                <div className="alert-box alert-success">
                  <i className="fa-solid fa-certificate"></i>
                  <strong>
                    Radio Safety Certificate:
                  </strong>
                  Valid until 15 Nov 2024. Issued at Singapore, 15 Nov 2023.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Survey Item
                      </th>
                      <th>
                        Required
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Notes
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        EPIRB registration & test
                      </td>
                      <td>
                        SOLAS III
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        Battery exp 2026
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SART battery & test
                      </td>
                      <td>
                        SOLAS III
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        Battery exp 2025
                      </td>
                    </tr>
                    <tr>
                      <td>
                        VHF DSC test call
                      </td>
                      <td>
                        SOLAS IV
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        Monthly test
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MF/HF DSC test
                      </td>
                      <td>
                        SOLAS IV
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        Quarterly
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Inmarsat-C test
                      </td>
                      <td>
                        SOLAS IV
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        Monthly
                      </td>
                    </tr>
                    <tr>
                      <td>
                        NAVTEX reception
                      </td>
                      <td>
                        SOLAS IV
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        Continuous
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Reserve power source
                      </td>
                      <td>
                        SOLAS IV
                      </td>
                      <td>
                        <span className="status status-good">
                          OK
                        </span>
                      </td>
                      <td>
                        UPS + batteries
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
    </>
  );
};

export default CommsScreen;
