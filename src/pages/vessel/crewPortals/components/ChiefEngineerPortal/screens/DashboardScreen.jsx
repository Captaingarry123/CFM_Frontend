import React from 'react';

const DashboardScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="vessel-banner">
                    <div>
                      <h2>
                        <i className="fa-solid fa-ship"></i>
                        MV DexCentral Horizon
                      </h2>
                      <p>
                        IMO 9887654 · Flag: Panama · Class: DNV · Built: 2019 · MR Tanker 49,999 DWT
                      </p>
                      <p style={{ marginTop: '6px', fontSize: '11px', opacity: '.7' }}>
                        <i className="fa-solid fa-map-marker-alt"></i>
                        Position: 01°18'N 103°47'E — Singapore Strait | ETA Fujairah: 12 Jun 2026
                      </p>
                    </div>
                    <div className="vb-stats">
                      <div className="vb-stat">
                        <div className="vb-val">
                          96.2%
                        </div>
                        <div className="vb-lbl">
                          PMS Compliance
                        </div>
                      </div>
                      <div className="vb-stat">
                        <div className="vb-val">
                          5
                        </div>
                        <div className="vb-lbl">
                          Overdue Tasks
                        </div>
                      </div>
                      <div className="vb-stat">
                        <div className="vb-val">
                          12
                        </div>
                        <div className="vb-lbl">
                          Due Today
                        </div>
                      </div>
                      <div className="vb-stat">
                        <div className="vb-val">
                          3
                        </div>
                        <div className="vb-lbl">
                          Open Defects
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="kpi-grid">
                    <div className="kpi kpi-ok">
                      <div className="kpi-label">
                        PMS Compliance (30d)
                      </div>
                      <div className="kpi-val">
                        96.2%
                      </div>
                      <div className="kpi-sub">
                        <i className="fa-solid fa-arrow-up"></i>
                        +1.4% vs last month · Target ≥95%
                      </div>
                    </div>
                    <div className="kpi kpi-danger">
                      <div className="kpi-label">
                        Critical Overdue
                      </div>
                      <div className="kpi-val" style={{ color: 'var(--danger)' }}>
                        1
                      </div>
                      <div className="kpi-sub">
                        Fire pump weekly test — 26h overdue
                      </div>
                    </div>
                    <div className="kpi kpi-warn">
                      <div className="kpi-label">
                        Total Overdue
                      </div>
                      <div className="kpi-val" style={{ color: 'var(--warn)' }}>
                        5
                      </div>
                      <div className="kpi-sub">
                        2 High · 2 Medium · 1 Low
                      </div>
                    </div>
                    <div className="kpi kpi-info">
                      <div className="kpi-label">
                        Running Hours (ME)
                      </div>
                      <div className="kpi-val">
                        14,872
                      </div>
                      <div className="kpi-sub">
                        Next PM @ 15,000h — ~8 days remaining
                      </div>
                    </div>
                    <div className="kpi kpi-ok">
                      <div className="kpi-label">
                        Deviation Rate (90d)
                      </div>
                      <div className="kpi-val">
                        3.1%
                      </div>
                      <div className="kpi-sub">
                        Target &lt;5% · 4 deviations approved
                      </div>
                    </div>
                    <div className="kpi kpi-info">
                      <div className="kpi-label">
                        First-Time Pass
                      </div>
                      <div className="kpi-val">
                        97.8%
                      </div>
                      <div className="kpi-sub">
                        3 reworks in last 90 days
                      </div>
                    </div>
                    <div className="kpi kpi-warn">
                      <div className="kpi-label">
                        Defects Open
                      </div>
                      <div className="kpi-val">
                        3
                      </div>
                      <div className="kpi-sub">
                        1 P2 · 1 P3 · 1 P4
                      </div>
                    </div>
                    <div className="kpi kpi-info">
                      <div className="kpi-label">
                        Next Dry Dock
                      </div>
                      <div className="kpi-val">
                        287d
                      </div>
                      <div className="kpi-sub">
                        Scheduled: Mar 2027 · 14 DMO + 8 DWO items
                      </div>
                    </div>
                  </div>
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-bolt" style={{ color: 'var(--danger)' }}></i>
                        Critical Alerts
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-s tbtn-sm">
                          <i className="fa-solid fa-bell"></i>
                          View All
                        </button>
                      </div>
                    </div>
                    <div style={{ padding: '16px' }}>
                      <div className="alert-card ac-danger">
                        <i className="fa-solid fa-fire" style={{ color: 'var(--danger)' }}></i>
                        <div>
                          <strong>
                            Fire Pump No.1 Weekly Test — OVERDUE 26h
                          </strong>
                          <p style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '2px' }}>
                            Task CDX/TSK/FP-W01 · Critical · Executed By: 3/E · Verified By: C/E
                          </p>
                          <button type="button" className="tbtn tbtn-d tbtn-sm" style={{ marginTop: '6px' }}>
                            <i className="fa-solid fa-play"></i>
                            Start Now
                          </button>
                        </div>
                      </div>
                      <div className="alert-card ac-warn">
                        <i className="fa-solid fa-clock" style={{ color: 'var(--warn)' }}></i>
                        <div>
                          <strong>
                            ME Running Hours approaching 15,000h threshold
                          </strong>
                          <p style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '2px' }}>
                            Fuel injectors service due · Est. 8 days · Parts onboard confirmed
                          </p>
                          <button type="button" className="tbtn tbtn-w tbtn-sm" style={{ marginTop: '6px' }}>
                            <i className="fa-solid fa-calendar-check"></i>
                            Schedule
                          </button>
                        </div>
                      </div>
                      <div className="alert-card ac-warn">
                        <i className="fa-solid fa-certificate" style={{ color: 'var(--warn)' }}></i>
                        <div>
                          <strong>
                            Class Annual Survey window opens in 45 days
                          </strong>
                          <p style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '2px' }}>
                            Book surveyor · Prepare job pack · Confirm port and date
                          </p>
                        </div>
                      </div>
                      <div className="alert-card ac-info">
                        <i className="fa-solid fa-oil-can" style={{ color: 'var(--info)' }}></i>
                        <div>
                          <strong>
                            Lube Oil Analysis Results — ME Unit 3 elevated Fe
                          </strong>
                          <p style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '2px' }}>
                            VPS Lab Report #26-0487 · Fe: 58 ppm (limit 45) · Monitor next sample
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div className="card">
                      <div className="ch">
                        <h3>
                          <i className="fa-solid fa-list-ol" style={{ color: 'var(--brand)' }}></i>
                          Today's Tasks (12)
                        </h3>
                      </div>
                      <div style={{ padding: '16px' }}>
                        <table className="tbl">
                          <thead>
                            <tr>
                              <th>
                                Task
                              </th>
                              <th>
                                Type
                              </th>
                              <th>
                                Crit.
                              </th>
                              <th>
                                Exec By
                              </th>
                              <th>
                                Status
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>
                                ME daily visual inspection
                              </td>
                              <td>
                                <span className="tag tag-b">
                                  INS
                                </span>
                              </td>
                              <td>
                                <span className="sts sts-y">
                                  Medium
                                </span>
                              </td>
                              <td>
                                4/E
                              </td>
                              <td>
                                <span className="sts sts-g">
                                  Completed
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                AE #2 lube oil level check
                              </td>
                              <td>
                                <span className="tag tag-b">
                                  INS
                                </span>
                              </td>
                              <td>
                                <span className="sts sts-y">
                                  Medium
                                </span>
                              </td>
                              <td>
                                Oiler
                              </td>
                              <td>
                                <span className="sts sts-g">
                                  Completed
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Bilge alarm sensor test
                              </td>
                              <td>
                                <span className="tag tag-g">
                                  TST
                                </span>
                              </td>
                              <td>
                                <span className="sts sts-r">
                                  High
                                </span>
                              </td>
                              <td>
                                3/E
                              </td>
                              <td>
                                <span className="sts sts-b">
                                  In Progress
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Steering gear changeover test
                              </td>
                              <td>
                                <span className="tag tag-g">
                                  TST
                                </span>
                              </td>
                              <td>
                                <span className="sts sts-r">
                                  Critical
                                </span>
                              </td>
                              <td>
                                2/E
                              </td>
                              <td>
                                <span className="sts sts-y">
                                  Due
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                OWS 15ppm alarm calibration
                              </td>
                              <td>
                                <span className="tag tag-p">
                                  CAL
                                </span>
                              </td>
                              <td>
                                <span className="sts sts-r">
                                  High
                                </span>
                              </td>
                              <td>
                                3/E
                              </td>
                              <td>
                                <span className="sts sts-y">
                                  Due
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                ER ventilation fan greasing
                              </td>
                              <td>
                                <span className="tag tag-b">
                                  PM
                                </span>
                              </td>
                              <td>
                                <span className="sts sts-y">
                                  Medium
                                </span>
                              </td>
                              <td>
                                Fitter
                              </td>
                              <td>
                                <span className="sts sts-y">
                                  Due
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Compressor #1 drain valves
                              </td>
                              <td>
                                <span className="tag tag-b">
                                  PM
                                </span>
                              </td>
                              <td>
                                <span className="sts sts-g">
                                  Low
                                </span>
                              </td>
                              <td>
                                Motorman
                              </td>
                              <td>
                                <span className="sts sts-y">
                                  Due
                                </span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <div className="card">
                      <div className="ch">
                        <h3>
                          <i className="fa-solid fa-timeline" style={{ color: 'var(--brand)' }}></i>
                          Activity Timeline
                        </h3>
                      </div>
                      <div style={{ padding: '16px' }}>
                        <div className="timeline">
                          <div className="tl-item">
                            <div className="tl-time">
                              08:45 Today
                            </div>
                            <div className="tl-text">
                              ME daily inspection completed by 4/E — all parameters normal
                            </div>
                          </div>
                          <div className="tl-item tl-danger">
                            <div className="tl-time">
                              07:30 Today
                            </div>
                            <div className="tl-text">
                              Fire Pump No.1 test escalated — 24h overdue notification sent to Port Engineer
                            </div>
                          </div>
                          <div className="tl-item">
                            <div className="tl-time">
                              23:15 Yesterday
                            </div>
                            <div className="tl-text">
                              AE #3 lube oil sample bottled & labelled — awaiting next port for shore lab
                            </div>
                          </div>
                          <div className="tl-item">
                            <div className="tl-time">
                              16:20 Yesterday
                            </div>
                            <div className="tl-text">
                              Defect CDX/DEF/202606-0012 raised — FO separator bowl gasket leak, P3
                            </div>
                          </div>
                          <div className="tl-item">
                            <div className="tl-time">
                              14:00 Yesterday
                            </div>
                            <div className="tl-text">
                              WO CDX/JOB/202606-0088 completed — Aux boiler safety valve test, verified by C/E
                            </div>
                          </div>
                          <div className="tl-item">
                            <div className="tl-time">
                              09:30 Yesterday
                            </div>
                            <div className="tl-text">
                              Deviation approved — Sewage plant PM postponed 5 days (parts awaited)
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-bolt" style={{ color: 'var(--brand)' }}></i>
                        Quick Actions
                      </h3>
                    </div>
                    <div style={{ padding: '16px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                      <button type="button" className="tbtn tbtn-p" onClick={() => onNav('s-pms')}>
                        <i className="fa-solid fa-cogs"></i>
                        Open TechDex PMS
                      </button>
                      <button
                        type="button"
                        className="tbtn tbtn-s"
                        onClick={() => {
                          onNav('s-ptw');
                          onTab('pw', 1);
                        }}
                      >
                        <i className="fa-solid fa-lock"></i>
                        Issue PTW
                      </button>
                      <button type="button" className="tbtn tbtn-s" onClick={() => onNav('s-resthours')}>
                        <i className="fa-solid fa-clipboard-list"></i>
                        Hours of Rest
                      </button>
                      <button
                        type="button"
                        className="tbtn tbtn-s"
                        onClick={() => {
                          onNav('s-safety');
                          onTab('sf', 1);
                        }}
                      >
                        <i className="fa-solid fa-fire-flame-curved"></i>
                        Safety Report
                      </button>
                      <button
                        type="button"
                        className="tbtn tbtn-s"
                        onClick={() => {
                          onNav('s-procure');
                          onTab('pr', 1);
                        }}
                      >
                        <i className="fa-solid fa-cart-shopping"></i>
                        New Requisition
                      </button>
                      <button
                        type="button"
                        className="tbtn tbtn-s"
                        onClick={() => {
                          onNav('s-shorecomm');
                          onTab('sc', 1);
                        }}
                      >
                        <i className="fa-solid fa-message"></i>
                        Message Shore
                      </button>
                      <button type="button" className="tbtn tbtn-s" onClick={() => onNav('s-engine')}>
                        <i className="fa-solid fa-gauge-high"></i>
                        Engine Monitor
                      </button>
                    </div>
                  </div>
    </>
  );
};

export default DashboardScreen;
