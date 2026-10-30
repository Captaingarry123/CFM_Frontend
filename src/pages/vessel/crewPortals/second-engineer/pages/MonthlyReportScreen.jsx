import React from 'react';

const MonthlyReportScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-chart-bar" style={{ color: 'var(--bl)' }}></i>
                  Monthly Report
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['mr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Generate Report
                </button>
                <button type="button" className={`tb${(activeTabs['mr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Report History
                </button>
                <button type="button" className={`tb${(activeTabs['mr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  KPIs
                </button>
              </div>
              <div className={`tp${(activeTabs['mr'] ?? 0) === 0 ? ' active' : ''}`} id="mr-0">
                <h4 style={{ marginBottom: '12px' }}>
                  Monthly Engine Department Report
                </h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>
                      Report Month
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
                  <div className="form-group">
                    <label>
                      &nbsp;
                    </label>
                    <button className="btn btn-primary" style={{ width: '100%' }}>
                      <i className="fa-solid fa-file-export"></i>
                      Generate Report
                    </button>
                  </div>
                </div>
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-info-circle"></i>
                  Monthly report includes: running hours, fuel/lube consumption, PMS compliance, deficiencies, spare parts usage, and safety statistics.
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Section
                      </th>
                      <th>
                        Data Source
                      </th>
                      <th>
                        Auto-populated
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Running Hours Summary
                      </td>
                      <td>
                        Engine Room Log
                      </td>
                      <td>
                        <span className="status status-good">
                          Yes
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fuel Consumption
                      </td>
                      <td>
                        Noon Reports
                      </td>
                      <td>
                        <span className="status status-good">
                          Yes
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Lube Oil Consumption
                      </td>
                      <td>
                        LO Consumption Log
                      </td>
                      <td>
                        <span className="status status-good">
                          Yes
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PMS Compliance
                      </td>
                      <td>
                        TechDex PMS
                      </td>
                      <td>
                        <span className="status status-good">
                          Yes
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Deficiency Summary
                      </td>
                      <td>
                        Deficiency Register
                      </td>
                      <td>
                        <span className="status status-good">
                          Yes
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Safety Statistics
                      </td>
                      <td>
                        Incident Reports
                      </td>
                      <td>
                        <span className="status status-good">
                          Yes
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Engineer's Commentary
                      </td>
                      <td>
                        Manual entry
                      </td>
                      <td>
                        <span className="status status-grey">
                          Manual
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['mr'] ?? 0) === 1 ? ' active' : ''}`} id="mr-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Month
                      </th>
                      <th>
                        Submitted
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        View
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        May 2026
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Submitted
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        April 2026
                      </td>
                      <td>
                        1 May
                      </td>
                      <td>
                        <span className="status status-good">
                          Submitted
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        March 2026
                      </td>
                      <td>
                        1 Apr
                      </td>
                      <td>
                        <span className="status status-good">
                          Submitted
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['mr'] ?? 0) === 2 ? ' active' : ''}`} id="mr-2">
                <div className="kpi-grid">
                  <div className="kpi-card teal">
                    <h4>
                      M/E SFOC
                    </h4>
                    <div className="value">
                      168.5
                    </div>
                    <div className="sub">
                      g/kWh (Target: 165)
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      PMS Compliance
                    </h4>
                    <div className="value">
                      94.2%
                    </div>
                    <div className="sub">
                      Target: 95%
                    </div>
                  </div>
                  <div className="kpi-card green">
                    <h4>
                      Safety
                    </h4>
                    <div className="value">
                      0 LTI
                    </div>
                    <div className="sub">
                      180 days LTI free
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Deficiencies
                    </h4>
                    <div className="value">
                      4 Open
                    </div>
                    <div className="sub">
                      6 closed this month
                    </div>
                  </div>
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        KPI
                      </th>
                      <th>
                        Target
                      </th>
                      <th>
                        Actual
                      </th>
                      <th>
                        Trend
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        PMS Compliance
                      </td>
                      <td>
                        95%
                      </td>
                      <td>
                        94.2%
                      </td>
                      <td>
                        ↑ Improving
                      </td>
                      <td>
                        <span className="status status-warning">
                          Near Target
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M/E SFOC
                      </td>
                      <td>
                        165 g/kWh
                      </td>
                      <td>
                        168.5 g/kWh
                      </td>
                      <td>
                        → Stable
                      </td>
                      <td>
                        <span className="status status-warning">
                          Above Target
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Safety (Near Misses)
                      </td>
                      <td>
                        >5/month
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        ↓
                      </td>
                      <td>
                        <span className="status status-warning">
                          Below Target
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Overdue Deficiencies
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        → Stable
                      </td>
                      <td>
                        <span className="status status-danger">
                          Action Required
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

export default MonthlyReportScreen;
