import React from 'react';

const MaintScheduleScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-calendar-check" style={{ color: 'var(--brand)' }}></i>
                  Maintenance Schedule
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['mt'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('mt', 0)}>
                  Weekly Plan
                </button>
                <button type="button" className={`tb${(activeTabs['mt'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('mt', 1)}>
                  Monthly Plan
                </button>
                <button type="button" className={`tb${(activeTabs['mt'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('mt', 2)}>
                  Calendar View
                </button>
                <button type="button" className={`tb${(activeTabs['mt'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('mt', 3)}>
                  Compliance
                </button>
              </div>
              <div className={`tp${(activeTabs['mt'] ?? 0) === 0 ? ' active' : ''}`} id="mt-0">
                <h4 style={{ marginBottom: '10px' }}>
                  Week 25 â€” 10-16 Jun 2024
                </h4>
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
                        Equipment
                      </th>
                      <th>
                        Est. Hours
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
                        IR testing â€” steering & thruster motors
                      </td>
                      <td>
                        Motors
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        <span className="status status-good">
                          Done
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Tue 11
                      </td>
                      <td>
                        Navigation lights spare check
                      </td>
                      <td>
                        Lighting
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="status status-good">
                          Done
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Wed 12
                      </td>
                      <td>
                        IR testing â€” ER vent fans
                      </td>
                      <td>
                        Motors
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        <span className="status status-good">
                          Done
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Thu 13
                      </td>
                      <td>
                        DG4 return to service
                      </td>
                      <td>
                        Emergency SB
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        <span className="status status-good">
                          Done
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fri 14
                      </td>
                      <td>
                        MSB thermographic survey
                      </td>
                      <td>
                        Main SB
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        <span className="status status-warning">
                          Today
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Sat 15
                      </td>
                      <td>
                        UPS battery checks â€” all units
                      </td>
                      <td>
                        UPS
                      </td>
                      <td>
                        3
                      </td>
                      <td>
                        <span className="status status-info">
                          Planned
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Sun 16
                      </td>
                      <td>
                        Emergency generator load test
                      </td>
                      <td>
                        Emerg Gen
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        <span className="status status-info">
                          Planned
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['mt'] ?? 0) === 1 ? ' active' : ''}`} id="mt-1">
                <h4 style={{ marginBottom: '10px' }}>
                  June 2024
                </h4>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Week
                      </th>
                      <th>
                        Focus Area
                      </th>
                      <th>
                        Major Jobs
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        W23 (3-9)
                      </td>
                      <td>
                        Navigation Electronics
                      </td>
                      <td>
                        ECDIS chart update, AIS test
                      </td>
                      <td>
                        <span className="status status-good">
                          Complete
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        W24 (10-16)
                      </td>
                      <td>
                        Motors & Switchboard
                      </td>
                      <td>
                        IR testing, thermographic survey, DG4 return
                      </td>
                      <td>
                        <span className="status status-warning">
                          In Progress
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        W25 (17-23)
                      </td>
                      <td>
                        PLC & Automation
                      </td>
                      <td>
                        PLC backup, HVAC controller check
                      </td>
                      <td>
                        <span className="status status-info">
                          Planned
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        W26 (24-30)
                      </td>
                      <td>
                        Communication & GMDSS
                      </td>
                      <td>
                        GMDSS monthly test, VSAT antenna check
                      </td>
                      <td>
                        <span className="status status-info">
                          Planned
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['mt'] ?? 0) === 2 ? ' active' : ''}`} id="mt-2">
                <div style={{ background: '#F8F9FA', borderRadius: '8px', padding: '16px', textAlign: 'center' }}>
                  <h4 style={{ marginBottom: '12px' }}>
                    June 2024
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7', gap: '2px', fontSize: '12px' }}>
                    <div style={{ padding: '6px', fontWeight: '700', color: 'var(--text2)' }}>
                      Mon
                    </div>
                    <div style={{ padding: '6px', fontWeight: '700', color: 'var(--text2)' }}>
                      Tue
                    </div>
                    <div style={{ padding: '6px', fontWeight: '700', color: 'var(--text2)' }}>
                      Wed
                    </div>
                    <div style={{ padding: '6px', fontWeight: '700', color: 'var(--text2)' }}>
                      Thu
                    </div>
                    <div style={{ padding: '6px', fontWeight: '700', color: 'var(--text2)' }}>
                      Fri
                    </div>
                    <div style={{ padding: '6px', fontWeight: '700', color: 'var(--text2)' }}>
                      Sat
                    </div>
                    <div style={{ padding: '6px', fontWeight: '700', color: 'var(--text2)' }}>
                      Sun
                    </div>
                    <div style={{ padding: '6px', color: 'var(--text2)' }}></div>
                    <div style={{ padding: '6px', color: 'var(--text2)' }}></div>
                    <div style={{ padding: '6px', color: 'var(--text2)' }}></div>
                    <div style={{ padding: '6px', color: 'var(--text2)' }}></div>
                    <div style={{ padding: '6px', color: 'var(--text2)' }}></div>
                    <div style={{ padding: '6px' }}>
                      1
                    </div>
                    <div style={{ padding: '6px' }}>
                      2
                    </div>
                    <div style={{ padding: '6px' }}>
                      3
                    </div>
                    <div style={{ padding: '6px' }}>
                      4
                    </div>
                    <div style={{ padding: '6px' }}>
                      5
                    </div>
                    <div style={{ padding: '6px' }}>
                      6
                    </div>
                    <div style={{ padding: '6px', background: '#E8F5E9', borderRadius: '4px' }}>
                      7
                    </div>
                    <div style={{ padding: '6px' }}>
                      8
                    </div>
                    <div style={{ padding: '6px' }}>
                      9
                    </div>
                    <div style={{ padding: '6px', background: '#E3F2FD', borderRadius: '4px' }}>
                      10
                    </div>
                    <div style={{ padding: '6px' }}>
                      11
                    </div>
                    <div style={{ padding: '6px', background: '#E3F2FD', borderRadius: '4px' }}>
                      12
                    </div>
                    <div style={{ padding: '6px', background: '#E3F2FD', borderRadius: '4px' }}>
                      13
                    </div>
                    <div style={{ padding: '6px', background: '#EDE7F6', borderRadius: '4px', fontWeight: '700', color: 'var(--brand)' }}>
                      14
                    </div>
                    <div style={{ padding: '6px', background: '#FFF3E0', borderRadius: '4px' }}>
                      15
                    </div>
                    <div style={{ padding: '6px', background: '#FFF3E0', borderRadius: '4px' }}>
                      16
                    </div>
                    <div style={{ padding: '6px' }}>
                      17
                    </div>
                    <div style={{ padding: '6px', background: '#E3F2FD', borderRadius: '4px' }}>
                      18
                    </div>
                    <div style={{ padding: '6px' }}>
                      19
                    </div>
                    <div style={{ padding: '6px', background: '#E3F2FD', borderRadius: '4px' }}>
                      20
                    </div>
                    <div style={{ padding: '6px' }}>
                      21
                    </div>
                    <div style={{ padding: '6px' }}>
                      22
                    </div>
                    <div style={{ padding: '6px' }}>
                      23
                    </div>
                    <div style={{ padding: '6px', background: '#E3F2FD', borderRadius: '4px' }}>
                      24
                    </div>
                    <div style={{ padding: '6px' }}>
                      25
                    </div>
                    <div style={{ padding: '6px' }}>
                      26
                    </div>
                    <div style={{ padding: '6px' }}>
                      27
                    </div>
                    <div style={{ padding: '6px', background: '#E3F2FD', borderRadius: '4px' }}>
                      28
                    </div>
                    <div style={{ padding: '6px' }}>
                      29
                    </div>
                    <div style={{ padding: '6px' }}>
                      30
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '12px', fontSize: '11px' }}>
                    <span>
                      <span style={{ display: 'inline-block', width: '12px', height: '12px', background: '#EDE7F6', borderRadius: '3px', verticalAlign: 'middle' }}></span>
                      Today
                    </span>
                    <span>
                      <span style={{ display: 'inline-block', width: '12px', height: '12px', background: '#E3F2FD', borderRadius: '3px', verticalAlign: 'middle' }}></span>
                      Scheduled
                    </span>
                    <span>
                      <span style={{ display: 'inline-block', width: '12px', height: '12px', background: '#FFF3E0', borderRadius: '3px', verticalAlign: 'middle' }}></span>
                      Pending
                    </span>
                    <span>
                      <span style={{ display: 'inline-block', width: '12px', height: '12px', background: '#E8F5E9', borderRadius: '3px', verticalAlign: 'middle' }}></span>
                      Completed
                    </span>
                  </div>
                </div>
              </div>
              <div className={`tp${(activeTabs['mt'] ?? 0) === 3 ? ' active' : ''}`} id="mt-3">
                <div className="kpi-grid">
                  <div className="kpi-card green">
                    <h4>
                      PMS Compliance
                    </h4>
                    <div className="value">
                      96.1%
                    </div>
                    <div className="sub">
                      Target: 95%
                    </div>
                  </div>
                  <div className="kpi-card purple">
                    <h4>
                      Jobs Completed MTD
                    </h4>
                    <div className="value">
                      14
                    </div>
                    <div className="sub">
                      of 18 planned
                    </div>
                  </div>
                  <div className="kpi-card red">
                    <h4>
                      Overdue
                    </h4>
                    <div className="value">
                      1
                    </div>
                    <div className="sub">
                      X-band radar cal
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Upcoming (7 days)
                    </h4>
                    <div className="value">
                      5
                    </div>
                    <div className="sub">
                      3 routine, 2 critical
                    </div>
                  </div>
                </div>
              </div>
            </div>
    </>
  );
};

export default MaintScheduleScreen;
