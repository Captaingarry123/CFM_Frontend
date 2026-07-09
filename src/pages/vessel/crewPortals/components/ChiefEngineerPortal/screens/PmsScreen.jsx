import React from 'react';

const PmsScreen = () => (
  <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-cogs" style={{ color: 'var(--brand)' }}></i>
                        TechDex PMS — Overview
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-p pms-launch-btn" data-action="launchPms">
                          <i className="fa-solid fa-external-link-alt"></i>
                          Launch TechDex PMS
                        </button>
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
  </>
);

export default PmsScreen;
