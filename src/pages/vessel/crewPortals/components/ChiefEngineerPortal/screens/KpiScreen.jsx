import React from 'react';

const KpiScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-chart-column" style={{ color: 'var(--brand)' }}></i>
                        KPI Dashboard
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['kp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('kp', 0)}>
                        Vessel PMS KPIs
                      </button>
                      <button type="button" className={`tb${(activeTabs['kp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('kp', 1)}>
                        Safety KPIs
                      </button>
                      <button type="button" className={`tb${(activeTabs['kp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('kp', 2)}>
                        Environmental KPIs
                      </button>
                      <button type="button" className={`tb${(activeTabs['kp'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('kp', 3)}>
                        Shore Reporting
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['kp'] ?? 0) === 0 ? ' active' : ''}`} id="kp-0">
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
                    <div className={`tp${(activeTabs['kp'] ?? 0) === 1 ? ' active' : ''}`} id="kp-1">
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
                    <div className={`tp${(activeTabs['kp'] ?? 0) === 2 ? ' active' : ''}`} id="kp-2">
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
                    <div className={`tp${(activeTabs['kp'] ?? 0) === 3 ? ' active' : ''}`} id="kp-3">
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
    </>
  );
};

export default KpiScreen;
