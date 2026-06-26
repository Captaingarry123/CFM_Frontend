import React from 'react';

const ChiefEngineerPortalMainArea = ({ portalHandlers, contentRef, pageTitle, sessionInfo, handleRootClick }) => (
  <div className="main" onClick={handleRootClick}>
    <div className="topbar">
      <h2 id="page-title">{pageTitle}</h2>
    </div>
    <div className="content" ref={contentRef}>
                <div className={`screen${portalHandlers.activeScreen === 's-dash' ? ' active' : ''}`} id="s-dash">
                  <div className="vessel-banner">
                    <div>
                      <h2>
                        <i className="fa-solid fa-ship"></i>
                        MV CrewDex Horizon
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
                      <button type="button" className="tbtn tbtn-p" onClick={() => portalHandlers.onNav('s-pms')}>
                        <i className="fa-solid fa-cogs"></i>
                        Open TechDex PMS
                      </button>
                      <button type="button" className="tbtn tbtn-s">
                        <i className="fa-solid fa-lock"></i>
                        Issue PTW
                      </button>
                      <button type="button" className="tbtn tbtn-s">
                        <i className="fa-solid fa-clipboard-list"></i>
                        Hours of Rest
                      </button>
                      <button type="button" className="tbtn tbtn-s">
                        <i className="fa-solid fa-fire-flame-curved"></i>
                        Safety Report
                      </button>
                      <button type="button" className="tbtn tbtn-s">
                        <i className="fa-solid fa-cart-shopping"></i>
                        New Requisition
                      </button>
                      <button type="button" className="tbtn tbtn-s">
                        <i className="fa-solid fa-message"></i>
                        Message Shore
                      </button>
                      <button type="button" className="tbtn tbtn-s">
                        <i className="fa-solid fa-gauge-high"></i>
                        Engine Monitor
                      </button>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-pms' ? ' active' : ''}`} id="s-pms">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-cogs" style={{ color: 'var(--brand)' }}></i>
                        TechDex PMS — Overview
                      </h3>
                      <div className="ca">
                        <a className="tbtn tbtn-p" href="#" style={{ textDecoration: 'none' }}>
                          <i className="fa-solid fa-external-link-alt"></i>
                          Launch TechDex PMS
                        </a>
                      </div>
                    </div>
                    <div style={{ padding: '16px' }}>
                      <p style={{ marginBottom: '16px', color: 'var(--muted)', fontSize: '13px' }}>
                        <i className="fa-solid fa-info-circle"></i>
                        TechDex PMS is a standalone platform shared across all ranks. This dashboard shows a snapshot of vessel PMS health. Click "Launch TechDex PMS" to access the full system.
                      </p>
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
                            Total Overdue Tasks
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
                            Open Defects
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
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div className="card">
                      <div className="ch">
                        <h3>
                          <i className="fa-solid fa-list-ol" style={{ color: 'var(--brand)' }}></i>
                          Upcoming PMS Tasks (Next 7 Days)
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
                                Criticality
                              </th>
                              <th>
                                Due
                              </th>
                              <th>
                                Assigned
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>
                                ME Fuel Injector #3 Service
                              </td>
                              <td>
                                <span className="tag tag-b">
                                  PM
                                </span>
                              </td>
                              <td>
                                <span className="sts sts-r">
                                  High
                                </span>
                              </td>
                              <td>
                                08 Jun
                              </td>
                              <td>
                                3/E
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Steering Gear Changeover Test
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
                                06 Jun
                              </td>
                              <td>
                                2/E
                              </td>
                            </tr>
                            <tr>
                              <td>
                                AE #1 Governor Calibration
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
                                07 Jun
                              </td>
                              <td>
                                3/E
                              </td>
                            </tr>
                            <tr>
                              <td>
                                FO Separator #2 Bowl Cleaning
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
                                09 Jun
                              </td>
                              <td>
                                Motorman
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Compressor #2 Valve Service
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
                                10 Jun
                              </td>
                              <td>
                                4/E
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <div className="card">
                      <div className="ch">
                        <h3>
                          <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--warn)' }}></i>
                          Active Defects
                        </h3>
                      </div>
                      <div style={{ padding: '16px' }}>
                        <table className="tbl">
                          <thead>
                            <tr>
                              <th>
                                Defect ID
                              </th>
                              <th>
                                Description
                              </th>
                              <th>
                                Priority
                              </th>
                              <th>
                                Status
                              </th>
                              <th>
                                Reported
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td style={{ fontWeight: '600', color: 'var(--brand)' }}>
                                CDX/DEF/202606-0012
                              </td>
                              <td>
                                FO separator bowl gasket leak
                              </td>
                              <td>
                                <span className="sts sts-y">
                                  P3
                                </span>
                              </td>
                              <td>
                                <span className="sts sts-b">
                                  Open
                                </span>
                              </td>
                              <td>
                                05 Jun
                              </td>
                            </tr>
                            <tr>
                              <td style={{ fontWeight: '600', color: 'var(--brand)' }}>
                                CDX/DEF/202605-0089
                              </td>
                              <td>
                                ME cooling water header corrosion
                              </td>
                              <td>
                                <span className="sts sts-r">
                                  P2
                                </span>
                              </td>
                              <td>
                                <span className="sts sts-b">
                                  Parts Ordered
                                </span>
                              </td>
                              <td>
                                28 May
                              </td>
                            </tr>
                            <tr>
                              <td style={{ fontWeight: '600', color: 'var(--brand)' }}>
                                CDX/DEF/202605-0076
                              </td>
                              <td>
                                Deck crane slew bearing play
                              </td>
                              <td>
                                <span className="sts sts-g">
                                  P4
                                </span>
                              </td>
                              <td>
                                <span className="sts sts-y">
                                  Monitoring
                                </span>
                              </td>
                              <td>
                                20 May
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-chart-line" style={{ color: 'var(--brand)' }}></i>
                        PMS Compliance Trend (6 Months)
                      </h3>
                    </div>
                    <div style={{ padding: '16px' }}>
                      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '120px', paddingBottom: '24px', borderBottom: '1px solid var(--border)', position: 'relative' }}>
                        <div style={{ position: 'absolute', bottom: '0', left: '0', right: '0', borderTop: '2px dashed var(--brand-light)', top: '15%' }}></div>
                        <div style={{ flex: '1', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                          <div style={{ background: 'var(--brand)', width: '100%', borderRadius: '4px 4px 0 0', height: '88%' }}></div>
                          <span style={{ fontSize: '10px', color: 'var(--muted)' }}>
                            Jan
                          </span>
                        </div>
                        <div style={{ flex: '1', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                          <div style={{ background: 'var(--brand)', width: '100%', borderRadius: '4px 4px 0 0', height: '91%' }}></div>
                          <span style={{ fontSize: '10px', color: 'var(--muted)' }}>
                            Feb
                          </span>
                        </div>
                        <div style={{ flex: '1', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                          <div style={{ background: 'var(--brand)', width: '100%', borderRadius: '4px 4px 0 0', height: '93%' }}></div>
                          <span style={{ fontSize: '10px', color: 'var(--muted)' }}>
                            Mar
                          </span>
                        </div>
                        <div style={{ flex: '1', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                          <div style={{ background: 'var(--brand)', width: '100%', borderRadius: '4px 4px 0 0', height: '94%' }}></div>
                          <span style={{ fontSize: '10px', color: 'var(--muted)' }}>
                            Apr
                          </span>
                        </div>
                        <div style={{ flex: '1', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                          <div style={{ background: 'var(--warn)', width: '100%', borderRadius: '4px 4px 0 0', height: '94.8%' }}></div>
                          <span style={{ fontSize: '10px', color: 'var(--muted)' }}>
                            May
                          </span>
                        </div>
                        <div style={{ flex: '1', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                          <div style={{ background: 'var(--brand-dark)', width: '100%', borderRadius: '4px 4px 0 0', height: '96.2%' }}></div>
                          <span style={{ fontSize: '10px', color: 'var(--muted)' }}>
                            Jun
                          </span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '11px', color: 'var(--muted)' }}>
                        <span>
                          94.0% → 96.2% (+2.2% improvement)
                        </span>
                        <span>
                          Target: 95% (dashed line)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-emergency' ? ' active' : ''}`} id="s-emergency">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-bell" style={{ color: 'var(--brand-dark)' }}></i>
                        Emergency Plan
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-s tbtn-sm">
                          <i className="fa-solid fa-print"></i>
                          Print
                        </button>
                        <button type="button" className="tbtn tbtn-d tbtn-sm">
                          <i className="fa-solid fa-bell"></i>
                          Test Alarm
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(portalHandlers.activeTabs['ep'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ep', 0)}>
                        Emergency Plan Overview
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['ep'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ep', 1)}>
                        Abandon Ship
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['ep'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ep', 2)}>
                        Fire Alarm Assignment
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['ep'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ep', 3)}>
                        Man Overboard
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['ep'] ?? 0) === 4 ? ' active' : ''}`} data-tabindex="4" onClick={() => portalHandlers.onTab('ep', 4)}>
                        Crew Substitutes
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['ep'] ?? 0) === 5 ? ' active' : ''}`} data-tabindex="5" onClick={() => portalHandlers.onTab('ep', 5)}>
                        Edit Plan
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['ep'] ?? 0) === 0 ? ' active' : ''}`} id="ep-0">
                      <div className="ep-hero">
                        <h2>
                          <i className="fa-solid fa-bell"></i>
                          EMERGENCY PLAN
                        </h2>
                        <p className="ep-vessel">
                          MV CrewDex Pioneer
                        </p>
                        <p className="ep-meta">
                          Call Sign: VRBT7 &nbsp;·&nbsp; IMO No.: 9876543
                        </p>
                      </div>
                      <div className="ep-alarm-grid">
                        <div className="ep-alarm-box ep-alarm-box--general">
                          <h4>
                            <i className="fa-solid fa-bullhorn"></i>
                            GENERAL ALARM
                          </h4>
                          <p className="ep-signal">
                            SEVEN SHORT BLASTS FOLLOWED BY ONE LONG BLAST
                          </p>
                          <p className="ep-detail">
                            Repeated on whistle and ship's horn
                          </p>
                        </div>
                        <div className="ep-alarm-box ep-alarm-box--fire">
                          <h4>
                            <i className="fa-solid fa-fire"></i>
                            FIRE ALARM
                          </h4>
                          <p className="ep-signal">
                            CONTINUOUS SOUNDING OF ALARM BELLS
                          </p>
                          <p className="ep-detail">
                            All fire detection zones activated
                          </p>
                        </div>
                      </div>
                      <div className="ep-callout ep-callout--ce">
                        <i className="fa-solid fa-gear"></i>
                        <strong>
                          C/E RESPONSIBILITIES:
                        </strong>
                        FRC launch, Engine Control Party leader, fire pump operations, E/R emergency shutdown, water mist & foam systems.
                      </div>
                      <div className="ep-callout ep-callout--info">
                        <i className="fa-solid fa-ship"></i>
                        <strong>
                          THE VESSEL IS EQUIPPED WITH:
                        </strong>
                        Inflatable Life Rafts (Port & Starboard) and One (1) Fast Rescue Craft (FRC)
                      </div>
                      <h4 className="ep-subtitle">
                        Preparation Duties — General Emergency
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th style={{ width: '150px' }}>
                            Rate
                          </th>
                          <th>
                            Preparation Duties
                          </th>
                        </tr>
                        <tr className="row-master">
                          <td>
                            <strong>
                              Master
                            </strong>
                          </td>
                          <td>
                            On Bridge. Overall command. Decision to abandon. Activate EPIRB/GMDSS distress.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Chief Officer (C/O)
                            </strong>
                          </td>
                          <td>
                            Team leader at muster station. Launch life rafts on Master's order. Head count of all crew.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              2/O (on duty)
                            </strong>
                          </td>
                          <td>
                            Bring emergency GMDSS equipment and pyrotechnics to the muster station.
                          </td>
                        </tr>
                        <tr className="row-ce">
                          <td>
                            <strong>
                              Chief Engineer
                            </strong>
                          </td>
                          <td>
                            <strong>
                              Launch FRC. Engine room emergency shutdown if ordered. Report to bridge on E/R status.
                            </strong>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              2/E
                            </strong>
                          </td>
                          <td>
                            Emergency fire pump operation. Assist C/E with FRC launch.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              3/E
                            </strong>
                          </td>
                          <td>
                            Ventilation and fuel shutoff. Assist with fire/flooding response.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Bosun
                            </strong>
                          </td>
                          <td>
                            FRC crew. Prepare life raft boarding arrangements.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              AB 1
                            </strong>
                          </td>
                          <td>
                            Assist with launching FRC.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              AB 2 / AB 3
                            </strong>
                          </td>
                          <td>
                            Prepare life raft ladder. Assist at muster station.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              2/O (off duty)
                            </strong>
                          </td>
                          <td>
                            FRC crew — to man FRC if needed. Backup bridge communications.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              3/O
                            </strong>
                          </td>
                          <td>
                            Muster check. Account for all persons on board.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              ETO
                            </strong>
                          </td>
                          <td>
                            Muster and assist as required. Emergency power systems.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Cook
                            </strong>
                          </td>
                          <td>
                            First aid and assist passengers/crew. Prepare hospital if casualties.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Extra Crew
                            </strong>
                          </td>
                          <td>
                            Muster and assist as required.
                          </td>
                        </tr>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['ep'] ?? 0) === 1 ? ' active' : ''}`} id="ep-1">
                      <h4 style={{ marginBottom: '10px' }}>
                        <i className="fa-solid fa-life-ring" style={{ color: '#C62828' }}></i>
                        General Alarm Instructions — Abandon Ship
                      </h4>
                      <div style={{ padding: '14px', background: '#FFEBEE', border: '2px solid #C62828', borderRadius: '8px', marginBottom: '16px' }}>
                        <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.8' }}>
                          <strong>
                            1.
                          </strong>
                          When the alarm signal sounds, all crew muster at the muster station. All to bring their survival suits.
                          <br />
                          <strong>
                            2.
                          </strong>
                          Chief Mate counts if all are present and informs the bridge.
                          <br />
                          <strong>
                            3.
                          </strong>
                          Master commands abandon ship order through UHF or similar.
                          <br />
                          <strong>
                            4.
                          </strong>
                          Rafts to be launched on order from bridge. Chief Mate decides which rafts to be launched.
                          <br />
                          <strong>
                            5.
                          </strong>
                          Main engines to be stopped before launching.
                          <br />
                          <strong>
                            6.
                          </strong>
                          Release line to be kept onboard until the last person has entered the raft.
                          <br />
                          <strong>
                            7.
                          </strong>
                          Bring onboard all emergency equipment if possible. All crew perform according to responsibility.
                        </p>
                      </div>
                      <div style={{ padding: '12px', background: '#E8F5E9', border: '2px solid #2E7D32', borderRadius: '8px', marginBottom: '16px' }}>
                        <h4 style={{ margin: '0 0 6px', color: '#1B5E20' }}>
                          <i className="fa-solid fa-gear"></i>
                          C/E Specific Duties — Abandon Ship
                        </h4>
                        <p style={{ fontSize: '13px', margin: '0', lineHeight: '1.7' }}>
                          &bull; Launch FRC on Master's order
                          <br />
                          &bull; Engine room emergency shutdown — stop main engine, generators as ordered
                          <br />
                          &bull; Close all watertight doors
                          <br />
                          &bull; Ensure all engine dept. crew accounted for and at muster station
                          <br />
                          &bull; Bring engine room emergency grab bag
                        </p>
                      </div>
                      <h4 style={{ marginBottom: '10px' }}>
                        Muster Station Layout
                      </h4>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr', gap: '12px', alignItems: 'center', marginBottom: '16px' }}>
                        <div style={{ padding: '14px', background: '#E3F2FD', border: '2px solid #1565C0', borderRadius: '8px', textAlign: 'center' }}>
                          <p style={{ fontSize: '11px', color: '#0D47A1', margin: '0' }}>
                            <strong>
                              Instruction
                            </strong>
                          </p>
                          <p style={{ fontSize: '12px', margin: '4px 0 0' }}>
                            Keep ship in best possible position
                          </p>
                          <div style={{ marginTop: '8px', padding: '6px', background: '#BBDEFB', borderRadius: '4px', fontSize: '11px' }}>
                            <strong>
                              BRIDGE
                            </strong>
                            <br />
                            Master
                          </div>
                        </div>
                        <div style={{ padding: '14px', background: '#FFF3E0', border: '2px solid #EF6C00', borderRadius: '8px', textAlign: 'center' }}>
                          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg,#F44336,#FF9800,#4CAF50,#2196F3)', margin: '0 auto 8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '10px', color: '#333' }}>
                              MASTER
                              <br />
                              STATION
                            </div>
                          </div>
                          <p style={{ fontSize: '14px', fontWeight: '700', margin: '0', color: '#E65100' }}>
                            MUSTER STATION
                          </p>
                          <p style={{ fontSize: '12px', margin: '4px 0 0' }}>
                            BRIDGE
                          </p>
                        </div>
                        <div style={{ padding: '14px', background: '#E8F5E9', border: '2px solid #2E7D32', borderRadius: '8px', textAlign: 'center' }}>
                          <p style={{ fontSize: '11px', color: '#1B5E20', margin: '0' }}>
                            <strong>
                              Instructions
                            </strong>
                          </p>
                          <p style={{ fontSize: '12px', margin: '4px 0 0' }}>
                            Prepare emergency transmission
                          </p>
                          <div style={{ marginTop: '8px', padding: '6px', background: '#C8E6C9', borderRadius: '4px', fontSize: '11px' }}>
                            <strong>
                              RADIOSTATION
                            </strong>
                            <br />
                            2nd Mate on duty
                          </div>
                        </div>
                      </div>
                      <h4>
                        Maintenance of Equipment
                      </h4>
                      <p style={{ fontSize: '13px' }}>
                        Chief Mate is responsible for ensuring that all life-saving appliances are maintained in good condition and are ready for immediate use. Weekly inspections, monthly tests per SOLAS III/20.
                      </p>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['ep'] ?? 0) === 2 ? ' active' : ''}`} id="ep-2">
                      <h4 className="ep-subtitle">
                        <i className="fa-solid fa-fire" style={{ color: '#C62828' }}></i>
                        Assignment on Fire Alarm
                      </h4>
                      <div className="ep-callout ep-callout--warn" style={{ border: '2px solid #C62828', borderRadius: '10px', marginBottom: '16px' }}>
                        <h4 style={{ margin: '0 0 8px', color: '#B71C1C', fontSize: '13px' }}>
                          Fire Alarm Instruction
                        </h4>
                        <p style={{ fontSize: '13px', margin: '0', lineHeight: '1.7' }}>
                          Anyone discovering a fire or other hazards shall push nearest alarm button. Notify bridge and inform about location. If possible try to put out the fire with equipment at hand.
                          <br />
                          When the alarm signal sounds all crew muster at the muster station. Firefighting team is to be dressed in firefighting equipment.
                          <br />
                          Chief Mate counts if all are present and informs bridge.
                        </p>
                        <p style={{ fontSize: '13px', margin: '10px 0 0', lineHeight: '1.7' }}>
                          <strong>
                            Water mist alarm:
                          </strong>
                          Abandon immediately. Chief Engineer decides when to release full flooding. Decision is to be confirmed by Master.
                        </p>
                      </div>
                      <div className="ep-party-grid">
                        <div className="ep-party-card ep-party-card--fire">
                          <div className="ep-party-card__hdr">
                            <i className="fa-solid fa-fire-extinguisher"></i>
                            FIRE PARTY — Chief Mate
                          </div>
                          <div className="ep-party-card__body">
                            <strong>
                              Team:
                            </strong>
                            2nd Mate off duty, 2nd Engineer, Bosun, AB 1, AB 2, AB 3
                            <br />
                            <strong>
                              Duties:
                            </strong>
                            BA team donning and standby. Hose party deploy.
                            <br />
                            <strong style={{ color: '#C62828' }}>
                              Special Duties:
                            </strong>
                            <br />
                            &bull; AB 1 to then act as BA Controller
                            <br />
                            &bull; Bosun to then assist Chief Mate
                            <br />
                            &bull; 2nd Mate off duty is leading BA team on main deck and above
                            <br />
                            &bull; 1st Engineer is leading BA team below main deck
                          </div>
                        </div>
                        <div className="ep-party-card ep-party-card--medic">
                          <div className="ep-party-card__hdr">
                            <i className="fa-solid fa-kit-medical"></i>
                            MEDIC PARTY — Cook
                          </div>
                          <div className="ep-party-card__body">
                            <strong>
                              Location:
                            </strong>
                            Muster at muster station on main deck.
                            <br />
                            <strong style={{ color: '#EF6C00' }}>
                              Special Duties:
                            </strong>
                            <br />
                            &bull; Prepare hospital
                            <br />
                            &bull; Take care of injured persons
                            <br />
                            &bull; Assist as required
                          </div>
                        </div>
                        <div className="ep-party-card ep-party-card--tech">
                          <div className="ep-party-card__hdr">
                            <i className="fa-solid fa-bolt"></i>
                            TECHNICAL PARTY — ETO
                          </div>
                          <div className="ep-party-card__body">
                            <strong>
                              Team:
                            </strong>
                            Motorman — assist as required
                            <br />
                            <strong>
                              Location:
                            </strong>
                            Muster at muster station on main deck.
                            <br />
                            <strong style={{ color: '#1565C0' }}>
                              Special Duties:
                            </strong>
                            <br />
                            &bull; Isolate electric equipment/supply to fire zone
                            <br />
                            &bull; Close all air supply to spaces on fire
                            <br />
                            &bull; Fire dampers, hatches etc. on Master's orders
                          </div>
                        </div>
                        <div className="ep-party-card ep-party-card--ce">
                          <div className="ep-party-card__hdr">
                            <i className="fa-solid fa-gear"></i>
                            ENGINE CONTROL PARTY — Chief Engineer ★
                          </div>
                          <div className="ep-party-card__body">
                            <strong>
                              Team:
                            </strong>
                            1st Engineer — assist as required
                            <br />
                            <strong>
                              Location:
                            </strong>
                            Muster at muster station on main deck.
                            <br />
                            <strong style={{ color: '#2E7D32' }}>
                              Special Duties (YOUR PARTY):
                            </strong>
                            <br />
                            &bull; Close fuel supply etc. to spaces on fire
                            <br />
                            &bull; Run fire pumps
                            <br />
                            &bull; Prepare engine room water mist system
                            <br />
                            &bull; Prepare deck foam system
                            <br />
                            &bull; Prepare water spray system
                            <br />
                            &bull; Fire party leader if fire below main deck
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['ep'] ?? 0) === 3 ? ' active' : ''}`} id="ep-3">
                      <h4 style={{ marginBottom: '10px' }}>
                        <i className="fa-solid fa-person-drowning" style={{ color: '#C62828' }}></i>
                        Man Overboard (MOB) Instructions
                      </h4>
                      <div style={{ padding: '14px', background: '#FFEBEE', border: '2px solid #C62828', borderRadius: '8px', marginBottom: '16px', lineHeight: '1.8', fontSize: '13px' }}>
                        <strong>
                          1.
                        </strong>
                        Throw lifebuoy overboard, inform bridge and activate alarm.
                        <br />
                        <strong>
                          2.
                        </strong>
                        On duty ABs and Bosun on duty to dress up and man the FRC.
                        <br />
                        <strong>
                          3.
                        </strong>
                        On duty Engineer to remove lashings and launch the FRC.
                        <br />
                        <strong>
                          4.
                        </strong>
                        Mate on duty to keep permanent lookout on bridge.
                        <br />
                        <strong>
                          5.
                        </strong>
                        Use portable VHF for communication.
                        <br />
                        <strong>
                          6.
                        </strong>
                        Lower FRC on order from Master.
                        <br />
                        <strong>
                          7.
                        </strong>
                        Chief Mate and Cook to prepare hospital.
                        <br />
                        <strong>
                          8.
                        </strong>
                        Chief Engineer to relieve in ECR. Remaining crew muster and assist as ordered.
                        <br />
                        <strong>
                          9.
                        </strong>
                        3 long blasts on the whistle.
                      </div>
                      <div style={{ padding: '12px', background: '#E8F5E9', border: '2px solid #2E7D32', borderRadius: '8px', marginBottom: '16px' }}>
                        <h4 style={{ margin: '0 0 6px', color: '#1B5E20' }}>
                          <i className="fa-solid fa-gear"></i>
                          C/E Specific Duties — MOB
                        </h4>
                        <p style={{ fontSize: '13px', margin: '0', lineHeight: '1.7' }}>
                          &bull; Relieve in Engine Control Room (ECR)
                          <br />
                          &bull; Engines on manual for manoeuvring
                          <br />
                          &bull; Standby for speed/course changes from bridge
                          <br />
                          &bull; Ensure duty engineer assists with FRC launch
                        </p>
                      </div>
                      <h4>
                        MOB Response Summary
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th>
                            Role
                          </th>
                          <th>
                            Immediate Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Witness / Discoverer
                            </strong>
                          </td>
                          <td>
                            Shout "MAN OVERBOARD PORT/STARBOARD!" — throw lifebuoy — press MOB alarm — do NOT lose sight
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              OOW (Bridge)
                            </strong>
                          </td>
                          <td>
                            Hard rudder towards casualty side — release MOB marker — note GPS position — Williamson turn — 3 long blasts
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Master
                            </strong>
                          </td>
                          <td>
                            Take the conn — coordinate rescue — notify MRCC if needed
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              C/O + Bosun + AB
                            </strong>
                          </td>
                          <td>
                            Dress up — man FRC — launch on Master's order
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Duty Engineer
                            </strong>
                          </td>
                          <td>
                            Remove lashings — prepare davit — launch FRC
                          </td>
                        </tr>
                        <tr className="row-ce">
                          <td>
                            <strong>
                              C/E
                            </strong>
                          </td>
                          <td>
                            <strong>
                              ECR standby — engines on manual for manoeuvring
                            </strong>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Cook
                            </strong>
                          </td>
                          <td>
                            Prepare hospital — first aid — hypothermia kit
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Remaining Crew
                            </strong>
                          </td>
                          <td>
                            Muster — assist as directed — lookout duties
                          </td>
                        </tr>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['ep'] ?? 0) === 4 ? ' active' : ''}`} id="ep-4">
                      <h4 style={{ marginBottom: '10px' }}>
                        <i className="fa-solid fa-people-arrows" style={{ color: '#1565C0' }}></i>
                        Crew Substitute Chain
                      </h4>
                      <div style={{ padding: '10px 14px', background: '#E3F2FD', borderLeft: '4px solid #1565C0', borderRadius: '4px', marginBottom: '14px', fontSize: '12px', color: '#0D47A1' }}>
                        <i className="fa-solid fa-info-circle"></i>
                        If any crew member is incapacitated or absent during an emergency, the designated substitute takes over their duties immediately.
                      </div>
                      <table className="tbl">
                        <tr>
                          <th>
                            Crew
                          </th>
                          <th>
                            Substitute
                          </th>
                          <th>
                            Crew
                          </th>
                          <th>
                            Substitute
                          </th>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Master
                            </strong>
                          </td>
                          <td>
                            Chief Mate (C/O)
                          </td>
                          <td style={{ background: '#E8F5E9' }}>
                            <strong>
                              Chief Engineer
                            </strong>
                          </td>
                          <td style={{ background: '#E8F5E9' }}>
                            2nd Engineer
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Chief Mate
                            </strong>
                          </td>
                          <td>
                            2nd Mate
                          </td>
                          <td>
                            <strong>
                              2nd Engineer
                            </strong>
                          </td>
                          <td>
                            3rd Engineer
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              2nd Mate
                            </strong>
                          </td>
                          <td>
                            3rd Mate
                          </td>
                          <td>
                            <strong>
                              3rd Engineer
                            </strong>
                          </td>
                          <td>
                            ETO
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              3rd Mate
                            </strong>
                          </td>
                          <td>
                            Bosun
                          </td>
                          <td>
                            <strong>
                              ETO
                            </strong>
                          </td>
                          <td>
                            Motorman
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Bosun
                            </strong>
                          </td>
                          <td>
                            AB 1
                          </td>
                          <td>
                            <strong>
                              Motorman
                            </strong>
                          </td>
                          <td>
                            Oiler
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              AB 1
                            </strong>
                          </td>
                          <td>
                            AB 2
                          </td>
                          <td>
                            <strong>
                              Oiler
                            </strong>
                          </td>
                          <td>
                            Wiper
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              AB 2
                            </strong>
                          </td>
                          <td>
                            AB 3
                          </td>
                          <td>
                            <strong>
                              Cook
                            </strong>
                          </td>
                          <td>
                            Steward
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              AB 3
                            </strong>
                          </td>
                          <td>
                            OS
                          </td>
                          <td>
                            <strong>
                              Steward
                            </strong>
                          </td>
                          <td>
                            Any available crew
                          </td>
                        </tr>
                      </table>
                      <h4 style={{ marginTop: '16px' }}>
                        Emergency Contact Numbers
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th>
                            Contact
                          </th>
                          <th>
                            Number / Channel
                          </th>
                          <th>
                            When to Contact
                          </th>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              MRCC (nearest)
                            </strong>
                          </td>
                          <td>
                            VHF Ch 16 / DSC 2187.5 kHz
                          </td>
                          <td>
                            SAR, MOB, abandon ship, collision
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Port Authority
                            </strong>
                          </td>
                          <td>
                            VHF Ch 12/14 (port dependent)
                          </td>
                          <td>
                            Fire in port, pollution, collision
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              DPA (Company)
                            </strong>
                          </td>
                          <td>
                            +65 6789 0123
                          </td>
                          <td>
                            All emergencies — ISM Code requirement
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              P&I Club
                            </strong>
                          </td>
                          <td>
                            +44 20 7234 5678
                          </td>
                          <td>
                            Pollution, collision, injury, death, stowaway
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Flag State (Marshall Is.)
                            </strong>
                          </td>
                          <td>
                            +1 703 620 4880
                          </td>
                          <td>
                            Casualty report, death, pollution
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Class Society (DNV)
                            </strong>
                          </td>
                          <td>
                            +47 67 57 99 00
                          </td>
                          <td>
                            Structural damage, machinery failure
                          </td>
                        </tr>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['ep'] ?? 0) === 5 ? ' active' : ''}`} id="ep-5">
                      <h4 className="ep-subtitle">
                        <i className="fa-solid fa-pen-to-square"></i>
                        Edit Emergency Plan
                      </h4>
                      <div className="ep-callout ep-callout--warn">
                        <i className="fa-solid fa-triangle-exclamation"></i>
                        Changes to the Emergency Plan must be approved by the Master. Updated plan must be posted at Bridge, ECR, Crew Mess, and all accommodation corridors per SOLAS.
                      </div>
                      <div className="ep-form-meta">
                        <div className="fi">
                          <label>
                            Plan Revision
                          </label>
                          <input type="text" value="Rev. 8 — 03 Jun 2026" readOnly />
                        </div>
                        <div className="fi">
                          <label>
                            Last Updated By
                          </label>
                          <input type="text" value="C/O S. Raghavan" readOnly />
                        </div>
                        <div className="fi">
                          <label>
                            Approved By
                          </label>
                          <input type="text" value="Capt. V. Mehta" readOnly />
                        </div>
                      </div>
                      <h4 className="ep-subtitle" style={{ marginTop: '4px' }}>
                        Update Engine Dept. Assignment
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Select Role
                          </label>
                          <select>
                            <option>
                              Select role to update...
                            </option>
                            <option>
                              Engine Control Party Leader
                            </option>
                            <option>
                              FRC Launch Assistant
                            </option>
                            <option>
                              Fire Pump Operator
                            </option>
                            <option>
                              Ventilation Shutoff
                            </option>
                            <option>
                              Emergency Generator
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Current Assignee
                          </label>
                          <input type="text" placeholder="Auto-filled" readOnly />
                        </div>
                        <div className="fi">
                          <label>
                            New Assignee
                          </label>
                          <select>
                            <option>
                              Select crew member...
                            </option>
                            <option>
                              2/E M. Hassan
                            </option>
                            <option>
                              3/E A. Petrov
                            </option>
                            <option>
                              ETO J. Santos
                            </option>
                            <option>
                              Motorman R. Cruz
                            </option>
                            <option>
                              Oiler K. Patel
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi fi--full">
                          <label>
                            Reason for Change
                          </label>
                          <textarea placeholder="e.g. Crew rotation — 2/E signed off, new 2/E assigned to Engine Control Party..."></textarea>
                        </div>
                      </div>
                      <div className="ep-actions">
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-save"></i>
                          Save & Submit for Approval
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-print"></i>
                          Print Updated Plan
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-file-pdf"></i>
                          Export Emergency Plan PDF
                        </button>
                      </div>
                      <h4 className="ep-subtitle" style={{ marginTop: '18px' }}>
                        Revision History
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th>
                            Rev.
                          </th>
                          <th>
                            Date
                          </th>
                          <th>
                            Change
                          </th>
                          <th>
                            Updated By
                          </th>
                          <th>
                            Approved
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Rev. 8
                          </td>
                          <td>
                            03 Jun 2026
                          </td>
                          <td>
                            2/E M. Hassan assigned — Engine Control Party updated
                          </td>
                          <td>
                            C/E
                          </td>
                          <td>
                            <span className="b gn">
                              Approved
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Rev. 7
                          </td>
                          <td>
                            15 May 2026
                          </td>
                          <td>
                            3/E A. Petrov assigned — Ventilation shutoff duties
                          </td>
                          <td>
                            C/E
                          </td>
                          <td>
                            <span className="b gn">
                              Approved
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Rev. 6
                          </td>
                          <td>
                            01 Apr 2026
                          </td>
                          <td>
                            Annual review — all assignments verified
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            <span className="b gn">
                              Approved
                            </span>
                          </td>
                        </tr>
                      </table>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-engine' ? ' active' : ''}`} id="s-engine">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-industry" style={{ color: 'var(--brand)' }}></i>
                        Engine Room Monitor
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(portalHandlers.activeTabs['er'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('er', 0)}>
                        Live Parameters
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['er'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('er', 1)}>
                        Alarm Dashboard
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['er'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('er', 2)}>
                        Sensor Readings
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['er'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('er', 3)}>
                        Daily ER Log Entry
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['er'] ?? 0) === 0 ? ' active' : ''}`} id="er-0">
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
                    <div className={`tp${(portalHandlers.activeTabs['er'] ?? 0) === 1 ? ' active' : ''}`} id="er-1">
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
                    <div className={`tp${(portalHandlers.activeTabs['er'] ?? 0) === 2 ? ' active' : ''}`} id="er-2">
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
                    <div className={`tp${(portalHandlers.activeTabs['er'] ?? 0) === 3 ? ' active' : ''}`} id="er-3">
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
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-condition' ? ' active' : ''}`} id="s-condition">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-wave-square" style={{ color: 'var(--brand)' }}></i>
                        Condition Monitoring
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(portalHandlers.activeTabs['cn'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('cn', 0)}>
                        Overview
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['cn'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('cn', 1)}>
                        Vibration Trends
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['cn'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('cn', 2)}>
                        Oil Analysis Trends
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['cn'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('cn', 3)}>
                        Enter Readings
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['cn'] ?? 0) === 0 ? ' active' : ''}`} id="cn-0">
                      <div className="section-title">
                        <i className="fa-solid fa-wave-square"></i>
                        Condition Monitoring Overview
                      </div>
                      <div className="kpi-grid">
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Equipment Monitored
                          </div>
                          <div className="kpi-val">
                            24
                          </div>
                          <div className="kpi-sub">
                            Active vibration + oil sensors
                          </div>
                        </div>
                        <div className="kpi kpi-warn">
                          <div className="kpi-label">
                            Advisory Alerts
                          </div>
                          <div className="kpi-val">
                            2
                          </div>
                          <div className="kpi-sub">
                            ME T/C vibration · ME LO Fe
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Alarms Active
                          </div>
                          <div className="kpi-val">
                            0
                          </div>
                          <div className="kpi-sub">
                            No alarm-level thresholds breached
                          </div>
                        </div>
                        <div className="kpi kpi-info">
                          <div className="kpi-label">
                            Auto-Defects (30d)
                          </div>
                          <div className="kpi-val">
                            1
                          </div>
                          <div className="kpi-sub">
                            CDX/DEF/202605-0008 (T/C vib)
                          </div>
                        </div>
                      </div>
                      <div className="sub-title">
                        Monitored Equipment Summary
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Equipment
                            </th>
                            <th>
                              Vibration
                            </th>
                            <th>
                              Oil Analysis
                            </th>
                            <th>
                              Temperature
                            </th>
                            <th>
                              Pressure
                            </th>
                            <th>
                              Overall
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              Main Engine
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Advisory
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Monitor
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Monitor
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              AE #1
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Normal
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              AE #2
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Normal
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              AE #3
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Normal
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              FO Separator #1
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              N/A
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Normal
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              FO Separator #2
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              N/A
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Defect
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Shaft Generator
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                            <td>
                              N/A
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Normal
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['cn'] ?? 0) === 1 ? ' active' : ''}`} id="cn-1">
                      <div className="section-title">
                        <i className="fa-solid fa-chart-line"></i>
                        Vibration Trend — ME Turbocharger (Bearing DE)
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '14px' }}>
                        30-day trend. Advisory threshold: 3.5 mm/s · Alarm: 5.0 mm/s
                      </p>
                      <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px', textAlign: 'center', color: 'var(--muted)', marginBottom: '14px' }}>
                        <p style={{ fontSize: '13px' }}>
                          <i className="fa-solid fa-chart-line"></i>
                          Vibration Trend Chart
                        </p>
                        <p style={{ fontSize: '11px', marginTop: '8px' }}>
                          08 May: 3.2 → 12 May: 3.4 → 15 May: 3.6 → 18 May: 3.8 → 22 May: 3.9 → 26 May: 4.0 → 01 Jun: 4.1 → 06 Jun: 4.2 mm/s
                        </p>
                        <div style={{ marginTop: '8px', display: 'flex', justifyContent: 'space-between', fontSize: '10px' }}>
                          <span>
                            Advisory: 3.5 mm/s (crossed 15 May)
                          </span>
                          <span style={{ color: 'var(--danger)' }}>
                            Alarm: 5.0 mm/s (projected ~22 Jun at current rate)
                          </span>
                        </div>
                      </div>
                      <div className="alert-card ac-warn">
                        <i className="fa-solid fa-robot" style={{ color: 'var(--warn)' }}></i>
                        <div>
                          <strong>
                            DexCopilot Analysis:
                          </strong>
                          Linear regression projects alarm threshold breach at ~22 Jun (±3 days). Recommend scheduling T/C inspection during Fujairah port stay (12-14 Jun). Bearing replacement kit: ME-TC-BRG-001 — confirmed in stock.
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['cn'] ?? 0) === 2 ? ' active' : ''}`} id="cn-2">
                      <div className="section-title">
                        <i className="fa-solid fa-flask"></i>
                        Oil Analysis Trend — ME System LO
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '14px' }}>
                        Iron (Fe) content trend over last 6 samples. Limit: 45 ppm.
                      </p>
                      <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px', textAlign: 'center', color: 'var(--muted)', marginBottom: '14px' }}>
                        <p style={{ fontSize: '13px' }}>
                          <i className="fa-solid fa-chart-bar"></i>
                          Fe Content Trend
                        </p>
                        <p style={{ fontSize: '11px', marginTop: '8px' }}>
                          Nov 25: 28 → Jan 26: 32 → Mar 26: 38 → Apr 26: 42 → May 26: 58 ppm (limit: 45)
                        </p>
                      </div>
                      <div className="alert-card ac-warn">
                        <i className="fa-solid fa-flask" style={{ color: 'var(--warn)' }}></i>
                        <div>
                          <strong>
                            Analysis:
                          </strong>
                          Fe jumped from 42 to 58 between April and May samples — a 38% increase in one interval. This is unusual and suggests accelerated wear, possibly from ME main bearing #3 (closest to thrust bearing). Recommend: immediate follow-up sample, then visual inspection at 15,000 RH service.
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['cn'] ?? 0) === 3 ? ' active' : ''}`} id="cn-3">
                      <div className="section-title">
                        <i className="fa-solid fa-pen-to-square"></i>
                        Enter Condition Monitoring Reading
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date
                          </label>
                          <input type="date" value="2026-06-06" />
                        </div>
                        <div className="fg">
                          <label>
                            Equipment
                          </label>
                          <select>
                            <option>
                              Select...
                            </option>
                            <option>
                              ME Turbocharger — Bearing DE
                            </option>
                            <option>
                              ME Turbocharger — Bearing NDE
                            </option>
                            <option>
                              AE #1 — Bearing DE
                            </option>
                            <option>
                              AE #3 — Bearing DE
                            </option>
                            <option>
                              FO Sep #1 — Bowl
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Reading Type
                          </label>
                          <select>
                            <option>
                              Vibration (mm/s)
                            </option>
                            <option>
                              Temperature (°C)
                            </option>
                            <option>
                              Pressure (bar)
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Value
                            <span className="req">
                              *
                            </span>
                          </label>
                          <input type="number" step="0.1" placeholder="e.g. 4.2" />
                        </div>
                        <div className="fg">
                          <label>
                            Measured By
                          </label>
                          <select>
                            <option>
                              2/E
                            </option>
                            <option>
                              3/E
                            </option>
                            <option>
                              ETO
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Instrument Used
                        </label>
                        <input type="text" placeholder="e.g. SKF CMVL 3860 Vibration Meter, Serial #VIB-2021-045" />
                      </div>
                      <div className="fg">
                        <label>
                          Notes
                        </label>
                        <textarea placeholder="Any observations during measurement..."></textarea>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Submit Reading
                      </button>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-maineng' ? ' active' : ''}`} id="s-maineng">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-gears" style={{ color: 'var(--brand)' }}></i>
                        Main Engine
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(portalHandlers.activeTabs['me'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('me', 0)}>
                        Engine Overview
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['me'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('me', 1)}>
                        Cylinder Data
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['me'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('me', 2)}>
                        Performance Log
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['me'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('me', 3)}>
                        Crankshaft Deflection
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['me'] ?? 0) === 0 ? ' active' : ''}`} id="me-0">
                      <div className="section-title">
                        <i className="fa-solid fa-gears"></i>
                        Main Engine — MAN B&W 6S50ME-C8.5
                      </div>
                      <div className="fg-row">
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              Maker
                            </span>
                            <span>
                              MAN Energy Solutions
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Type
                            </span>
                            <span>
                              6S50ME-C8.5 (2-Stroke)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              MCR
                            </span>
                            <span>
                              7,700 kW @ 127 RPM
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Bore × Stroke
                            </span>
                            <span>
                              500mm × 2,000mm
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Cylinders
                            </span>
                            <span>
                              6
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Fuel
                            </span>
                            <span>
                              VLSFO / LSMGO (dual)
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              Running Hours
                            </span>
                            <span style={{ fontWeight: '700' }}>
                              14,872
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Current RPM
                            </span>
                            <span>
                              78.2
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Current Load
                            </span>
                            <span>
                              72.4% MCR
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              SFOC
                            </span>
                            <span>
                              168.2 g/kWh
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Last Major OVH
                            </span>
                            <span>
                              Mar 2024 (delivery)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Next Major OVH
                            </span>
                            <span>
                              DD 2027 (CDX/DMO/2026-0001)
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['me'] ?? 0) === 1 ? ' active' : ''}`} id="me-1">
                      <div className="section-title">
                        <i className="fa-solid fa-table-cells"></i>
                        Cylinder Data — Latest Readings
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Parameter
                            </th>
                            <th>
                              Cyl 1
                            </th>
                            <th>
                              Cyl 2
                            </th>
                            <th>
                              Cyl 3
                            </th>
                            <th>
                              Cyl 4
                            </th>
                            <th>
                              Cyl 5
                            </th>
                            <th>
                              Cyl 6
                            </th>
                            <th>
                              Avg
                            </th>
                            <th>
                              Limit
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              Exhaust Gas Temp (°C)
                            </td>
                            <td>
                              345
                            </td>
                            <td>
                              348
                            </td>
                            <td>
                              352
                            </td>
                            <td>
                              346
                            </td>
                            <td>
                              350
                            </td>
                            <td>
                              347
                            </td>
                            <td>
                              348
                            </td>
                            <td>
                              420
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Jacket CW Out (°C)
                            </td>
                            <td>
                              78
                            </td>
                            <td>
                              79
                            </td>
                            <td>
                              80
                            </td>
                            <td>
                              78
                            </td>
                            <td>
                              79
                            </td>
                            <td>
                              79
                            </td>
                            <td>
                              78.8
                            </td>
                            <td>
                              85
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Piston CO Out (°C)
                            </td>
                            <td>
                              52
                            </td>
                            <td>
                              54
                            </td>
                            <td>
                              56
                            </td>
                            <td>
                              53
                            </td>
                            <td>
                              55
                            </td>
                            <td>
                              54
                            </td>
                            <td>
                              54.0
                            </td>
                            <td>
                              65
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Fuel Pump Index
                            </td>
                            <td>
                              62
                            </td>
                            <td>
                              63
                            </td>
                            <td>
                              64
                            </td>
                            <td>
                              62
                            </td>
                            <td>
                              63
                            </td>
                            <td>
                              62
                            </td>
                            <td>
                              62.7
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                          <tr>
                            <td>
                              VIT Position
                            </td>
                            <td>
                              8
                            </td>
                            <td>
                              8
                            </td>
                            <td>
                              8
                            </td>
                            <td>
                              8
                            </td>
                            <td>
                              8
                            </td>
                            <td>
                              8
                            </td>
                            <td>
                              8.0
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Pmax (bar)
                            </td>
                            <td>
                              142
                            </td>
                            <td>
                              144
                            </td>
                            <td>
                              145
                            </td>
                            <td>
                              143
                            </td>
                            <td>
                              144
                            </td>
                            <td>
                              143
                            </td>
                            <td>
                              143.5
                            </td>
                            <td>
                              155
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Compression Press (bar)
                            </td>
                            <td>
                              128
                            </td>
                            <td>
                              130
                            </td>
                            <td>
                              131
                            </td>
                            <td>
                              129
                            </td>
                            <td>
                              130
                            </td>
                            <td>
                              129
                            </td>
                            <td>
                              129.5
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          Enter New Cylinder Reading
                        </label>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fg">
                          <label>
                            ME RPM
                          </label>
                          <input type="number" placeholder="RPM" />
                        </div>
                        <div className="fg">
                          <label>
                            ME Load %
                          </label>
                          <input type="number" placeholder="%" />
                        </div>
                      </div>
                      <div className="fg-row" style={{ marginTop: '8px' }}>
                        <div className="fg">
                          <label>
                            Cyl 1 EGT (°C)
                          </label>
                          <input type="number" />
                        </div>
                        <div className="fg">
                          <label>
                            Cyl 2 EGT (°C)
                          </label>
                          <input type="number" />
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Cyl 3 EGT (°C)
                          </label>
                          <input type="number" />
                        </div>
                        <div className="fg">
                          <label>
                            Cyl 4 EGT (°C)
                          </label>
                          <input type="number" />
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Cyl 5 EGT (°C)
                          </label>
                          <input type="number" />
                        </div>
                        <div className="fg">
                          <label>
                            Cyl 6 EGT (°C)
                          </label>
                          <input type="number" />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                        <i className="fa-solid fa-save"></i>
                        Save Cylinder Data
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['me'] ?? 0) === 2 ? ' active' : ''}`} id="me-2">
                      <div className="section-title">
                        <i className="fa-solid fa-chart-bar"></i>
                        ME Performance Log
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              RH
                            </th>
                            <th>
                              RPM
                            </th>
                            <th>
                              Load %
                            </th>
                            <th>
                              SFOC
                            </th>
                            <th>
                              EGT Avg
                            </th>
                            <th>
                              Scav Air
                            </th>
                            <th>
                              FO Press
                            </th>
                            <th>
                              LO Press
                            </th>
                            <th>
                              T/C Vib
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              06 Jun
                            </td>
                            <td>
                              14,872
                            </td>
                            <td>
                              78.2
                            </td>
                            <td>
                              72.4%
                            </td>
                            <td>
                              168.2
                            </td>
                            <td>
                              348°C
                            </td>
                            <td>
                              2.1 bar
                            </td>
                            <td>
                              8.2
                            </td>
                            <td>
                              3.8
                            </td>
                            <td style={{ color: 'var(--warn)' }}>
                              4.2
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              14,856
                            </td>
                            <td>
                              78.0
                            </td>
                            <td>
                              72.0%
                            </td>
                            <td>
                              168.5
                            </td>
                            <td>
                              347°C
                            </td>
                            <td>
                              2.1 bar
                            </td>
                            <td>
                              8.2
                            </td>
                            <td>
                              3.8
                            </td>
                            <td>
                              4.1
                            </td>
                          </tr>
                          <tr>
                            <td>
                              04 Jun
                            </td>
                            <td>
                              14,840
                            </td>
                            <td>
                              78.4
                            </td>
                            <td>
                              72.8%
                            </td>
                            <td>
                              167.9
                            </td>
                            <td>
                              349°C
                            </td>
                            <td>
                              2.1 bar
                            </td>
                            <td>
                              8.3
                            </td>
                            <td>
                              3.8
                            </td>
                            <td>
                              4.1
                            </td>
                          </tr>
                          <tr>
                            <td>
                              03 Jun
                            </td>
                            <td>
                              14,823
                            </td>
                            <td>
                              77.8
                            </td>
                            <td>
                              71.6%
                            </td>
                            <td>
                              168.8
                            </td>
                            <td>
                              346°C
                            </td>
                            <td>
                              2.1 bar
                            </td>
                            <td>
                              8.2
                            </td>
                            <td>
                              3.9
                            </td>
                            <td>
                              4.0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              02 Jun
                            </td>
                            <td>
                              14,807
                            </td>
                            <td>
                              78.0
                            </td>
                            <td>
                              72.2%
                            </td>
                            <td>
                              168.4
                            </td>
                            <td>
                              348°C
                            </td>
                            <td>
                              2.1 bar
                            </td>
                            <td>
                              8.2
                            </td>
                            <td>
                              3.8
                            </td>
                            <td>
                              4.0
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['me'] ?? 0) === 3 ? ' active' : ''}`} id="me-3">
                      <div className="section-title">
                        <i className="fa-solid fa-ruler-combined"></i>
                        Crankshaft Deflection Measurements
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '14px' }}>
                        Class PMS item. Last measurement: 15 Apr 2026 at 13,543 RH. Next due: every 6 months or at DD.
                      </p>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Position
                            </th>
                            <th>
                              Cyl 1
                            </th>
                            <th>
                              Cyl 2
                            </th>
                            <th>
                              Cyl 3
                            </th>
                            <th>
                              Cyl 4
                            </th>
                            <th>
                              Cyl 5
                            </th>
                            <th>
                              Cyl 6
                            </th>
                            <th>
                              Limit
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              Top (mm)
                            </td>
                            <td>
                              +0.02
                            </td>
                            <td>
                              +0.01
                            </td>
                            <td>
                              -0.01
                            </td>
                            <td>
                              +0.02
                            </td>
                            <td>
                              +0.01
                            </td>
                            <td>
                              0.00
                            </td>
                            <td>
                              ±0.10
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Bottom (mm)
                            </td>
                            <td>
                              -0.03
                            </td>
                            <td>
                              -0.02
                            </td>
                            <td>
                              +0.01
                            </td>
                            <td>
                              -0.02
                            </td>
                            <td>
                              -0.01
                            </td>
                            <td>
                              -0.02
                            </td>
                            <td>
                              ±0.10
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Port (mm)
                            </td>
                            <td>
                              +0.01
                            </td>
                            <td>
                              0.00
                            </td>
                            <td>
                              +0.01
                            </td>
                            <td>
                              +0.01
                            </td>
                            <td>
                              0.00
                            </td>
                            <td>
                              +0.01
                            </td>
                            <td>
                              ±0.10
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Stbd (mm)
                            </td>
                            <td>
                              -0.01
                            </td>
                            <td>
                              +0.01
                            </td>
                            <td>
                              -0.01
                            </td>
                            <td>
                              0.00
                            </td>
                            <td>
                              +0.01
                            </td>
                            <td>
                              0.00
                            </td>
                            <td>
                              ±0.10
                            </td>
                          </tr>
                          <tr style={{ fontWeight: '600' }}>
                            <td>
                              Deflection
                            </td>
                            <td>
                              0.05
                            </td>
                            <td>
                              0.03
                            </td>
                            <td>
                              0.02
                            </td>
                            <td>
                              0.04
                            </td>
                            <td>
                              0.02
                            </td>
                            <td>
                              0.02
                            </td>
                            <td>
                              0.10 max
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div style={{ marginTop: '12px' }}>
                        <span className="sts sts-g">
                          All within limits
                        </span>
                        — No class action required.
                      </div>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          Enter New Deflection Reading
                        </label>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fg">
                          <label>
                            ME Running Hours
                          </label>
                          <input type="number" />
                        </div>
                        <div className="fg">
                          <label>
                            Measured By
                          </label>
                          <select>
                            <option>
                              C/E
                            </option>
                            <option>
                              2/E
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Readings (one row per cylinder)
                        </label>
                        <textarea placeholder="Enter deflection values for each cylinder at T, B, P, S positions..."></textarea>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Submit Deflection Report
                      </button>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-auxsys' ? ' active' : ''}`} id="s-auxsys">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-plug-circle-bolt" style={{ color: 'var(--brand)' }}></i>
                        Auxiliary Systems
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(portalHandlers.activeTabs['ax'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ax', 0)}>
                        Aux Engines
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['ax'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ax', 1)}>
                        Boiler System
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['ax'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ax', 2)}>
                        Compressors & FWG
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['ax'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ax', 3)}>
                        Electrical Distribution
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['ax'] ?? 0) === 0 ? ' active' : ''}`} id="ax-0">
                      <div className="section-title">
                        <i className="fa-solid fa-car-battery"></i>
                        Auxiliary Engines — Yanmar 6EY22 (×3)
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              AE
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Load (kW)
                            </th>
                            <th>
                              Load %
                            </th>
                            <th>
                              Running Hours
                            </th>
                            <th>
                              Next PM
                            </th>
                            <th>
                              LO Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              <strong>
                                AE #1
                              </strong>
                              (CDX/AE/621010)
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Running
                              </span>
                            </td>
                            <td>
                              680
                            </td>
                            <td>
                              85%
                            </td>
                            <td>
                              11,234
                            </td>
                            <td>
                              12,000h Major OVH (~42 days)
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <strong>
                                AE #2
                              </strong>
                              (CDX/AE/621020)
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Standby
                              </span>
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              9,876
                            </td>
                            <td>
                              12,000h Major OVH (~175 days)
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <strong>
                                AE #3
                              </strong>
                              (CDX/AE/621030)
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Running
                              </span>
                            </td>
                            <td>
                              520
                            </td>
                            <td>
                              65%
                            </td>
                            <td>
                              7,543
                            </td>
                            <td>
                              8,000h Valve Svc (~53 days)
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="sub-title" style={{ marginTop: '16px' }}>
                        AE Operating Schedule
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Scenario
                            </th>
                            <th>
                              AE #1
                            </th>
                            <th>
                              AE #2
                            </th>
                            <th>
                              AE #3
                            </th>
                            <th>
                              Total Capacity
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              Sea Passage (normal)
                            </td>
                            <td>
                              Running (base load)
                            </td>
                            <td>
                              Standby
                            </td>
                            <td>
                              Running (peak shave)
                            </td>
                            <td>
                              1,200 kW
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Manoeuvring
                            </td>
                            <td>
                              Running
                            </td>
                            <td>
                              Running
                            </td>
                            <td>
                              Standby
                            </td>
                            <td>
                              1,600 kW
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Port / Cargo Ops
                            </td>
                            <td>
                              Running
                            </td>
                            <td>
                              Running
                            </td>
                            <td>
                              Running
                            </td>
                            <td>
                              2,400 kW
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Emergency
                            </td>
                            <td>
                              Auto-start
                            </td>
                            <td>
                              Auto-start
                            </td>
                            <td>
                              Auto-start
                            </td>
                            <td>
                              2,400 kW
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['ax'] ?? 0) === 1 ? ' active' : ''}`} id="ax-1">
                      <div className="section-title">
                        <i className="fa-solid fa-fire-flame-curved"></i>
                        Aux Boiler — Aalborg OL
                      </div>
                      <div className="fg-row">
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              Status
                            </span>
                            <span>
                              <span className="sts sts-g">
                                Running
                              </span>
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Steam Pressure
                            </span>
                            <span>
                              7.0 bar
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Steam Temp
                            </span>
                            <span>
                              175°C
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Fuel Type
                            </span>
                            <span>
                              VLSFO
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Running Hours
                            </span>
                            <span>
                              8,234
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              Feed Water Temp
                            </span>
                            <span>
                              85°C
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              FW pH
                            </span>
                            <span>
                              10.2 (target 10.5-11.5)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Last Safety Valve Test
                            </span>
                            <span>
                              05 Jun (CDX/JOB/202606-0088)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Next Internal Inspection
                            </span>
                            <span>
                              Sep 2026 (class survey)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Active Defect
                            </span>
                            <span>
                              <span className="sts sts-y">
                                Flame eye sensor erratic
                              </span>
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          Boiler Water Analysis Entry
                        </label>
                      </div>
                      <div className="fg-row4">
                        <div className="fg">
                          <label>
                            pH
                          </label>
                          <input type="number" step="0.1" placeholder="10.5-11.5" />
                        </div>
                        <div className="fg">
                          <label>
                            Chloride (ppm)
                          </label>
                          <input type="number" placeholder="<200" />
                        </div>
                        <div className="fg">
                          <label>
                            P-Alkalinity
                          </label>
                          <input type="number" placeholder="200-400" />
                        </div>
                        <div className="fg">
                          <label>
                            Phosphate (ppm)
                          </label>
                          <input type="number" placeholder="30-60" />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Submit Analysis
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['ax'] ?? 0) === 2 ? ' active' : ''}`} id="ax-2">
                      <div className="section-title">
                        <i className="fa-solid fa-wind"></i>
                        Air Compressors & Fresh Water Generator
                      </div>
                      <div className="sub-title">
                        Air Compressors — Sperre HL2/105 (×2)
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Unit
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Running Hours
                            </th>
                            <th>
                              Start Air Press
                            </th>
                            <th>
                              Next PM
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              <strong>
                                Comp #1
                              </strong>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Running
                              </span>
                            </td>
                            <td>
                              4,321
                            </td>
                            <td>
                              28 bar
                            </td>
                            <td>
                              4,500h Valve Svc (~12 days)
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Approaching
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <strong>
                                Comp #2
                              </strong>
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Standby
                              </span>
                            </td>
                            <td>
                              3,812
                            </td>
                            <td>
                              28 bar
                            </td>
                            <td>
                              4,500h Valve Svc (~67 days)
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="sub-title" style={{ marginTop: '16px' }}>
                        Fresh Water Generator — Alfa Laval
                      </div>
                      <div className="fg-row">
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              Status
                            </span>
                            <span>
                              <span className="sts sts-g">
                                Running
                              </span>
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Daily Output
                            </span>
                            <span>
                              12.1 t/day
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Salinity
                            </span>
                            <span>
                              2 ppm (limit: 10 ppm)
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              Jacket Water Temp
                            </span>
                            <span>
                              72°C (min 65°C for operation)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Vacuum
                            </span>
                            <span>
                              -0.92 bar
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Chemical Dosing
                            </span>
                            <span>
                              Last checked: 04 Jun
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['ax'] ?? 0) === 3 ? ' active' : ''}`} id="ax-3">
                      <div className="section-title">
                        <i className="fa-solid fa-bolt"></i>
                        Electrical Distribution
                      </div>
                      <div className="sub-title">
                        Main Switchboard — 450V / 60Hz
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Source
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Voltage (V)
                            </th>
                            <th>
                              Frequency (Hz)
                            </th>
                            <th>
                              Load (kW)
                            </th>
                            <th>
                              PF
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              AE #1 Generator
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Online
                              </span>
                            </td>
                            <td>
                              448
                            </td>
                            <td>
                              60.0
                            </td>
                            <td>
                              680
                            </td>
                            <td>
                              0.87
                            </td>
                          </tr>
                          <tr>
                            <td>
                              AE #2 Generator
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Standby
                              </span>
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                          <tr>
                            <td>
                              AE #3 Generator
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Online
                              </span>
                            </td>
                            <td>
                              449
                            </td>
                            <td>
                              60.0
                            </td>
                            <td>
                              520
                            </td>
                            <td>
                              0.85
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Shaft Generator
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Online
                              </span>
                            </td>
                            <td>
                              450
                            </td>
                            <td>
                              60.0
                            </td>
                            <td>
                              380
                            </td>
                            <td>
                              0.90
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Emergency Generator
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Auto-Start Ready
                              </span>
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                          <tr style={{ fontWeight: '600', background: 'var(--hover)' }}>
                            <td>
                              Total Load
                            </td>
                            <td></td>
                            <td></td>
                            <td></td>
                            <td>
                              1,580 kW
                            </td>
                            <td></td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="sub-title" style={{ marginTop: '16px' }}>
                        Insulation Resistance Log
                      </div>
                      <div className="fg-row4">
                        <div className="fg">
                          <label>
                            Date
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fg">
                          <label>
                            Equipment
                          </label>
                          <select>
                            <option>
                              AE #1 Generator
                            </option>
                            <option>
                              AE #2 Generator
                            </option>
                            <option>
                              AE #3 Generator
                            </option>
                            <option>
                              Emergency Generator
                            </option>
                            <option>
                              Main Switchboard
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            IR Value (MΩ)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                        <div className="fg">
                          <label>
                            Min Acceptable (MΩ)
                          </label>
                          <input type="text" value="1.0" readOnly />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Log IR Reading
                      </button>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-marpol' ? ' active' : ''}`} id="s-marpol">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-leaf" style={{ color: 'var(--ok)' }}></i>
                        Environmental / MARPOL
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(portalHandlers.activeTabs['mp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('mp', 0)}>
                        ORB Part I & II
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['mp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('mp', 1)}>
                        Garbage Record Book
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['mp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('mp', 2)}>
                        BWM Log
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['mp'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('mp', 3)}>
                        Emissions & SEEMP
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['mp'] ?? 0) === 4 ? ' active' : ''}`} data-tabindex="4" onClick={() => portalHandlers.onTab('mp', 4)}>
                        Compliance Summary
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['mp'] ?? 0) === 0 ? ' active' : ''}`} id="mp-0">
                      <div className="section-title">
                        <i className="fa-solid fa-oil-can"></i>
                        Oil Record Book — Part I (Machinery) & Part II (Cargo)
                      </div>
                      <div className="sub-title">
                        Part I — Recent Entries
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              Code
                            </th>
                            <th>
                              Operation
                            </th>
                            <th>
                              Tank
                            </th>
                            <th>
                              Quantity
                            </th>
                            <th>
                              Signed By
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              06 Jun
                            </td>
                            <td>
                              C.11.1
                            </td>
                            <td>
                              Transfer of oily bilge water to slop tank
                            </td>
                            <td>
                              ER Bilge → Slop
                            </td>
                            <td>
                              1.2 m³
                            </td>
                            <td>
                              3/E
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              D.13
                            </td>
                            <td>
                              Bunkering — VLSFO received
                            </td>
                            <td>
                              FO Storage #2
                            </td>
                            <td>
                              285 MT
                            </td>
                            <td>
                              C/E
                            </td>
                          </tr>
                          <tr>
                            <td>
                              04 Jun
                            </td>
                            <td>
                              C.12.1
                            </td>
                            <td>
                              Disposal of oil residue (sludge)
                            </td>
                            <td>
                              Sludge Tk → Shore
                            </td>
                            <td>
                              8.4 m³
                            </td>
                            <td>
                              C/E
                            </td>
                          </tr>
                          <tr>
                            <td>
                              03 Jun
                            </td>
                            <td>
                              C.11.3
                            </td>
                            <td>
                              Discharge through OWS
                            </td>
                            <td>
                              Bilge Well → OWS → Sea
                            </td>
                            <td>
                              2.1 m³
                            </td>
                            <td>
                              3/E
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          New ORB Entry
                        </label>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date
                          </label>
                          <input type="date" value="2026-06-06" />
                        </div>
                        <div className="fg">
                          <label>
                            ORB Code
                          </label>
                          <select>
                            <option>
                              C.11.1 — Internal transfer of bilge water
                            </option>
                            <option>
                              C.11.3 — Discharge through OWS
                            </option>
                            <option>
                              C.12.1 — Disposal of oil residue
                            </option>
                            <option>
                              D.13 — Bunkering
                            </option>
                            <option>
                              D.15 — Fuel oil status
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Signed By
                          </label>
                          <select>
                            <option>
                              C/E
                            </option>
                            <option>
                              2/E
                            </option>
                            <option>
                              3/E
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Tank / Source
                          </label>
                          <input type="text" placeholder="e.g. ER Bilge → Slop Tank" />
                        </div>
                        <div className="fg">
                          <label>
                            Quantity
                          </label>
                          <input type="text" placeholder="e.g. 1.2 m³" />
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Description
                        </label>
                        <textarea placeholder="Details of operation..."></textarea>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Submit ORB Entry
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['mp'] ?? 0) === 1 ? ' active' : ''}`} id="mp-1">
                      <div className="section-title">
                        <i className="fa-solid fa-trash-can"></i>
                        Garbage Record Book (MARPOL Annex V)
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              Cat.
                            </th>
                            <th>
                              Type
                            </th>
                            <th>
                              Disposal Method
                            </th>
                            <th>
                              Qty (m³)
                            </th>
                            <th>
                              Location
                            </th>
                            <th>
                              Signed
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              A
                            </td>
                            <td>
                              Plastics
                            </td>
                            <td>
                              Landed ashore
                            </td>
                            <td>
                              0.8
                            </td>
                            <td>
                              Singapore
                            </td>
                            <td>
                              C/O
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              B
                            </td>
                            <td>
                              Food waste
                            </td>
                            <td>
                              Discharged at sea (>12nm)
                            </td>
                            <td>
                              0.3
                            </td>
                            <td>
                              01°N 104°E
                            </td>
                            <td>
                              C/O
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              C
                            </td>
                            <td>
                              Domestic waste
                            </td>
                            <td>
                              Incinerated
                            </td>
                            <td>
                              0.5
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              3/E
                            </td>
                          </tr>
                          <tr>
                            <td>
                              04 Jun
                            </td>
                            <td>
                              F
                            </td>
                            <td>
                              Operational waste
                            </td>
                            <td>
                              Landed ashore
                            </td>
                            <td>
                              1.2
                            </td>
                            <td>
                              Singapore
                            </td>
                            <td>
                              C/O
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          New GRB Entry
                        </label>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fg">
                          <label>
                            Category
                          </label>
                          <select>
                            <option>
                              A — Plastics
                            </option>
                            <option>
                              B — Food Waste
                            </option>
                            <option>
                              C — Domestic Waste
                            </option>
                            <option>
                              D — Cooking Oil
                            </option>
                            <option>
                              E — Incinerator Ashes
                            </option>
                            <option>
                              F — Operational Waste
                            </option>
                            <option>
                              I — E-Waste
                            </option>
                            <option>
                              J — Cargo Residues (HME)
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Disposal Method
                          </label>
                          <select>
                            <option>
                              Landed ashore
                            </option>
                            <option>
                              Discharged at sea
                            </option>
                            <option>
                              Incinerated
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Quantity (m³)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                        <div className="fg">
                          <label>
                            Location
                          </label>
                          <input type="text" placeholder="Port name or coordinates" />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Submit GRB Entry
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['mp'] ?? 0) === 2 ? ' active' : ''}`} id="mp-2">
                      <div className="section-title">
                        <i className="fa-solid fa-water"></i>
                        Ballast Water Management Log
                      </div>
                      <div className="fg-row">
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              BWTS Type
                            </span>
                            <span>
                              Alfa Laval PureBallast 3 (UV)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              BWTS Running Hours
                            </span>
                            <span>
                              7,234
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              UV Lamp Status
                            </span>
                            <span>
                              <span className="sts sts-g">
                                OK
                              </span>
                              — 766 RH to replacement
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Last Treatment
                            </span>
                            <span>
                              02 Jun — 4,200 m³ ballast
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              BWM Certificate
                            </span>
                            <span>
                              <span className="sts sts-g">
                                Valid
                              </span>
                              — Exp: 31 Mar 2028
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              D-2 Standard
                            </span>
                            <span>
                              Compliant
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Last Sampling
                            </span>
                            <span>
                              01 Jun — Passed
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          BWM Log Entry
                        </label>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fg">
                          <label>
                            Operation
                          </label>
                          <select>
                            <option>
                              Ballasting with BWTS
                            </option>
                            <option>
                              De-ballasting (treated)
                            </option>
                            <option>
                              Ballast water exchange
                            </option>
                            <option>
                              BWTS maintenance
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Volume (m³)
                          </label>
                          <input type="number" />
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Location (Lat/Long)
                          </label>
                          <input type="text" placeholder="e.g. 01°18'N 103°47'E" />
                        </div>
                        <div className="fg">
                          <label>
                            BWTS Status During Op
                          </label>
                          <select>
                            <option>
                              Operational
                            </option>
                            <option>
                              Bypass (with approval)
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Submit BWM Entry
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['mp'] ?? 0) === 3 ? ' active' : ''}`} id="mp-3">
                      <div className="section-title">
                        <i className="fa-solid fa-smog"></i>
                        Emissions & SEEMP Reporting
                      </div>
                      <div className="sub-title">
                        SEEMP Part III — Data Collection
                      </div>
                      <div className="fg-row">
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              IMO DCS Reference
                            </span>
                            <span>
                              DCS-2026-9887654
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              EU MRV Reference
                            </span>
                            <span>
                              MRV-2026-HRZN-001
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Reporting Period
                            </span>
                            <span>
                              01 Jan — 31 Dec 2026
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              EEXI Rating
                            </span>
                            <span>
                              Compliant (with EPL)
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              CII Rating (2025)
                            </span>
                            <span>
                              <span className="sts sts-g">
                                B
                              </span>
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              CII YTD (2026)
                            </span>
                            <span>
                              <span className="sts sts-g">
                                B
                              </span>
                              — 5.42 gCO₂/t·nm
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Target CII
                            </span>
                            <span>
                              ≤5.80 (C threshold)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Scrubber Status
                            </span>
                            <span>
                              Open Loop — Operating
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="sub-title" style={{ marginTop: '16px' }}>
                        Monthly Fuel Consumption
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Month
                            </th>
                            <th>
                              HFO/VLSFO (MT)
                            </th>
                            <th>
                              MGO (MT)
                            </th>
                            <th>
                              Total (MT)
                            </th>
                            <th>
                              CO₂ (MT)
                            </th>
                            <th>
                              Distance (nm)
                            </th>
                            <th>
                              CII
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              Jan
                            </td>
                            <td>
                              812
                            </td>
                            <td>
                              42
                            </td>
                            <td>
                              854
                            </td>
                            <td>
                              2,684
                            </td>
                            <td>
                              4,230
                            </td>
                            <td>
                              5.38
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Feb
                            </td>
                            <td>
                              756
                            </td>
                            <td>
                              38
                            </td>
                            <td>
                              794
                            </td>
                            <td>
                              2,496
                            </td>
                            <td>
                              3,940
                            </td>
                            <td>
                              5.42
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Mar
                            </td>
                            <td>
                              834
                            </td>
                            <td>
                              45
                            </td>
                            <td>
                              879
                            </td>
                            <td>
                              2,764
                            </td>
                            <td>
                              4,450
                            </td>
                            <td>
                              5.35
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Apr
                            </td>
                            <td>
                              798
                            </td>
                            <td>
                              41
                            </td>
                            <td>
                              839
                            </td>
                            <td>
                              2,638
                            </td>
                            <td>
                              4,180
                            </td>
                            <td>
                              5.40
                            </td>
                          </tr>
                          <tr>
                            <td>
                              May
                            </td>
                            <td>
                              821
                            </td>
                            <td>
                              43
                            </td>
                            <td>
                              864
                            </td>
                            <td>
                              2,716
                            </td>
                            <td>
                              4,320
                            </td>
                            <td>
                              5.44
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['mp'] ?? 0) === 4 ? ' active' : ''}`} id="mp-4">
                      <div className="section-title">
                        <i className="fa-solid fa-check-double"></i>
                        MARPOL Compliance Summary
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Annex
                            </th>
                            <th>
                              Subject
                            </th>
                            <th>
                              Equipment
                            </th>
                            <th>
                              Last Check
                            </th>
                            <th>
                              Next Due
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              I
                            </td>
                            <td>
                              Oil Pollution Prevention
                            </td>
                            <td>
                              OWS, ORB, SOPEP
                            </td>
                            <td>
                              01 Jun (OWS cal)
                            </td>
                            <td>
                              01 Jul
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              II
                            </td>
                            <td>
                              Noxious Liquid Substances
                            </td>
                            <td>
                              N/A (tanker — not chemical)
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              <span className="sts sts-b">
                                N/A
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              IV
                            </td>
                            <td>
                              Sewage
                            </td>
                            <td>
                              STP (JETS), discharge cert
                            </td>
                            <td>
                              28 May
                            </td>
                            <td>
                              28 Jun
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              V
                            </td>
                            <td>
                              Garbage
                            </td>
                            <td>
                              Incinerator, GRB, Garbage Plan
                            </td>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              Continuous
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              VI
                            </td>
                            <td>
                              Air Pollution
                            </td>
                            <td>
                              Scrubber, NOx cert, SEEMP, CII
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              Continuous
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              BWM
                            </td>
                            <td>
                              Ballast Water
                            </td>
                            <td>
                              BWTS, BWM cert, BWM log
                            </td>
                            <td>
                              02 Jun
                            </td>
                            <td>
                              Continuous
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-bunker' ? ' active' : ''}`} id="s-bunker">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-gas-pump" style={{ color: 'var(--brand)' }}></i>
                        Bunker Management
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(portalHandlers.activeTabs['bk'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('bk', 0)}>
                        Bunker Status
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['bk'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('bk', 1)}>
                        Consumption Tracking
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['bk'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('bk', 2)}>
                        Bunkering Record
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['bk'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('bk', 3)}>
                        BDN Register
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['bk'] ?? 0) === 0 ? ' active' : ''}`} id="bk-0">
                      <div className="section-title">
                        <i className="fa-solid fa-gas-pump"></i>
                        Current Bunker Status
                      </div>
                      <div className="kpi-grid">
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            VLSFO (0.50%S)
                          </div>
                          <div className="kpi-val">
                            1,245 MT
                          </div>
                          <div className="kpi-sub">
                            Storage: 72% capacity · ~18 days steaming
                          </div>
                        </div>
                        <div className="kpi kpi-info">
                          <div className="kpi-label">
                            LSMGO (0.10%S)
                          </div>
                          <div className="kpi-val">
                            142 MT
                          </div>
                          <div className="kpi-sub">
                            Storage: 65% · For ECA / port use
                          </div>
                        </div>
                        <div className="kpi">
                          <div className="kpi-label">
                            ME Lub Oil
                          </div>
                          <div className="kpi-val">
                            12.4 m³
                          </div>
                          <div className="kpi-sub">
                            System + Storage · Adequate
                          </div>
                        </div>
                        <div className="kpi">
                          <div className="kpi-label">
                            AE Lub Oil
                          </div>
                          <div className="kpi-val">
                            3.8 m³
                          </div>
                          <div className="kpi-sub">
                            System + Storage · Adequate
                          </div>
                        </div>
                      </div>
                      <div className="sub-title">
                        Tank Sounding Summary
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Tank
                            </th>
                            <th>
                              Content
                            </th>
                            <th>
                              Capacity (m³)
                            </th>
                            <th>
                              Current (m³)
                            </th>
                            <th>
                              %
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              FO Storage #1 (P)
                            </td>
                            <td>
                              VLSFO
                            </td>
                            <td>
                              420
                            </td>
                            <td>
                              312
                            </td>
                            <td>
                              74%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              FO Storage #2 (S)
                            </td>
                            <td>
                              VLSFO
                            </td>
                            <td>
                              420
                            </td>
                            <td>
                              298
                            </td>
                            <td>
                              71%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              FO Settling Tank
                            </td>
                            <td>
                              VLSFO
                            </td>
                            <td>
                              85
                            </td>
                            <td>
                              62
                            </td>
                            <td>
                              73%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              FO Service Tank
                            </td>
                            <td>
                              VLSFO
                            </td>
                            <td>
                              45
                            </td>
                            <td>
                              38
                            </td>
                            <td>
                              84%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              DO Storage
                            </td>
                            <td>
                              LSMGO
                            </td>
                            <td>
                              120
                            </td>
                            <td>
                              78
                            </td>
                            <td>
                              65%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              DO Service Tank
                            </td>
                            <td>
                              LSMGO
                            </td>
                            <td>
                              35
                            </td>
                            <td>
                              28
                            </td>
                            <td>
                              80%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Sludge Tank
                            </td>
                            <td>
                              Sludge
                            </td>
                            <td>
                              28
                            </td>
                            <td>
                              6.2
                            </td>
                            <td>
                              22%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Bilge Water Tank
                            </td>
                            <td>
                              Bilge
                            </td>
                            <td>
                              15
                            </td>
                            <td>
                              3.4
                            </td>
                            <td>
                              23%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['bk'] ?? 0) === 1 ? ' active' : ''}`} id="bk-1">
                      <div className="section-title">
                        <i className="fa-solid fa-chart-area"></i>
                        Daily Fuel Consumption
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              ME HFO (MT)
                            </th>
                            <th>
                              ME MGO (MT)
                            </th>
                            <th>
                              AE HFO (MT)
                            </th>
                            <th>
                              AE MGO (MT)
                            </th>
                            <th>
                              Boiler (MT)
                            </th>
                            <th>
                              Total (MT)
                            </th>
                            <th>
                              Distance (nm)
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              06 Jun
                            </td>
                            <td>
                              24.2
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              4.8
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              0.6
                            </td>
                            <td>
                              29.6
                            </td>
                            <td>
                              282
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              23.8
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              4.6
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              0.5
                            </td>
                            <td>
                              28.9
                            </td>
                            <td>
                              278
                            </td>
                          </tr>
                          <tr>
                            <td>
                              04 Jun
                            </td>
                            <td>
                              24.5
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              4.9
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              0.6
                            </td>
                            <td>
                              30.0
                            </td>
                            <td>
                              285
                            </td>
                          </tr>
                          <tr>
                            <td>
                              03 Jun
                            </td>
                            <td>
                              24.0
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              4.7
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              0.5
                            </td>
                            <td>
                              29.2
                            </td>
                            <td>
                              280
                            </td>
                          </tr>
                          <tr>
                            <td>
                              02 Jun
                            </td>
                            <td>
                              23.6
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              4.5
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              0.5
                            </td>
                            <td>
                              28.6
                            </td>
                            <td>
                              276
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          Enter Daily Consumption
                        </label>
                      </div>
                      <div className="fg-row4">
                        <div className="fg">
                          <label>
                            Date
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fg">
                          <label>
                            ME HFO (MT)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                        <div className="fg">
                          <label>
                            ME MGO (MT)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                        <div className="fg">
                          <label>
                            AE HFO (MT)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            AE MGO (MT)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                        <div className="fg">
                          <label>
                            Boiler (MT)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                        <div className="fg">
                          <label>
                            Distance (nm)
                          </label>
                          <input type="number" />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Submit Consumption
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['bk'] ?? 0) === 2 ? ' active' : ''}`} id="bk-2">
                      <div className="section-title">
                        <i className="fa-solid fa-ship"></i>
                        Bunkering Record
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              Port
                            </th>
                            <th>
                              Grade
                            </th>
                            <th>
                              Qty (MT)
                            </th>
                            <th>
                              Supplier
                            </th>
                            <th>
                              BDN No.
                            </th>
                            <th>
                              Sulphur %
                            </th>
                            <th>
                              Viscosity
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              Singapore
                            </td>
                            <td>
                              VLSFO
                            </td>
                            <td>
                              285
                            </td>
                            <td>
                              Shell Eastern
                            </td>
                            <td>
                              BDN-2026-0187
                            </td>
                            <td>
                              0.48%
                            </td>
                            <td>
                              48.2 cSt
                            </td>
                          </tr>
                          <tr>
                            <td>
                              18 May
                            </td>
                            <td>
                              Jebel Ali
                            </td>
                            <td>
                              VLSFO
                            </td>
                            <td>
                              320
                            </td>
                            <td>
                              ENOC
                            </td>
                            <td>
                              BDN-2026-0164
                            </td>
                            <td>
                              0.46%
                            </td>
                            <td>
                              46.8 cSt
                            </td>
                          </tr>
                          <tr>
                            <td>
                              02 May
                            </td>
                            <td>
                              Fujairah
                            </td>
                            <td>
                              LSMGO
                            </td>
                            <td>
                              85
                            </td>
                            <td>
                              Vitol
                            </td>
                            <td>
                              BDN-2026-0142
                            </td>
                            <td>
                              0.08%
                            </td>
                            <td>
                              3.2 cSt
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          Record Bunkering
                        </label>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fg">
                          <label>
                            Port
                          </label>
                          <input type="text" placeholder="Bunkering port" />
                        </div>
                        <div className="fg">
                          <label>
                            Grade
                          </label>
                          <select>
                            <option>
                              VLSFO (0.50%S)
                            </option>
                            <option>
                              LSMGO (0.10%S)
                            </option>
                            <option>
                              HFO (3.50%S — with scrubber)
                            </option>
                            <option>
                              Lub Oil — ME System
                            </option>
                            <option>
                              Lub Oil — ME Cylinder
                            </option>
                            <option>
                              Lub Oil — AE
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Quantity (MT)
                          </label>
                          <input type="number" />
                        </div>
                        <div className="fg">
                          <label>
                            Supplier
                          </label>
                          <input type="text" />
                        </div>
                        <div className="fg">
                          <label>
                            BDN Number
                          </label>
                          <input type="text" />
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Sulphur Content (%)
                          </label>
                          <input type="number" step="0.01" />
                        </div>
                        <div className="fg">
                          <label>
                            Viscosity (cSt @ 50°C)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Record Bunkering
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['bk'] ?? 0) === 3 ? ' active' : ''}`} id="bk-3">
                      <div className="section-title">
                        <i className="fa-solid fa-file-invoice"></i>
                        BDN Register
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '14px' }}>
                        Bunker Delivery Notes must be retained onboard for 3 years (MARPOL Annex VI Reg. 18).
                      </p>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              BDN No.
                            </th>
                            <th>
                              Date
                            </th>
                            <th>
                              Port
                            </th>
                            <th>
                              Grade
                            </th>
                            <th>
                              Qty
                            </th>
                            <th>
                              Sulphur
                            </th>
                            <th>
                              Supplier
                            </th>
                            <th>
                              Retained Until
                            </th>
                            <th>
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              BDN-2026-0187
                            </td>
                            <td>
                              05 Jun 2026
                            </td>
                            <td>
                              Singapore
                            </td>
                            <td>
                              VLSFO
                            </td>
                            <td>
                              285 MT
                            </td>
                            <td>
                              0.48%
                            </td>
                            <td>
                              Shell Eastern
                            </td>
                            <td>
                              05 Jun 2029
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              BDN-2026-0164
                            </td>
                            <td>
                              18 May 2026
                            </td>
                            <td>
                              Jebel Ali
                            </td>
                            <td>
                              VLSFO
                            </td>
                            <td>
                              320 MT
                            </td>
                            <td>
                              0.46%
                            </td>
                            <td>
                              ENOC
                            </td>
                            <td>
                              18 May 2029
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              BDN-2026-0142
                            </td>
                            <td>
                              02 May 2026
                            </td>
                            <td>
                              Fujairah
                            </td>
                            <td>
                              LSMGO
                            </td>
                            <td>
                              85 MT
                            </td>
                            <td>
                              0.08%
                            </td>
                            <td>
                              Vitol
                            </td>
                            <td>
                              02 May 2029
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          Upload BDN Document
                        </label>
                        <input type="file" accept=".pdf,.jpg,.png" />
                      </div>
                      <button type="button" className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                        <i className="fa-solid fa-upload"></i>
                        Upload BDN
                      </button>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-resthours' ? ' active' : ''}`} id="s-resthours">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-clock" style={{ color: 'var(--info)' }}></i>
                        Hours of Rest
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('hr', 0)}>
                        My Rest Hours
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('hr', 1)}>
                        Compliance Dashboard
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('hr', 2)}>
                        Crew Rest Records
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('hr', 3)}>
                        Review & Approve
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 4 ? ' active' : ''}`} data-tabindex="4" onClick={() => portalHandlers.onTab('hr', 4)}>
                        Non-Conformity Log
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 0 ? ' active' : ''}`} id="hr-0">
                      <div className="section-title">
                        <i className="fa-solid fa-user-clock"></i>
                        My Rest Hours — C/E Rajesh Kumar
                      </div>
                      <div style={{ padding: '10px 14px', background: '#E8F5E9', borderLeft: '4px solid #2E7D32', borderRadius: '4px', marginBottom: '14px', fontSize: '12px', color: '#1B5E20' }}>
                        <i className="fa-solid fa-info-circle"></i>
                        Fill in your own daily rest/work hours below. Once submitted, your record goes to the Master for final approval. MLC 2006 requires minimum 10 hours rest in any 24-hour period and 77 hours in any 7-day period.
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
                            Work Schedule
                          </label>
                          <select>
                            <option>
                              Day Work (08:00–17:00)
                            </option>
                            <option>
                              00:00–04:00 / 12:00–16:00
                            </option>
                            <option>
                              04:00–08:00 / 16:00–20:00
                            </option>
                            <option>
                              08:00–12:00 / 20:00–00:00
                            </option>
                            <option>
                              Custom
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Current Status
                          </label>
                          <div style={{ padding: '8px 12px', background: '#FFF8E1', borderRadius: '6px', fontSize: '12px' }}>
                            <i className="fa-solid fa-clock"></i>
                            Rest today:
                            <strong>
                              12.0h
                            </strong>
                            · Work:
                            <strong>
                              12.0h
                            </strong>
                            ·
                            <span style={{ color: 'var(--ok)' }}>
                              Compliant
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="sub-title">
                        Mark Each Hour — Rest (R) or Work (W)
                      </div>
                      <table className="tbl" style={{ fontSize: '11px', textAlign: 'center' }}>
                        <thead>
                          <tr>
                            <th>
                              00
                            </th>
                            <th>
                              01
                            </th>
                            <th>
                              02
                            </th>
                            <th>
                              03
                            </th>
                            <th>
                              04
                            </th>
                            <th>
                              05
                            </th>
                            <th>
                              06
                            </th>
                            <th>
                              07
                            </th>
                            <th>
                              08
                            </th>
                            <th>
                              09
                            </th>
                            <th>
                              10
                            </th>
                            <th>
                              11
                            </th>
                            <th>
                              12
                            </th>
                            <th>
                              13
                            </th>
                            <th>
                              14
                            </th>
                            <th>
                              15
                            </th>
                            <th>
                              16
                            </th>
                            <th>
                              17
                            </th>
                            <th>
                              18
                            </th>
                            <th>
                              19
                            </th>
                            <th>
                              20
                            </th>
                            <th>
                              21
                            </th>
                            <th>
                              22
                            </th>
                            <th>
                              23
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option>
                                  R
                                </option>
                                <option>
                                  W
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option>
                                  R
                                </option>
                                <option>
                                  W
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option>
                                  R
                                </option>
                                <option>
                                  W
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option>
                                  R
                                </option>
                                <option>
                                  W
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option>
                                  R
                                </option>
                                <option>
                                  W
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option>
                                  R
                                </option>
                                <option>
                                  W
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option>
                                  R
                                </option>
                                <option>
                                  W
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option>
                                  R
                                </option>
                                <option>
                                  W
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option selected>
                                  W
                                </option>
                                <option>
                                  R
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option selected>
                                  W
                                </option>
                                <option>
                                  R
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option selected>
                                  W
                                </option>
                                <option>
                                  R
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option selected>
                                  W
                                </option>
                                <option>
                                  R
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option>
                                  R
                                </option>
                                <option>
                                  W
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option>
                                  R
                                </option>
                                <option>
                                  W
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option selected>
                                  W
                                </option>
                                <option>
                                  R
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option selected>
                                  W
                                </option>
                                <option>
                                  R
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option selected>
                                  W
                                </option>
                                <option>
                                  R
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option>
                                  R
                                </option>
                                <option>
                                  W
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option>
                                  R
                                </option>
                                <option>
                                  W
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option>
                                  R
                                </option>
                                <option>
                                  W
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option selected>
                                  W
                                </option>
                                <option>
                                  R
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option selected>
                                  W
                                </option>
                                <option>
                                  R
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option>
                                  R
                                </option>
                                <option>
                                  W
                                </option>
                              </select>
                            </td>
                            <td>
                              <select style={{ width: '30px', padding: '2px', fontSize: '10px' }}>
                                <option>
                                  R
                                </option>
                                <option>
                                  W
                                </option>
                              </select>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <p style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '6px' }}>
                        <span style={{ background: '#E8F5E9', padding: '2px 6px', borderRadius: '3px' }}>
                          R
                        </span>
                        = Rest &nbsp;
                        <span style={{ background: '#FFCDD2', padding: '2px 6px', borderRadius: '3px' }}>
                          W
                        </span>
                        = Work/Watch &nbsp; | &nbsp; Pre-filled based on your work schedule. Adjust as needed for overtime, drills, emergencies.
                      </p>
                      <div className="fg" style={{ marginTop: '12px' }}>
                        <label>
                          Comments / Remarks
                        </label>
                        <textarea placeholder="e.g. Port operations — extended duty hours for cargo transfer supervision. Emergency drill at 0630..."></textarea>
                      </div>
                      <div className="fg">
                        <label>
                          Reason for Non-Conformity (if rest &lt; 10h)
                        </label>
                        <textarea placeholder="Required if rest hours fall below MLC minimum. Describe reason: emergency, cargo ops, safety drill..."></textarea>
                      </div>
                      <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-paper-plane"></i>
                          Submit Today's Record
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-save"></i>
                          Save as Draft
                        </button>
                      </div>
                      <div className="sub-title" style={{ marginTop: '16px' }}>
                        My Recent Submissions
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              Rest (24h)
                            </th>
                            <th>
                              Work (24h)
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Approved By
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              12.0h
                            </td>
                            <td>
                              12.0h
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Approved
                              </span>
                            </td>
                            <td>
                              Master
                            </td>
                          </tr>
                          <tr>
                            <td>
                              04 Jun
                            </td>
                            <td>
                              12.0h
                            </td>
                            <td>
                              12.0h
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Approved
                              </span>
                            </td>
                            <td>
                              Master
                            </td>
                          </tr>
                          <tr>
                            <td>
                              03 Jun
                            </td>
                            <td>
                              11.0h
                            </td>
                            <td>
                              13.0h
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Approved
                              </span>
                            </td>
                            <td>
                              Master
                            </td>
                          </tr>
                          <tr>
                            <td>
                              02 Jun
                            </td>
                            <td>
                              12.0h
                            </td>
                            <td>
                              12.0h
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Approved
                              </span>
                            </td>
                            <td>
                              Master
                            </td>
                          </tr>
                          <tr>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              12.5h
                            </td>
                            <td>
                              11.5h
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Approved
                              </span>
                            </td>
                            <td>
                              Master
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 1 ? ' active' : ''}`} id="hr-1">
                      <div className="section-title">
                        <i className="fa-solid fa-clock"></i>
                        Hours of Rest — MLC 2006 / STCW Compliance
                      </div>
                      <div className="kpi-grid">
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Crew Compliant
                          </div>
                          <div className="kpi-val">
                            22/24
                          </div>
                          <div className="kpi-sub">
                            MLC: min 10h rest in 24h period
                          </div>
                        </div>
                        <div className="kpi kpi-warn">
                          <div className="kpi-label">
                            Non-Conformities (30d)
                          </div>
                          <div className="kpi-val" style={{ color: 'var(--warn)' }}>
                            3
                          </div>
                          <div className="kpi-sub">
                            2 resolved · 1 open (3/E — port ops)
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            7-Day Average Rest
                          </div>
                          <div className="kpi-val">
                            11.2h
                          </div>
                          <div className="kpi-sub">
                            Min required: 77h / 7 days
                          </div>
                        </div>
                        <div className="kpi kpi-info">
                          <div className="kpi-label">
                            PSC Risk Score
                          </div>
                          <div className="kpi-val" style={{ color: 'var(--ok)' }}>
                            Low
                          </div>
                          <div className="kpi-sub">
                            All records current — no flags
                          </div>
                        </div>
                      </div>
                      <div className="sub-title">
                        Engine Department — Current Status
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Rank
                            </th>
                            <th>
                              Name
                            </th>
                            <th>
                              Rest (24h)
                            </th>
                            <th>
                              Rest (7d)
                            </th>
                            <th>
                              Watchkeeping
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              C/E
                            </td>
                            <td>
                              Rajesh Kumar
                            </td>
                            <td>
                              12.0h
                            </td>
                            <td>
                              82h
                            </td>
                            <td>
                              Day Work
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              2/E
                            </td>
                            <td>
                              Chen Wei
                            </td>
                            <td>
                              11.5h
                            </td>
                            <td>
                              80h
                            </td>
                            <td>
                              04:00-08:00 / 16:00-20:00
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                          </tr>
                          <tr style={{ background: '#FFF8E1' }}>
                            <td>
                              3/E
                            </td>
                            <td>
                              Arjun Patel
                            </td>
                            <td style={{ color: 'var(--warn)' }}>
                              9.5h
                            </td>
                            <td>
                              76h
                            </td>
                            <td>
                              00:00-04:00 / 12:00-16:00
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Warning
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              4/E
                            </td>
                            <td>
                              Yuki Tanaka
                            </td>
                            <td>
                              11.0h
                            </td>
                            <td>
                              79h
                            </td>
                            <td>
                              08:00-12:00 / 20:00-00:00
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              ETO
                            </td>
                            <td>
                              Mikhail Petrov
                            </td>
                            <td>
                              12.5h
                            </td>
                            <td>
                              84h
                            </td>
                            <td>
                              Day Work
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Oiler
                            </td>
                            <td>
                              Santos Garcia
                            </td>
                            <td>
                              11.0h
                            </td>
                            <td>
                              78h
                            </td>
                            <td>
                              00:00-04:00 / 12:00-16:00
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Oiler
                            </td>
                            <td>
                              Ravi Singh
                            </td>
                            <td>
                              11.0h
                            </td>
                            <td>
                              78h
                            </td>
                            <td>
                              04:00-08:00 / 16:00-20:00
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Wiper
                            </td>
                            <td>
                              Amir Hassan
                            </td>
                            <td>
                              12.0h
                            </td>
                            <td>
                              81h
                            </td>
                            <td>
                              Day Work
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 2 ? ' active' : ''}`} id="hr-2">
                      <div className="section-title">
                        <i className="fa-solid fa-table"></i>
                        Monthly Rest Records
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Month
                          </label>
                          <select>
                            <option>
                              June 2026
                            </option>
                            <option>
                              May 2026
                            </option>
                            <option>
                              April 2026
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Crew Member
                          </label>
                          <select>
                            <option>
                              All Engine Dept
                            </option>
                            <option>
                              C/E — Rajesh Kumar
                            </option>
                            <option>
                              2/E — Chen Wei
                            </option>
                            <option>
                              3/E — Arjun Patel
                            </option>
                            <option>
                              4/E — Yuki Tanaka
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            <br />
                          </label>
                          <button type="button" className="tbtn tbtn-p tbtn-sm">
                            View Record
                          </button>
                        </div>
                      </div>
                      <div className="sub-title">
                        3/E Arjun Patel — June 2026 (Days 1-6)
                      </div>
                      <table className="tbl" style={{ fontSize: '11px' }}>
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              00-04
                            </th>
                            <th>
                              04-08
                            </th>
                            <th>
                              08-12
                            </th>
                            <th>
                              12-16
                            </th>
                            <th>
                              16-20
                            </th>
                            <th>
                              20-24
                            </th>
                            <th>
                              Total Rest
                            </th>
                            <th>
                              Compliant
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              01 Jun
                            </td>
                            <td style={{ background: '#E8F5E9' }}>
                              R
                            </td>
                            <td style={{ background: '#FFCDD2' }}>
                              W
                            </td>
                            <td style={{ background: '#E8F5E9' }}>
                              R
                            </td>
                            <td style={{ background: '#FFCDD2' }}>
                              W
                            </td>
                            <td style={{ background: '#E8F5E9' }}>
                              R
                            </td>
                            <td style={{ background: '#E8F5E9' }}>
                              R
                            </td>
                            <td>
                              12h
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Yes
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              02 Jun
                            </td>
                            <td style={{ background: '#FFCDD2' }}>
                              W
                            </td>
                            <td style={{ background: '#E8F5E9' }}>
                              R
                            </td>
                            <td style={{ background: '#E8F5E9' }}>
                              R
                            </td>
                            <td style={{ background: '#FFCDD2' }}>
                              W
                            </td>
                            <td style={{ background: '#E8F5E9' }}>
                              R
                            </td>
                            <td style={{ background: '#E8F5E9' }}>
                              R
                            </td>
                            <td>
                              12h
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Yes
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              03 Jun
                            </td>
                            <td style={{ background: '#FFCDD2' }}>
                              W
                            </td>
                            <td style={{ background: '#E8F5E9' }}>
                              R
                            </td>
                            <td style={{ background: '#FFCDD2' }}>
                              OT
                            </td>
                            <td style={{ background: '#FFCDD2' }}>
                              W
                            </td>
                            <td style={{ background: '#E8F5E9' }}>
                              R
                            </td>
                            <td style={{ background: '#E8F5E9' }}>
                              R
                            </td>
                            <td>
                              10h
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Yes
                              </span>
                            </td>
                          </tr>
                          <tr style={{ background: '#FFF8E1' }}>
                            <td>
                              04 Jun
                            </td>
                            <td style={{ background: '#FFCDD2' }}>
                              W
                            </td>
                            <td style={{ background: '#E8F5E9' }}>
                              R
                            </td>
                            <td style={{ background: '#FFCDD2' }}>
                              OT
                            </td>
                            <td style={{ background: '#FFCDD2' }}>
                              W
                            </td>
                            <td style={{ background: '#FFCDD2' }}>
                              OT
                            </td>
                            <td style={{ background: '#E8F5E9' }}>
                              R
                            </td>
                            <td style={{ color: 'var(--danger)', fontWeight: '600' }}>
                              8h
                            </td>
                            <td>
                              <span className="sts sts-r">
                                No
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun
                            </td>
                            <td style={{ background: '#FFCDD2' }}>
                              W
                            </td>
                            <td style={{ background: '#E8F5E9' }}>
                              R
                            </td>
                            <td style={{ background: '#E8F5E9' }}>
                              R
                            </td>
                            <td style={{ background: '#FFCDD2' }}>
                              W
                            </td>
                            <td style={{ background: '#E8F5E9' }}>
                              R
                            </td>
                            <td style={{ background: '#E8F5E9' }}>
                              R
                            </td>
                            <td>
                              12h
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Yes
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              06 Jun
                            </td>
                            <td style={{ background: '#FFCDD2' }}>
                              W
                            </td>
                            <td style={{ background: '#E8F5E9' }}>
                              R
                            </td>
                            <td style={{ background: '#FFCDD2' }}>
                              OT
                            </td>
                            <td style={{ background: '#FFCDD2' }}>
                              W
                            </td>
                            <td style={{ background: '#E8F5E9' }}>
                              R
                            </td>
                            <td style={{ background: '#E8F5E9' }}>
                              R
                            </td>
                            <td>
                              9.5h
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Warning
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <p style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '8px' }}>
                        <span style={{ background: '#E8F5E9', padding: '2px 6px', borderRadius: '3px' }}>
                          R
                        </span>
                        = Rest &nbsp;
                        <span style={{ background: '#FFCDD2', padding: '2px 6px', borderRadius: '3px' }}>
                          W
                        </span>
                        = Work/Watch &nbsp;
                        <span style={{ background: '#FFCDD2', padding: '2px 6px', borderRadius: '3px' }}>
                          OT
                        </span>
                        = Overtime
                      </p>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 3 ? ' active' : ''}`} id="hr-3">
                      <div className="section-title">
                        <i className="fa-solid fa-clipboard-check"></i>
                        Review & Approve — Engine Department Rest Records
                      </div>
                      <div style={{ padding: '10px 14px', background: '#E3F2FD', borderLeft: '4px solid #1565C0', borderRadius: '4px', marginBottom: '14px', fontSize: '12px', color: '#0D47A1' }}>
                        <i className="fa-solid fa-info-circle"></i>
                        Each crew member fills their own Hours of Rest form from their personal portal. As C/E, you review and approve submitted records for the Engine Department.
                      </div>
                      <div className="sub-title">
                        Pending Approval (3)
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Crew
                            </th>
                            <th>
                              Rank
                            </th>
                            <th>
                              Date
                            </th>
                            <th>
                              Rest (24h)
                            </th>
                            <th>
                              Rest (7d)
                            </th>
                            <th>
                              Submitted
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ background: '#FFF8E1' }}>
                            <td>
                              Arjun Patel
                            </td>
                            <td>
                              3/E
                            </td>
                            <td>
                              06 Jun
                            </td>
                            <td style={{ color: 'var(--warn)' }}>
                              9.5h
                            </td>
                            <td>
                              76h
                            </td>
                            <td>
                              06 Jun 20:30
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Pending Review
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-p tbtn-sm">
                                Review
                              </button>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Approve
                              </button>
                              <button type="button" className="tbtn tbtn-d tbtn-sm">
                                Reject
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Santos Garcia
                            </td>
                            <td>
                              Oiler
                            </td>
                            <td>
                              06 Jun
                            </td>
                            <td>
                              11.0h
                            </td>
                            <td>
                              78h
                            </td>
                            <td>
                              06 Jun 19:45
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Pending Review
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-p tbtn-sm">
                                Review
                              </button>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Approve
                              </button>
                              <button type="button" className="tbtn tbtn-d tbtn-sm">
                                Reject
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Ravi Singh
                            </td>
                            <td>
                              Oiler
                            </td>
                            <td>
                              06 Jun
                            </td>
                            <td>
                              11.0h
                            </td>
                            <td>
                              78h
                            </td>
                            <td>
                              06 Jun 20:00
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Pending Review
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-p tbtn-sm">
                                Review
                              </button>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Approve
                              </button>
                              <button type="button" className="tbtn tbtn-d tbtn-sm">
                                Reject
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="sub-title">
                        Recently Approved
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Crew
                            </th>
                            <th>
                              Rank
                            </th>
                            <th>
                              Date
                            </th>
                            <th>
                              Rest (24h)
                            </th>
                            <th>
                              Approved By
                            </th>
                            <th>
                              Approved On
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              Chen Wei
                            </td>
                            <td>
                              2/E
                            </td>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              11.5h
                            </td>
                            <td>
                              C/E
                            </td>
                            <td>
                              05 Jun 21:00
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Approved
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Yuki Tanaka
                            </td>
                            <td>
                              4/E
                            </td>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              11.0h
                            </td>
                            <td>
                              C/E
                            </td>
                            <td>
                              05 Jun 21:00
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Approved
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Mikhail Petrov
                            </td>
                            <td>
                              ETO
                            </td>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              12.5h
                            </td>
                            <td>
                              C/E
                            </td>
                            <td>
                              05 Jun 21:15
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Approved
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Amir Hassan
                            </td>
                            <td>
                              Wiper
                            </td>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              12.0h
                            </td>
                            <td>
                              C/E
                            </td>
                            <td>
                              05 Jun 21:15
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Approved
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div style={{ display: 'flex', gap: '10px', marginTop: '14px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-check-double"></i>
                          Approve All Pending
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-paper-plane"></i>
                          Submit Monthly Records to Master
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-file-pdf"></i>
                          Export for PSC Inspection
                        </button>
                      </div>
                      <div className="sub-title" style={{ marginTop: '16px' }}>
                        Rejection Note (if rejecting)
                      </div>
                      <div className="fg">
                        <label>
                          Select Crew Member
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            3/E — Arjun Patel (06 Jun)
                          </option>
                          <option>
                            Oiler — Santos Garcia (06 Jun)
                          </option>
                          <option>
                            Oiler — Ravi Singh (06 Jun)
                          </option>
                        </select>
                      </div>
                      <div className="fg">
                        <label>
                          Reason for Rejection
                          <span className="req">
                            *
                          </span>
                        </label>
                        <textarea placeholder="e.g. Rest hours do not match watchkeeping schedule, please verify and resubmit..."></textarea>
                      </div>
                      <button type="button" className="tbtn tbtn-d">
                        <i className="fa-solid fa-times-circle"></i>
                        Reject & Return to Crew Member
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 4 ? ' active' : ''}`} id="hr-4">
                      <div className="section-title">
                        <i className="fa-solid fa-triangle-exclamation"></i>
                        Non-Conformity Log
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              Crew
                            </th>
                            <th>
                              Rest (24h)
                            </th>
                            <th>
                              Reason
                            </th>
                            <th>
                              Corrective Action
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ background: '#FFF8E1' }}>
                            <td>
                              04 Jun
                            </td>
                            <td>
                              3/E — Arjun Patel
                            </td>
                            <td style={{ color: 'var(--danger)' }}>
                              8h
                            </td>
                            <td>
                              Extended cargo ops at Singapore — FO transfer + tank washing support
                            </td>
                            <td>
                              Extra rest granted 05 Jun (12h off). Watch adjusted. Master notified.
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Open
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              18 May
                            </td>
                            <td>
                              Oiler — Santos Garcia
                            </td>
                            <td style={{ color: 'var(--danger)' }}>
                              9h
                            </td>
                            <td>
                              Engine room bilge alarm during rest period — emergency response
                            </td>
                            <td>
                              Compensatory rest next day. Documented per STCW.
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Resolved
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              02 May
                            </td>
                            <td>
                              4/E — Yuki Tanaka
                            </td>
                            <td style={{ color: 'var(--danger)' }}>
                              9.5h
                            </td>
                            <td>
                              ME fuel injector replacement — urgent maintenance during night watch
                            </td>
                            <td>
                              Watch rescheduled. 2/E covered next watch. DPA informed.
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Resolved
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-ptw' ? ' active' : ''}`} id="s-ptw">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-shield-halved" style={{ color: 'var(--warn)' }}></i>
                        Permit to Work / LOTO
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('pw', 0)}>
                        Active Permits
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('pw', 1)}>
                        Issue New Permit
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('pw', 2)}>
                        LOTO Register
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('pw', 3)}>
                        Closed Permits
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} id="pw-0">
                      <div className="section-title">
                        <i className="fa-solid fa-shield-halved"></i>
                        Permit to Work — Active Permits
                      </div>
                      <div className="kpi-grid">
                        <div className="kpi kpi-warn">
                          <div className="kpi-label">
                            Active Permits
                          </div>
                          <div className="kpi-val">
                            3
                          </div>
                          <div className="kpi-sub">
                            2 Hot Work · 1 Enclosed Space
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Permits Issued (30d)
                          </div>
                          <div className="kpi-val">
                            18
                          </div>
                          <div className="kpi-sub">
                            All properly closed
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            LOTO Active
                          </div>
                          <div className="kpi-val">
                            2
                          </div>
                          <div className="kpi-sub">
                            FO Sep #2 · ER Fan #3 duct
                          </div>
                        </div>
                        <div className="kpi">
                          <div className="kpi-label">
                            Incidents (YTD)
                          </div>
                          <div className="kpi-val" style={{ color: 'var(--ok)' }}>
                            0
                          </div>
                          <div className="kpi-sub">
                            No PTW-related incidents
                          </div>
                        </div>
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Permit #
                            </th>
                            <th>
                              Type
                            </th>
                            <th>
                              Location
                            </th>
                            <th>
                              Work Description
                            </th>
                            <th>
                              Issued To
                            </th>
                            <th>
                              Valid Until
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ background: '#FFF3E0' }}>
                            <td>
                              PTW-2026-087
                            </td>
                            <td>
                              <span className="sts sts-r">
                                Hot Work
                              </span>
                            </td>
                            <td>
                              ER — FO Sep #2 foundation
                            </td>
                            <td>
                              Welding repair to separator mounting bolts
                            </td>
                            <td>
                              3/E + Fitter
                            </td>
                            <td>
                              06 Jun 18:00
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Active
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Close
                              </button>
                            </td>
                          </tr>
                          <tr style={{ background: '#FFF3E0' }}>
                            <td>
                              PTW-2026-088
                            </td>
                            <td>
                              <span className="sts sts-r">
                                Hot Work
                              </span>
                            </td>
                            <td>
                              ER — Aux Boiler casing
                            </td>
                            <td>
                              Flame eye sensor bracket fabrication
                            </td>
                            <td>
                              2/E + Welder
                            </td>
                            <td>
                              06 Jun 16:00
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Active
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Close
                              </button>
                            </td>
                          </tr>
                          <tr style={{ background: '#E3F2FD' }}>
                            <td>
                              PTW-2026-089
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Enclosed Space
                              </span>
                            </td>
                            <td>
                              Ballast Tank #4 (S)
                            </td>
                            <td>
                              Internal inspection for coating condition
                            </td>
                            <td>
                              Bosun + AB
                            </td>
                            <td>
                              06 Jun 15:00
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Active
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Close
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} id="pw-1">
                      <div className="section-title">
                        <i className="fa-solid fa-file-circle-plus"></i>
                        Issue New Permit to Work
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Permit Type
                            <span className="req">
                              *
                            </span>
                          </label>
                          <select>
                            <option>
                              Select permit type...
                            </option>
                            <option>
                              Hot Work
                            </option>
                            <option>
                              Cold Work
                            </option>
                            <option>
                              Enclosed Space Entry
                            </option>
                            <option>
                              Working at Height
                            </option>
                            <option>
                              Working Over Side
                            </option>
                            <option>
                              Electrical Work (High Voltage)
                            </option>
                            <option>
                              Diving Operations
                            </option>
                            <option>
                              Working Aloft
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Permit Number
                          </label>
                          <input type="text" value="PTW-2026-090" readOnly />
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Location
                            <span className="req">
                              *
                            </span>
                          </label>
                          <input type="text" placeholder="Specific location of work" />
                        </div>
                        <div className="fg">
                          <label>
                            Work Description
                            <span className="req">
                              *
                            </span>
                          </label>
                          <input type="text" placeholder="Brief description of work to be done" />
                        </div>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Issued To (Person in Charge)
                            <span className="req">
                              *
                            </span>
                          </label>
                          <select>
                            <option>
                              Select...
                            </option>
                            <option>
                              2/E — Chen Wei
                            </option>
                            <option>
                              3/E — Arjun Patel
                            </option>
                            <option>
                              4/E — Yuki Tanaka
                            </option>
                            <option>
                              ETO — Mikhail Petrov
                            </option>
                            <option>
                              Bosun
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Valid From
                          </label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fg">
                          <label>
                            Valid Until
                          </label>
                          <input type="datetime-local" />
                        </div>
                      </div>
                      <div className="sub-title">
                        Pre-Work Checklist
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            <input type="checkbox" />
                            Area inspected and hazards identified
                          </label>
                        </div>
                        <div className="fg">
                          <label>
                            <input type="checkbox" />
                            Fire/safety equipment positioned
                          </label>
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            <input type="checkbox" />
                            Gas testing completed (O₂ / LEL / H₂S / CO)
                          </label>
                        </div>
                        <div className="fg">
                          <label>
                            <input type="checkbox" />
                            Ventilation adequate
                          </label>
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            <input type="checkbox" />
                            LOTO applied where required
                          </label>
                        </div>
                        <div className="fg">
                          <label>
                            <input type="checkbox" />
                            PPE requirements briefed
                          </label>
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            <input type="checkbox" />
                            Communication plan established
                          </label>
                        </div>
                        <div className="fg">
                          <label>
                            <input type="checkbox" />
                            Rescue/emergency plan in place
                          </label>
                        </div>
                      </div>
                      <div className="fg" style={{ marginTop: '8px' }}>
                        <label>
                          Gas Test Results (if applicable)
                        </label>
                      </div>
                      <div className="fg-row4">
                        <div className="fg">
                          <label>
                            O₂ (%)
                          </label>
                          <input type="number" step="0.1" placeholder="20.9%" />
                        </div>
                        <div className="fg">
                          <label>
                            LEL (%)
                          </label>
                          <input type="number" step="0.1" placeholder="<1%" />
                        </div>
                        <div className="fg">
                          <label>
                            H₂S (ppm)
                          </label>
                          <input type="number" step="0.1" placeholder="<5 ppm" />
                        </div>
                        <div className="fg">
                          <label>
                            CO (ppm)
                          </label>
                          <input type="number" step="0.1" placeholder="<25 ppm" />
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Additional Precautions
                        </label>
                        <textarea placeholder="Any additional safety precautions for this specific work..."></textarea>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Authorized By (C/E)
                            <span className="req">
                              *
                            </span>
                          </label>
                          <input type="text" value="C/E Rajesh Kumar" readOnly />
                        </div>
                        <div className="fg">
                          <label>
                            Master Approval Required?
                          </label>
                          <select>
                            <option>
                              No — C/E authority sufficient
                            </option>
                            <option>
                              Yes — Hot Work / Enclosed Space
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-file-circle-check"></i>
                        Issue Permit
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} id="pw-2">
                      <div className="section-title">
                        <i className="fa-solid fa-lock"></i>
                        LOTO (Lock Out / Tag Out) Register
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              LOTO ID
                            </th>
                            <th>
                              Equipment
                            </th>
                            <th>
                              Isolation Point
                            </th>
                            <th>
                              Lock Applied By
                            </th>
                            <th>
                              Date
                            </th>
                            <th>
                              Associated PTW
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              LOTO-2026-034
                            </td>
                            <td>
                              FO Separator #2
                            </td>
                            <td>
                              Main breaker 4B-12 · FO suction valve V-721
                            </td>
                            <td>
                              3/E Arjun Patel
                            </td>
                            <td>
                              06 Jun 08:00
                            </td>
                            <td>
                              PTW-2026-087
                            </td>
                            <td>
                              <span className="sts sts-r">
                                Locked
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Release
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              LOTO-2026-035
                            </td>
                            <td>
                              ER Vent Fan #3
                            </td>
                            <td>
                              Breaker 2A-08 · Damper valve
                            </td>
                            <td>
                              2/E Chen Wei
                            </td>
                            <td>
                              06 Jun 09:00
                            </td>
                            <td>
                              PTW-2026-088
                            </td>
                            <td>
                              <span className="sts sts-r">
                                Locked
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Release
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          New LOTO Entry
                        </label>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Equipment
                          </label>
                          <input type="text" placeholder="Equipment to be isolated" />
                        </div>
                        <div className="fg">
                          <label>
                            Isolation Points
                          </label>
                          <input type="text" placeholder="Breaker, valve, switch details" />
                        </div>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Lock Applied By
                          </label>
                          <select>
                            <option>
                              2/E
                            </option>
                            <option>
                              3/E
                            </option>
                            <option>
                              4/E
                            </option>
                            <option>
                              ETO
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Associated PTW
                          </label>
                          <input type="text" placeholder="PTW-2026-XXX" />
                        </div>
                        <div className="fg">
                          <label>
                            <br />
                          </label>
                          <button type="button" className="tbtn tbtn-p tbtn-sm">
                            <i className="fa-solid fa-lock"></i>
                            Apply LOTO
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} id="pw-3">
                      <div className="section-title">
                        <i className="fa-solid fa-check-double"></i>
                        Closed Permits — Last 30 Days
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Permit #
                            </th>
                            <th>
                              Type
                            </th>
                            <th>
                              Location
                            </th>
                            <th>
                              Work
                            </th>
                            <th>
                              Closed
                            </th>
                            <th>
                              Duration
                            </th>
                            <th>
                              Outcome
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              PTW-2026-086
                            </td>
                            <td>
                              Cold Work
                            </td>
                            <td>
                              Steering Gear Room
                            </td>
                            <td>
                              Hydraulic pipe replacement
                            </td>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              4h
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Completed safely
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              PTW-2026-085
                            </td>
                            <td>
                              Electrical (HV)
                            </td>
                            <td>
                              MSB Room
                            </td>
                            <td>
                              AE #2 generator insulation test
                            </td>
                            <td>
                              04 Jun
                            </td>
                            <td>
                              3h
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Completed safely
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              PTW-2026-084
                            </td>
                            <td>
                              Hot Work
                            </td>
                            <td>
                              Engine Room
                            </td>
                            <td>
                              Exhaust gas economizer tube plug welding
                            </td>
                            <td>
                              03 Jun
                            </td>
                            <td>
                              6h
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Completed safely
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              PTW-2026-083
                            </td>
                            <td>
                              Working at Height
                            </td>
                            <td>
                              Funnel
                            </td>
                            <td>
                              Exhaust gas scrubber sensor replacement
                            </td>
                            <td>
                              02 Jun
                            </td>
                            <td>
                              2h
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Completed safely
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              PTW-2026-082
                            </td>
                            <td>
                              Enclosed Space
                            </td>
                            <td>
                              FO Tank 2P
                            </td>
                            <td>
                              Internal inspection before cleaning
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              3h
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Completed safely
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-safety' ? ' active' : ''}`} id="s-safety">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-shield-halved" style={{ color: 'var(--danger)' }}></i>
                        Safety & Compliance
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(portalHandlers.activeTabs['sf'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('sf', 0)}>
                        Safety Dashboard
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['sf'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('sf', 1)}>
                        Incident Reports
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['sf'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('sf', 2)}>
                        Near-Miss Log
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['sf'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('sf', 3)}>
                        Safety Equipment
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['sf'] ?? 0) === 4 ? ' active' : ''}`} data-tabindex="4" onClick={() => portalHandlers.onTab('sf', 4)}>
                        Risk Assessments
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['sf'] ?? 0) === 0 ? ' active' : ''}`} id="sf-0">
                      <div className="section-title">
                        <i className="fa-solid fa-hard-hat"></i>
                        Safety & Compliance Dashboard
                      </div>
                      <div className="kpi-grid">
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Days Without LTI
                          </div>
                          <div className="kpi-val" style={{ color: 'var(--ok)' }}>
                            847
                          </div>
                          <div className="kpi-sub">
                            Last LTI: 12 Feb 2024
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Near-Misses (YTD)
                          </div>
                          <div className="kpi-val">
                            14
                          </div>
                          <div className="kpi-sub">
                            All investigated & closed
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Safety Drills (Q2)
                          </div>
                          <div className="kpi-val">
                            12/12
                          </div>
                          <div className="kpi-sub">
                            Fire, abandon, man overboard
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            SIRE/CDI Score
                          </div>
                          <div className="kpi-val">
                            92%
                          </div>
                          <div className="kpi-sub">
                            Last SIRE: 15 May 2026
                          </div>
                        </div>
                      </div>
                      <div className="sub-title">
                        Upcoming Safety Activities
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              Activity
                            </th>
                            <th>
                              Responsible
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              07 Jun
                            </td>
                            <td>
                              Weekly Fire & Safety Round
                            </td>
                            <td>
                              C/E + Safety Officer
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Tomorrow
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              08 Jun
                            </td>
                            <td>
                              Emergency Fire Pump Drill
                            </td>
                            <td>
                              2/E
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Scheduled
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              10 Jun
                            </td>
                            <td>
                              Abandon Ship Drill
                            </td>
                            <td>
                              Master
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Scheduled
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              12 Jun
                            </td>
                            <td>
                              ER CO₂ System Inspection
                            </td>
                            <td>
                              C/E
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Scheduled
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['sf'] ?? 0) === 1 ? ' active' : ''}`} id="sf-1">
                      <div className="section-title">
                        <i className="fa-solid fa-file-medical"></i>
                        Incident Reports
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Report #
                            </th>
                            <th>
                              Date
                            </th>
                            <th>
                              Type
                            </th>
                            <th>
                              Location
                            </th>
                            <th>
                              Description
                            </th>
                            <th>
                              Severity
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              IR-2026-003
                            </td>
                            <td>
                              22 May
                            </td>
                            <td>
                              First Aid
                            </td>
                            <td>
                              Engine Room
                            </td>
                            <td>
                              Minor burn during hot surface contact — FO pipe
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Minor
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Closed
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              IR-2026-002
                            </td>
                            <td>
                              15 Apr
                            </td>
                            <td>
                              Property Damage
                            </td>
                            <td>
                              Workshop
                            </td>
                            <td>
                              Lathe tool breakage — no injury
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Negligible
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Closed
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          Report New Incident
                        </label>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date/Time
                          </label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fg">
                          <label>
                            Type
                          </label>
                          <select>
                            <option>
                              Near-Miss
                            </option>
                            <option>
                              First Aid
                            </option>
                            <option>
                              Medical Treatment
                            </option>
                            <option>
                              Property Damage
                            </option>
                            <option>
                              Environmental
                            </option>
                            <option>
                              LTI
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Location
                          </label>
                          <input type="text" placeholder="Where did it occur?" />
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Description
                          <span className="req">
                            *
                          </span>
                        </label>
                        <textarea placeholder="Detailed description of the incident..."></textarea>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Immediate Action Taken
                          </label>
                          <textarea placeholder="What was done immediately?"></textarea>
                        </div>
                        <div className="fg">
                          <label>
                            Root Cause (preliminary)
                          </label>
                          <textarea placeholder="Initial assessment of root cause..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-file-circle-plus"></i>
                        Submit Incident Report
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['sf'] ?? 0) === 2 ? ' active' : ''}`} id="sf-2">
                      <div className="section-title">
                        <i className="fa-solid fa-eye"></i>
                        Near-Miss Log
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              ID
                            </th>
                            <th>
                              Date
                            </th>
                            <th>
                              Location
                            </th>
                            <th>
                              Description
                            </th>
                            <th>
                              Reported By
                            </th>
                            <th>
                              Action
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              NM-2026-014
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              Engine Room
                            </td>
                            <td>
                              Oil spray from loose flange on FO heater drain line
                            </td>
                            <td>
                              Oiler Garcia
                            </td>
                            <td>
                              Flange re-torqued, lagging replaced
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Closed
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              NM-2026-013
                            </td>
                            <td>
                              28 May
                            </td>
                            <td>
                              ER Workshop
                            </td>
                            <td>
                              Grinding disc crack found during pre-use check
                            </td>
                            <td>
                              3/E Patel
                            </td>
                            <td>
                              Disc replaced, batch checked
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Closed
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              NM-2026-012
                            </td>
                            <td>
                              22 May
                            </td>
                            <td>
                              Pump Room
                            </td>
                            <td>
                              Missing guardrail bolt on platform level 2
                            </td>
                            <td>
                              4/E Tanaka
                            </td>
                            <td>
                              Bolt replaced, all guardrails checked
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Closed
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['sf'] ?? 0) === 3 ? ' active' : ''}`} id="sf-3">
                      <div className="section-title">
                        <i className="fa-solid fa-fire-extinguisher"></i>
                        Safety Equipment Inventory
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Equipment
                            </th>
                            <th>
                              Location
                            </th>
                            <th>
                              Qty
                            </th>
                            <th>
                              Last Inspection
                            </th>
                            <th>
                              Next Due
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              ER CO₂ Fixed System
                            </td>
                            <td>
                              CO₂ Room
                            </td>
                            <td>
                              82 bottles
                            </td>
                            <td>
                              Mar 2024
                            </td>
                            <td>
                              Mar 2026 (overdue flag)
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Inspection Due
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Fire Extinguishers (CO₂)
                            </td>
                            <td>
                              Engine Room (8 units)
                            </td>
                            <td>
                              8
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              01 Sep
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Fire Extinguishers (Foam)
                            </td>
                            <td>
                              Engine Room (4 units)
                            </td>
                            <td>
                              4
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              01 Sep
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              EEBD (Emergency Escape)
                            </td>
                            <td>
                              ER exits (6 units)
                            </td>
                            <td>
                              6
                            </td>
                            <td>
                              15 May
                            </td>
                            <td>
                              15 Aug
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              SCBA Sets
                            </td>
                            <td>
                              Fire Station / ER
                            </td>
                            <td>
                              4
                            </td>
                            <td>
                              20 May
                            </td>
                            <td>
                              20 Aug
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Fire Hoses
                            </td>
                            <td>
                              ER (6 stations)
                            </td>
                            <td>
                              6
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              01 Jul
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Gas Detectors (portable)
                            </td>
                            <td>
                              Safety Locker
                            </td>
                            <td>
                              3
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              01 Jul (monthly cal)
                            </td>
                            <td>
                              <span className="sts sts-g">
                                OK
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['sf'] ?? 0) === 4 ? ' active' : ''}`} id="sf-4">
                      <div className="section-title">
                        <i className="fa-solid fa-clipboard-list"></i>
                        Risk Assessments
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              RA #
                            </th>
                            <th>
                              Task
                            </th>
                            <th>
                              Risk Level
                            </th>
                            <th>
                              Last Reviewed
                            </th>
                            <th>
                              Next Review
                            </th>
                            <th>
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              RA-ENG-001
                            </td>
                            <td>
                              Main Engine Crankcase Inspection
                            </td>
                            <td>
                              <span className="sts sts-r">
                                High
                              </span>
                            </td>
                            <td>
                              Mar 2026
                            </td>
                            <td>
                              Sep 2026
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              RA-ENG-002
                            </td>
                            <td>
                              Enclosed Space Entry — Ballast Tanks
                            </td>
                            <td>
                              <span className="sts sts-r">
                                High
                              </span>
                            </td>
                            <td>
                              Apr 2026
                            </td>
                            <td>
                              Oct 2026
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              RA-ENG-003
                            </td>
                            <td>
                              Hot Work in Engine Room
                            </td>
                            <td>
                              <span className="sts sts-r">
                                High
                              </span>
                            </td>
                            <td>
                              May 2026
                            </td>
                            <td>
                              Nov 2026
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              RA-ENG-004
                            </td>
                            <td>
                              FO/LO Purifier Overhaul
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Medium
                              </span>
                            </td>
                            <td>
                              Feb 2026
                            </td>
                            <td>
                              Aug 2026
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              RA-ENG-005
                            </td>
                            <td>
                              Auxiliary Engine Piston Pull
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Medium
                              </span>
                            </td>
                            <td>
                              Jan 2026
                            </td>
                            <td>
                              Jul 2026
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-meetings' ? ' active' : ''}`} id="s-meetings">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-users" style={{ color: 'var(--brand)' }}></i>
                        Meetings & TBT
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(portalHandlers.activeTabs['mt'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('mt', 0)}>
                        Safety Meetings
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['mt'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('mt', 1)}>
                        Toolbox Talks
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['mt'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('mt', 2)}>
                        Schedule New
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['mt'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('mt', 3)}>
                        Minutes Archive
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['mt'] ?? 0) === 0 ? ' active' : ''}`} id="mt-0">
                      <div className="section-title">
                        <i className="fa-solid fa-users"></i>
                        Safety Committee Meetings
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              Type
                            </th>
                            <th>
                              Attendees
                            </th>
                            <th>
                              Key Topics
                            </th>
                            <th>
                              Action Items
                            </th>
                            <th>
                              Minutes
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              Monthly Safety Meeting
                            </td>
                            <td>
                              Master, C/E, C/O, 2/E, Bosun, Safety Off.
                            </td>
                            <td>
                              FO Sep repair, ER ventilation, PTW compliance
                            </td>
                            <td>
                              3 items (2 closed, 1 open)
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              01 May
                            </td>
                            <td>
                              Monthly Safety Meeting
                            </td>
                            <td>
                              Master, C/E, C/O, 2/E, Bosun
                            </td>
                            <td>
                              SIRE prep, near-miss trends, drill schedule Q2
                            </td>
                            <td>
                              4 items (all closed)
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['mt'] ?? 0) === 1 ? ' active' : ''}`} id="mt-1">
                      <div className="section-title">
                        <i className="fa-solid fa-wrench"></i>
                        Toolbox Talks
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              Topic
                            </th>
                            <th>
                              Conducted By
                            </th>
                            <th>
                              Attendees
                            </th>
                            <th>
                              Duration
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              06 Jun
                            </td>
                            <td>
                              Hot Work Safety — FO Separator Welding
                            </td>
                            <td>
                              C/E Rajesh Kumar
                            </td>
                            <td>
                              3/E, Fitter, 2 Oilers
                            </td>
                            <td>
                              15 min
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              LOTO Procedures Refresher
                            </td>
                            <td>
                              2/E Chen Wei
                            </td>
                            <td>
                              Engine Dept (8 pax)
                            </td>
                            <td>
                              20 min
                            </td>
                          </tr>
                          <tr>
                            <td>
                              03 Jun
                            </td>
                            <td>
                              Enclosed Space Entry — Awareness
                            </td>
                            <td>
                              C/O (with C/E support)
                            </td>
                            <td>
                              All crew (24 pax)
                            </td>
                            <td>
                              25 min
                            </td>
                          </tr>
                          <tr>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              Chemical Handling — Boiler Treatment
                            </td>
                            <td>
                              4/E Yuki Tanaka
                            </td>
                            <td>
                              Engine Dept (8 pax)
                            </td>
                            <td>
                              15 min
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div className="fg" style={{ marginTop: '16px' }}>
                        <label>
                          Record Toolbox Talk
                        </label>
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date
                          </label>
                          <input type="date" value="2026-06-06" />
                        </div>
                        <div className="fg">
                          <label>
                            Topic
                            <span className="req">
                              *
                            </span>
                          </label>
                          <input type="text" placeholder="TBT topic" />
                        </div>
                        <div className="fg">
                          <label>
                            Conducted By
                          </label>
                          <select>
                            <option>
                              C/E
                            </option>
                            <option>
                              2/E
                            </option>
                            <option>
                              3/E
                            </option>
                            <option>
                              4/E
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Attendees
                          </label>
                          <input type="text" placeholder="e.g. Engine Dept (8 pax)" />
                        </div>
                        <div className="fg">
                          <label>
                            Duration (min)
                          </label>
                          <input type="number" placeholder="15" />
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Key Points Discussed
                        </label>
                        <textarea placeholder="Summary of points covered..."></textarea>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Record TBT
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['mt'] ?? 0) === 2 ? ' active' : ''}`} id="mt-2">
                      <div className="section-title">
                        <i className="fa-solid fa-calendar-plus"></i>
                        Schedule Meeting / TBT
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Type
                            <span className="req">
                              *
                            </span>
                          </label>
                          <select>
                            <option>
                              Monthly Safety Committee Meeting
                            </option>
                            <option>
                              Engine Department Meeting
                            </option>
                            <option>
                              Toolbox Talk
                            </option>
                            <option>
                              Pre-Job Briefing
                            </option>
                            <option>
                              Emergency Drill Debrief
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Date & Time
                          </label>
                          <input type="datetime-local" />
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Topic / Agenda
                          </label>
                          <input type="text" placeholder="Meeting topic or agenda items" />
                        </div>
                        <div className="fg">
                          <label>
                            Required Attendees
                          </label>
                          <select multiple style={{ height: '80px' }}>
                            <option>
                              Master
                            </option>
                            <option>
                              C/E
                            </option>
                            <option>
                              C/O
                            </option>
                            <option>
                              2/E
                            </option>
                            <option>
                              3/E
                            </option>
                            <option>
                              4/E
                            </option>
                            <option>
                              ETO
                            </option>
                            <option>
                              Bosun
                            </option>
                            <option>
                              All Engine Dept
                            </option>
                            <option>
                              All Crew
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Notes
                        </label>
                        <textarea placeholder="Pre-meeting notes or preparation required..."></textarea>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-calendar-check"></i>
                        Schedule
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['mt'] ?? 0) === 3 ? ' active' : ''}`} id="mt-3">
                      <div className="section-title">
                        <i className="fa-solid fa-folder-open"></i>
                        Minutes Archive
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              Type
                            </th>
                            <th>
                              Ref
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              01 Jun 2026
                            </td>
                            <td>
                              Monthly Safety Meeting
                            </td>
                            <td>
                              MSM-2026-06
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Approved by Master
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                PDF
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              01 May 2026
                            </td>
                            <td>
                              Monthly Safety Meeting
                            </td>
                            <td>
                              MSM-2026-05
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Approved by Master
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                PDF
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              01 Apr 2026
                            </td>
                            <td>
                              Monthly Safety Meeting
                            </td>
                            <td>
                              MSM-2026-04
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Approved by Master
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                PDF
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-logbook' ? ' active' : ''}`} id="s-logbook">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-book" style={{ color: 'var(--brand-dark)' }}></i>
                        Official Log Book
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(portalHandlers.activeTabs['lb'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('lb', 0)}>
                        Engine Log Entries
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['lb'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('lb', 1)}>
                        New Entry
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['lb'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('lb', 2)}>
                        Standing Orders
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['lb'] ?? 0) === 0 ? ' active' : ''}`} id="lb-0">
                      <div className="section-title">
                        <i className="fa-solid fa-book"></i>
                        Official Engine Log Book
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Entry #
                            </th>
                            <th>
                              Date/Time
                            </th>
                            <th>
                              Category
                            </th>
                            <th>
                              Entry
                            </th>
                            <th>
                              Recorded By
                            </th>
                            <th>
                              Verified
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              ELB-2026-1142
                            </td>
                            <td>
                              06 Jun 08:00
                            </td>
                            <td>
                              Daily Status
                            </td>
                            <td>
                              ME running 78 RPM, 72% MCR. AE#1 & #3 online, #2 standby. All parameters normal except T/C vibration advisory 4.2mm/s (monitoring). FO Sep #2 repair in progress (PTW-087).
                            </td>
                            <td>
                              C/E
                            </td>
                            <td>
                              <span className="sts sts-g">
                                ✓
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              ELB-2026-1141
                            </td>
                            <td>
                              05 Jun 18:00
                            </td>
                            <td>
                              Bunkering
                            </td>
                            <td>
                              Completed VLSFO bunkering at Singapore anchorage. Received 285 MT from Shell Eastern. BDN-2026-0187. Samples retained. No spills. Scuppers plugged throughout.
                            </td>
                            <td>
                              C/E
                            </td>
                            <td>
                              <span className="sts sts-g">
                                ✓
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              ELB-2026-1140
                            </td>
                            <td>
                              05 Jun 14:20
                            </td>
                            <td>
                              Defect
                            </td>
                            <td>
                              FO Separator #2 — bowl gasket leak detected during routine operation. Separator shut down. WO CDX/JOB/202606-0087 raised. Defect CDX/DEF/202606-0005 logged.
                            </td>
                            <td>
                              3/E
                            </td>
                            <td>
                              <span className="sts sts-g">
                                ✓
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              ELB-2026-1139
                            </td>
                            <td>
                              04 Jun 22:45
                            </td>
                            <td>
                              Alarm
                            </td>
                            <td>
                              ME scavenge air temperature high alarm — transient to 48°C (limit 45°C). Auto-cleared after 3 minutes. No action required. Likely thermal spike during load change.
                            </td>
                            <td>
                              4/E
                            </td>
                            <td>
                              <span className="sts sts-g">
                                ✓
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['lb'] ?? 0) === 1 ? ' active' : ''}`} id="lb-1">
                      <div className="section-title">
                        <i className="fa-solid fa-pen-to-square"></i>
                        New Engine Log Entry
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date/Time
                            <span className="req">
                              *
                            </span>
                          </label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fg">
                          <label>
                            Category
                            <span className="req">
                              *
                            </span>
                          </label>
                          <select>
                            <option>
                              Daily Status
                            </option>
                            <option>
                              Defect / Breakdown
                            </option>
                            <option>
                              Alarm / Emergency
                            </option>
                            <option>
                              Bunkering
                            </option>
                            <option>
                              Testing / Drill
                            </option>
                            <option>
                              Maintenance Completed
                            </option>
                            <option>
                              Port Arrival / Departure
                            </option>
                            <option>
                              Speed / Course Change
                            </option>
                            <option>
                              Weather / Sea State
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Recorded By
                          </label>
                          <select>
                            <option>
                              C/E
                            </option>
                            <option>
                              2/E
                            </option>
                            <option>
                              3/E
                            </option>
                            <option>
                              4/E
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Entry
                          <span className="req">
                            *
                          </span>
                        </label>
                        <textarea rows="5" placeholder="Detailed log entry..."></textarea>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Linked WO / Defect
                          </label>
                          <input type="text" placeholder="e.g. CDX/JOB/202606-0087" />
                        </div>
                        <div className="fg">
                          <label>
                            Requires Master Countersign?
                          </label>
                          <select>
                            <option>
                              No
                            </option>
                            <option>
                              Yes
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Submit Log Entry
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['lb'] ?? 0) === 2 ? ' active' : ''}`} id="lb-2">
                      <div className="section-title">
                        <i className="fa-solid fa-scroll"></i>
                        C/E Standing Orders
                      </div>
                      <div className="alert-card ac-info">
                        <i className="fa-solid fa-info-circle" style={{ color: 'var(--info)' }}></i>
                        <div>
                          <strong>
                            Chief Engineer's Standing Orders — Effective 01 Jun 2026
                          </strong>
                          <ol style={{ marginTop: '8px', fontSize: '12px', lineHeight: '1.8' }}>
                            <li>
                              All engine room entries to be logged with the duty engineer. No lone working in ER between 22:00 and 06:00.
                            </li>
                            <li>
                              ME T/C vibration readings to be taken every 4 hours and reported if > 4.5 mm/s.
                            </li>
                            <li>
                              FO Separator #2 is isolated (LOTO-2026-034). Do NOT attempt to start without C/E authorization.
                            </li>
                            <li>
                              All hot work in ER requires C/E approval and valid PTW. No exceptions.
                            </li>
                            <li>
                              Bilge wells to be sounded every watch. Report any unexpected accumulation immediately.
                            </li>
                            <li>
                              AE load sharing to be monitored. If total load exceeds 1,400 kW, start AE #2 standby.
                            </li>
                            <li>
                              Duty engineer to carry portable gas detector at all times when in pump room.
                            </li>
                            <li>
                              Report all near-misses immediately. No blame culture — every report is valued.
                            </li>
                          </ol>
                          <p style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '8px' }}>
                            Signed: C/E Rajesh Kumar | Acknowledged by: All Engine Officers
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-procure' ? ' active' : ''}`} id="s-procure">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-cart-shopping" style={{ color: 'var(--brand)' }}></i>
                        Procurement
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(portalHandlers.activeTabs['pr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('pr', 0)}>
                        Requisitions
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['pr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('pr', 1)}>
                        Create Requisition
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['pr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('pr', 2)}>
                        Order Tracking
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['pr'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('pr', 3)}>
                        Budget Overview
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['pr'] ?? 0) === 0 ? ' active' : ''}`} id="pr-0">
                      <div className="section-title">
                        <i className="fa-solid fa-cart-shopping"></i>
                        Open Requisitions
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Req #
                            </th>
                            <th>
                              Date
                            </th>
                            <th>
                              Description
                            </th>
                            <th>
                              Priority
                            </th>
                            <th>
                              Est. Cost
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              REQ-2026-0234
                            </td>
                            <td>
                              06 Jun
                            </td>
                            <td>
                              FO Separator #2 — Bowl gasket kit + O-rings
                            </td>
                            <td>
                              <span className="sts sts-r">
                                Urgent
                              </span>
                            </td>
                            <td>
                              $4,200
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Awaiting Shore Approval
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              REQ-2026-0231
                            </td>
                            <td>
                              02 Jun
                            </td>
                            <td>
                              ME T/C bearing replacement kit (ME-TC-BRG-001)
                            </td>
                            <td>
                              <span className="sts sts-r">
                                High
                              </span>
                            </td>
                            <td>
                              $12,800
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Quoted — Pending Approval
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              REQ-2026-0228
                            </td>
                            <td>
                              28 May
                            </td>
                            <td>
                              Air compressor #1 — valve service kit
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Normal
                              </span>
                            </td>
                            <td>
                              $1,650
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Approved — On Order
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              REQ-2026-0225
                            </td>
                            <td>
                              22 May
                            </td>
                            <td>
                              Boiler flame eye sensor (replacement)
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Normal
                              </span>
                            </td>
                            <td>
                              $890
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Delivered (ETA Fujairah)
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['pr'] ?? 0) === 1 ? ' active' : ''}`} id="pr-1">
                      <div className="section-title">
                        <i className="fa-solid fa-file-circle-plus"></i>
                        Create Requisition
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Requisition Number
                          </label>
                          <input type="text" value="REQ-2026-0235" readOnly />
                        </div>
                        <div className="fg">
                          <label>
                            Priority
                            <span className="req">
                              *
                            </span>
                          </label>
                          <select>
                            <option>
                              Normal
                            </option>
                            <option>
                              High
                            </option>
                            <option>
                              Urgent — Safety Critical
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Department
                          </label>
                          <select>
                            <option>
                              Engine
                            </option>
                            <option>
                              Deck
                            </option>
                            <option>
                              Catering
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Linked WO / Defect
                          </label>
                          <input type="text" placeholder="e.g. CDX/JOB/202606-0087" />
                        </div>
                      </div>
                      <div className="sub-title">
                        Line Items
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              #
                            </th>
                            <th>
                              Part / Description
                            </th>
                            <th>
                              Part No.
                            </th>
                            <th>
                              Qty
                            </th>
                            <th>
                              Unit
                            </th>
                            <th>
                              Est. Unit Price
                            </th>
                            <th>
                              Total
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              1
                            </td>
                            <td>
                              <input type="text" placeholder="Item description" style={{ width: '200px' }} />
                            </td>
                            <td>
                              <input type="text" placeholder="Maker P/N" style={{ width: '100px' }} />
                            </td>
                            <td>
                              <input type="number" style={{ width: '50px' }} value="1" />
                            </td>
                            <td>
                              <select style={{ width: '60px' }}>
                                <option>
                                  PC
                                </option>
                                <option>
                                  SET
                                </option>
                                <option>
                                  LTR
                                </option>
                                <option>
                                  KG
                                </option>
                              </select>
                            </td>
                            <td>
                              <input type="number" style={{ width: '80px' }} step="0.01" />
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                          <tr>
                            <td>
                              2
                            </td>
                            <td>
                              <input type="text" placeholder="Item description" style={{ width: '200px' }} />
                            </td>
                            <td>
                              <input type="text" placeholder="Maker P/N" style={{ width: '100px' }} />
                            </td>
                            <td>
                              <input type="number" style={{ width: '50px' }} value="1" />
                            </td>
                            <td>
                              <select style={{ width: '60px' }}>
                                <option>
                                  PC
                                </option>
                                <option>
                                  SET
                                </option>
                                <option>
                                  LTR
                                </option>
                                <option>
                                  KG
                                </option>
                              </select>
                            </td>
                            <td>
                              <input type="number" style={{ width: '80px' }} step="0.01" />
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                          <tr>
                            <td>
                              3
                            </td>
                            <td>
                              <input type="text" placeholder="Item description" style={{ width: '200px' }} />
                            </td>
                            <td>
                              <input type="text" placeholder="Maker P/N" style={{ width: '100px' }} />
                            </td>
                            <td>
                              <input type="number" style={{ width: '50px' }} value="1" />
                            </td>
                            <td>
                              <select style={{ width: '60px' }}>
                                <option>
                                  PC
                                </option>
                                <option>
                                  SET
                                </option>
                                <option>
                                  LTR
                                </option>
                                <option>
                                  KG
                                </option>
                              </select>
                            </td>
                            <td>
                              <input type="number" style={{ width: '80px' }} step="0.01" />
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <button type="button" className="tbtn tbtn-s tbtn-sm" style={{ marginTop: '8px' }}>
                        <i className="fa-solid fa-plus"></i>
                        Add Line
                      </button>
                      <div className="fg" style={{ marginTop: '12px' }}>
                        <label>
                          Justification / Remarks
                        </label>
                        <textarea placeholder="Why is this item needed? Link to PM schedule, defect, or safety requirement..."></textarea>
                      </div>
                      <div className="fg">
                        <label>
                          Preferred Delivery Port
                        </label>
                        <input type="text" placeholder="e.g. Fujairah (ETA 12 Jun)" />
                      </div>
                      <button type="button" className="tbtn tbtn-p" style={{ marginTop: '12px' }}>
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Requisition
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['pr'] ?? 0) === 2 ? ' active' : ''}`} id="pr-2">
                      <div className="section-title">
                        <i className="fa-solid fa-truck"></i>
                        Order Tracking
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              PO #
                            </th>
                            <th>
                              Supplier
                            </th>
                            <th>
                              Items
                            </th>
                            <th>
                              Value
                            </th>
                            <th>
                              Order Date
                            </th>
                            <th>
                              Delivery Port
                            </th>
                            <th>
                              ETA
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              PO-2026-0198
                            </td>
                            <td>
                              Alfa Laval Singapore
                            </td>
                            <td>
                              FO Sep bowl gasket kit
                            </td>
                            <td>
                              $4,200
                            </td>
                            <td>
                              06 Jun
                            </td>
                            <td>
                              Fujairah
                            </td>
                            <td>
                              11 Jun
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Shipping
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              PO-2026-0195
                            </td>
                            <td>
                              Sperre Marine
                            </td>
                            <td>
                              Compressor valve service kit
                            </td>
                            <td>
                              $1,650
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              Fujairah
                            </td>
                            <td>
                              10 Jun
                            </td>
                            <td>
                              <span className="sts sts-g">
                                In Transit
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              PO-2026-0192
                            </td>
                            <td>
                              Saacke Marine
                            </td>
                            <td>
                              Flame eye sensor UV type
                            </td>
                            <td>
                              $890
                            </td>
                            <td>
                              25 May
                            </td>
                            <td>
                              Fujairah
                            </td>
                            <td>
                              12 Jun
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Confirmed
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['pr'] ?? 0) === 3 ? ' active' : ''}`} id="pr-3">
                      <div className="section-title">
                        <i className="fa-solid fa-chart-pie"></i>
                        Engine Department Budget — 2026
                      </div>
                      <div className="kpi-grid">
                        <div className="kpi">
                          <div className="kpi-label">
                            Annual Budget
                          </div>
                          <div className="kpi-val">
                            $320,000
                          </div>
                          <div className="kpi-sub">
                            Spares, stores, maintenance
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Spent YTD
                          </div>
                          <div className="kpi-val">
                            $142,800
                          </div>
                          <div className="kpi-sub">
                            44.6% of annual
                          </div>
                        </div>
                        <div className="kpi kpi-info">
                          <div className="kpi-label">
                            Committed
                          </div>
                          <div className="kpi-val">
                            $19,540
                          </div>
                          <div className="kpi-sub">
                            Open POs + approved REQs
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Available
                          </div>
                          <div className="kpi-val">
                            $157,660
                          </div>
                          <div className="kpi-sub">
                            49.3% remaining
                          </div>
                        </div>
                      </div>
                      <div className="sub-title">
                        Spend by Category
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Category
                            </th>
                            <th>
                              Budget
                            </th>
                            <th>
                              Spent
                            </th>
                            <th>
                              %
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              ME Spares
                            </td>
                            <td>
                              $120,000
                            </td>
                            <td>
                              $48,200
                            </td>
                            <td>
                              40%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                On Track
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              AE Spares
                            </td>
                            <td>
                              $65,000
                            </td>
                            <td>
                              $32,400
                            </td>
                            <td>
                              50%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                On Track
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Separator / Purifier
                            </td>
                            <td>
                              $25,000
                            </td>
                            <td>
                              $14,200
                            </td>
                            <td>
                              57%
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Slightly Over
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Safety Equipment
                            </td>
                            <td>
                              $30,000
                            </td>
                            <td>
                              $12,800
                            </td>
                            <td>
                              43%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                On Track
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Lub Oil & Chemicals
                            </td>
                            <td>
                              $45,000
                            </td>
                            <td>
                              $22,400
                            </td>
                            <td>
                              50%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                On Track
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              General Stores
                            </td>
                            <td>
                              $35,000
                            </td>
                            <td>
                              $12,800
                            </td>
                            <td>
                              37%
                            </td>
                            <td>
                              <span className="sts sts-g">
                                On Track
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-opsreport' ? ' active' : ''}`} id="s-opsreport">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-chart-line" style={{ color: 'var(--muted)' }}></i>
                        Operations Reporting
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(portalHandlers.activeTabs['op'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('op', 0)}>
                        Noon Report (View)
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['op'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('op', 1)}>
                        Voyage Summary
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['op'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('op', 2)}>
                        Port Schedule
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['op'] ?? 0) === 0 ? ' active' : ''}`} id="op-0">
                      <div className="section-title">
                        <i className="fa-solid fa-file-lines"></i>
                        Noon Report — View Only (Deck Managed)
                      </div>
                      <div className="alert-card ac-info">
                        <i className="fa-solid fa-info-circle" style={{ color: 'var(--info)' }}></i>
                        <div>
                          <strong>
                            View Only Module
                          </strong>
                          — Noon Reports are prepared by the Master/C/O. C/E has read access for fuel consumption data cross-referencing.
                        </div>
                      </div>
                      <div className="sub-title">
                        Latest Noon Report — 06 Jun 2026 (1200 LT)
                      </div>
                      <div className="fg-row">
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              Position
                            </span>
                            <span>
                              05°12'N 098°42'E
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Course
                            </span>
                            <span>
                              315° (T)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Speed (SOG)
                            </span>
                            <span>
                              12.8 kts
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Distance (24h)
                            </span>
                            <span>
                              282 nm
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Distance Rem.
                            </span>
                            <span>
                              1,420 nm
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              ETA Fujairah
                            </span>
                            <span>
                              12 Jun 0600 LT
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Wind
                            </span>
                            <span>
                              SW Force 4
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Sea State
                            </span>
                            <span>
                              Moderate (2-3m)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Draft F/A
                            </span>
                            <span>
                              8.2m / 10.4m
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Cargo
                            </span>
                            <span>
                              40,000 MT Crude (Laden)
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="sub-title" style={{ marginTop: '14px' }}>
                        Fuel Consumption (Noon to Noon)
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Consumer
                            </th>
                            <th>
                              HFO/VLSFO
                            </th>
                            <th>
                              MGO
                            </th>
                            <th>
                              LO
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              Main Engine
                            </td>
                            <td>
                              24.2 MT
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              0.18 m³
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Aux Engines
                            </td>
                            <td>
                              4.8 MT
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              0.04 m³
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Boiler
                            </td>
                            <td>
                              0.6 MT
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                          <tr style={{ fontWeight: '600', background: 'var(--hover)' }}>
                            <td>
                              Total
                            </td>
                            <td>
                              29.6 MT
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              0.22 m³
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['op'] ?? 0) === 1 ? ' active' : ''}`} id="op-1">
                      <div className="section-title">
                        <i className="fa-solid fa-route"></i>
                        Current Voyage Summary
                      </div>
                      <div className="fg-row">
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              Voyage
                            </span>
                            <span>
                              V-2026-14
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Charterer
                            </span>
                            <span>
                              Shell Trading
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Load Port
                            </span>
                            <span>
                              Singapore (departed 05 Jun)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Discharge Port
                            </span>
                            <span>
                              Fujairah (ETA 12 Jun)
                            </span>
                          </div>
                        </div>
                        <div>
                          <div className="info-row">
                            <span className="ir-label">
                              Total Distance
                            </span>
                            <span>
                              1,702 nm
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Completed
                            </span>
                            <span>
                              282 nm (16.6%)
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              Avg Speed
                            </span>
                            <span>
                              12.8 kts
                            </span>
                          </div>
                          <div className="info-row">
                            <span className="ir-label">
                              CP Speed
                            </span>
                            <span>
                              13.0 kts
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['op'] ?? 0) === 2 ? ' active' : ''}`} id="op-2">
                      <div className="section-title">
                        <i className="fa-solid fa-anchor"></i>
                        Port Schedule
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Port
                            </th>
                            <th>
                              ETA
                            </th>
                            <th>
                              ETD
                            </th>
                            <th>
                              Purpose
                            </th>
                            <th>
                              Eng. Activities
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ background: '#E8F5E9' }}>
                            <td>
                              <strong>
                                Fujairah
                              </strong>
                            </td>
                            <td>
                              12 Jun 0600
                            </td>
                            <td>
                              14 Jun 1800
                            </td>
                            <td>
                              Discharge + Bunker
                            </td>
                            <td>
                              FO Sep repair completion, T/C inspection, spares delivery (3 POs), bunker stem 350 MT VLSFO
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Jebel Ali
                            </td>
                            <td>
                              18 Jun (TBC)
                            </td>
                            <td>
                              20 Jun (TBC)
                            </td>
                            <td>
                              Load
                            </td>
                            <td>
                              AE #1 PM (if alongside), routine stores
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Singapore
                            </td>
                            <td>
                              02 Jul (TBC)
                            </td>
                            <td>
                              04 Jul (TBC)
                            </td>
                            <td>
                              Discharge
                            </td>
                            <td>
                              Class survey (bottom survey due), LO analysis samples
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-shorecomm' ? ' active' : ''}`} id="s-shorecomm">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-satellite-dish" style={{ color: 'var(--info)' }}></i>
                        Shore Comm Hub
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(portalHandlers.activeTabs['sc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('sc', 0)}>
                        Inbox
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['sc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('sc', 1)}>
                        Compose
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['sc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('sc', 2)}>
                        Sent Messages
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['sc'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('sc', 3)}>
                        Shore Contacts
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['sc'] ?? 0) === 0 ? ' active' : ''}`} id="sc-0">
                      <div className="section-title">
                        <i className="fa-solid fa-inbox"></i>
                        Shore Communication — Inbox
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              From
                            </th>
                            <th>
                              Subject
                            </th>
                            <th>
                              Priority
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ background: '#E8F5E9', fontWeight: '600' }}>
                            <td>
                              06 Jun 10:30
                            </td>
                            <td>
                              Supt. David Chen
                            </td>
                            <td>
                              RE: ME T/C Vibration — Shore Analysis
                            </td>
                            <td>
                              <span className="sts sts-r">
                                High
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Unread
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Open
                              </button>
                            </td>
                          </tr>
                          <tr style={{ fontWeight: '600' }}>
                            <td>
                              06 Jun 09:00
                            </td>
                            <td>
                              Purchasing — Singapore
                            </td>
                            <td>
                              PO-2026-0198 Confirmation — FO Sep Parts
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Normal
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Unread
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Open
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun 16:45
                            </td>
                            <td>
                              Technical Dept
                            </td>
                            <td>
                              Monthly PMS Compliance Report — May 2026
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Normal
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Read
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Open
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun 14:00
                            </td>
                            <td>
                              Class — DNV Maritime
                            </td>
                            <td>
                              RE: Intermediate Survey Schedule Confirmation
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Normal
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Read
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Open
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              04 Jun 11:20
                            </td>
                            <td>
                              DPA — Capt. Maria Santos
                            </td>
                            <td>
                              Monthly Safety Compliance Acknowledgement
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Normal
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Read
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Open
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['sc'] ?? 0) === 1 ? ' active' : ''}`} id="sc-1">
                      <div className="section-title">
                        <i className="fa-solid fa-pen-to-square"></i>
                        Compose Message
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            To
                            <span className="req">
                              *
                            </span>
                          </label>
                          <select>
                            <option value="">
                              Select recipient...
                            </option>
                            <option>
                              Supt. David Chen — Technical Superintendent
                            </option>
                            <option>
                              Technical Department
                            </option>
                            <option>
                              Purchasing Department
                            </option>
                            <option>
                              DPA — Capt. Maria Santos
                            </option>
                            <option>
                              Crewing Department
                            </option>
                            <option>
                              Class — DNV Maritime
                            </option>
                            <option>
                              Fleet Director
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            CC
                          </label>
                          <select>
                            <option value="">
                              None
                            </option>
                            <option>
                              Master
                            </option>
                            <option>
                              Technical Dept
                            </option>
                            <option>
                              DPA
                            </option>
                            <option>
                              Master, Technical Dept
                            </option>
                            <option>
                              Master, DPA
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Subject
                          <span className="req">
                            *
                          </span>
                        </label>
                        <input type="text" placeholder="Message subject" />
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Priority
                          </label>
                          <select>
                            <option>
                              Normal
                            </option>
                            <option>
                              High
                            </option>
                            <option>
                              Urgent
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Category
                          </label>
                          <select>
                            <option>
                              General
                            </option>
                            <option>
                              Technical
                            </option>
                            <option>
                              Procurement
                            </option>
                            <option>
                              Safety / ISM
                            </option>
                            <option>
                              Defect Report
                            </option>
                            <option>
                              Emergency
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Message
                          <span className="req">
                            *
                          </span>
                        </label>
                        <textarea rows="8" placeholder="Type your message..."></textarea>
                      </div>
                      <div className="fg">
                        <label>
                          Attachments
                        </label>
                        <input type="file" multiple />
                      </div>
                      <div className="fg-check">
                        <input type="checkbox" id="sc-link-wo" />
                        <label htmlFor="sc-link-wo">
                          Link to Work Order or Defect
                        </label>
                      </div>
                      <div className="fg">
                        <label>
                          Reference ID
                        </label>
                        <input type="text" placeholder="CDX/JOB/ or CDX/DEF/" />
                      </div>
                      <div className="compose-actions">
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-paper-plane"></i>
                          Send Message
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-floppy-disk"></i>
                          Save Draft
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['sc'] ?? 0) === 2 ? ' active' : ''}`} id="sc-2">
                      <div className="section-title">
                        <i className="fa-solid fa-paper-plane"></i>
                        Sent Messages
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              To
                            </th>
                            <th>
                              Subject
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              06 Jun 08:30
                            </td>
                            <td>
                              Supt. David Chen
                            </td>
                            <td>
                              ME T/C Vibration Update — Readings & Action Plan
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Delivered
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun 19:00
                            </td>
                            <td>
                              Purchasing
                            </td>
                            <td>
                              REQ-2026-0234 — FO Sep #2 Gasket Kit (URGENT)
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Delivered
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun 15:00
                            </td>
                            <td>
                              DPA — Capt. Santos
                            </td>
                            <td>
                              Defect Report — FO Sep #2 Bowl Gasket Leak
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Delivered
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              04 Jun 10:00
                            </td>
                            <td>
                              Technical Dept
                            </td>
                            <td>
                              Monthly Fuel Consumption Report — May 2026
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Delivered
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['sc'] ?? 0) === 3 ? ' active' : ''}`} id="sc-3">
                      <div className="section-title">
                        <i className="fa-solid fa-address-book"></i>
                        Shore Contacts
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Name
                            </th>
                            <th>
                              Role
                            </th>
                            <th>
                              Department
                            </th>
                            <th>
                              Email
                            </th>
                            <th>
                              Phone
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              David Chen
                            </td>
                            <td>
                              Technical Superintendent
                            </td>
                            <td>
                              Technical
                            </td>
                            <td>
                              d.chen@crewdex-mgmt.com
                            </td>
                            <td>
                              +65 9123 4567
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Capt. Maria Santos
                            </td>
                            <td>
                              DPA / CSO
                            </td>
                            <td>
                              HSEQ
                            </td>
                            <td>
                              m.santos@crewdex-mgmt.com
                            </td>
                            <td>
                              +65 9234 5678
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Alex Popov
                            </td>
                            <td>
                              Fleet Director
                            </td>
                            <td>
                              Management
                            </td>
                            <td>
                              a.popov@crewdex-mgmt.com
                            </td>
                            <td>
                              +65 9345 6789
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Sarah Kim
                            </td>
                            <td>
                              Purchasing Manager
                            </td>
                            <td>
                              Purchasing
                            </td>
                            <td>
                              s.kim@crewdex-mgmt.com
                            </td>
                            <td>
                              +65 9456 7890
                            </td>
                          </tr>
                          <tr>
                            <td>
                              DNV Class Surveyor
                            </td>
                            <td>
                              Class Representative
                            </td>
                            <td>
                              DNV Maritime
                            </td>
                            <td>
                              singapore.survey@dnv.com
                            </td>
                            <td>
                              +65 6508 3000
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-suptlink' ? ' active' : ''}`} id="s-suptlink">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-headset" style={{ color: 'var(--brand)' }}></i>
                        Superintendent Link
                      </h3>
                      <div className="ca">
                        <span className="sts sts-y">
                          3 Pending
                        </span>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(portalHandlers.activeTabs['sl'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('sl', 0)}>
                        Live Chat
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['sl'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('sl', 1)}>
                        Pending Approvals
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['sl'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('sl', 2)}>
                        Technical Advisories
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['sl'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('sl', 3)}>
                        Meeting Schedule
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['sl'] ?? 0) === 0 ? ' active' : ''}`} id="sl-0">
                      <div className="chat-panel chat-panel--supt">
                        <div className="chat-header">
                          <div className="chat-header-ava" aria-hidden="">
                            DC
                          </div>
                          <div className="chat-header-info">
                            <div className="chat-header-name">
                              Supt. David Chen
                            </div>
                            <div className="chat-header-sub">
                              Technical Superintendent ·
                              <span className="chat-online">
                                <i className="fa-solid fa-circle"></i>
                                Online
                              </span>
                            </div>
                          </div>
                          <div className="chat-header-actions">
                            <button type="button" className="chat-header-btn" type="button" title="Voice call">
                              <i className="fa-solid fa-phone"></i>
                            </button>
                            <button type="button" className="chat-header-btn" type="button" title="Video call">
                              <i className="fa-solid fa-video"></i>
                            </button>
                            <button type="button" className="chat-header-btn" type="button" title="View profile">
                              <i className="fa-solid fa-user"></i>
                            </button>
                          </div>
                        </div>
                        <div className="chat-thread">
                          <div className="chat-msg chat-msg--in">
                            <div className="chat-meta">
                              <span className="chat-role">
                                Supt. David Chen
                              </span>
                              · 05 Jun, 16:00
                            </div>
                            <div className="chat-bubble">
                              Acknowledged FO Sep #2 defect. Gasket kit PO approved — delivering Fujairah. Run on Sep #1 until then. If #1 trips, use DO settling as backup.
                            </div>
                          </div>
                          <div className="chat-msg chat-msg--out">
                            <div className="chat-meta">
                              Today, 08:30 ·
                              <span className="chat-role">
                                C/E Rajesh Kumar
                              </span>
                            </div>
                            <div className="chat-bubble">
                              Good morning David. Sending latest T/C vibration readings. Trend is increasing — now 4.2 mm/s (advisory at 3.5, alarm at 5.0). Projecting alarm breach ~22 Jun. Plan to inspect at Fujairah 12-14 Jun. Bearing kit REQ already submitted. Please expedite.
                            </div>
                          </div>
                          <div className="chat-msg chat-msg--in">
                            <div className="chat-meta">
                              <span className="chat-role">
                                Supt. David Chen
                              </span>
                              · Today, 10:30
                            </div>
                            <div className="chat-bubble">
                              Rajesh, I've reviewed the T/C vibration data you sent. Our condition monitoring team agrees this needs attention at Fujairah. We'll arrange the bearing kit delivery. MAN's representative in Fujairah can provide technical support if needed. Please confirm if you want their attendance.
                            </div>
                          </div>
                        </div>
                        <div className="chat-compose">
                          <button type="button" className="chat-compose-extra" type="button" title="Attach file">
                            <i className="fa-solid fa-paperclip"></i>
                          </button>
                          <input type="text" placeholder="Type message to Superintendent..." />
                          <button type="button" className="tbtn tbtn-p chat-send-btn" type="button" title="Send message">
                            <i className="fa-solid fa-paper-plane"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['sl'] ?? 0) === 1 ? ' active' : ''}`} id="sl-1">
                      <div className="section-title">
                        <i className="fa-solid fa-clock-rotate-left"></i>
                        Pending Shore Approvals
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Item
                            </th>
                            <th>
                              Type
                            </th>
                            <th>
                              Submitted
                            </th>
                            <th>
                              Value
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Approver
                            </th>
                            <th>
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ background: '#FFF8E1' }}>
                            <td>
                              REQ-2026-0231 — ME T/C Bearing Kit
                            </td>
                            <td>
                              Requisition
                            </td>
                            <td>
                              02 Jun
                            </td>
                            <td>
                              $12,800
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Pending Supt. Approval
                              </span>
                            </td>
                            <td>
                              David Chen
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Follow Up
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              CDX/DMO/2026-0003 — ME Fuel Injector OVH
                            </td>
                            <td>
                              DMO Approval
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              €8,500
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Pending Technical Review
                              </span>
                            </td>
                            <td>
                              Technical Dept
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Deviation — 6-monthly ME LO filter (defer 30d)
                            </td>
                            <td>
                              Deviation
                            </td>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              N/A
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Pending Approval
                              </span>
                            </td>
                            <td>
                              David Chen
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Follow Up
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['sl'] ?? 0) === 2 ? ' active' : ''}`} id="sl-2">
                      <div className="section-title">
                        <i className="fa-solid fa-file-circle-info"></i>
                        Technical Advisories from Shore
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              Ref
                            </th>
                            <th>
                              Subject
                            </th>
                            <th>
                              From
                            </th>
                            <th>
                              Action Required
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              TA-2026-028
                            </td>
                            <td>
                              MAN SB-2026-014: ME Fuel Pump Cam Follower Inspection
                            </td>
                            <td>
                              Technical Dept
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Review & Confirm by 15 Jun
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              TA-2026-027
                            </td>
                            <td>
                              Revised CII Target — H2 2026 Guidance
                            </td>
                            <td>
                              Fleet Director
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Acknowledged
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              25 May
                            </td>
                            <td>
                              TA-2026-026
                            </td>
                            <td>
                              DNV: New BWM sampling requirements effective Jul 2026
                            </td>
                            <td>
                              DPA
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Acknowledged
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['sl'] ?? 0) === 3 ? ' active' : ''}`} id="sl-3">
                      <div className="section-title">
                        <i className="fa-solid fa-calendar"></i>
                        Shore-Vessel Meetings
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              Time
                            </th>
                            <th>
                              Meeting
                            </th>
                            <th>
                              Attendees
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ background: '#E8F5E9' }}>
                            <td>
                              10 Jun
                            </td>
                            <td>
                              10:00 UTC
                            </td>
                            <td>
                              Pre-Fujairah Port Call Planning
                            </td>
                            <td>
                              C/E, Supt. Chen, Purchasing
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Scheduled
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              15 Jun
                            </td>
                            <td>
                              09:00 UTC
                            </td>
                            <td>
                              Monthly Technical Review
                            </td>
                            <td>
                              C/E, Master, Supt. Chen, Technical Dept
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Scheduled
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              01 Jul
                            </td>
                            <td>
                              10:00 UTC
                            </td>
                            <td>
                              Q3 DD Planning Kick-off
                            </td>
                            <td>
                              C/E, Master, Supt., Fleet Dir., DD Team
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Tentative
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-dpachannel' ? ' active' : ''}`} id="s-dpachannel">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-user-shield" style={{ color: 'var(--danger)' }}></i>
                        DPA Channel
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(portalHandlers.activeTabs['dp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('dp', 0)}>
                        DPA Messages
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['dp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('dp', 1)}>
                        ISM Compliance
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['dp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('dp', 2)}>
                        Audit Status
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['dp'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('dp', 3)}>
                        Report to DPA
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['dp'] ?? 0) === 0 ? ' active' : ''}`} id="dp-0">
                      <div className="section-title">
                        <i className="fa-solid fa-user-shield"></i>
                        DPA Channel — Capt. Maria Santos
                      </div>
                      <div className="alert-card ac-info">
                        <i className="fa-solid fa-info-circle" style={{ color: 'var(--info)' }}></i>
                        <div>
                          <strong>
                            Designated Person Ashore (DPA)
                          </strong>
                          — ISM Code §4. Confidential channel for safety concerns, non-conformity reporting, and ISM compliance matters. DPA has direct access to highest management level.
                        </div>
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              Subject
                            </th>
                            <th>
                              Type
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              04 Jun
                            </td>
                            <td>
                              Monthly Safety Compliance — Engine Dept May 2026
                            </td>
                            <td>
                              Routine Report
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Acknowledged
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              Safety Committee Meeting Minutes — Jun 2026
                            </td>
                            <td>
                              Meeting Minutes
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Acknowledged
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              22 May
                            </td>
                            <td>
                              First Aid Report — Minor Burn Incident
                            </td>
                            <td>
                              Incident Report
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Reviewed & Closed
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['dp'] ?? 0) === 1 ? ' active' : ''}`} id="dp-1">
                      <div className="section-title">
                        <i className="fa-solid fa-check-double"></i>
                        ISM Compliance Status
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              ISM Element
                            </th>
                            <th>
                              Description
                            </th>
                            <th>
                              Last Audit
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Findings
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              §1
                            </td>
                            <td>
                              General
                            </td>
                            <td>
                              Mar 2026
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              §5
                            </td>
                            <td>
                              Master's Responsibility
                            </td>
                            <td>
                              Mar 2026
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              §6
                            </td>
                            <td>
                              Resources & Personnel
                            </td>
                            <td>
                              Mar 2026
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              §7
                            </td>
                            <td>
                              Shipboard Operations
                            </td>
                            <td>
                              Mar 2026
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              §8
                            </td>
                            <td>
                              Emergency Preparedness
                            </td>
                            <td>
                              Mar 2026
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              §9
                            </td>
                            <td>
                              Non-Conformities
                            </td>
                            <td>
                              Mar 2026
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                            <td>
                              1 (obs — closed)
                            </td>
                          </tr>
                          <tr>
                            <td>
                              §10
                            </td>
                            <td>
                              Maintenance
                            </td>
                            <td>
                              Mar 2026
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              §11
                            </td>
                            <td>
                              Documentation
                            </td>
                            <td>
                              Mar 2026
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              §12
                            </td>
                            <td>
                              Verification & Review
                            </td>
                            <td>
                              Mar 2026
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['dp'] ?? 0) === 2 ? ' active' : ''}`} id="dp-2">
                      <div className="section-title">
                        <i className="fa-solid fa-clipboard-check"></i>
                        Audit Status
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Audit Type
                            </th>
                            <th>
                              Last
                            </th>
                            <th>
                              Next Due
                            </th>
                            <th>
                              Findings
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              ISM Internal Audit
                            </td>
                            <td>
                              Mar 2026
                            </td>
                            <td>
                              Sep 2026
                            </td>
                            <td>
                              1 observation (closed)
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Clear
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              ISM External (DOC)
                            </td>
                            <td>
                              Oct 2025
                            </td>
                            <td>
                              Oct 2027
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Valid
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              SIRE Inspection
                            </td>
                            <td>
                              15 May 2026
                            </td>
                            <td>
                              ~Nov 2026
                            </td>
                            <td>
                              3 observations (all closed)
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Clear
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              PSC Inspection
                            </td>
                            <td>
                              Jan 2026 (Singapore)
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              0 deficiencies
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Clear
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Flag State Inspection
                            </td>
                            <td>
                              Sep 2025
                            </td>
                            <td>
                              Sep 2027
                            </td>
                            <td>
                              0
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Valid
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['dp'] ?? 0) === 3 ? ' active' : ''}`} id="dp-3">
                      <div className="section-title">
                        <i className="fa-solid fa-file-signature"></i>
                        Report to DPA
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Report Type
                            <span className="req">
                              *
                            </span>
                          </label>
                          <select>
                            <option>
                              Routine Safety Report
                            </option>
                            <option>
                              Non-Conformity
                            </option>
                            <option>
                              Safety Concern (Confidential)
                            </option>
                            <option>
                              Incident Notification
                            </option>
                            <option>
                              Near-Miss (elevated)
                            </option>
                            <option>
                              ISM Non-Compliance
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Urgency
                          </label>
                          <select>
                            <option>
                              Normal (within 24h)
                            </option>
                            <option>
                              Priority (within 4h)
                            </option>
                            <option>
                              Emergency (immediate)
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Subject
                          <span className="req">
                            *
                          </span>
                        </label>
                        <input type="text" placeholder="Brief subject line" />
                      </div>
                      <div className="fg">
                        <label>
                          Details
                          <span className="req">
                            *
                          </span>
                        </label>
                        <textarea rows="6" placeholder="Provide full details of the safety concern, non-conformity, or report..."></textarea>
                      </div>
                      <div className="fg">
                        <label>
                          <input type="checkbox" />
                          Request confidential handling (DPA only — not shared with vessel management)
                        </label>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-lock"></i>
                        Submit to DPA
                      </button>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-circulars' ? ' active' : ''}`} id="s-circulars">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-bullhorn" style={{ color: 'var(--brand)' }}></i>
                        Company Circulars
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(portalHandlers.activeTabs['ci'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ci', 0)}>
                        Active Circulars
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['ci'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ci', 1)}>
                        Technical Bulletins
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['ci'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ci', 2)}>
                        Acknowledgement Log
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['ci'] ?? 0) === 0 ? ' active' : ''}`} id="ci-0">
                      <div className="section-title">
                        <i className="fa-solid fa-bullhorn"></i>
                        Company Circulars
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Ref
                            </th>
                            <th>
                              Date
                            </th>
                            <th>
                              Subject
                            </th>
                            <th>
                              From
                            </th>
                            <th>
                              Action
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ background: '#FFF8E1' }}>
                            <td>
                              CIR-2026-042
                            </td>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              Revised MARPOL Annex VI — Fuel Sampling Procedures
                            </td>
                            <td>
                              HSEQ Dept
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Acknowledge by 10 Jun
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                <i className="fa-solid fa-check"></i>
                                Acknowledge
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              CIR-2026-041
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              Q3 2026 Training Plan — Engine Officers
                            </td>
                            <td>
                              Crewing Dept
                            </td>
                            <td>
                              For Information
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Acknowledged
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              CIR-2026-038
                            </td>
                            <td>
                              20 May
                            </td>
                            <td>
                              Updated Emergency Procedures — ER Flooding
                            </td>
                            <td>
                              Technical Dept
                            </td>
                            <td>
                              Review & Update SMS
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Acknowledged
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              CIR-2026-035
                            </td>
                            <td>
                              10 May
                            </td>
                            <td>
                              CII Improvement Measures — Fleet Guidance
                            </td>
                            <td>
                              Fleet Director
                            </td>
                            <td>
                              For Information
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Acknowledged
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['ci'] ?? 0) === 1 ? ' active' : ''}`} id="ci-1">
                      <div className="section-title">
                        <i className="fa-solid fa-wrench"></i>
                        Technical / Service Bulletins
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Ref
                            </th>
                            <th>
                              Date
                            </th>
                            <th>
                              Equipment
                            </th>
                            <th>
                              Subject
                            </th>
                            <th>
                              Action
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ background: '#FFF8E1' }}>
                            <td>
                              MAN-SB-2026-014
                            </td>
                            <td>
                              28 May
                            </td>
                            <td>
                              ME 6S50ME-C8.5
                            </td>
                            <td>
                              Fuel Pump Cam Follower — Inspection at Next OVH
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Review by 15 Jun
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Review
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              ALF-TB-2026-008
                            </td>
                            <td>
                              15 May
                            </td>
                            <td>
                              FO Separator
                            </td>
                            <td>
                              Updated bowl gasket torque procedure
                            </td>
                            <td>
                              For Information
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Reviewed
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              DNV-CN-2026-003
                            </td>
                            <td>
                              01 May
                            </td>
                            <td>
                              BWTS
                            </td>
                            <td>
                              New UV lamp replacement criteria
                            </td>
                            <td>
                              Update PM schedule
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Completed
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['ci'] ?? 0) === 2 ? ' active' : ''}`} id="ci-2">
                      <div className="section-title">
                        <i className="fa-solid fa-clipboard-check"></i>
                        Acknowledgement Log
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Circular
                            </th>
                            <th>
                              Acknowledged By
                            </th>
                            <th>
                              Date
                            </th>
                            <th>
                              Remarks
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              CIR-2026-041
                            </td>
                            <td>
                              C/E Rajesh Kumar
                            </td>
                            <td>
                              02 Jun
                            </td>
                            <td>
                              Training plan received. 3/E & 4/E courses noted.
                            </td>
                          </tr>
                          <tr>
                            <td>
                              CIR-2026-038
                            </td>
                            <td>
                              C/E Rajesh Kumar
                            </td>
                            <td>
                              22 May
                            </td>
                            <td>
                              ER flooding procedures updated in vessel SMS copy.
                            </td>
                          </tr>
                          <tr>
                            <td>
                              CIR-2026-035
                            </td>
                            <td>
                              C/E Rajesh Kumar
                            </td>
                            <td>
                              12 May
                            </td>
                            <td>
                              CII measures reviewed. Speed optimization already implemented.
                            </td>
                          </tr>
                          <tr>
                            <td>
                              ALF-TB-2026-008
                            </td>
                            <td>
                              C/E Rajesh Kumar
                            </td>
                            <td>
                              18 May
                            </td>
                            <td>
                              Torque values updated in PMS task CDX/TSK/PM-SEP-001.
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-competency' ? ' active' : ''}`} id="s-competency">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-graduation-cap" style={{ color: 'var(--brand)' }}></i>
                        Crew Competency
                      </h3>
                      <div className="ca">
                        <span className="sts sts-y">
                          2 In Progress
                        </span>
                        <span className="sts sts-g">
                          Dept 94%
                        </span>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(portalHandlers.activeTabs['cc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('cc', 0)}>
                        Engine Dept Competency
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['cc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('cc', 1)}>
                        Certificates & CoC
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['cc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('cc', 2)}>
                        Training Records
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['cc'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('cc', 3)}>
                        Familiarization
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['cc'] ?? 0) === 0 ? ' active' : ''}`} id="cc-0">
                      <div className="comp-summary">
                        <div className="comp-stat comp-stat--ok">
                          <div className="comp-stat-val">
                            38
                          </div>
                          <div className="comp-stat-lbl">
                            Competent
                          </div>
                        </div>
                        <div className="comp-stat comp-stat--ip">
                          <div className="comp-stat-val">
                            5
                          </div>
                          <div className="comp-stat-lbl">
                            In Progress
                          </div>
                        </div>
                        <div className="comp-stat">
                          <div className="comp-stat-val">
                            29
                          </div>
                          <div className="comp-stat-lbl">
                            Not Applicable
                          </div>
                        </div>
                        <div className="comp-stat comp-stat--ok">
                          <div className="comp-stat-val">
                            94%
                          </div>
                          <div className="comp-stat-lbl">
                            Dept Coverage
                          </div>
                        </div>
                      </div>
                      <div className="section-title">
                        <i className="fa-solid fa-table-cells"></i>
                        Engine Department — Competency Matrix
                      </div>
                      <p className="comp-hint">
                        <i className="fa-solid fa-hand-pointer"></i>
                        Click any cell to view competency details for that crew member.
                      </p>
                      <div className="comp-matrix-wrap">
                        <table className="comp-matrix">
                          <thead>
                            <tr>
                              <th>
                                Competency
                              </th>
                              <th className="col-ce">
                                C/E
                                <span className="col-you">
                                  You
                                </span>
                              </th>
                              <th>
                                2/E
                              </th>
                              <th>
                                3/E
                              </th>
                              <th>
                                4/E
                              </th>
                              <th>
                                ETO
                              </th>
                              <th>
                                Oiler×2
                              </th>
                              <th>
                                Wiper
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>
                                ME Operation & Maintenance
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="ME Operation & Maintenance" data-rank="C/E" data-status="Competent" data-note="Verified during last superintendent visit. Authorized for all ME maintenance up to major overhaul planning.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="ME Operation & Maintenance" data-rank="2/E" data-status="Competent" data-note="Signed off by C/E on 20 May 2026.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="ME Operation & Maintenance" data-rank="3/E" data-status="Competent" data-note="Routine ME rounds and scavenge inspections authorized.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ip" type="button" data-competency="ME Operation & Maintenance" data-rank="4/E" data-status="In Progress" data-note="4/E completing ME familiarization module — target sign-off 15 Jun 2026.">
                                  <i className="fa-solid fa-hourglass-half"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="ME Operation & Maintenance" data-rank="ETO" data-status="Not Applicable" data-note="Outside ETO scope for this vessel.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="ME Operation & Maintenance" data-rank="Oiler" data-status="Not Applicable" data-note="Not required for oiler rank.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="ME Operation & Maintenance" data-rank="Wiper" data-status="Not Applicable" data-note="Not required for wiper rank.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                AE Operation & Maintenance
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="AE Operation & Maintenance" data-rank="C/E" data-status="Competent" data-note="Full authorization for AE plant operation and maintenance.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="AE Operation & Maintenance" data-rank="2/E" data-status="Competent" data-note="Leads AE maintenance and standby changeovers.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="AE Operation & Maintenance" data-rank="3/E" data-status="Competent" data-note="Authorized for AE #2 and #3 routine maintenance.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="AE Operation & Maintenance" data-rank="4/E" data-status="Competent" data-note="Fuel filter changes and daily checks signed off.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="AE Operation & Maintenance" data-rank="ETO" data-status="Not Applicable" data-note="Electrical scope only — not AE mechanical.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ip" type="button" data-competency="AE Operation & Maintenance" data-rank="Oiler" data-status="In Progress" data-note="Motorman training on AE lube oil system — 1 of 2 completed.">
                                  <i className="fa-solid fa-hourglass-half"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="AE Operation & Maintenance" data-rank="Wiper" data-status="Not Applicable" data-note="Not required for wiper rank.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Electrical Systems (HV/LV)
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="Electrical Systems (HV/LV)" data-rank="C/E" data-status="Competent" data-note="HV authorization per company SMS.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="Electrical Systems (HV/LV)" data-rank="2/E" data-status="Competent" data-note="LV systems and emergency switchboard competent.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ip" type="button" data-competency="Electrical Systems (HV/LV)" data-rank="3/E" data-status="In Progress" data-note="HV safety course booked for Singapore — ETA completion 02 Jul.">
                                  <i className="fa-solid fa-hourglass-half"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="Electrical Systems (HV/LV)" data-rank="4/E" data-status="Not Applicable" data-note="Not in 4/E competency scope.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="Electrical Systems (HV/LV)" data-rank="ETO" data-status="Competent" data-note="Primary responsible — all HV/LV systems.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="Electrical Systems (HV/LV)" data-rank="Oiler" data-status="Not Applicable" data-note="Not required for oiler rank.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="Electrical Systems (HV/LV)" data-rank="Wiper" data-status="Not Applicable" data-note="Not required for wiper rank.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                BWTS Operation
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="BWTS Operation" data-rank="C/E" data-status="Competent" data-note="Alfa Laval PureBallast 3 — full operation and troubleshooting.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="BWTS Operation" data-rank="2/E" data-status="Competent" data-note="Authorized for BWTS operation during ballast ops.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="BWTS Operation" data-rank="3/E" data-status="Competent" data-note="Completed Alfa Laval Academy training Oct 2025.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="BWTS Operation" data-rank="4/E" data-status="Competent" data-note="Routine operation under supervision — signed off.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="BWTS Operation" data-rank="ETO" data-status="Competent" data-note="Electrical/control panel competent.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="BWTS Operation" data-rank="Oiler" data-status="Not Applicable" data-note="Not required for oiler rank.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="BWTS Operation" data-rank="Wiper" data-status="Not Applicable" data-note="Not required for wiper rank.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Enclosed Space Entry (team lead)
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="Enclosed Space Entry (team lead)" data-rank="C/E" data-status="Competent" data-note="Team leader and entry supervisor authorized.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="Enclosed Space Entry (team lead)" data-rank="2/E" data-status="Competent" data-note="Alternate team leader.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="Enclosed Space Entry (team lead)" data-rank="3/E" data-status="Competent" data-note="Entrant and standby competent.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ip" type="button" data-competency="Enclosed Space Entry (team lead)" data-rank="4/E" data-status="In Progress" data-note="Entrant training complete — team lead assessment pending.">
                                  <i className="fa-solid fa-hourglass-half"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="Enclosed Space Entry (team lead)" data-rank="ETO" data-status="Not Applicable" data-note="Not in ETO scope.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="Enclosed Space Entry (team lead)" data-rank="Oiler" data-status="Not Applicable" data-note="Entrant only — not team lead.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="Enclosed Space Entry (team lead)" data-rank="Wiper" data-status="Not Applicable" data-note="Not required for wiper rank.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                PTW — Hot Work Authorization
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="PTW — Hot Work Authorization" data-rank="C/E" data-status="Competent" data-note="Authorized issuer for engine room hot work permits.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="PTW — Hot Work Authorization" data-rank="2/E" data-status="Competent" data-note="Deputy issuer when C/E unavailable.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="PTW — Hot Work Authorization" data-rank="3/E" data-status="Competent" data-note="Hot work competent — cannot issue PTW.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ip" type="button" data-competency="PTW — Hot Work Authorization" data-rank="4/E" data-status="In Progress" data-note="PTW familiarization in progress — 2 of 4 modules done.">
                                  <i className="fa-solid fa-hourglass-half"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="PTW — Hot Work Authorization" data-rank="ETO" data-status="Not Applicable" data-note="Electrical LOTO only — not hot work issuer.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="PTW — Hot Work Authorization" data-rank="Oiler" data-status="Not Applicable" data-note="Not authorized.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="PTW — Hot Work Authorization" data-rank="Wiper" data-status="Not Applicable" data-note="Not authorized.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Scrubber / EGCS Operation
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="Scrubber / EGCS Operation" data-rank="C/E" data-status="Competent" data-note="Open-loop and closed-loop modes competent.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="Scrubber / EGCS Operation" data-rank="2/E" data-status="Competent" data-note="Daily operation and alarm response.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ip" type="button" data-competency="Scrubber / EGCS Operation" data-rank="3/E" data-status="In Progress" data-note="Maker training scheduled at Fujairah port call.">
                                  <i className="fa-solid fa-hourglass-half"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="Scrubber / EGCS Operation" data-rank="4/E" data-status="Not Applicable" data-note="Not yet in 4/E scope.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--ok" type="button" data-competency="Scrubber / EGCS Operation" data-rank="ETO" data-status="Competent" data-note="Control system and instrumentation.">
                                  <i className="fa-solid fa-check"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="Scrubber / EGCS Operation" data-rank="Oiler" data-status="Not Applicable" data-note="Not required.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                              <td>
                                <button type="button" className="comp-cell comp-cell--na" type="button" data-competency="Scrubber / EGCS Operation" data-rank="Wiper" data-status="Not Applicable" data-note="Not required.">
                                  <i className="fa-solid fa-minus"></i>
                                </button>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="comp-detail-panel" id="comp-detail-panel" hidden>
                        <div className="comp-detail-hdr">
                          <i className="fa-solid fa-circle-info"></i>
                          <span id="comp-detail-title">
                            Select a cell
                          </span>
                        </div>
                        <p className="comp-detail-body" id="comp-detail-body">
                          Click any competency cell above to view status and notes for that crew member.
                        </p>
                      </div>
                      <div className="comp-legend">
                        <span>
                          <span className="comp-cell comp-cell--ok">
                            <i className="fa-solid fa-check"></i>
                          </span>
                          Competent
                        </span>
                        <span>
                          <span className="comp-cell comp-cell--ip">
                            <i className="fa-solid fa-hourglass-half"></i>
                          </span>
                          In Progress
                        </span>
                        <span>
                          <span className="comp-cell comp-cell--na">
                            <i className="fa-solid fa-minus"></i>
                          </span>
                          Not Applicable
                        </span>
                      </div>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['cc'] ?? 0) === 1 ? ' active' : ''}`} id="cc-1">
                      <div className="section-title">
                        <i className="fa-solid fa-id-card"></i>
                        Certificates — Engine Department
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Name
                            </th>
                            <th>
                              Rank
                            </th>
                            <th>
                              CoC
                            </th>
                            <th>
                              CoC Expiry
                            </th>
                            <th>
                              STCW
                            </th>
                            <th>
                              Medical
                            </th>
                            <th>
                              Flag Endorsement
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              Rajesh Kumar
                            </td>
                            <td>
                              C/E
                            </td>
                            <td>
                              India — MEO Cl.I
                            </td>
                            <td>
                              15 Mar 2028
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Valid
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Aug 2027
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Panama
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                All Valid
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Chen Wei
                            </td>
                            <td>
                              2/E
                            </td>
                            <td>
                              China — MEO Cl.II
                            </td>
                            <td>
                              20 Sep 2027
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Valid
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Jan 2028
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Panama
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                All Valid
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Arjun Patel
                            </td>
                            <td>
                              3/E
                            </td>
                            <td>
                              India — MEO Cl.IV
                            </td>
                            <td>
                              10 Nov 2027
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Valid
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                May 2027
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Panama
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                All Valid
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Yuki Tanaka
                            </td>
                            <td>
                              4/E
                            </td>
                            <td>
                              Japan — MEO Cl.IV
                            </td>
                            <td>
                              05 Feb 2028
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Valid
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Dec 2027
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Panama
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                All Valid
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Mikhail Petrov
                            </td>
                            <td>
                              ETO
                            </td>
                            <td>
                              Russia — ETO
                            </td>
                            <td>
                              18 Jul 2027
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Valid
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Mar 2027
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Panama
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                All Valid
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['cc'] ?? 0) === 2 ? ' active' : ''}`} id="cc-2">
                      <div className="section-title">
                        <i className="fa-solid fa-book-open"></i>
                        Training Records
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Crew
                            </th>
                            <th>
                              Training
                            </th>
                            <th>
                              Date
                            </th>
                            <th>
                              Provider
                            </th>
                            <th>
                              Cert Valid Until
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              C/E Kumar
                            </td>
                            <td>
                              MAN ME-C Engine Management Course
                            </td>
                            <td>
                              Jan 2024
                            </td>
                            <td>
                              MAN PrimeServ
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                          <tr>
                            <td>
                              C/E Kumar
                            </td>
                            <td>
                              ECDIS Type-Specific (Furuno)
                            </td>
                            <td>
                              Mar 2023
                            </td>
                            <td>
                              Furuno Manila
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                          <tr>
                            <td>
                              2/E Chen
                            </td>
                            <td>
                              High Voltage Safety
                            </td>
                            <td>
                              Aug 2025
                            </td>
                            <td>
                              SMTC Singapore
                            </td>
                            <td>
                              Aug 2030
                            </td>
                          </tr>
                          <tr>
                            <td>
                              3/E Patel
                            </td>
                            <td>
                              BWTS Operation (Alfa Laval PureBallast 3)
                            </td>
                            <td>
                              Oct 2025
                            </td>
                            <td>
                              Alfa Laval Academy
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                          <tr>
                            <td>
                              ETO Petrov
                            </td>
                            <td>
                              Ship Automation & Control Systems
                            </td>
                            <td>
                              Feb 2026
                            </td>
                            <td>
                              Kongsberg Maritime
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['cc'] ?? 0) === 3 ? ' active' : ''}`} id="cc-3">
                      <div className="section-title">
                        <i className="fa-solid fa-clipboard-list"></i>
                        Familiarization Checklist
                      </div>
                      <p style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '14px' }}>
                        Engine department familiarization for newly joined crew per ISM Code §6.3.
                      </p>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            Crew Member
                          </label>
                          <select>
                            <option>
                              Select joining crew...
                            </option>
                            <option>
                              4/E — Yuki Tanaka (joined 15 May 2026)
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Date Joined
                          </label>
                          <input type="date" value="2026-05-15" />
                        </div>
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Item
                            </th>
                            <th>
                              Topic
                            </th>
                            <th>
                              Completed
                            </th>
                            <th>
                              Signed By
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              1
                            </td>
                            <td>
                              Engine room layout & emergency exits
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              C/E
                            </td>
                          </tr>
                          <tr>
                            <td>
                              2
                            </td>
                            <td>
                              Main engine operating procedures
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              2/E
                            </td>
                          </tr>
                          <tr>
                            <td>
                              3
                            </td>
                            <td>
                              AE start/stop procedures
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              2/E
                            </td>
                          </tr>
                          <tr>
                            <td>
                              4
                            </td>
                            <td>
                              Emergency procedures (fire, flooding, blackout)
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              C/E
                            </td>
                          </tr>
                          <tr>
                            <td>
                              5
                            </td>
                            <td>
                              PTW / LOTO procedures
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              C/E
                            </td>
                          </tr>
                          <tr>
                            <td>
                              6
                            </td>
                            <td>
                              MARPOL equipment (OWS, incinerator, STP)
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              3/E
                            </td>
                          </tr>
                          <tr>
                            <td>
                              7
                            </td>
                            <td>
                              DexCentral PMS system navigation
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              2/E
                            </td>
                          </tr>
                          <tr>
                            <td>
                              8
                            </td>
                            <td>
                              Safety equipment locations
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              C/E
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <div style={{ marginTop: '12px' }}>
                        <span className="sts sts-g">
                          Familiarization Complete
                        </span>
                        — All items signed off
                      </div>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-kpi' ? ' active' : ''}`} id="s-kpi">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-chart-column" style={{ color: 'var(--brand)' }}></i>
                        KPI Dashboard
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(portalHandlers.activeTabs['kp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('kp', 0)}>
                        Vessel PMS KPIs
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['kp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('kp', 1)}>
                        Safety KPIs
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['kp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('kp', 2)}>
                        Environmental KPIs
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['kp'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('kp', 3)}>
                        Shore Reporting
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['kp'] ?? 0) === 0 ? ' active' : ''}`} id="kp-0">
                      <div className="section-title">
                        <i className="fa-solid fa-chart-column"></i>
                        PMS Performance KPIs — June 2026
                      </div>
                      <div className="kpi-grid">
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            PMS Compliance
                          </div>
                          <div className="kpi-val" style={{ color: 'var(--ok)' }}>
                            94.2%
                          </div>
                          <div className="kpi-sub">
                            Target: >90% · Tasks done on time
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Overdue Tasks
                          </div>
                          <div className="kpi-val">
                            4
                          </div>
                          <div className="kpi-sub">
                            2 critical (escalated) · 2 medium
                          </div>
                        </div>
                        <div className="kpi kpi-warn">
                          <div className="kpi-label">
                            Active Defects
                          </div>
                          <div className="kpi-val">
                            5
                          </div>
                          <div className="kpi-sub">
                            0 P1 · 1 P2 · 2 P3 · 2 P4
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            WO Completion Rate
                          </div>
                          <div className="kpi-val">
                            91.8%
                          </div>
                          <div className="kpi-sub">
                            Target: >85% · YTD average
                          </div>
                        </div>
                      </div>
                      <div className="kpi-grid">
                        <div className="kpi">
                          <div className="kpi-label">
                            DMO Pool Value
                          </div>
                          <div className="kpi-val">
                            €94K
                          </div>
                          <div className="kpi-sub">
                            7 items deferred to DD 2027
                          </div>
                        </div>
                        <div className="kpi">
                          <div className="kpi-label">
                            DWO Pool Value
                          </div>
                          <div className="kpi-val">
                            €346K
                          </div>
                          <div className="kpi-sub">
                            8 items (class, mods, defect)
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            DD Budget
                          </div>
                          <div className="kpi-val">
                            €440K
                          </div>
                          <div className="kpi-sub">
                            Approved · Phase 2 (Scope Build)
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Cert Compliance
                          </div>
                          <div className="kpi-val">
                            100%
                          </div>
                          <div className="kpi-sub">
                            All certificates valid
                          </div>
                        </div>
                      </div>
                      <div className="sub-title">
                        Monthly Trend
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Month
                            </th>
                            <th>
                              PMS %
                            </th>
                            <th>
                              Overdue
                            </th>
                            <th>
                              Defects
                            </th>
                            <th>
                              WO Completion
                            </th>
                            <th>
                              NC Reports
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              Jun (MTD)
                            </td>
                            <td>
                              94.2%
                            </td>
                            <td>
                              4
                            </td>
                            <td>
                              5
                            </td>
                            <td>
                              91.8%
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              May
                            </td>
                            <td>
                              96.1%
                            </td>
                            <td>
                              2
                            </td>
                            <td>
                              4
                            </td>
                            <td>
                              93.4%
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Apr
                            </td>
                            <td>
                              95.8%
                            </td>
                            <td>
                              3
                            </td>
                            <td>
                              3
                            </td>
                            <td>
                              92.7%
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Mar
                            </td>
                            <td>
                              94.5%
                            </td>
                            <td>
                              4
                            </td>
                            <td>
                              4
                            </td>
                            <td>
                              91.2%
                            </td>
                            <td>
                              1 (obs)
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Feb
                            </td>
                            <td>
                              95.2%
                            </td>
                            <td>
                              2
                            </td>
                            <td>
                              3
                            </td>
                            <td>
                              93.0%
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Jan
                            </td>
                            <td>
                              93.8%
                            </td>
                            <td>
                              5
                            </td>
                            <td>
                              5
                            </td>
                            <td>
                              90.5%
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['kp'] ?? 0) === 1 ? ' active' : ''}`} id="kp-1">
                      <div className="section-title">
                        <i className="fa-solid fa-hard-hat"></i>
                        Safety KPIs
                      </div>
                      <div className="kpi-grid">
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Days Without LTI
                          </div>
                          <div className="kpi-val" style={{ color: 'var(--ok)' }}>
                            847
                          </div>
                          <div className="kpi-sub">
                            Target: Zero LTI
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            LTIF
                          </div>
                          <div className="kpi-val">
                            0.00
                          </div>
                          <div className="kpi-sub">
                            Per million man-hours
                          </div>
                        </div>
                        <div className="kpi kpi-info">
                          <div className="kpi-label">
                            Near-Misses (YTD)
                          </div>
                          <div className="kpi-val">
                            14
                          </div>
                          <div className="kpi-sub">
                            All investigated & closed
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            PTW Compliance
                          </div>
                          <div className="kpi-val">
                            100%
                          </div>
                          <div className="kpi-sub">
                            All work covered by valid permits
                          </div>
                        </div>
                      </div>
                      <div className="kpi-grid">
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Drills Completed
                          </div>
                          <div className="kpi-val">
                            24/24
                          </div>
                          <div className="kpi-sub">
                            YTD (fire, abandon, MOB, etc.)
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Rest Hour Compliance
                          </div>
                          <div className="kpi-val">
                            97.2%
                          </div>
                          <div className="kpi-sub">
                            MLC / STCW conformity
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Safety Observations
                          </div>
                          <div className="kpi-val">
                            32
                          </div>
                          <div className="kpi-sub">
                            Positive observations YTD
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            SIRE Score
                          </div>
                          <div className="kpi-val">
                            92%
                          </div>
                          <div className="kpi-sub">
                            Last inspection 15 May
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['kp'] ?? 0) === 2 ? ' active' : ''}`} id="kp-2">
                      <div className="section-title">
                        <i className="fa-solid fa-leaf"></i>
                        Environmental KPIs
                      </div>
                      <div className="kpi-grid">
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            CII Rating
                          </div>
                          <div className="kpi-val" style={{ color: 'var(--ok)' }}>
                            B
                          </div>
                          <div className="kpi-sub">
                            YTD: 5.42 gCO₂/t·nm (target ≤5.80)
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            MARPOL Compliance
                          </div>
                          <div className="kpi-val">
                            100%
                          </div>
                          <div className="kpi-sub">
                            All annexes compliant
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            OWS 15ppm
                          </div>
                          <div className="kpi-val">
                            0 alarms
                          </div>
                          <div className="kpi-sub">
                            No exceedances YTD
                          </div>
                        </div>
                        <div className="kpi kpi-ok">
                          <div className="kpi-label">
                            Spills
                          </div>
                          <div className="kpi-val">
                            0
                          </div>
                          <div className="kpi-sub">
                            Zero spills YTD
                          </div>
                        </div>
                      </div>
                      <div className="sub-title">
                        Fuel & Emissions YTD
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Metric
                            </th>
                            <th>
                              YTD Total
                            </th>
                            <th>
                              Monthly Avg
                            </th>
                            <th>
                              Target
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              Total Fuel (MT)
                            </td>
                            <td>
                              4,230
                            </td>
                            <td>
                              846
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                          <tr>
                            <td>
                              CO₂ Emissions (MT)
                            </td>
                            <td>
                              13,298
                            </td>
                            <td>
                              2,660
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              —
                            </td>
                          </tr>
                          <tr>
                            <td>
                              SOx Emissions (MT)
                            </td>
                            <td>
                              21.2
                            </td>
                            <td>
                              4.2
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Compliant
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Garbage Landed (m³)
                            </td>
                            <td>
                              18.4
                            </td>
                            <td>
                              3.7
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Records OK
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Ballast Water Treated (m³)
                            </td>
                            <td>
                              42,000
                            </td>
                            <td>
                              8,400
                            </td>
                            <td>
                              —
                            </td>
                            <td>
                              <span className="sts sts-g">
                                D-2 Compliant
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['kp'] ?? 0) === 3 ? ' active' : ''}`} id="kp-3">
                      <div className="section-title">
                        <i className="fa-solid fa-upload"></i>
                        Shore Reporting — Auto-Generated
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Report
                            </th>
                            <th>
                              Frequency
                            </th>
                            <th>
                              Last Sent
                            </th>
                            <th>
                              Next Due
                            </th>
                            <th>
                              Recipient
                            </th>
                            <th>
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              PMS Compliance Report
                            </td>
                            <td>
                              Monthly
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              01 Jul
                            </td>
                            <td>
                              Supt. + Technical Dept
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Preview
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Safety Performance Report
                            </td>
                            <td>
                              Monthly
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              01 Jul
                            </td>
                            <td>
                              DPA + HSEQ
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Preview
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Fuel / CII Report
                            </td>
                            <td>
                              Monthly
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              01 Jul
                            </td>
                            <td>
                              Fleet Director
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Preview
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Defect Status Report
                            </td>
                            <td>
                              Bi-Weekly
                            </td>
                            <td>
                              03 Jun
                            </td>
                            <td>
                              17 Jun
                            </td>
                            <td>
                              Supt.
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Preview
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              DD Scope Update
                            </td>
                            <td>
                              Monthly
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              01 Jul
                            </td>
                            <td>
                              DD Project Team
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Preview
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-aiassist' ? ' active' : ''}`} id="s-aiassist">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-wand-magic-sparkles" style={{ color: 'var(--brand)' }}></i>
                        DexCopilot Assistant
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(portalHandlers.activeTabs['as'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('as', 0)}>
                        DexCopilot Chat
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['as'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('as', 1)}>
                        Quick Queries
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['as'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('as', 2)}>
                        Knowledge Base
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['as'] ?? 0) === 0 ? ' active' : ''}`} id="as-0">
                      <div className="section-title">
                        <i className="fa-solid fa-message-bot"></i>
                        DexCopilot — AI Engineering Assistant
                      </div>
                      <div className="chat-panel">
                        <div className="chat-thread">
                          <div className="chat-msg chat-msg--in">
                            <div className="chat-meta">
                              <span className="chat-role">
                                DexCopilot
                              </span>
                              · Today, 06:00
                            </div>
                            <div className="chat-bubble">
                              Good morning Chief. I've analyzed overnight data: ME T/C vibration stable at 4.2 mm/s, all other parameters normal. FO Sep #1 running smoothly. 3 work orders due today (CDX/JOB/202606-0089, -0090, -0091). Would you like me to brief you on today's priorities?
                            </div>
                          </div>
                          <div className="chat-msg chat-msg--out">
                            <div className="chat-meta">
                              Today, 06:05 ·
                              <span className="chat-role">
                                C/E Rajesh Kumar
                              </span>
                            </div>
                            <div className="chat-bubble">
                              Yes, brief me. Also, what's the latest on the T/C bearing kit delivery?
                            </div>
                          </div>
                          <div className="chat-msg chat-msg--in">
                            <div className="chat-meta">
                              <span className="chat-role">
                                DexCopilot
                              </span>
                              · Today, 06:05
                            </div>
                            <div className="chat-bubble">
                              <strong>
                                Today's Priorities:
                              </strong>
                              <br />
                              1. CDX/JOB/202606-0089: ME scavenge space inspection (3/E, 2h) — due today
                              <br />
                              2. CDX/JOB/202606-0090: AE #3 fuel filter change (4/E, 1h) — due today
                              <br />
                              3. CDX/JOB/202606-0091: OWS monthly calibration (3/E, 1h) — due today
                              <br />
                              4. FO Sep #2 welding repair continues (PTW-087 active)
                              <br />
                              <br />
                              <strong>
                                T/C Bearing Kit:
                              </strong>
                              REQ-2026-0231 ($12,800) — status: quoted, pending Supt. approval. I've flagged it as urgent with shore. ETA if approved today: delivery Fujairah 11-12 Jun. Recommend following up with Supt. Chen.
                            </div>
                          </div>
                        </div>
                        <div className="chat-compose">
                          <input type="text" placeholder="Ask DexCopilot anything about your vessel..." />
                          <button type="button" className="tbtn tbtn-p" title="Send message">
                            <i className="fa-solid fa-paper-plane"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['as'] ?? 0) === 1 ? ' active' : ''}`} id="as-1">
                      <div className="section-title">
                        <i className="fa-solid fa-bolt"></i>
                        Quick Queries
                      </div>
                      <div className="dex-query-grid">
                        <button type="button" className="tbtn tbtn-s dex-query-btn" type="button" data-query="overdue">
                          <i className="fa-solid fa-list-check"></i>
                          What's overdue?
                        </button>
                        <button type="button" className="tbtn tbtn-s dex-query-btn" type="button" data-query="defects">
                          <i className="fa-solid fa-wrench"></i>
                          Show active defects
                        </button>
                        <button type="button" className="tbtn tbtn-s dex-query-btn" type="button" data-query="pmsTrend">
                          <i className="fa-solid fa-chart-line"></i>
                          PMS compliance trend
                        </button>
                        <button type="button" className="tbtn tbtn-s dex-query-btn" type="button" data-query="dueWeek">
                          <i className="fa-solid fa-calendar"></i>
                          What's due this week?
                        </button>
                        <button type="button" className="tbtn tbtn-s dex-query-btn" type="button" data-query="vesselStatus">
                          <i className="fa-solid fa-ship"></i>
                          Vessel status summary
                        </button>
                        <button type="button" className="tbtn tbtn-s dex-query-btn" type="button" data-query="fuelRob">
                          <i className="fa-solid fa-gas-pump"></i>
                          Fuel ROB & range
                        </button>
                        <button type="button" className="tbtn tbtn-s dex-query-btn" type="button" data-query="runningHours">
                          <i className="fa-solid fa-clock"></i>
                          Running hours summary
                        </button>
                        <button type="button" className="tbtn tbtn-s dex-query-btn" type="button" data-query="spares">
                          <i className="fa-solid fa-tools"></i>
                          Spare parts status
                        </button>
                        <button type="button" className="tbtn tbtn-s dex-query-btn" type="button" data-query="nextPort">
                          <i className="fa-solid fa-anchor"></i>
                          Next port activities
                        </button>
                        <button type="button" className="tbtn tbtn-s dex-query-btn" type="button" data-query="safety">
                          <i className="fa-solid fa-triangle-exclamation"></i>
                          Safety alerts
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['as'] ?? 0) === 2 ? ' active' : ''}`} id="as-2">
                      <div className="section-title">
                        <i className="fa-solid fa-book"></i>
                        Knowledge Base
                      </div>
                      <div className="fg">
                        <label>
                          Search Knowledge Base
                        </label>
                        <input type="text" placeholder="Search manuals, procedures, technical references..." />
                      </div>
                      <div className="sub-title" style={{ marginTop: '16px' }}>
                        Recently Accessed
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Document
                            </th>
                            <th>
                              Category
                            </th>
                            <th>
                              Last Accessed
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              MAN B&W 6S50ME-C8.5 — Operating Manual
                            </td>
                            <td>
                              ME Documentation
                            </td>
                            <td>
                              05 Jun
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Alfa Laval Separator — Maintenance Guide
                            </td>
                            <td>
                              Equipment Manual
                            </td>
                            <td>
                              05 Jun
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Company SMS — Emergency Procedures
                            </td>
                            <td>
                              SMS
                            </td>
                            <td>
                              03 Jun
                            </td>
                          </tr>
                          <tr>
                            <td>
                              MARPOL Annex I — Operational Guidance
                            </td>
                            <td>
                              Regulatory
                            </td>
                            <td>
                              03 Jun
                            </td>
                          </tr>
                          <tr>
                            <td>
                              PTW Procedure — CDX-P-PTW-001
                            </td>
                            <td>
                              Procedures
                            </td>
                            <td>
                              06 Jun
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-settings' ? ' active' : ''}`} id="s-settings">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-gear" style={{ color: 'var(--muted)' }}></i>
                        Settings
                      </h3>
                    </div>
                    <div style={{ padding: '20px' }}>
                      <div className="section-title">
                        <i className="fa-solid fa-bell"></i>
                        Notification Preferences
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Notification Type
                            </th>
                            <th>
                              In-App
                            </th>
                            <th>
                              Email
                            </th>
                            <th>
                              SMS
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              Critical Alarms (safety, trip)
                            </td>
                            <td>
                              <input type="checkbox" checked disabled />
                            </td>
                            <td>
                              <input type="checkbox" checked disabled />
                            </td>
                            <td>
                              <input type="checkbox" checked disabled />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              PM Task Due Reminders
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Overdue Task Alerts
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Defect Status Changes
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              <input type="checkbox" />
                            </td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Shore Approval Notifications
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Requisition Updates
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              <input type="checkbox" />
                            </td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              DexCopilot Recommendations
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              <input type="checkbox" />
                            </td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Company Circulars
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              <input type="checkbox" defaultChecked />
                            </td>
                            <td>
                              <input type="checkbox" />
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <button type="button" className="tbtn tbtn-p" style={{ marginTop: '12px' }}>
                        <i className="fa-solid fa-save"></i>
                        Save Preferences
                      </button>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-myprofile' ? ' active' : ''}`} id="s-myprofile">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-user" style={{ color: 'var(--brand)' }}></i>
                        My Profile
                      </h3>
                    </div>
                    <div className="portal-profile-shell">
                      <div className="portal-profile-side">
                        <div className="portal-profile-ava">
                          RK
                        </div>
                        <h4>
                          Rajesh Kumar
                        </h4>
                        <div className="portal-profile-rank">
                          Chief Engineer
                        </div>
                        <span className="b gn">
                          Active — On Board
                        </span>
                      </div>
                      <div className="portal-profile-main">
                        <div className="tabs">
                          <button type="button" className={`tb${(portalHandlers.activeTabs['myp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('myp', 0)}>
                            Personal
                          </button>
                          <button type="button" className={`tb${(portalHandlers.activeTabs['myp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('myp', 1)}>
                            Certificates
                          </button>
                          <button type="button" className={`tb${(portalHandlers.activeTabs['myp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('myp', 2)}>
                            Contract
                          </button>
                        </div>
                        <div className={`tp${(portalHandlers.activeTabs['myp'] ?? 0) === 0 ? ' active' : ''}`} id="myp-0">
                          <div className="form-row">
                            <div className="fi">
                              <label>
                                Full Name
                              </label>
                              <input type="text" value="Rajesh Kumar" readOnly />
                            </div>
                            <div className="fi">
                              <label>
                                Rank
                              </label>
                              <input type="text" value="Chief Engineer" readOnly />
                            </div>
                            <div className="fi">
                              <label>
                                Nationality
                              </label>
                              <input type="text" value="Indian" readOnly />
                            </div>
                            <div className="fi">
                              <label>
                                Email
                              </label>
                              <input type="email" value="r.kumar@crewdex.com" readOnly />
                            </div>
                          </div>
                          <div className="form-row">
                            <div className="fi">
                              <label>
                                CDC Number
                              </label>
                              <input type="text" value="IND-88341" readOnly />
                            </div>
                            <div className="fi">
                              <label>
                                Passport No.
                              </label>
                              <input type="text" value="P9876543" readOnly />
                            </div>
                            <div className="fi">
                              <label>
                                Seaman Book
                              </label>
                              <input type="text" value="SB-IN-2018-8834" readOnly />
                            </div>
                            <div className="fi">
                              <label>
                                RBAC Role
                              </label>
                              <input type="text" value="Chief Engineer" readOnly />
                            </div>
                          </div>
                        </div>
                        <div className={`tp${(portalHandlers.activeTabs['myp'] ?? 0) === 1 ? ' active' : ''}`} id="myp-1">
                          <table className="tbl">
                            <tr>
                              <th>
                                Certificate
                              </th>
                              <th>
                                Number
                              </th>
                              <th>
                                Issued
                              </th>
                              <th>
                                Expiry
                              </th>
                              <th>
                                Status
                              </th>
                            </tr>
                            <tr>
                              <td>
                                CoC — MEO Class I
                              </td>
                              <td>
                                IND-MEO-8834
                              </td>
                              <td>
                                Mar 2018
                              </td>
                              <td>
                                Mar 2028
                              </td>
                              <td>
                                <span className="sts sts-g">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                High Voltage Training
                              </td>
                              <td>
                                HV-2024-112
                              </td>
                              <td>
                                Jan 2024
                              </td>
                              <td>
                                Jan 2029
                              </td>
                              <td>
                                <span className="sts sts-g">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Medical Certificate
                              </td>
                              <td>
                                MED-2026-087
                              </td>
                              <td>
                                Aug 2026
                              </td>
                              <td>
                                Aug 2027
                              </td>
                              <td>
                                <span className="sts sts-g">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Flag Endorsement (Panama)
                              </td>
                              <td>
                                PAN-FE-2241
                              </td>
                              <td>
                                Mar 2026
                              </td>
                              <td>
                                Mar 2027
                              </td>
                              <td>
                                <span className="sts sts-g">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Engine Room Resource Management
                              </td>
                              <td>
                                ERRM-5540
                              </td>
                              <td>
                                Jun 2023
                              </td>
                              <td>
                                —
                              </td>
                              <td>
                                <span className="sts sts-g">
                                  Valid
                                </span>
                              </td>
                            </tr>
                          </table>
                        </div>
                        <div className={`tp${(portalHandlers.activeTabs['myp'] ?? 0) === 2 ? ' active' : ''}`} id="myp-2">
                          <table className="tbl">
                            <tr>
                              <td>
                                <strong>
                                  Vessel
                                </strong>
                              </td>
                              <td>
                                MV CrewDex Horizon
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <strong>
                                  IMO
                                </strong>
                              </td>
                              <td>
                                9887654
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <strong>
                                  Flag
                                </strong>
                              </td>
                              <td>
                                Panama
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <strong>
                                  Joined Vessel
                                </strong>
                              </td>
                              <td>
                                01 Mar 2026
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <strong>
                                  Contract End
                                </strong>
                              </td>
                              <td>
                                28 Aug 2026
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <strong>
                                  Months On Board
                                </strong>
                              </td>
                              <td>
                                3.2
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <strong>
                                  Relief Due
                                </strong>
                              </td>
                              <td>
                                Not scheduled
                              </td>
                            </tr>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={`screen${portalHandlers.activeScreen === 's-auditlog' ? ' active' : ''}`} id="s-auditlog">
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-clock-rotate-left" style={{ color: 'var(--muted)' }}></i>
                        Audit Log
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(portalHandlers.activeTabs['al'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('al', 0)}>
                        System Audit Log
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['al'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('al', 1)}>
                        User Activity
                      </button>
                      <button type="button" className={`tb${(portalHandlers.activeTabs['al'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('al', 2)}>
                        Data Sync Status
                      </button>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['al'] ?? 0) === 0 ? ' active' : ''}`} id="al-0">
                      <div className="section-title">
                        <i className="fa-solid fa-clock-rotate-left"></i>
                        System Audit Log
                      </div>
                      <div className="fg-row3">
                        <div className="fg">
                          <label>
                            Date From
                          </label>
                          <input type="date" value="2026-06-01" />
                        </div>
                        <div className="fg">
                          <label>
                            Date To
                          </label>
                          <input type="date" value="2026-06-06" />
                        </div>
                        <div className="fg">
                          <label>
                            User
                          </label>
                          <select>
                            <option>
                              All Users
                            </option>
                            <option>
                              C/E — Rajesh Kumar
                            </option>
                            <option>
                              2/E — Chen Wei
                            </option>
                            <option>
                              3/E — Arjun Patel
                            </option>
                            <option>
                              4/E — Yuki Tanaka
                            </option>
                          </select>
                        </div>
                      </div>
                      <table className="tbl" style={{ fontSize: '11px' }}>
                        <thead>
                          <tr>
                            <th>
                              Timestamp
                            </th>
                            <th>
                              User
                            </th>
                            <th>
                              Action
                            </th>
                            <th>
                              Module
                            </th>
                            <th>
                              Details
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              06 Jun 10:45
                            </td>
                            <td>
                              C/E Kumar
                            </td>
                            <td>
                              Approved
                            </td>
                            <td>
                              PTW
                            </td>
                            <td>
                              PTW-2026-087 (Hot Work — FO Sep #2)
                            </td>
                          </tr>
                          <tr>
                            <td>
                              06 Jun 10:30
                            </td>
                            <td>
                              C/E Kumar
                            </td>
                            <td>
                              Approved
                            </td>
                            <td>
                              PTW
                            </td>
                            <td>
                              PTW-2026-088 (Hot Work — Boiler casing)
                            </td>
                          </tr>
                          <tr>
                            <td>
                              06 Jun 09:15
                            </td>
                            <td>
                              3/E Patel
                            </td>
                            <td>
                              Created
                            </td>
                            <td>
                              Work Order
                            </td>
                            <td>
                              CDX/JOB/202606-0092 (Scav space inspection)
                            </td>
                          </tr>
                          <tr>
                            <td>
                              06 Jun 08:30
                            </td>
                            <td>
                              C/E Kumar
                            </td>
                            <td>
                              Sent
                            </td>
                            <td>
                              Shore Comm
                            </td>
                            <td>
                              T/C vibration update to Supt. Chen
                            </td>
                          </tr>
                          <tr>
                            <td>
                              06 Jun 08:00
                            </td>
                            <td>
                              C/E Kumar
                            </td>
                            <td>
                              Submitted
                            </td>
                            <td>
                              ER Log
                            </td>
                            <td>
                              ELB-2026-1142 (daily status)
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun 19:00
                            </td>
                            <td>
                              C/E Kumar
                            </td>
                            <td>
                              Created
                            </td>
                            <td>
                              Requisition
                            </td>
                            <td>
                              REQ-2026-0234 (FO Sep gasket kit)
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun 18:00
                            </td>
                            <td>
                              C/E Kumar
                            </td>
                            <td>
                              Submitted
                            </td>
                            <td>
                              ER Log
                            </td>
                            <td>
                              ELB-2026-1141 (bunkering completed)
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun 14:20
                            </td>
                            <td>
                              3/E Patel
                            </td>
                            <td>
                              Raised
                            </td>
                            <td>
                              Defect
                            </td>
                            <td>
                              CDX/DEF/202606-0005 (FO Sep #2 bowl gasket)
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['al'] ?? 0) === 1 ? ' active' : ''}`} id="al-1">
                      <div className="section-title">
                        <i className="fa-solid fa-users"></i>
                        User Activity Summary
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              User
                            </th>
                            <th>
                              Last Login
                            </th>
                            <th>
                              Actions (7d)
                            </th>
                            <th>
                              WOs Created
                            </th>
                            <th>
                              WOs Completed
                            </th>
                            <th>
                              Approvals
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              <strong>
                                C/E — Rajesh Kumar
                              </strong>
                            </td>
                            <td>
                              06 Jun 07:30
                            </td>
                            <td>
                              48
                            </td>
                            <td>
                              2
                            </td>
                            <td>
                              3
                            </td>
                            <td>
                              12
                            </td>
                          </tr>
                          <tr>
                            <td>
                              2/E — Chen Wei
                            </td>
                            <td>
                              06 Jun 06:00
                            </td>
                            <td>
                              32
                            </td>
                            <td>
                              4
                            </td>
                            <td>
                              5
                            </td>
                            <td>
                              3
                            </td>
                          </tr>
                          <tr>
                            <td>
                              3/E — Arjun Patel
                            </td>
                            <td>
                              06 Jun 00:15
                            </td>
                            <td>
                              28
                            </td>
                            <td>
                              3
                            </td>
                            <td>
                              4
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              4/E — Yuki Tanaka
                            </td>
                            <td>
                              05 Jun 20:30
                            </td>
                            <td>
                              22
                            </td>
                            <td>
                              2
                            </td>
                            <td>
                              3
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                          <tr>
                            <td>
                              ETO — Mikhail Petrov
                            </td>
                            <td>
                              06 Jun 08:00
                            </td>
                            <td>
                              14
                            </td>
                            <td>
                              1
                            </td>
                            <td>
                              2
                            </td>
                            <td>
                              0
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(portalHandlers.activeTabs['al'] ?? 0) === 2 ? ' active' : ''}`} id="al-2">
                      <div className="section-title">
                        <i className="fa-solid fa-arrows-rotate"></i>
                        Data Sync Status
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Data Source
                            </th>
                            <th>
                              Last Sync
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Latency
                            </th>
                            <th>
                              Records
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              VSAT Uplink (PMS → Shore)
                            </td>
                            <td>
                              06 Jun 10:30
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Connected
                              </span>
                            </td>
                            <td>
                              1.2s
                            </td>
                            <td>
                              All synced
                            </td>
                          </tr>
                          <tr>
                            <td>
                              ECS/AMS Sensor Feed
                            </td>
                            <td>
                              06 Jun 10:45
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Live
                              </span>
                            </td>
                            <td>
                              60s intervals
                            </td>
                            <td>
                              Streaming
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Shore → Vessel (Approvals)
                            </td>
                            <td>
                              06 Jun 10:00
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Connected
                              </span>
                            </td>
                            <td>
                              2.4s
                            </td>
                            <td>
                              3 pending
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Fleet Analytics Platform
                            </td>
                            <td>
                              06 Jun 09:00
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Connected
                              </span>
                            </td>
                            <td>
                              Batch (6h)
                            </td>
                            <td>
                              Last batch OK
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Class Portal (DNV Veracity)
                            </td>
                            <td>
                              05 Jun 22:00
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Connected
                              </span>
                            </td>
                            <td>
                              Batch (24h)
                            </td>
                            <td>
                              Cert status synced
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className="modal-overlay" id="modal-confirm" data-modal-backdrop="1">
                  <div className="modal-box" style={{ maxWidth: '400px' }}>
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-question-circle" style={{ color: 'var(--info)' }}></i>
                        Confirm Action
                      </h3>
                    </div>
                    <p style={{ padding: '20px', textAlign: 'center' }}>
                      Are you sure you want to proceed with this action?
                    </p>
                    <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', padding: '0 20px 20px' }}>
                      <button type="button" className="tbtn tbtn-s" onClick={() => portalHandlers.onCloseModal()}>
                        Cancel
                      </button>
                      <button type="button" className="tbtn tbtn-p" onClick={() => portalHandlers.onCloseModal()}>
                        Confirm
                      </button>
                    </div>
                  </div>
                </div>
              </div>
    </div>
);

export default ChiefEngineerPortalMainArea;
