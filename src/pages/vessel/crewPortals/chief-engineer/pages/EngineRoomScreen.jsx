import React from 'react';

const EngineRoomScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-industry" style={{ color: 'var(--brand)' }}></i>
                        Engine Room Monitor
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['er'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('er', 0)}>
                        Live Parameters
                      </button>
                      <button type="button" className={`tb${(activeTabs['er'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('er', 1)}>
                        Alarm Dashboard
                      </button>
                      <button type="button" className={`tb${(activeTabs['er'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('er', 2)}>
                        Sensor Readings
                      </button>
                      <button type="button" className={`tb${(activeTabs['er'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('er', 3)}>
                        Daily ER Log Entry
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['er'] ?? 0) === 0 ? ' active' : ''}`} id="er-0">
                      <div className="section-title">
                        <i className="fa-solid fa-gauge"></i>
                        Engine Room — Live Parameters
                      </div>
                      <div className="kpi-grid">
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            ME Status
                          </div>
                          <div className="kpi-val" style={{ color: 'var(--ok)' }}>
                            Running
                          </div>
                          <div className="kpi-sub">
                            78 RPM · 72% MCR · 14,872 RH
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            AE #1 (Online)
                          </div>
                          <div className="kpi-val" style={{ color: 'var(--ok)' }}>
                            Running
                          </div>
                          <div className="kpi-sub">
                            450V · 680 kW · 11,234 RH
                          </div>
                        </div>
                        <div className="kpi">
                          <div className="kpi-label">
                            AE #2 (Standby)
                          </div>
                          <div className="kpi-val" style={{ color: 'var(--muted)' }}>
                            Standby
                          </div>
                          <div className="kpi-sub">
                            Ready · 9,876 RH
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            AE #3 (Online)
                          </div>
                          <div className="kpi-val" style={{ color: 'var(--ok)' }}>
                            Running
                          </div>
                          <div className="kpi-sub">
                            450V · 520 kW · 7,543 RH
                          </div>
                        </div>
                      </div>
                      <div className="sub-title">
                        Main Engine Parameters
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Parameter
                            </th>
                            <th>
                              Unit 1
                            </th>
                            <th>
                              Unit 2
                            </th>
                            <th>
                              Unit 3
                            </th>
                            <th>
                              Unit 4
                            </th>
                            <th>
                              Unit 5
                            </th>
                            <th>
                              Unit 6
                            </th>
                            <th>
                              Limit
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              Exhaust Gas Temp
                            </td>
                            <td>
                              345°C
                            </td>
                            <td>
                              348°C
                            </td>
                            <td>
                              352°C
                            </td>
                            <td>
                              346°C
                            </td>
                            <td>
                              350°C
                            </td>
                            <td>
                              347°C
                            </td>
                            <td>
                              420°C
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Jacket CW Temp
                            </td>
                            <td>
                              78°C
                            </td>
                            <td>
                              79°C
                            </td>
                            <td>
                              80°C
                            </td>
                            <td>
                              78°C
                            </td>
                            <td>
                              79°C
                            </td>
                            <td>
                              79°C
                            </td>
                            <td>
                              85°C
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Piston CO Temp
                            </td>
                            <td>
                              52°C
                            </td>
                            <td>
                              54°C
                            </td>
                            <td>
                              56°C
                            </td>
                            <td>
                              53°C
                            </td>
                            <td>
                              55°C
                            </td>
                            <td>
                              54°C
                            </td>
                            <td>
                              65°C
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Scavenge Air Press
                            </td>
                            <td colSpan="6" style={{ textAlign: 'center' }}>
                              2.1 bar
                            </td>
                            <td>
                              2.5 bar
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Fuel Oil Press
                            </td>
                            <td colSpan="6" style={{ textAlign: 'center' }}>
                              8.2 bar
                            </td>
                            <td>
                              10 bar
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              LO Press (Main)
                            </td>
                            <td colSpan="6" style={{ textAlign: 'center' }}>
                              3.8 bar
                            </td>
                            <td>
                              2.5 bar min
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr style={{ background: '#FFF8E1' }}>
                            <td>
                              T/C Vibration
                            </td>
                            <td colSpan="6" style={{ textAlign: 'center', color: 'var(--warn)' }}>
                              4.2 mm/s RMS
                            </td>
                            <td>
                              5.0 mm/s
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Monitor
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="sub-title" style={{ marginTop: '20px' }}>
                        Auxiliary Systems Status
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              System
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Key Parameter
                            </th>
                            <th>
                              Remarks
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              Aux Boiler
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Running
                              </span>
                            </td>
                            <td>
                              7.0 bar steam · 175°C
                            </td>
                            <td>
                              Normal operation
                            </td>
                          </tr>
                          <tr>
                            <td>
                              FO Separator #1
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Running
                              </span>
                            </td>
                            <td>
                              3,654 RH · Throughput 2.4 m³/h
                            </td>
                            <td>
                              Normal
                            </td>
                          </tr>
                          <tr>
                            <td>
                              FO Separator #2
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Defect
                              </span>
                            </td>
                            <td>
                              3,891 RH · Bowl gasket leak
                            </td>
                            <td>
                              WO raised CDX/JOB/202606-0087
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Fresh Water Gen
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Running
                              </span>
                            </td>
                            <td>
                              12 t/day output · Salinity 2 ppm
                            </td>
                            <td>
                              Normal
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Steering Gear
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Normal
                              </span>
                            </td>
                            <td>
                              Oil level OK · Pressure 145 bar
                            </td>
                            <td>
                              Changeover test due today
                            </td>
                          </tr>
                          <tr>
                            <td>
                              OWS
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Ready
                              </span>
                            </td>
                            <td>
                              15ppm alarm last cal: 01 Jun
                            </td>
                            <td>
                              Monthly cal due today
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['er'] ?? 0) === 1 ? ' active' : ''}`} id="er-1">
                      <div className="section-title">
                        <i className="fa-solid fa-bell"></i>
                        Alarm Dashboard — Active Alarms (2)
                      </div>
                      <div className="alert-card ac-warn">
                        <i className="fa-solid fa-wave-square" style={{ color: 'var(--warn)' }}></i>
                        <div>
                          <strong>
                            ME T/C Vibration — Advisory
                          </strong>
                          <p style={{ fontSize: '12px', color: 'var(--muted)' }}>
                            CDX/SNS/ME-TC-VIB-01 · 4.2 mm/s RMS (limit 5.0) · Threshold: Advisory at 3.5 · Since: 18 May 2026
                          </p>
                          <button type="button" className="tbtn tbtn-s tbtn-sm" style={{ marginTop: '6px' }}>
                            <i className="fa-solid fa-check"></i>
                            Acknowledge
                          </button>
                        </div>
                      </div>
                      <div className="alert-card ac-info">
                        <i className="fa-solid fa-oil-can" style={{ color: 'var(--info)' }}></i>
                        <div>
                          <strong>
                            FO Sep #2 — Bowl Gasket Leak Alert
                          </strong>
                          <p style={{ fontSize: '12px', color: 'var(--muted)' }}>
                            CDX/SNS/SEP2-LEAK-01 · Drip detected · WO raised · Since: 05 Jun 2026
                          </p>
                          <button type="button" className="tbtn tbtn-s tbtn-sm" style={{ marginTop: '6px' }}>
                            <i className="fa-solid fa-check"></i>
                            Acknowledge
                          </button>
                        </div>
                      </div>
                      <div className="sub-title" style={{ marginTop: '20px' }}>
                        Alarm History (Last 7 Days)
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Time
                            </th>
                            <th>
                              Alarm
                            </th>
                            <th>
                              Equipment
                            </th>
                            <th>
                              Value
                            </th>
                            <th>
                              Limit
                            </th>
                            <th>
                              Action
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              06 Jun 07:30
                            </td>
                            <td>
                              ME T/C Vibration Advisory
                            </td>
                            <td>
                              CDX/ME/611010
                            </td>
                            <td>
                              4.2 mm/s
                            </td>
                            <td>
                              3.5 mm/s
                            </td>
                            <td>
                              Acknowledged — monitoring
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun 14:20
                            </td>
                            <td>
                              FO Sep #2 Leak Detected
                            </td>
                            <td>
                              CDX/SEP/721030
                            </td>
                            <td>
                              Drip
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              WO raised
                            </td>
                          </tr>
                          <tr>
                            <td>
                              03 Jun 22:45
                            </td>
                            <td>
                              ME Scav Air Temp High (transient)
                            </td>
                            <td>
                              CDX/ME/611010
                            </td>
                            <td>
                              48°C
                            </td>
                            <td>
                              45°C
                            </td>
                            <td>
                              Auto-cleared after 3 min
                            </td>
                          </tr>
                          <tr>
                            <td>
                              01 Jun 11:00
                            </td>
                            <td>
                              Bilge Well #3 High Level
                            </td>
                            <td>
                              CDX/BLG/821030
                            </td>
                            <td>
                              High
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              Pumped out · Normal
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['er'] ?? 0) === 2 ? ' active' : ''}`} id="er-2">
                      <div className="section-title">
                        <i className="fa-solid fa-chart-area"></i>
                        Sensor Readings — Digital Twin Feed
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '14px' }}>
                        Real-time sensor data from vessel ECS/AMS. Update frequency: 60-second intervals via VSAT.
                      </p>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Sensor UID
                            </th>
                            <th>
                              Parameter
                            </th>
                            <th>
                              Current
                            </th>
                            <th>
                              24h Min
                            </th>
                            <th>
                              24h Max
                            </th>
                            <th>
                              24h Avg
                            </th>
                            <th>
                              Limit
                            </th>
                            <th>
                              Trend
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              CDX/SNS/ME-RPM
                            </td>
                            <td>
                              ME RPM
                            </td>
                            <td>
                              78.2
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              82.1
                            </td>
                            <td>
                              76.4
                            </td>
                            <td>
                              127 MCR
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Stable
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              CDX/SNS/ME-LOAD
                            </td>
                            <td>
                              ME Load %
                            </td>
                            <td>
                              72.4%
                            </td>
                            <td>
                              0%
                            </td>
                            <td>
                              78.2%
                            </td>
                            <td>
                              71.8%
                            </td>
                            <td>
                              100%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Stable
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              CDX/SNS/ME-SFOC
                            </td>
                            <td>
                              SFOC (g/kWh)
                            </td>
                            <td>
                              168.2
                            </td>
                            <td>
                              165.4
                            </td>
                            <td>
                              172.1
                            </td>
                            <td>
                              168.8
                            </td>
                            <td>
                              175
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Stable
                              </span>
                            </td>
                          </tr>
                          <tr style={{ background: '#FFF8E1' }}>
                            <td>
                              CDX/SNS/ME-TC-VIB
                            </td>
                            <td>
                              T/C Vibration
                            </td>
                            <td style={{ color: 'var(--warn)' }}>
                              4.2
                            </td>
                            <td>
                              3.8
                            </td>
                            <td>
                              4.5
                            </td>
                            <td>
                              4.1
                            </td>
                            <td>
                              5.0 mm/s
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Rising ↑
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              CDX/SNS/ME-LO-TEMP
                            </td>
                            <td>
                              ME LO Temp In
                            </td>
                            <td>
                              45°C
                            </td>
                            <td>
                              42°C
                            </td>
                            <td>
                              47°C
                            </td>
                            <td>
                              44.8°C
                            </td>
                            <td>
                              55°C
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Stable
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              CDX/SNS/AE1-LOAD
                            </td>
                            <td>
                              AE #1 Load
                            </td>
                            <td>
                              680 kW
                            </td>
                            <td>
                              420
                            </td>
                            <td>
                              720
                            </td>
                            <td>
                              585
                            </td>
                            <td>
                              800 kW
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Normal
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              CDX/SNS/AE3-LOAD
                            </td>
                            <td>
                              AE #3 Load
                            </td>
                            <td>
                              520 kW
                            </td>
                            <td>
                              380
                            </td>
                            <td>
                              580
                            </td>
                            <td>
                              468
                            </td>
                            <td>
                              800 kW
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Normal
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              CDX/SNS/FW-GEN
                            </td>
                            <td>
                              FW Output
                            </td>
                            <td>
                              12.1 t/d
                            </td>
                            <td>
                              11.4
                            </td>
                            <td>
                              12.8
                            </td>
                            <td>
                              12.0
                            </td>
                            <td>
                              15 t/d max
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Stable
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['er'] ?? 0) === 3 ? ' active' : ''}`} id="er-3">
                      <div className="section-title">
                        <i className="fa-solid fa-pen-to-square"></i>
                        Daily Engine Room Log Entry
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date
                            <span className="req">
                              *
                            </span>
                          </label>
                          <input type="date" value="2026-06-06" />
                        </div>
                        <div className="fg">
                          <label>
                            Watch
                          </label>
                          <select>
                            <option>
                              00:00 – 04:00
                            </option>
                            <option>
                              04:00 – 08:00
                            </option>
                            <option>
                              08:00 – 12:00
                            </option>
                            <option>
                              12:00 – 16:00
                            </option>
                            <option>
                              16:00 – 20:00
                            </option>
                            <option>
                              20:00 – 00:00
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Duty Engineer
                          </label>
                          <select>
                            <option>
                              3/E
                            </option>
                            <option>
                              4/E
                            </option>
                            <option>
                              2/E
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="sub-title">
                        Main Engine
                      </div>
                      <div className="fg-row4">
                        <div className="fg">
                          <label>
                            RPM
                          </label>
                          <input type="number" value="78" step="0.1" />
                        </div>
                        <div className="fg">
                          <label>
                            Load (%)
                          </label>
                          <input type="number" value="72" step="0.1" />
                        </div>
                        <div className="fg">
                          <label>
                            FO Consumption (MT)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                        <div className="fg">
                          <label>
                            LO Level (mm)
                          </label>
                          <input type="number" />
                        </div>
                      </div>
                      <div className="sub-title">
                        Auxiliary Engines
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            AE #1 — Load (kW)
                          </label>
                          <input type="number" value="680" />
                        </div>
                        <div className="fg">
                          <label>
                            AE #2 — Status
                          </label>
                          <select>
                            <option>
                              Standby
                            </option>
                            <option>
                              Running
                            </option>
                            <option>
                              Maintenance
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            AE #3 — Load (kW)
                          </label>
                          <input type="number" value="520" />
                        </div>
                      </div>
                      <div className="sub-title">
                        Tank Soundings
                      </div>
                      <div className="fg-row4">
                        <div className="fg">
                          <label>
                            HFO Storage (MT)
                          </label>
                          <input type="number" />
                        </div>
                        <div className="fg">
                          <label>
                            MGO/LSMGO (MT)
                          </label>
                          <input type="number" />
                        </div>
                        <div className="fg">
                          <label>
                            ME LO (m³)
                          </label>
                          <input type="number" />
                        </div>
                        <div className="fg">
                          <label>
                            AE LO (m³)
                          </label>
                          <input type="number" />
                        </div>
                      </div>
                      <div className="fg-row4">
                        <div className="fg">
                          <label>
                            FW Domestic (MT)
                          </label>
                          <input type="number" />
                        </div>
                        <div className="fg">
                          <label>
                            FW Technical (MT)
                          </label>
                          <input type="number" />
                        </div>
                        <div className="fg">
                          <label>
                            Bilge Tank (%)
                          </label>
                          <input type="number" />
                        </div>
                        <div className="fg">
                          <label>
                            Sludge Tank (%)
                          </label>
                          <input type="number" />
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Remarks / Events
                        </label>
                        <textarea placeholder="Any notable events, equipment status changes, alarms, repairs undertaken during this watch..."></textarea>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Submit ER Log Entry
                      </button>
                    </div>
                  </div>
    </>
  );
};

export default EngineRoomScreen;
