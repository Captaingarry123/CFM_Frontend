import React from 'react';
import toast from 'react-hot-toast';

const DashboardScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="vessel-status">
                    <div className="vs-item">
                      <div className="vs-label">
                        Current Position
                      </div>
                      <div className="vs-value">
                        25°12'N 55°16'E
                      </div>
                      <div className="vs-sub">
                        Persian Gulf — En Route Fujairah
                      </div>
                    </div>
                    <div className="vs-item">
                      <div className="vs-label">
                        Voyage Status
                      </div>
                      <div className="vs-value">
                        V-2026/14
                      </div>
                      <div className="vs-sub">
                        Jebel Ali → Fujairah OPL &bull; ETA 04 Jun 0600
                      </div>
                    </div>
                    <div className="vs-item">
                      <div className="vs-label">
                        Vessel Status
                      </div>
                      <div className="vs-value" style={{ color: '#66BB6A' }}>
                        Operational
                      </div>
                      <div className="vs-sub">
                        Speed: 12.4 kts &bull; Course: 145°T
                      </div>
                    </div>
                  </div>
                  <div className="kpi-row">
                    <div className="kpi">
                      <div className="ki" style={{ background: '#E3F2FD', color: 'var(--bl)' }}>
                        <i className="fa-solid fa-users"></i>
                      </div>
                      <div>
                        <div className="kv">
                          24
                        </div>
                        <div className="kl">
                          Crew On Board
                        </div>
                        <div className="kt" style={{ color: 'var(--gn)' }}>
                          <i className="fa-solid fa-check-circle"></i>
                          Full manning
                        </div>
                      </div>
                    </div>
                    <div className="kpi">
                      <div className="ki" style={{ background: '#FFF3E0', color: 'var(--yl)' }}>
                        <i className="fa-solid fa-people-arrows"></i>
                      </div>
                      <div>
                        <div className="kv">
                          3
                        </div>
                        <div className="kl">
                          Crew Changes Due
                        </div>
                        <div className="kt" style={{ color: 'var(--yl)' }}>
                          <i className="fa-solid fa-clock"></i>
                          Next: Jun 8
                        </div>
                      </div>
                    </div>
                    <div className="kpi">
                      <div className="ki" style={{ background: '#FFEBEE', color: 'var(--rd)' }}>
                        <i className="fa-solid fa-certificate"></i>
                      </div>
                      <div>
                        <div className="kv">
                          2
                        </div>
                        <div className="kl">
                          Certs Expiring &lt;30d
                        </div>
                        <div className="kt" style={{ color: 'var(--rd)' }}>
                          <i className="fa-solid fa-exclamation-triangle"></i>
                          Action needed
                        </div>
                      </div>
                    </div>
                    <div className="kpi">
                      <div className="ki" style={{ background: '#E8F5E9', color: 'var(--gn)' }}>
                        <i className="fa-solid fa-fire-extinguisher"></i>
                      </div>
                      <div>
                        <div className="kv">
                          Jun 1
                        </div>
                        <div className="kl">
                          Last Drill
                        </div>
                        <div className="kt" style={{ color: 'var(--gn)' }}>
                          <i className="fa-solid fa-check"></i>
                          Fire & Abandon Ship
                        </div>
                      </div>
                    </div>
                    <div className="kpi">
                      <div className="ki" style={{ background: '#EDE7F6', color: 'var(--vt)' }}>
                        <i className="fa-solid fa-bed"></i>
                      </div>
                      <div>
                        <div className="kv">
                          0
                        </div>
                        <div className="kl">
                          Rest Hour Violations
                        </div>
                        <div className="kt" style={{ color: 'var(--gn)' }}>
                          <i className="fa-solid fa-check-circle"></i>
                          All compliant
                        </div>
                      </div>
                    </div>
                    <div className="kpi">
                      <div className="ki" style={{ background: '#E0F7FA', color: 'var(--cy)' }}>
                        <i className="fa-solid fa-clipboard-check"></i>
                      </div>
                      <div>
                        <div className="kv">
                          92%
                        </div>
                        <div className="kl">
                          PSC Readiness Score
                        </div>
                        <div className="kt" style={{ color: 'var(--gn)' }}>
                          <i className="fa-solid fa-arrow-up"></i>
                          +3% from last month
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-gauge-high" style={{ color: 'var(--bl)' }}></i>
                        Bridge Dashboard
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['db'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('db', 0)}>
                        Today's Overview
                      </button>
                      <button type="button" className={`tb${(activeTabs['db'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('db', 1)}>
                        Upcoming Events
                      </button>
                      <button type="button" className={`tb${(activeTabs['db'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('db', 2)}>
                        Shore Messages
                      </button>
                      <button type="button" className={`tb${(activeTabs['db'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('db', 3)}>
                        Quick Actions
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['db'] ?? 0) === 0 ? ' active' : ''}`} id="db-0">
                      <div className="info-bar" style={{ background: '#E3F2FD', borderColor: '#0F2C5A' }}>
                        <i className="fa-solid fa-info-circle" style={{ color: '#06122B' }}></i>
                        <strong>
                          Today, Jun 3 2026:
                        </strong>
                        Vessel en route to Fujairah OPL. ETA tomorrow 0600. Pilot boarding at 0530. 2/E Ramesh joining at Fujairah — itinerary confirmed.
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '14px' }}>
                        <div>
                          <h4 style={{ fontSize: '13px', marginBottom: '10px' }}>
                            Today's Schedule
                          </h4>
                          <div className="timeline">
                            <div className="tl-item done">
                              <div className="tl-time">
                                0600
                              </div>
                              <div className="tl-title">
                                Morning Safety Round
                              </div>
                              <div className="tl-desc">
                                Completed by C/O — all stations normal
                              </div>
                            </div>
                            <div className="tl-item done">
                              <div className="tl-time">
                                0800
                              </div>
                              <div className="tl-title">
                                Watch Handover: 2/O → C/O
                              </div>
                              <div className="tl-desc">
                                Bridge watch handover completed
                              </div>
                            </div>
                            <div className="tl-item">
                              <div className="tl-time">
                                1000
                              </div>
                              <div className="tl-title">
                                Toolbox Talk — Enclosed Space Entry
                              </div>
                              <div className="tl-desc">
                                Engine room ballast tank inspection prep
                              </div>
                            </div>
                            <div className="tl-item">
                              <div className="tl-time">
                                1200
                              </div>
                              <div className="tl-title">
                                Noon Position Report
                              </div>
                              <div className="tl-desc">
                                Submit daily noon report to shore
                              </div>
                            </div>
                            <div className="tl-item">
                              <div className="tl-time">
                                1400
                              </div>
                              <div className="tl-title">
                                SIRE VIQ Review Session
                              </div>
                              <div className="tl-desc">
                                Review Ch. 4 Navigation — pre-vetting prep
                              </div>
                            </div>
                            <div className="tl-item">
                              <div className="tl-time">
                                1800
                              </div>
                              <div className="tl-title">
                                Night Order Issue
                              </div>
                              <div className="tl-desc">
                                Issue night orders for approach to Fujairah
                              </div>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h4 style={{ fontSize: '13px', marginBottom: '10px' }}>
                            Active Alerts
                          </h4>
                          <table className="tbl"><tbody>
                            <tr>
                              <th>
                                Alert
                              </th>
                              <th>
                                Priority
                              </th>
                              <th>
                                Status
                              </th>
                            </tr>
                            <tr>
                              <td>
                                <i className="fa-solid fa-certificate" style={{ color: 'var(--rd)' }}></i>
                                2/O GMDSS cert expires Jun 15
                              </td>
                              <td>
                                <span className="b rd">
                                  High
                                </span>
                              </td>
                              <td>
                                <span className="b yl">
                                  Renewal Pending
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <i className="fa-solid fa-people-arrows" style={{ color: 'var(--yl)' }}></i>
                                C/E relief due Jun 8
                              </td>
                              <td>
                                <span className="b yl">
                                  Medium
                                </span>
                              </td>
                              <td>
                                <span className="b bl">
                                  Confirmed
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <i className="fa-solid fa-oil-can" style={{ color: 'var(--cy)' }}></i>
                                PMS: ME cylinder lube overdue 3 days
                              </td>
                              <td>
                                <span className="b yl">
                                  Medium
                                </span>
                              </td>
                              <td>
                                <span className="b yl">
                                  Scheduled Jun 4
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <i className="fa-solid fa-ship" style={{ color: 'var(--vt)' }}></i>
                                SIRE inspection due Jun 20
                              </td>
                              <td>
                                <span className="b bl">
                                  Info
                                </span>
                              </td>
                              <td>
                                <span className="b bl">
                                  Preparing
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <i className="fa-solid fa-kit-medical" style={{ color: 'var(--gn)' }}></i>
                                Medical chest quarterly check due
                              </td>
                              <td>
                                <span className="b bl">
                                  Info
                                </span>
                              </td>
                              <td>
                                <span className="b yl">
                                  Due Jun 5
                                </span>
                              </td>
                            </tr>
                          </tbody></table>
                          <h4 style={{ marginTop: '16px' }}>
                            Quick Alert Action
                          </h4>
                          <div className="form-row">
                            <div className="fi">
                              <label>
                                Select Alert
                              </label>
                              <select>
                                <option>
                                  2/O GMDSS cert expires Jun 15
                                </option>
                                <option>
                                  C/E relief due Jun 8
                                </option>
                                <option>
                                  PMS: ME cylinder lube overdue
                                </option>
                                <option>
                                  SIRE inspection Jun 20
                                </option>
                                <option>
                                  Medical chest quarterly check
                                </option>
                              </select>
                            </div>
                            <div className="fi">
                              <label>
                                Action
                              </label>
                              <select>
                                <option>
                                  Acknowledge
                                </option>
                                <option>
                                  Escalate to Shore
                                </option>
                                <option>
                                  Add to Calendar
                                </option>
                                <option>
                                  Mark Resolved
                                </option>
                                <option>
                                  Delegate to Officer
                                </option>
                              </select>
                            </div>
                            <div className="fi">
                              <label>
                                Assign To
                              </label>
                              <select>
                                <option>
                                  Self (Master)
                                </option>
                                <option>
                                  C/O Raghavan
                                </option>
                                <option>
                                  C/E Rajendra
                                </option>
                                <option>
                                  2/O Tanaka
                                </option>
                              </select>
                            </div>
                          </div>
                          <button type="button" className="tbtn tbtn-p">
                            <i className="fa-solid fa-check"></i>
                            Process Alert
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['db'] ?? 0) === 1 ? ' active' : ''}`} id="db-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Upcoming 14-Day Calendar
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Event
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Details
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Jun 4
                          </td>
                          <td>
                            Arrive Fujairah OPL
                          </td>
                          <td>
                            <span className="b bl">
                              Voyage
                            </span>
                          </td>
                          <td>
                            Pilot boarding 0530, berth Alpha-3
                          </td>
                          <td>
                            <span className="b gn">
                              Confirmed
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 4
                          </td>
                          <td>
                            2/E Ramesh Sign-On
                          </td>
                          <td>
                            <span className="b vt">
                              Crew Change
                            </span>
                          </td>
                          <td>
                            Joining via launch 0800. Itinerary issued.
                          </td>
                          <td>
                            <span className="b gn">
                              Ready
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 5
                          </td>
                          <td>
                            Cargo Operations Start
                          </td>
                          <td>
                            <span className="b yl">
                              Cargo
                            </span>
                          </td>
                          <td>
                            Loading 45,000 MT HSFO — ETC 36 hrs
                          </td>
                          <td>
                            <span className="b bl">
                              Planned
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 5
                          </td>
                          <td>
                            Medical Chest Quarterly Inspection
                          </td>
                          <td>
                            <span className="b pk">
                              Medical
                            </span>
                          </td>
                          <td>
                            Required per MLC 2006
                          </td>
                          <td>
                            <span className="b yl">
                              Pending
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 7
                          </td>
                          <td>
                            Abandon Ship Drill
                          </td>
                          <td>
                            <span className="b rd">
                              Safety
                            </span>
                          </td>
                          <td>
                            Monthly requirement — all crew
                          </td>
                          <td>
                            <span className="b bl">
                              Scheduled
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 8
                          </td>
                          <td>
                            C/E Rajendra Sign-Off
                          </td>
                          <td>
                            <span className="b vt">
                              Crew Change
                            </span>
                          </td>
                          <td>
                            Relief C/E Prakash confirmed at Fujairah
                          </td>
                          <td>
                            <span className="b gn">
                              Confirmed
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 10
                          </td>
                          <td>
                            Depart Fujairah
                          </td>
                          <td>
                            <span className="b bl">
                              Voyage
                            </span>
                          </td>
                          <td>
                            Next port: Khalifa Port, Abu Dhabi
                          </td>
                          <td>
                            <span className="b bl">
                              Planned
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 15
                          </td>
                          <td>
                            2/O GMDSS Certificate Expiry
                          </td>
                          <td>
                            <span className="b rd">
                              Document
                            </span>
                          </td>
                          <td>
                            Renewal in progress — awaiting shore
                          </td>
                          <td>
                            <span className="b rd">
                              Critical
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 20
                          </td>
                          <td>
                            SIRE Inspection (OCIMF)
                          </td>
                          <td>
                            <span className="b yl">
                              Vetting
                            </span>
                          </td>
                          <td>
                            Inspector: TBC. Pre-vetting prep ongoing.
                          </td>
                          <td>
                            <span className="b yl">
                              Preparing
                            </span>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['db'] ?? 0) === 2 ? ' active' : ''}`} id="db-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Recent Shore Messages
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            From
                          </th>
                          <th>
                            Department
                          </th>
                          <th>
                            Subject
                          </th>
                          <th>
                            Time
                          </th>
                          <th>
                            Priority
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Capt. Nair
                          </td>
                          <td>
                            Superintendent (L6)
                          </td>
                          <td>
                            SIRE VIQ 8 — Navigation audit prep list
                          </td>
                          <td>
                            Today 09:15
                          </td>
                          <td>
                            <span className="b yl">
                              Medium
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Read
                            </button>
                            <button type="button" className="tbtn tbtn-p tbtn-sm">
                              Reply
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Priya Sharma
                          </td>
                          <td>
                            Crewing Officer (L7)
                          </td>
                          <td>
                            2/E Ramesh joining docs — confirmed
                          </td>
                          <td>
                            Today 08:30
                          </td>
                          <td>
                            <span className="b bl">
                              Normal
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Read
                            </button>
                            <button type="button" className="tbtn tbtn-p tbtn-sm">
                              Ack
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Capt. Rao
                          </td>
                          <td>
                            DPA (L4)
                          </td>
                          <td>
                            ISM Audit follow-up — close NC-2024-07
                          </td>
                          <td>
                            Yesterday
                          </td>
                          <td>
                            <span className="b rd">
                              High
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Read
                            </button>
                            <button type="button" className="tbtn tbtn-p tbtn-sm">
                              Reply
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Rajesh Kumar
                          </td>
                          <td>
                            Coordinator (L9)
                          </td>
                          <td>
                            Crew document scan batch uploaded
                          </td>
                          <td>
                            Yesterday
                          </td>
                          <td>
                            <span className="b bl">
                              Normal
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Read
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Fleet HQ
                          </td>
                          <td>
                            Fleet Director (L2)
                          </td>
                          <td>
                            Q2 fleet safety performance bulletin
                          </td>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            <span className="b bl">
                              Info
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Read
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Quick Reply
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Reply To
                          </label>
                          <select>
                            <option>
                              Capt. Nair — Superintendent
                            </option>
                            <option>
                              Priya Sharma — CO
                            </option>
                            <option>
                              Capt. Rao — DPA
                            </option>
                            <option>
                              Rajesh Kumar — Coordinator
                            </option>
                            <option>
                              Fleet HQ
                            </option>
                          </select>
                        </div>
                        <div className="fi">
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
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Message
                          </label>
                          <textarea placeholder="Type your reply..."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-paper-plane"></i>
                          Send Reply
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          Attach File
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['db'] ?? 0) === 3 ? ' active' : ''}`} id="db-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Quick Actions
                      </h4>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px', marginBottom: '16px' }}>
                        <button
                          type="button"
                          className="tbtn tbtn-p"
                          style={{ padding: '16px', flexDirection: 'column', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
                          onClick={() => document.getElementById('mp-quick-noon-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                        >
                          <i className="fa-solid fa-sun" style={{ fontSize: '20px' }}></i>
                          Submit Noon Report
                        </button>
                        <button
                          type="button"
                          className="tbtn tbtn-s"
                          style={{ padding: '16px', flexDirection: 'column', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
                          onClick={() => {
                            onNav('s-drills');
                            onTab('drl', 1);
                          }}
                        >
                          <i className="fa-solid fa-fire-extinguisher" style={{ fontSize: '20px' }}></i>
                          Record Drill
                        </button>
                        <button
                          type="button"
                          className="tbtn tbtn-w"
                          style={{ padding: '16px', flexDirection: 'column', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
                          onClick={() => {
                            onNav('s-incidents');
                            onTab('inc', 0);
                          }}
                        >
                          <i className="fa-solid fa-burst" style={{ fontSize: '20px' }}></i>
                          Report Incident
                        </button>
                        <button
                          type="button"
                          className="tbtn tbtn-g"
                          style={{ padding: '16px', flexDirection: 'column', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
                          onClick={() => {
                            onNav('s-ptw');
                            onTab('ptw', 1);
                          }}
                        >
                          <i className="fa-solid fa-helmet-safety" style={{ fontSize: '20px' }}></i>
                          Issue Permit
                        </button>
                        <button
                          type="button"
                          className="tbtn tbtn-s"
                          style={{ padding: '16px', flexDirection: 'column', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
                          onClick={() => {
                            onNav('s-orders');
                            onTab('ord', 2);
                          }}
                        >
                          <i className="fa-solid fa-scroll" style={{ fontSize: '20px' }}></i>
                          Night Orders
                        </button>
                        <button
                          type="button"
                          className="tbtn tbtn-s"
                          style={{ padding: '16px', flexDirection: 'column', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
                          onClick={() => {
                            onNav('s-crewchange');
                            onTab('cc', 0);
                          }}
                        >
                          <i className="fa-solid fa-people-arrows" style={{ fontSize: '20px' }}></i>
                          Crew Change
                        </button>
                        <button
                          type="button"
                          className="tbtn tbtn-s"
                          style={{ padding: '16px', flexDirection: 'column', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
                          onClick={() => {
                            onNav('s-shorecomm');
                            onTab('shr', 1);
                          }}
                        >
                          <i className="fa-solid fa-satellite-dish" style={{ fontSize: '20px' }}></i>
                          Shore Message
                        </button>
                        <button
                          type="button"
                          className="tbtn tbtn-d"
                          style={{ padding: '16px', flexDirection: 'column', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
                          onClick={() => {
                            onNav('s-deficiency');
                            onTab('def', 0);
                          }}
                        >
                          <i className="fa-solid fa-list-check" style={{ fontSize: '20px' }}></i>
                          Deficiency
                        </button>
                      </div>
                      <h4 id="mp-quick-noon-form" style={{ marginTop: '16px' }}>
                        Quick Noon Report Entry
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Date
                          </label>
                          <input type="date" defaultValue="2026-06-03" />
                        </div>
                        <div className="fi">
                          <label>
                            Position (Lat)
                          </label>
                          <input type="text" defaultValue="25°12.3'N" />
                        </div>
                        <div className="fi">
                          <label>
                            Position (Lon)
                          </label>
                          <input type="text" defaultValue="55°16.8'E" />
                        </div>
                        <div className="fi">
                          <label>
                            Course
                          </label>
                          <input type="text" defaultValue="145°T" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Speed (kts)
                          </label>
                          <input type="number" defaultValue="12.4" step="0.1" />
                        </div>
                        <div className="fi">
                          <label>
                            Distance Run (NM)
                          </label>
                          <input type="number" defaultValue="298" />
                        </div>
                        <div className="fi">
                          <label>
                            HFO ROB (MT)
                          </label>
                          <input type="number" defaultValue="1245" />
                        </div>
                        <div className="fi">
                          <label>
                            Weather
                          </label>
                          <select>
                            <option>
                              Fair
                            </option>
                            <option>
                              Moderate
                            </option>
                            <option>
                              Rough
                            </option>
                            <option>
                              Storm
                            </option>
                          </select>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="tbtn tbtn-p"
                        onClick={() => toast.success('Noon report submitted successfully')}
                      >
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Noon Report
                      </button>
                    </div>
                  </div>
    </>
  );
};

export default DashboardScreen;
