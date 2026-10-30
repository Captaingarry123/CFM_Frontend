import React from 'react';

const DashboardScreen = ({ portalHandlers }) => {
  const { onNav, onTab } = portalHandlers || {};

  return (
  <>
<div className="kpi-grid">
                <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                  <h4>
                    Deck Crew
                  </h4>
                  <div className="val" style={{ color: 'var(--am)' }}>
                    12
                  </div>
                  <div className="sub">
                    All present & fit
                  </div>
                </div>
                <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                  <h4>
                    Cargo Status
                  </h4>
                  <div className="val" style={{ color: 'var(--gn)' }}>
                    87%
                  </div>
                  <div className="sub">
                    Loading — Hold 3 in progress
                  </div>
                </div>
                <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                  <h4>
                    Open Deficiencies
                  </h4>
                  <div className="val" style={{ color: 'var(--bl)' }}>
                    4
                  </div>
                  <div className="sub">
                    2 critical, 2 minor
                  </div>
                </div>
                <div className="kpi" style={{ borderColor: 'var(--rd)' }}>
                  <h4>
                    Overdue Drills
                  </h4>
                  <div className="val" style={{ color: 'var(--rd)' }}>
                    1
                  </div>
                  <div className="sub">
                    Abandon ship — 3 days overdue
                  </div>
                </div>
                <div className="kpi" style={{ borderColor: 'var(--tl)' }}>
                  <h4>
                    LSA/FFA Items
                  </h4>
                  <div className="val" style={{ color: 'var(--tl)' }}>
                    156
                  </div>
                  <div className="sub">
                    3 due for service
                  </div>
                </div>
                <div className="kpi" style={{ borderColor: '#7B1FA2' }}>
                  <h4>
                    Rest Hour Violations
                  </h4>
                  <div className="val" style={{ color: '#7B1FA2' }}>
                    0
                  </div>
                  <div className="sub">
                    Last 7 days — all compliant
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-bolt" style={{ color: 'var(--am)' }}></i>
                    Quick Actions
                  </h3>
                </div>
                <div className="quick-actions">
                  <button type="button" className="qa-btn" onClick={() => onNav('s-cargo')}>
                    <i className="fa-solid fa-boxes-stacked" style={{ color: 'var(--am)' }}></i>
                    <span>
                      Cargo Ops
                    </span>
                  </button>
                  <button
                    type="button"
                    className="qa-btn"
                    onClick={() => {
                      onNav('s-drills');
                      onTab('dr', 0);
                    }}
                  >
                    <i className="fa-solid fa-bell-concierge" style={{ color: 'var(--rd)' }}></i>
                    <span>
                      Schedule Drill
                    </span>
                  </button>
                  <button type="button" className="qa-btn" onClick={() => onNav('s-musterlist')}>
                    <i className="fa-solid fa-list-check" style={{ color: 'var(--gn)' }}></i>
                    <span>
                      Muster List
                    </span>
                  </button>
                  <button type="button" className="qa-btn" onClick={() => onNav('s-resthours')}>
                    <i className="fa-solid fa-bed" style={{ color: 'var(--bl)' }}></i>
                    <span>
                      Hours of Rest
                    </span>
                  </button>
                  <button type="button" className="qa-btn" onClick={() => onNav('s-deckmaint')}>
                    <i className="fa-solid fa-wrench" style={{ color: 'var(--tl)' }}></i>
                    <span>
                      Deck Maint.
                    </span>
                  </button>
                  <button
                    type="button"
                    className="qa-btn"
                    onClick={() => {
                      onNav('s-ptw');
                      onTab('pw', 1);
                    }}
                  >
                    <i className="fa-solid fa-lock" style={{ color: '#7B1FA2' }}></i>
                    <span>
                      Issue PTW
                    </span>
                  </button>
                  <button
                    type="button"
                    className="qa-btn"
                    onClick={() => {
                      onNav('s-risk');
                      onTab('ra', 1);
                    }}
                  >
                    <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--warn)' }}></i>
                    <span>
                      Risk Assessment
                    </span>
                  </button>
                  <button
                    type="button"
                    className="qa-btn"
                    onClick={() => {
                      onNav('s-shorecomm');
                      onTab('sk', 1);
                    }}
                  >
                    <i className="fa-solid fa-satellite-dish" style={{ color: 'var(--info)' }}></i>
                    <span>
                      Shore Comm
                    </span>
                  </button>
                </div>
              </div>
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-calendar-check" style={{ color: 'var(--am)' }}></i>
                    Today's Schedule
                  </h3>
                </div>
                <table className="tbl">
                  <tr>
                    <th>
                      Time
                    </th>
                    <th>
                      Activity
                    </th>
                    <th>
                      Location
                    </th>
                    <th>
                      Status
                    </th>
                  </tr>
                  <tr>
                    <td>
                      06:00
                    </td>
                    <td>
                      Morning round — deck inspection
                    </td>
                    <td>
                      Main Deck
                    </td>
                    <td>
                      <span className="b gn">
                        Completed
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      08:00
                    </td>
                    <td>
                      Cargo loading supervision — Hold 3
                    </td>
                    <td>
                      Cargo Hold
                    </td>
                    <td>
                      <span className="b am">
                        In Progress
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      10:00
                    </td>
                    <td>
                      Safety meeting with Bosun
                    </td>
                    <td>
                      Chief Mate Office
                    </td>
                    <td>
                      <span className="b bl">
                        Upcoming
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      11:00
                    </td>
                    <td>
                      Fire drill preparation
                    </td>
                    <td>
                      Muster Station
                    </td>
                    <td>
                      <span className="b bl">
                        Upcoming
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      14:00
                    </td>
                    <td>
                      PSC checklist review
                    </td>
                    <td>
                      Bridge
                    </td>
                    <td>
                      <span className="b bl">
                        Upcoming
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      16:00
                    </td>
                    <td>
                      Deck maintenance — paint touch-up fwd
                    </td>
                    <td>
                      Forecastle
                    </td>
                    <td>
                      <span className="b gy">
                        Scheduled
                      </span>
                    </td>
                  </tr>
                </table>
              </div>
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-bell" style={{ color: 'var(--rd)' }}></i>
                    Alerts & Notifications
                  </h3>
                </div>
                <table className="tbl">
                  <tr>
                    <th>
                      Alert
                    </th>
                    <th>
                      Category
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
                      Abandon ship drill overdue by 3 days
                    </td>
                    <td>
                      Drills
                    </td>
                    <td>
                      <span className="b rd">
                        Critical
                      </span>
                    </td>
                    <td>
                      <button className="tbtn tbtn-sm tbtn-p nav-static" aria-disabled="true">
                        Schedule Now
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Liferaft #2 annual service due in 5 days
                    </td>
                    <td>
                      LSA
                    </td>
                    <td>
                      <span className="b am">
                        High
                      </span>
                    </td>
                    <td>
                      <button className="tbtn tbtn-sm tbtn-s nav-static" aria-disabled="true">
                        View
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      AB Osei — rest hour warning (9.5 hrs in 24)
                    </td>
                    <td>
                      HoR
                    </td>
                    <td>
                      <span className="b am">
                        High
                      </span>
                    </td>
                    <td>
                      <button className="tbtn tbtn-sm tbtn-s nav-static" aria-disabled="true">
                        Review
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Cargo plan update required — next port change
                    </td>
                    <td>
                      Cargo
                    </td>
                    <td>
                      <span className="b bl">
                        Medium
                      </span>
                    </td>
                    <td>
                      <button className="tbtn tbtn-sm tbtn-s nav-static" aria-disabled="true">
                        Update
                      </button>
                    </td>
                  </tr>
                </table>
              </div>
  </>
  );
};

export default DashboardScreen;
