import React from 'react';

const PmsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-cogs" style={{ color: 'var(--am)' }}></i>
                    TechDex PMS Overview
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['pm'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('pm', 0)}>
                    PMS Dashboard
                  </button>
                  <button type="button" className={`tb${(activeTabs['pm'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('pm', 1)}>
                    Deck Maintenance Jobs
                  </button>
                  <button type="button" className={`tb${(activeTabs['pm'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('pm', 2)}>
                    Compliance Trend
                  </button>
                </div>
                <div className={`tp${(activeTabs['pm'] ?? 0) === 0 ? ' active' : ''}`} id="pm-0">
                  <div className="info-bar" style={{ background: '#FFF3E0', borderColor: '#E65100' }}>
                    <i className="fa-solid fa-cogs" style={{ color: 'var(--am)' }}></i>
                    <strong>
                      TechDex PMS
                    </strong>
                    is a standalone platform. Use the dashboard below for quick overview, or launch the full application.
                  </div>
                  <div style={{ textAlign: 'center', margin: '16px 0' }}>
                    <button type="button" className="tbtn tbtn-p pms-launch-btn" style={{ padding: '12px 32px', fontSize: '14px' }} data-action="launchPms">
                      <i className="fa-solid fa-external-link-alt"></i>
                      Launch TechDex PMS
                    </button>
                  </div>
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                      <h4>
                        Total Jobs (Deck)
                      </h4>
                      <div className="val" style={{ color: 'var(--am)' }}>
                        48
                      </div>
                      <div className="sub">
                        12 overdue
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        Completed This Month
                      </h4>
                      <div className="val" style={{ color: 'var(--gn)' }}>
                        31
                      </div>
                      <div className="sub">
                        89% on-time rate
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--rd)' }}>
                      <h4>
                        Critical Overdue
                      </h4>
                      <div className="val" style={{ color: 'var(--rd)' }}>
                        3
                      </div>
                      <div className="sub">
                        Immediate attention needed
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Active Defects (Deck)
                      </h4>
                      <div className="val" style={{ color: 'var(--bl)' }}>
                        7
                      </div>
                      <div className="sub">
                        2 class-related
                      </div>
                    </div>
                  </div>
                </div>
                <div className={`tp${(activeTabs['pm'] ?? 0) === 1 ? ' active' : ''}`} id="pm-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Deck Maintenance Jobs — Current Period
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Job ID
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Task
                      </th>
                      <th>
                        Due Date
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Priority
                      </th>
                    </tr>
                    <tr>
                      <td>
                        DK-2601
                      </td>
                      <td>
                        Lifeboat #1 Davit
                      </td>
                      <td>
                        Annual load test
                      </td>
                      <td>
                        15 Jun 2026
                      </td>
                      <td>
                        <span className="b am">
                          Due Soon
                        </span>
                      </td>
                      <td>
                        <span className="b rd">
                          Critical
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DK-2602
                      </td>
                      <td>
                        Mooring Winch Fwd
                      </td>
                      <td>
                        Brake band inspection
                      </td>
                      <td>
                        18 Jun 2026
                      </td>
                      <td>
                        <span className="b bl">
                          Planned
                        </span>
                      </td>
                      <td>
                        <span className="b am">
                          High
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DK-2603
                      </td>
                      <td>
                        Fire Hydrants
                      </td>
                      <td>
                        Flow test — all stations
                      </td>
                      <td>
                        20 Jun 2026
                      </td>
                      <td>
                        <span className="b bl">
                          Planned
                        </span>
                      </td>
                      <td>
                        <span className="b am">
                          High
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DK-2604
                      </td>
                      <td>
                        Hatch Cover #2
                      </td>
                      <td>
                        Ultrasonic tightness test
                      </td>
                      <td>
                        22 Jun 2026
                      </td>
                      <td>
                        <span className="b gy">
                          Scheduled
                        </span>
                      </td>
                      <td>
                        <span className="b bl">
                          Medium
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DK-2605
                      </td>
                      <td>
                        Anchor Chain
                      </td>
                      <td>
                        Measure & mark at 30m intervals
                      </td>
                      <td>
                        25 Jun 2026
                      </td>
                      <td>
                        <span className="b gy">
                          Scheduled
                        </span>
                      </td>
                      <td>
                        <span className="b bl">
                          Medium
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['pm'] ?? 0) === 2 ? ' active' : ''}`} id="pm-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Deck PMS Compliance Trend — Last 6 Months
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6', gap: '8px', marginBottom: '16px' }}>
                    <div style={{ textAlign: 'center', padding: '12px', background: '#E8F5E9', borderRadius: '8px' }}>
                      <div style={{ fontSize: '20px', fontWeight: '700', color: 'var(--gn)' }}>
                        94%
                      </div>
                      <div style={{ fontSize: '10px', color: 'var(--text2)' }}>
                        Jan
                      </div>
                    </div>
                    <div style={{ textAlign: 'center', padding: '12px', background: '#E8F5E9', borderRadius: '8px' }}>
                      <div style={{ fontSize: '20px', fontWeight: '700', color: 'var(--gn)' }}>
                        91%
                      </div>
                      <div style={{ fontSize: '10px', color: 'var(--text2)' }}>
                        Feb
                      </div>
                    </div>
                    <div style={{ textAlign: 'center', padding: '12px', background: '#FFF3E0', borderRadius: '8px' }}>
                      <div style={{ fontSize: '20px', fontWeight: '700', color: 'var(--am)' }}>
                        88%
                      </div>
                      <div style={{ fontSize: '10px', color: 'var(--text2)' }}>
                        Mar
                      </div>
                    </div>
                    <div style={{ textAlign: 'center', padding: '12px', background: '#E8F5E9', borderRadius: '8px' }}>
                      <div style={{ fontSize: '20px', fontWeight: '700', color: 'var(--gn)' }}>
                        92%
                      </div>
                      <div style={{ fontSize: '10px', color: 'var(--text2)' }}>
                        Apr
                      </div>
                    </div>
                    <div style={{ textAlign: 'center', padding: '12px', background: '#E8F5E9', borderRadius: '8px' }}>
                      <div style={{ fontSize: '20px', fontWeight: '700', color: 'var(--gn)' }}>
                        95%
                      </div>
                      <div style={{ fontSize: '10px', color: 'var(--text2)' }}>
                        May
                      </div>
                    </div>
                    <div style={{ textAlign: 'center', padding: '12px', background: '#FFF3E0', borderRadius: '8px' }}>
                      <div style={{ fontSize: '20px', fontWeight: '700', color: 'var(--am)' }}>
                        89%
                      </div>
                      <div style={{ fontSize: '10px', color: 'var(--text2)' }}>
                        Jun
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize: '12px', color: 'var(--text2)' }}>
                    Target: 90% on-time completion. March and June dips attributed to heavy cargo operations reducing available maintenance windows.
                  </p>
                </div>
              </div>
    </>
  );
};

export default PmsScreen;
