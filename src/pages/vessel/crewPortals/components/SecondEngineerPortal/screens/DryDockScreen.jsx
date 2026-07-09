import React from 'react';

const DryDockScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-anchor" style={{ color: 'var(--bl)' }}></i>
                    Dry Dock Planning
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['dd'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                    Next Dry Dock
                  </button>
                  <button type="button" className={`tb${(activeTabs['dd'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                    Job List
                  </button>
                  <button type="button" className={`tb${(activeTabs['dd'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                    Defect Register
                  </button>
                  <button type="button" className={`tb${(activeTabs['dd'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                    Previous DD Report
                  </button>
                </div>
                <div className={`tp${(activeTabs['dd'] ?? 0) === 0 ? ' active' : ''}`} id="dd-0">
                  <div className="kpi-grid">
                    <div className="kpi-card amber">
                      <h4>
                        Next DD Due
                      </h4>
                      <div className="value">
                        Mar 2027
                      </div>
                      <div className="sub">
                        ~9 months away
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Planned Duration
                      </h4>
                      <div className="value">
                        14 days
                      </div>
                      <div className="sub">
                        Intermediate survey
                      </div>
                    </div>
                    <div className="kpi-card teal">
                      <h4>
                        Engine Jobs Listed
                      </h4>
                      <div className="value">
                        28
                      </div>
                      <div className="sub">
                        2/E responsible items
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Spares Ordered
                      </h4>
                      <div className="value">
                        18 / 28
                      </div>
                      <div className="sub">
                        64% procurement done
                      </div>
                    </div>
                  </div>
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-info-circle"></i>
                    Dry dock specification to be finalized 3 months before. Engine department items to be submitted by Dec 2026.
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Milestone
                        </th>
                        <th>
                          Target Date
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Engine dept job list finalization
                        </td>
                        <td>
                          Dec 2026
                        </td>
                        <td>
                          <span className="status status-warning">
                            In Progress
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Spare parts procurement complete
                        </td>
                        <td>
                          Jan 2027
                        </td>
                        <td>
                          <span className="status status-pending">
                            Pending
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          DD specification review with Supt
                        </td>
                        <td>
                          Jan 2027
                        </td>
                        <td>
                          <span className="status status-pending">
                            Pending
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Yard selection & quotation
                        </td>
                        <td>
                          Feb 2027
                        </td>
                        <td>
                          <span className="status status-pending">
                            Pending
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(activeTabs['dd'] ?? 0) === 1 ? ' active' : ''}`} id="dd-1">
                  <table>
                    <thead>
                      <tr>
                        <th>
                          #
                        </th>
                        <th>
                          Job Description
                        </th>
                        <th>
                          Component
                        </th>
                        <th>
                          Category
                        </th>
                        <th>
                          Spares Req.
                        </th>
                        <th>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          1
                        </td>
                        <td>
                          M/E crankshaft inspection & measurement
                        </td>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          Mandatory
                        </td>
                        <td>
                          Gauges
                        </td>
                        <td>
                          <span className="status status-good">
                            Ready
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          2
                        </td>
                        <td>
                          All cylinder liner measurement
                        </td>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          Mandatory
                        </td>
                        <td>
                          Gauges
                        </td>
                        <td>
                          <span className="status status-good">
                            Ready
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          3
                        </td>
                        <td>
                          Turbocharger overhaul
                        </td>
                        <td>
                          Turbocharger
                        </td>
                        <td>
                          Class requirement
                        </td>
                        <td>
                          Bearing kit, seals
                        </td>
                        <td>
                          <span className="status status-warning">
                            Spares ordered
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          4
                        </td>
                        <td>
                          Stern tube bearing renewal
                        </td>
                        <td>
                          Stern Tube
                        </td>
                        <td>
                          Planned
                        </td>
                        <td>
                          Bearings, seals
                        </td>
                        <td>
                          <span className="status status-warning">
                            Spares ordered
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          5
                        </td>
                        <td>
                          All sea valves overhaul
                        </td>
                        <td>
                          Hull Valves
                        </td>
                        <td>
                          Mandatory
                        </td>
                        <td>
                          Spindles, seats
                        </td>
                        <td>
                          <span className="status status-pending">
                            To order
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(activeTabs['dd'] ?? 0) === 2 ? ' active' : ''}`} id="dd-2">
                  <table>
                    <thead>
                      <tr>
                        <th>
                          #
                        </th>
                        <th>
                          Defect
                        </th>
                        <th>
                          Location
                        </th>
                        <th>
                          Reported
                        </th>
                        <th>
                          Severity
                        </th>
                        <th>
                          DD Repair?
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          1
                        </td>
                        <td>
                          ME cooling water pipe corrosion
                        </td>
                        <td>
                          Engine Room
                        </td>
                        <td>
                          Apr 2026
                        </td>
                        <td>
                          Medium
                        </td>
                        <td>
                          Yes
                        </td>
                      </tr>
                      <tr>
                        <td>
                          2
                        </td>
                        <td>
                          Boiler refractory cracking
                        </td>
                        <td>
                          Boiler Room
                        </td>
                        <td>
                          May 2026
                        </td>
                        <td>
                          Medium
                        </td>
                        <td>
                          Yes
                        </td>
                      </tr>
                      <tr>
                        <td>
                          3
                        </td>
                        <td>
                          Stern tube seal minor weep
                        </td>
                        <td>
                          Shaft Tunnel
                        </td>
                        <td>
                          Mar 2026
                        </td>
                        <td>
                          Low
                        </td>
                        <td>
                          Yes
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className={`tp${(activeTabs['dd'] ?? 0) === 3 ? ' active' : ''}`} id="dd-3">
                  <div className="kpi-grid">
                    <div className="kpi-card teal">
                      <h4>
                        Last DD
                      </h4>
                      <div className="value">
                        Sep 2024
                      </div>
                      <div className="sub">
                        Keppel, Singapore
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Duration
                      </h4>
                      <div className="value">
                        12 days
                      </div>
                      <div className="sub">
                        Planned: 14 days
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
                          Jobs Planned
                        </th>
                        <th>
                          Completed
                        </th>
                        <th>
                          Additional
                        </th>
                        <th>
                          Notes
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Main Engine
                        </td>
                        <td>
                          8
                        </td>
                        <td>
                          8
                        </td>
                        <td>
                          1
                        </td>
                        <td>
                          Crankpin bearing renewal added
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Aux Engines
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          0
                        </td>
                        <td>
                          —
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Boiler
                        </td>
                        <td>
                          3
                        </td>
                        <td>
                          3
                        </td>
                        <td>
                          0
                        </td>
                        <td>
                          —
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Shafting
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          4
                        </td>
                        <td>
                          0
                        </td>
                        <td>
                          All measurements within limits
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
    </>
  );
};

export default DryDockScreen;
