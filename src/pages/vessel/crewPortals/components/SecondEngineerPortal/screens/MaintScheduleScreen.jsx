import React from 'react';

const MaintScheduleScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-calendar-check" style={{ color: 'var(--gn)' }}></i>
                    Maintenance Schedule
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['ms'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                    This Week
                  </button>
                  <button type="button" className={`tb${(activeTabs['ms'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                    This Month
                  </button>
                  <button type="button" className={`tb${(activeTabs['ms'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                    Calendar View
                  </button>
                  <button type="button" className={`tb${(activeTabs['ms'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                    Compliance Report
                  </button>
                </div>
                <div className={`tp${(activeTabs['ms'] ?? 0) === 0 ? ' active' : ''}`} id="ms-0">
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-calendar"></i>
                    Week 24 (10 Jun - 16 Jun 2026)
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Day
                        </th>
                        <th>
                          Job
                        </th>
                        <th>
                          Component
                        </th>
                        <th>
                          Assigned
                        </th>
                        <th>
                          Hours
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Mon 10
                        </td>
                        <td>
                          M/E Cyl #2 piston OH
                        </td>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          2/E + 3/E
                        </td>
                        <td>
                          16
                        </td>
                        <td>
                          <span className="status status-good">
                            Completed
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Tue 11
                        </td>
                        <td>
                          M/E FO pump OH (Stbd)
                        </td>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          2/E + 3/E
                        </td>
                        <td>
                          8
                        </td>
                        <td>
                          <span className="status status-warning">
                            In Progress
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Wed 12
                        </td>
                        <td>
                          A/E #2 injector replacement
                        </td>
                        <td>
                          Aux Engine
                        </td>
                        <td>
                          4/E
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          <span className="status status-pending">
                            Scheduled
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Wed 12
                        </td>
                        <td>
                          Cyl #3 exhaust valve check
                        </td>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          2/E
                        </td>
                        <td>
                          6
                        </td>
                        <td>
                          <span className="status status-pending">
                            Scheduled
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Thu 13
                        </td>
                        <td>
                          Boiler safety valve test
                        </td>
                        <td>
                          Boiler
                        </td>
                        <td>
                          3/E
                        </td>
                        <td>
                          2
                        </td>
                        <td>
                          <span className="status status-pending">
                            Scheduled
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Fri 14
                        </td>
                        <td>
                          FO purifier #2 bowl inspection
                        </td>
                        <td>
                          Purifier
                        </td>
                        <td>
                          Motorman
                        </td>
                        <td>
                          6
                        </td>
                        <td>
                          <span className="status status-pending">
                            Scheduled
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Sat 15
                        </td>
                        <td>
                          Air comp #1 valve overhaul
                        </td>
                        <td>
                          Compressor
                        </td>
                        <td>
                          3/E
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          <span className="status status-pending">
                            Scheduled
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(activeTabs['ms'] ?? 0) === 1 ? ' active' : ''}`} id="ms-1">
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Week
                        </th>
                        <th>
                          Planned Jobs
                        </th>
                        <th>
                          Completed
                        </th>
                        <th>
                          In Progress
                        </th>
                        <th>
                          Pending
                        </th>
                        <th>
                          Compliance %
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Week 23 (2-8 Jun)
                        </td>
                        <td>
                          12
                        </td>
                        <td>
                          11
                        </td>
                        <td>
                          0
                        </td>
                        <td>
                          1 (deferred)
                        </td>
                        <td>
                          91.7%
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Week 24 (9-15 Jun)
                        </td>
                        <td>
                          10
                        </td>
                        <td>
                          1
                        </td>
                        <td>
                          2
                        </td>
                        <td>
                          7
                        </td>
                        <td>
                          —
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Week 25 (16-22 Jun)
                        </td>
                        <td>
                          8
                        </td>
                        <td>
                          0
                        </td>
                        <td>
                          0
                        </td>
                        <td>
                          8
                        </td>
                        <td>
                          —
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Week 26 (23-29 Jun)
                        </td>
                        <td>
                          9
                        </td>
                        <td>
                          0
                        </td>
                        <td>
                          0
                        </td>
                        <td>
                          9
                        </td>
                        <td>
                          —
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(activeTabs['ms'] ?? 0) === 2 ? ' active' : ''}`} id="ms-2">
                  <div className="se-maint-cal" id="se-maint-cal">
                    <div className="se-maint-cal-toolbar">
                      <div className="se-maint-cal-nav">
                        <button className="btn btn-sm btn-outline" title="Previous month">
                          <i className="fa-solid fa-chevron-left"></i>
                        </button>
                        <h4 className="se-maint-cal-title">
                          June 2026
                        </h4>
                        <button className="btn btn-sm btn-outline" title="Next month">
                          <i className="fa-solid fa-chevron-right"></i>
                        </button>
                        <button className="btn btn-sm btn-outline">
                          Today
                        </button>
                      </div>
                      <div className="se-maint-cal-legend">
                        <span className="se-maint-cal-legend-item">
                          <i className="se-maint-cal-dot se-maint-cal-dot--completed"></i>
                          Completed
                        </span>
                        <span className="se-maint-cal-legend-item">
                          <i className="se-maint-cal-dot se-maint-cal-dot--progress"></i>
                          In Progress
                        </span>
                        <span className="se-maint-cal-legend-item">
                          <i className="se-maint-cal-dot se-maint-cal-dot--scheduled"></i>
                          Scheduled
                        </span>
                      </div>
                    </div>
                    <div className="se-maint-cal-summary"></div>
                    <div className="se-maint-cal-weekdays">
                      <span>
                        Mon
                      </span>
                      <span>
                        Tue
                      </span>
                      <span>
                        Wed
                      </span>
                      <span>
                        Thu
                      </span>
                      <span>
                        Fri
                      </span>
                      <span>
                        Sat
                      </span>
                      <span>
                        Sun
                      </span>
                    </div>
                    <div className="se-maint-cal-grid"></div>
                    <div className="se-maint-cal-hint">
                      <i className="fa-solid fa-grip-vertical"></i>
                      Drag jobs between days to reschedule · Planned vs completed shown by colour
                    </div>
                  </div>
                </div>
                <div className={`tp${(activeTabs['ms'] ?? 0) === 3 ? ' active' : ''}`} id="ms-3">
                  <div className="kpi-grid">
                    <div className="kpi-card amber">
                      <h4>
                        PMS Compliance (YTD)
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
                        Jobs Completed (YTD)
                      </h4>
                      <div className="value">
                        847
                      </div>
                      <div className="sub">
                        Out of 899 planned
                      </div>
                    </div>
                    <div className="kpi-card red">
                      <h4>
                        Overdue Jobs
                      </h4>
                      <div className="value">
                        3
                      </div>
                      <div className="sub">
                        Requires justification
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Deferred Jobs
                      </h4>
                      <div className="value">
                        12
                      </div>
                      <div className="sub">
                        With C/E approval
                      </div>
                    </div>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Category
                        </th>
                        <th>
                          Planned
                        </th>
                        <th>
                          Completed
                        </th>
                        <th>
                          Deferred
                        </th>
                        <th>
                          Overdue
                        </th>
                        <th>
                          Compliance %
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          185
                        </td>
                        <td>
                          178
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          3
                        </td>
                        <td>
                          96.2%
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Auxiliary Engines
                        </td>
                        <td>
                          142
                        </td>
                        <td>
                          135
                        </td>
                        <td>
                          5
                        </td>
                        <td>
                          2
                        </td>
                        <td>
                          95.1%
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Boiler & Steam
                        </td>
                        <td>
                          68
                        </td>
                        <td>
                          64
                        </td>
                        <td>
                          2
                        </td>
                        <td>
                          2
                        </td>
                        <td>
                          94.1%
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Purifiers
                        </td>
                        <td>
                          96
                        </td>
                        <td>
                          92
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          0
                        </td>
                        <td>
                          95.8%
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Pumps & Compressors
                        </td>
                        <td>
                          120
                        </td>
                        <td>
                          112
                        </td>
                        <td>
                          5
                        </td>
                        <td>
                          3
                        </td>
                        <td>
                          93.3%
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Deck Machinery (support)
                        </td>
                        <td>
                          45
                        </td>
                        <td>
                          42
                        </td>
                        <td>
                          2
                        </td>
                        <td>
                          1
                        </td>
                        <td>
                          93.3%
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
    </>
  );
};

export default MaintScheduleScreen;
