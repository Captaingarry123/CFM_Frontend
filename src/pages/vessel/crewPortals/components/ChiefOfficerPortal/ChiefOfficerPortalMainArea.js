import React from 'react';

const ChiefOfficerPortalMainArea = ({ portalHandlers, contentRef, pageTitle, sessionInfo, handleRootClick }) => (
  <div className="main" onClick={handleRootClick}>
    <div className="topbar">
      <h2 id="page-title">{pageTitle}</h2>
      <div className="topbar-actions">
        <span className="badge-role">C/O — Chief Officer</span>
        <span>
          <i className="fa-solid fa-bell" style={{ color: 'var(--text2)', cursor: 'pointer' }} aria-hidden />
        </span>
        <span className="tbadge">9</span>
        <span>
          <i className="fa-solid fa-circle-user" style={{ fontSize: '22px', color: 'var(--brand)', cursor: 'pointer' }} aria-hidden />
        </span>
        <button type="button" className="co-logout-btn" title="Sign out">
          <i className="fa-solid fa-right-from-bracket" aria-hidden />
          Logout
        </button>
      </div>
    </div>
    <div className="content" ref={contentRef}>
            <div className={`screen${portalHandlers.activeScreen === 's-dash' ? ' active' : ''}`} id="s-dash">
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
                  <div className="qa-btn">
                    <i className="fa-solid fa-boxes-stacked" style={{ color: 'var(--am)' }}></i>
                    <span>
                      Cargo Ops
                    </span>
                  </div>
                  <div className="qa-btn">
                    <i className="fa-solid fa-bell-concierge" style={{ color: 'var(--rd)' }}></i>
                    <span>
                      Schedule Drill
                    </span>
                  </div>
                  <div className="qa-btn">
                    <i className="fa-solid fa-list-check" style={{ color: 'var(--gn)' }}></i>
                    <span>
                      Muster List
                    </span>
                  </div>
                  <div className="qa-btn">
                    <i className="fa-solid fa-bed" style={{ color: 'var(--bl)' }}></i>
                    <span>
                      Hours of Rest
                    </span>
                  </div>
                  <div className="qa-btn">
                    <i className="fa-solid fa-wrench" style={{ color: 'var(--tl)' }}></i>
                    <span>
                      Deck Maint.
                    </span>
                  </div>
                  <div className="qa-btn">
                    <i className="fa-solid fa-lock" style={{ color: '#7B1FA2' }}></i>
                    <span>
                      Issue PTW
                    </span>
                  </div>
                  <div className="qa-btn">
                    <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--warn)' }}></i>
                    <span>
                      Risk Assessment
                    </span>
                  </div>
                  <div className="qa-btn">
                    <i className="fa-solid fa-satellite-dish" style={{ color: 'var(--info)' }}></i>
                    <span>
                      Shore Comm
                    </span>
                  </div>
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
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-pms' ? ' active' : ''}`} id="s-pms">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-cogs" style={{ color: 'var(--am)' }}></i>
                    TechDex PMS Overview
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pm'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('pm', 0)}>
                    PMS Dashboard
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pm'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('pm', 1)}>
                    Deck Maintenance Jobs
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pm'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('pm', 2)}>
                    Compliance Trend
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pm'] ?? 0) === 0 ? ' active' : ''}`} id="pm-0">
                  <div className="info-bar" style={{ background: '#FFF3E0', borderColor: '#E65100' }}>
                    <i className="fa-solid fa-cogs" style={{ color: 'var(--am)' }}></i>
                    <strong>
                      TechDex PMS
                    </strong>
                    is a standalone platform. Use the dashboard below for quick overview, or launch the full application.
                  </div>
                  <div style={{ textAlign: 'center', margin: '16px 0' }}>
                    <button className="tbtn tbtn-p" style={{ padding: '12px 32px', fontSize: '14px' }}>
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
                <div className={`tp${(portalHandlers.activeTabs['pm'] ?? 0) === 1 ? ' active' : ''}`} id="pm-1">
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
                <div className={`tp${(portalHandlers.activeTabs['pm'] ?? 0) === 2 ? ' active' : ''}`} id="pm-2">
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
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-deckcrew' ? ' active' : ''}`} id="s-deckcrew">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-users" style={{ color: 'var(--am)' }}></i>
                    Deck Crew Overview
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-plus"></i>
                      Add Note
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('dc', 0)}>
                    All Deck Crew
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('dc', 1)}>
                    Watch Assignment
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('dc', 2)}>
                    Certificates & Endorsements
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dc'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('dc', 3)}>
                    Crew Profile
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dc'] ?? 0) === 0 ? ' active' : ''}`} id="dc-0">
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                      <h4>
                        Total Deck Crew
                      </h4>
                      <div className="val" style={{ color: 'var(--am)' }}>
                        12
                      </div>
                      <div className="sub">
                        Including C/O
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        Fit for Duty
                      </h4>
                      <div className="val" style={{ color: 'var(--gn)' }}>
                        12
                      </div>
                      <div className="sub">
                        All crew operational
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Avg Contract
                      </h4>
                      <div className="val" style={{ color: 'var(--bl)' }}>
                        4.2m
                      </div>
                      <div className="sub">
                        Months remaining
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--rd)' }}>
                      <h4>
                        Certs Expiring
                      </h4>
                      <div className="val" style={{ color: 'var(--rd)' }}>
                        2
                      </div>
                      <div className="sub">
                        Within 30 days
                      </div>
                    </div>
                  </div>
                  <table className="tbl dc-crew-table">
                    <tr>
                      <th>
                        Rank
                      </th>
                      <th>
                        Name
                      </th>
                      <th>
                        Nationality
                      </th>
                      <th>
                        Join Date
                      </th>
                      <th>
                        Contract End
                      </th>
                      <th>
                        Watch
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr className="dc-crew-row" data-crew-id="co-raghavan" style={{ background: '#FFF3E0' }}>
                      <td>
                        <strong>
                          C/O
                        </strong>
                      </td>
                      <td>
                        S. Raghavan
                      </td>
                      <td>
                        Indian
                      </td>
                      <td>
                        01 Mar 2026
                      </td>
                      <td>
                        01 Sep 2026
                      </td>
                      <td>
                        04-08
                      </td>
                      <td>
                        <span className="b gn">
                          On Board
                        </span>
                      </td>
                    </tr>
                    <tr className="dc-crew-row" data-crew-id="2o-tanaka">
                      <td>
                        2/O
                      </td>
                      <td>
                        K. Tanaka
                      </td>
                      <td>
                        Japanese
                      </td>
                      <td>
                        15 Feb 2026
                      </td>
                      <td>
                        15 Aug 2026
                      </td>
                      <td>
                        12-04
                      </td>
                      <td>
                        <span className="b gn">
                          On Board
                        </span>
                      </td>
                    </tr>
                    <tr className="dc-crew-row" data-crew-id="3o-fernandez">
                      <td>
                        3/O
                      </td>
                      <td>
                        R. Fernandez
                      </td>
                      <td>
                        Filipino
                      </td>
                      <td>
                        20 Mar 2026
                      </td>
                      <td>
                        20 Sep 2026
                      </td>
                      <td>
                        08-12
                      </td>
                      <td>
                        <span className="b gn">
                          On Board
                        </span>
                      </td>
                    </tr>
                    <tr className="dc-crew-row" data-crew-id="bosun-osei">
                      <td>
                        Bosun
                      </td>
                      <td>
                        B. Osei
                      </td>
                      <td>
                        Ghanaian
                      </td>
                      <td>
                        10 Jan 2026
                      </td>
                      <td>
                        10 Jul 2026
                      </td>
                      <td>
                        Day Work
                      </td>
                      <td>
                        <span className="b gn">
                          On Board
                        </span>
                      </td>
                    </tr>
                    <tr className="dc-crew-row" data-crew-id="ab-volkov">
                      <td>
                        AB 1
                      </td>
                      <td>
                        M. Volkov
                      </td>
                      <td>
                        Ukrainian
                      </td>
                      <td>
                        05 Apr 2026
                      </td>
                      <td>
                        05 Oct 2026
                      </td>
                      <td>
                        04-08
                      </td>
                      <td>
                        <span className="b gn">
                          On Board
                        </span>
                      </td>
                    </tr>
                    <tr className="dc-crew-row" data-crew-id="ab-santos">
                      <td>
                        AB 2
                      </td>
                      <td>
                        J. Santos
                      </td>
                      <td>
                        Filipino
                      </td>
                      <td>
                        12 Mar 2026
                      </td>
                      <td>
                        12 Sep 2026
                      </td>
                      <td>
                        12-04
                      </td>
                      <td>
                        <span className="b gn">
                          On Board
                        </span>
                      </td>
                    </tr>
                    <tr className="dc-crew-row" data-crew-id="ab-popov">
                      <td>
                        AB 3
                      </td>
                      <td>
                        A. Popov
                      </td>
                      <td>
                        Russian
                      </td>
                      <td>
                        01 May 2026
                      </td>
                      <td>
                        01 Nov 2026
                      </td>
                      <td>
                        08-12
                      </td>
                      <td>
                        <span className="b gn">
                          On Board
                        </span>
                      </td>
                    </tr>
                    <tr className="dc-crew-row" data-crew-id="os-mensah">
                      <td>
                        OS 1
                      </td>
                      <td>
                        D. Mensah
                      </td>
                      <td>
                        Ghanaian
                      </td>
                      <td>
                        15 Apr 2026
                      </td>
                      <td>
                        15 Oct 2026
                      </td>
                      <td>
                        04-08
                      </td>
                      <td>
                        <span className="b gn">
                          On Board
                        </span>
                      </td>
                    </tr>
                    <tr className="dc-crew-row" data-crew-id="os-nguyen">
                      <td>
                        OS 2
                      </td>
                      <td>
                        L. Nguyen
                      </td>
                      <td>
                        Vietnamese
                      </td>
                      <td>
                        20 May 2026
                      </td>
                      <td>
                        20 Nov 2026
                      </td>
                      <td>
                        12-04
                      </td>
                      <td>
                        <span className="b gn">
                          On Board
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dc'] ?? 0) === 1 ? ' active' : ''}`} id="dc-1">
                  <div className="section-title">
                    <i className="fa-solid fa-clock"></i>
                    Deck Watch Rotation
                  </div>
                  <div className="watch-grid">
                    <div className="watch-card watch-card--am">
                      <div className="watch-card-time">
                        04:00 – 08:00 Watch
                      </div>
                      <div className="watch-card-officer">
                        C/O S. Raghavan
                      </div>
                      <div className="watch-card-crew">
                        AB M. Volkov + OS D. Mensah
                      </div>
                    </div>
                    <div className="watch-card watch-card--bl">
                      <div className="watch-card-time">
                        12:00 – 04:00 Watch
                      </div>
                      <div className="watch-card-officer">
                        2/O K. Tanaka
                      </div>
                      <div className="watch-card-crew">
                        AB J. Santos + OS L. Nguyen
                      </div>
                    </div>
                    <div className="watch-card watch-card--gn">
                      <div className="watch-card-time">
                        08:00 – 12:00 Watch
                      </div>
                      <div className="watch-card-officer">
                        3/O R. Fernandez
                      </div>
                      <div className="watch-card-crew">
                        AB A. Popov
                      </div>
                    </div>
                  </div>
                  <div className="watch-day-workers">
                    <div className="watch-day-workers-title">
                      Day Workers
                    </div>
                    <p>
                      Bosun B. Osei — 08:00 to 17:00 (deck maintenance, cargo ops, stores)
                    </p>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dc'] ?? 0) === 2 ? ' active' : ''}`} id="dc-2">
                  <div className="section-title">
                    <i className="fa-solid fa-certificate"></i>
                    Certificate Status — Deck Department
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Crew
                      </th>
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
                        S. Raghavan
                      </td>
                      <td>
                        CoC — Chief Mate (Unlimited)
                      </td>
                      <td>
                        MUM-CM-2019-4521
                      </td>
                      <td>
                        15 Mar 2019
                      </td>
                      <td>
                        14 Mar 2029
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        K. Tanaka
                      </td>
                      <td>
                        CoC — OOW (Unlimited)
                      </td>
                      <td>
                        JPN-OOW-2021-7832
                      </td>
                      <td>
                        01 Jun 2021
                      </td>
                      <td>
                        31 May 2031
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        R. Fernandez
                      </td>
                      <td>
                        CoC — OOW (Unlimited)
                      </td>
                      <td>
                        PHL-OOW-2022-1456
                      </td>
                      <td>
                        15 Jan 2022
                      </td>
                      <td>
                        14 Jan 2027
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        B. Osei
                      </td>
                      <td>
                        STCW — AB Certificate
                      </td>
                      <td>
                        GHA-AB-2018-3367
                      </td>
                      <td>
                        01 Aug 2018
                      </td>
                      <td>
                        31 Jul 2026
                      </td>
                      <td>
                        <span className="b am">
                          Expiring Soon
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M. Volkov
                      </td>
                      <td>
                        STCW — AB Certificate
                      </td>
                      <td>
                        UKR-AB-2020-8812
                      </td>
                      <td>
                        10 Oct 2020
                      </td>
                      <td>
                        09 Jul 2026
                      </td>
                      <td>
                        <span className="b rd">
                          Expiring &lt;30d
                        </span>
                      </td>
                    </tr>
                  </table>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-download"></i>
                      Export Certificate Matrix
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-envelope"></i>
                      Notify Crewing Office
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dc'] ?? 0) === 3 ? ' active' : ''}`} id="dc-3">
                  <div className="section-title">
                    <i className="fa-solid fa-user"></i>
                    Crew Profile View
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Select Crew Member
                      </label>
                      <select id="dc-crew-select">
                        <option value="">
                          Select...
                        </option>
                        <option value="co-raghavan">
                          C/O S. Raghavan
                        </option>
                        <option value="2o-tanaka">
                          2/O K. Tanaka
                        </option>
                        <option value="3o-fernandez">
                          3/O R. Fernandez
                        </option>
                        <option value="bosun-osei">
                          Bosun B. Osei
                        </option>
                        <option value="ab-volkov">
                          AB 1 M. Volkov
                        </option>
                        <option value="ab-santos">
                          AB 2 J. Santos
                        </option>
                        <option value="ab-popov">
                          AB 3 A. Popov
                        </option>
                        <option value="os-mensah">
                          OS 1 D. Mensah
                        </option>
                        <option value="os-nguyen">
                          OS 2 L. Nguyen
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="info-bar dc-profile-hint" id="dc-profile-hint">
                    <i className="fa-solid fa-info-circle" style={{ color: 'var(--am)' }}></i>
                    Select a crew member to view their full profile, sea service, certificates, and appraisal history.
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Full Name
                      </label>
                      <input type="text" id="dc-profile-name" readOnly placeholder="—" />
                    </div>
                    <div className="fi">
                      <label>
                        Rank
                      </label>
                      <input type="text" id="dc-profile-rank" readOnly placeholder="—" />
                    </div>
                    <div className="fi">
                      <label>
                        Nationality
                      </label>
                      <input type="text" id="dc-profile-nationality" readOnly placeholder="—" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Passport No.
                      </label>
                      <input type="text" id="dc-profile-passport" readOnly placeholder="—" />
                    </div>
                    <div className="fi">
                      <label>
                        Seaman Book No.
                      </label>
                      <input type="text" id="dc-profile-seaman" readOnly placeholder="—" />
                    </div>
                    <div className="fi">
                      <label>
                        CDC No.
                      </label>
                      <input type="text" id="dc-profile-cdc" readOnly placeholder="—" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-watchschedule' ? ' active' : ''}`} id="s-watchschedule">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-clock" style={{ color: 'var(--bl)' }}></i>
                    Watch Schedule
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-pen"></i>
                      Edit
                    </button>
                    <button className="tbtn tbtn-s tbtn-sm">
                      <i className="fa-solid fa-print"></i>
                      Print
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ws'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ws', 0)}>
                    Current Watch Bill
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ws'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ws', 1)}>
                    Port Watch
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ws'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ws', 2)}>
                    Weekly Overtime
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ws'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ws', 3)}>
                    Edit Schedule
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ws'] ?? 0) === 0 ? ' active' : ''}`} id="ws-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Sea Watch Bill — Current Voyage
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Watch
                      </th>
                      <th>
                        OOW
                      </th>
                      <th>
                        Rating 1
                      </th>
                      <th>
                        Rating 2
                      </th>
                      <th>
                        Lookout
                      </th>
                    </tr>
                    <tr style={{ background: '#FFF3E0' }}>
                      <td>
                        <strong>
                          04–08 / 16–20
                        </strong>
                      </td>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        AB M. Volkov
                      </td>
                      <td>
                        OS D. Mensah
                      </td>
                      <td>
                        OS D. Mensah
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          12–04 / 00–04
                        </strong>
                      </td>
                      <td>
                        2/O K. Tanaka
                      </td>
                      <td>
                        AB J. Santos
                      </td>
                      <td>
                        OS L. Nguyen
                      </td>
                      <td>
                        OS L. Nguyen
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          08–12 / 20–00
                        </strong>
                      </td>
                      <td>
                        3/O R. Fernandez
                      </td>
                      <td>
                        AB A. Popov
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        AB A. Popov
                      </td>
                    </tr>
                  </table>
                  <div className="info-bar" style={{ background: '#E3F2FD', borderColor: 'var(--bl)' }}>
                    <i className="fa-solid fa-info-circle" style={{ color: 'var(--bl)' }}></i>
                    Bosun B. Osei works day shifts (08:00–17:00). AB 3 doubles as cargo watch when in port.
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ws'] ?? 0) === 1 ? ' active' : ''}`} id="ws-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Port Watch Bill
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Watch
                      </th>
                      <th>
                        Duty Officer
                      </th>
                      <th>
                        Duty AB
                      </th>
                      <th>
                        Gangway Watch
                      </th>
                      <th>
                        Cargo Watch
                      </th>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          00–06
                        </strong>
                      </td>
                      <td>
                        3/O R. Fernandez
                      </td>
                      <td>
                        AB A. Popov
                      </td>
                      <td>
                        OS L. Nguyen
                      </td>
                      <td>
                        AB A. Popov
                      </td>
                    </tr>
                    <tr style={{ background: '#FFF3E0' }}>
                      <td>
                        <strong>
                          06–12
                        </strong>
                      </td>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        AB M. Volkov
                      </td>
                      <td>
                        OS D. Mensah
                      </td>
                      <td>
                        AB M. Volkov
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          12–18
                        </strong>
                      </td>
                      <td>
                        2/O K. Tanaka
                      </td>
                      <td>
                        AB J. Santos
                      </td>
                      <td>
                        OS D. Mensah
                      </td>
                      <td>
                        AB J. Santos
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          18–00
                        </strong>
                      </td>
                      <td>
                        3/O R. Fernandez
                      </td>
                      <td>
                        AB A. Popov
                      </td>
                      <td>
                        OS L. Nguyen
                      </td>
                      <td>
                        AB A. Popov
                      </td>
                    </tr>
                  </table>
                  <div className="info-bar" style={{ background: '#FFF3E0', borderColor: 'var(--am)' }}>
                    <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--am)' }}></i>
                    Cargo watch required during all loading/discharge operations per Master's Standing Orders.
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ws'] ?? 0) === 2 ? ' active' : ''}`} id="ws-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Weekly Overtime Summary — Deck Department
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Crew
                      </th>
                      <th>
                        Mon
                      </th>
                      <th>
                        Tue
                      </th>
                      <th>
                        Wed
                      </th>
                      <th>
                        Thu
                      </th>
                      <th>
                        Fri
                      </th>
                      <th>
                        Sat
                      </th>
                      <th>
                        Sun
                      </th>
                      <th>
                        Total OT
                      </th>
                    </tr>
                    <tr>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        1.5
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        3.0
                      </td>
                      <td>
                        1.0
                      </td>
                      <td>
                        2.5
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <strong>
                          12.0
                        </strong>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bosun B. Osei
                      </td>
                      <td>
                        3.0
                      </td>
                      <td>
                        2.5
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        2.5
                      </td>
                      <td>
                        3.0
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <strong>
                          15.0
                        </strong>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AB M. Volkov
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        1.5
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        1.5
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <strong>
                          11.0
                        </strong>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AB J. Santos
                      </td>
                      <td>
                        2.5
                      </td>
                      <td>
                        1.5
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        2.5
                      </td>
                      <td>
                        1.0
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <strong>
                          11.5
                        </strong>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AB A. Popov
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        1.5
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        2.0
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <strong>
                          11.5
                        </strong>
                      </td>
                    </tr>
                  </table>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-check"></i>
                      Approve Overtime
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-file-export"></i>
                      Export to Payroll
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ws'] ?? 0) === 3 ? ' active' : ''}`} id="ws-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Edit Watch Schedule
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Schedule Type
                      </label>
                      <select>
                        <option>
                          Sea Watch
                        </option>
                        <option>
                          Port Watch
                        </option>
                        <option>
                          Cargo Watch
                        </option>
                        <option>
                          Anchor Watch
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Effective From
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Effective To
                      </label>
                      <input type="date" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Watch Period
                      </label>
                      <select>
                        <option>
                          04-08 / 16-20
                        </option>
                        <option>
                          12-04 / 00-04
                        </option>
                        <option>
                          08-12 / 20-00
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        OOW
                      </label>
                      <select>
                        <option>
                          C/O S. Raghavan
                        </option>
                        <option>
                          2/O K. Tanaka
                        </option>
                        <option>
                          3/O R. Fernandez
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Rating 1
                      </label>
                      <select>
                        <option>
                          Select...
                        </option>
                        <option>
                          Bosun B. Osei
                        </option>
                        <option>
                          AB M. Volkov
                        </option>
                        <option>
                          AB J. Santos
                        </option>
                        <option>
                          AB A. Popov
                        </option>
                        <option>
                          OS D. Mensah
                        </option>
                        <option>
                          OS L. Nguyen
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Rating 2 / Lookout
                      </label>
                      <select>
                        <option>
                          Select...
                        </option>
                        <option>
                          OS D. Mensah
                        </option>
                        <option>
                          OS L. Nguyen
                        </option>
                      </select>
                    </div>
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Remarks
                      </label>
                      <textarea placeholder="e.g., Modified due to cargo operations at Jebel Ali..."></textarea>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-save"></i>
                      Save Watch Bill
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-print"></i>
                      Print Watch Bill
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-resthours' ? ' active' : ''}`} id="s-resthours">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-bed" style={{ color: 'var(--bl)' }}></i>
                    Hours of Rest
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-s tbtn-sm">
                      <i className="fa-solid fa-file-export"></i>
                      Export
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('hr', 0)}>
                    My Rest Hours
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('hr', 1)}>
                    Compliance Dashboard
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('hr', 2)}>
                    Deck Crew Records
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('hr', 3)}>
                    Review & Approve
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 4 ? ' active' : ''}`} data-tabindex="4" onClick={() => portalHandlers.onTab('hr', 4)}>
                    Non-Conformity Log
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 0 ? ' active' : ''}`} id="hr-0">
                  <div className="info-bar" style={{ background: '#FFF3E0', borderColor: 'var(--am)' }}>
                    <i className="fa-solid fa-user-check" style={{ color: 'var(--am)' }}></i>
                    <strong>
                      C/O S. Raghavan
                    </strong>
                    — Record your own rest and work hours below. Submit daily for Master review.
                  </div>
                  <h4 style={{ marginBottom: '8px' }}>
                    Today — 11 June 2026
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Work Schedule
                      </label>
                      <select>
                        <option>
                          Sea Watch 04-08 / 16-20
                        </option>
                        <option>
                          Port Watch 06-12
                        </option>
                        <option>
                          Day Work
                        </option>
                        <option>
                          Custom
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Date
                      </label>
                      <input type="date" value="2026-06-11" />
                    </div>
                  </div>
                  <div style={{ overflowX: 'auto', margin: '12px 0' }}>
                    <table className="tbl" style={{ minWidth: '900px' }}>
                      <tr>
                        <th>
                          Hour
                        </th>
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
                      <tr>
                        <td>
                          <strong>
                            R/W
                          </strong>
                        </td>
                        <td style={{ background: '#E8F5E9', textAlign: 'center', cursor: 'pointer' }}>
                          R
                        </td>
                        <td style={{ background: '#E8F5E9', textAlign: 'center', cursor: 'pointer' }}>
                          R
                        </td>
                        <td style={{ background: '#E8F5E9', textAlign: 'center', cursor: 'pointer' }}>
                          R
                        </td>
                        <td style={{ background: '#E8F5E9', textAlign: 'center', cursor: 'pointer' }}>
                          R
                        </td>
                        <td style={{ background: '#FFEBEE', textAlign: 'center', cursor: 'pointer' }}>
                          W
                        </td>
                        <td style={{ background: '#FFEBEE', textAlign: 'center', cursor: 'pointer' }}>
                          W
                        </td>
                        <td style={{ background: '#FFEBEE', textAlign: 'center', cursor: 'pointer' }}>
                          W
                        </td>
                        <td style={{ background: '#FFEBEE', textAlign: 'center', cursor: 'pointer' }}>
                          W
                        </td>
                        <td style={{ background: '#E8F5E9', textAlign: 'center', cursor: 'pointer' }}>
                          R
                        </td>
                        <td style={{ background: '#E8F5E9', textAlign: 'center', cursor: 'pointer' }}>
                          R
                        </td>
                        <td style={{ background: '#FFEBEE', textAlign: 'center', cursor: 'pointer' }}>
                          W
                        </td>
                        <td style={{ background: '#FFEBEE', textAlign: 'center', cursor: 'pointer' }}>
                          W
                        </td>
                        <td style={{ background: '#E8F5E9', textAlign: 'center', cursor: 'pointer' }}>
                          R
                        </td>
                        <td style={{ background: '#E8F5E9', textAlign: 'center', cursor: 'pointer' }}>
                          R
                        </td>
                        <td style={{ background: '#E8F5E9', textAlign: 'center', cursor: 'pointer' }}>
                          R
                        </td>
                        <td style={{ background: '#E8F5E9', textAlign: 'center', cursor: 'pointer' }}>
                          R
                        </td>
                        <td style={{ background: '#FFEBEE', textAlign: 'center', cursor: 'pointer' }}>
                          W
                        </td>
                        <td style={{ background: '#FFEBEE', textAlign: 'center', cursor: 'pointer' }}>
                          W
                        </td>
                        <td style={{ background: '#FFEBEE', textAlign: 'center', cursor: 'pointer' }}>
                          W
                        </td>
                        <td style={{ background: '#FFEBEE', textAlign: 'center', cursor: 'pointer' }}>
                          W
                        </td>
                        <td style={{ background: '#E8F5E9', textAlign: 'center', cursor: 'pointer' }}>
                          R
                        </td>
                        <td style={{ background: '#E8F5E9', textAlign: 'center', cursor: 'pointer' }}>
                          R
                        </td>
                        <td style={{ background: '#E8F5E9', textAlign: 'center', cursor: 'pointer' }}>
                          R
                        </td>
                        <td style={{ background: '#E8F5E9', textAlign: 'center', cursor: 'pointer' }}>
                          R
                        </td>
                      </tr>
                    </table>
                  </div>
                  <div style={{ display: 'flex', gap: '12px', fontSize: '12px', marginBottom: '12px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ width: '14px', height: '14px', background: '#E8F5E9', border: '1px solid #A5D6A7', borderRadius: '2px' }}></span>
                      Rest (R)
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ width: '14px', height: '14px', background: '#FFEBEE', border: '1px solid #EF9A9A', borderRadius: '2px' }}></span>
                      Work (W)
                    </span>
                  </div>
                  <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(3' }}>
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        Rest in 24h
                      </h4>
                      <div className="val" style={{ fontSize: '20px', color: 'var(--gn)' }}>
                        14 hrs
                      </div>
                      <div className="sub">
                        Min required: 10 hrs ✓
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Work in 24h
                      </h4>
                      <div className="val" style={{ fontSize: '20px', color: 'var(--bl)' }}>
                        10 hrs
                      </div>
                      <div className="sub">
                        Max allowed: 14 hrs ✓
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                      <h4>
                        Rest in 7 days
                      </h4>
                      <div className="val" style={{ fontSize: '20px', color: 'var(--am)' }}>
                        82 hrs
                      </div>
                      <div className="sub">
                        Min required: 77 hrs ✓
                      </div>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Comments (if non-conformity)
                      </label>
                      <textarea placeholder="Reason for non-conformity, if any..."></textarea>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit to Master
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 1 ? ' active' : ''}`} id="hr-1">
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        Deck Crew Compliant
                      </h4>
                      <div className="val" style={{ color: 'var(--gn)' }}>
                        9/9
                      </div>
                      <div className="sub">
                        All within MLC limits
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                      <h4>
                        Warnings (24h)
                      </h4>
                      <div className="val" style={{ color: 'var(--am)' }}>
                        1
                      </div>
                      <div className="sub">
                        AB Osei — 9.5h rest
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--rd)' }}>
                      <h4>
                        Violations (7d)
                      </h4>
                      <div className="val" style={{ color: 'var(--rd)' }}>
                        0
                      </div>
                      <div className="sub">
                        No violations recorded
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Pending Submissions
                      </h4>
                      <div className="val" style={{ color: 'var(--bl)' }}>
                        2
                      </div>
                      <div className="sub">
                        OS Mensah, OS Nguyen
                      </div>
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    Deck Crew — 24-Hour Rest Summary
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Crew
                      </th>
                      <th>
                        Rest (24h)
                      </th>
                      <th>
                        Work (24h)
                      </th>
                      <th>
                        Rest (7d)
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        14.0h
                      </td>
                      <td>
                        10.0h
                      </td>
                      <td>
                        82h
                      </td>
                      <td>
                        <span className="b gn">
                          Compliant
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        2/O K. Tanaka
                      </td>
                      <td>
                        14.5h
                      </td>
                      <td>
                        9.5h
                      </td>
                      <td>
                        84h
                      </td>
                      <td>
                        <span className="b gn">
                          Compliant
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        3/O R. Fernandez
                      </td>
                      <td>
                        13.0h
                      </td>
                      <td>
                        11.0h
                      </td>
                      <td>
                        79h
                      </td>
                      <td>
                        <span className="b gn">
                          Compliant
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bosun B. Osei
                      </td>
                      <td>
                        12.0h
                      </td>
                      <td>
                        12.0h
                      </td>
                      <td>
                        78h
                      </td>
                      <td>
                        <span className="b gn">
                          Compliant
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AB M. Volkov
                      </td>
                      <td>
                        14.0h
                      </td>
                      <td>
                        10.0h
                      </td>
                      <td>
                        83h
                      </td>
                      <td>
                        <span className="b gn">
                          Compliant
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AB J. Santos
                      </td>
                      <td>
                        13.5h
                      </td>
                      <td>
                        10.5h
                      </td>
                      <td>
                        81h
                      </td>
                      <td>
                        <span className="b gn">
                          Compliant
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AB A. Popov
                      </td>
                      <td>
                        14.0h
                      </td>
                      <td>
                        10.0h
                      </td>
                      <td>
                        82h
                      </td>
                      <td>
                        <span className="b gn">
                          Compliant
                        </span>
                      </td>
                    </tr>
                    <tr style={{ background: '#FFF3E0' }}>
                      <td>
                        OS D. Mensah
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
                        <span className="b am">
                          Pending
                        </span>
                      </td>
                    </tr>
                    <tr style={{ background: '#FFF3E0' }}>
                      <td>
                        OS L. Nguyen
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
                        <span className="b am">
                          Pending
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 2 ? ' active' : ''}`} id="hr-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Individual Rest Hour Records — Deck Department
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Select Crew Member
                      </label>
                      <select>
                        <option>
                          All Deck Crew
                        </option>
                        <option>
                          2/O K. Tanaka
                        </option>
                        <option>
                          3/O R. Fernandez
                        </option>
                        <option>
                          Bosun B. Osei
                        </option>
                        <option>
                          AB M. Volkov
                        </option>
                        <option>
                          AB J. Santos
                        </option>
                        <option>
                          AB A. Popov
                        </option>
                        <option>
                          OS D. Mensah
                        </option>
                        <option>
                          OS L. Nguyen
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Period
                      </label>
                      <select>
                        <option>
                          Last 7 Days
                        </option>
                        <option>
                          Last 14 Days
                        </option>
                        <option>
                          Last 30 Days
                        </option>
                        <option>
                          Custom Range
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Status Filter
                      </label>
                      <select>
                        <option>
                          All
                        </option>
                        <option>
                          Compliant
                        </option>
                        <option>
                          Warning
                        </option>
                        <option>
                          Violation
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="info-bar" style={{ background: '#E3F2FD', borderColor: 'var(--bl)' }}>
                    <i className="fa-solid fa-info-circle" style={{ color: 'var(--bl)' }}></i>
                    Each crew member fills their own Hours of Rest record daily. C/O reviews and approves deck department submissions.
                  </div>
                  <table className="tbl">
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
                        Work (24h)
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Submitted
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        2/O K. Tanaka
                      </td>
                      <td>
                        14.5h
                      </td>
                      <td>
                        9.5h
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                      <td>
                        10 Jun 20:00
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Bosun B. Osei
                      </td>
                      <td>
                        12.0h
                      </td>
                      <td>
                        12.0h
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                      <td>
                        10 Jun 18:30
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        AB M. Volkov
                      </td>
                      <td>
                        14.0h
                      </td>
                      <td>
                        10.0h
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                      <td>
                        10 Jun 19:45
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        AB J. Santos
                      </td>
                      <td>
                        13.5h
                      </td>
                      <td>
                        10.5h
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                      <td>
                        10 Jun 21:00
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 3 ? ' active' : ''}`} id="hr-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Pending Approval — Deck Department
                  </h4>
                  <table className="tbl">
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
                        Work (24h)
                      </th>
                      <th>
                        Submitted
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                    <tr>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        2/O K. Tanaka
                      </td>
                      <td>
                        14.5h
                      </td>
                      <td>
                        9.5h
                      </td>
                      <td>
                        11 Jun 08:00
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-p">
                          Approve
                        </button>
                        <button className="tbtn tbtn-sm tbtn-d">
                          Reject
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        3/O R. Fernandez
                      </td>
                      <td>
                        13.0h
                      </td>
                      <td>
                        11.0h
                      </td>
                      <td>
                        11 Jun 08:15
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-p">
                          Approve
                        </button>
                        <button className="tbtn tbtn-sm tbtn-d">
                          Reject
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        Bosun B. Osei
                      </td>
                      <td>
                        12.0h
                      </td>
                      <td>
                        12.0h
                      </td>
                      <td>
                        11 Jun 07:30
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-p">
                          Approve
                        </button>
                        <button className="tbtn tbtn-sm tbtn-d">
                          Reject
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        AB M. Volkov
                      </td>
                      <td>
                        14.0h
                      </td>
                      <td>
                        10.0h
                      </td>
                      <td>
                        11 Jun 08:30
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-p">
                          Approve
                        </button>
                        <button className="tbtn tbtn-sm tbtn-d">
                          Reject
                        </button>
                      </td>
                    </tr>
                  </table>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-check-double"></i>
                      Approve All Compliant
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit to Master
                    </button>
                  </div>
                  <h4 style={{ marginTop: '16px', marginBottom: '10px' }}>
                    Rejection Form
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Crew Member
                      </label>
                      <select>
                        <option>
                          Select crew member...
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Reason for Rejection
                      </label>
                      <textarea placeholder="Explain discrepancy — e.g., work hours do not match cargo log entries..."></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-d">
                    <i className="fa-solid fa-times"></i>
                    Send Back for Correction
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 4 ? ' active' : ''}`} id="hr-4">
                  <h4 style={{ marginBottom: '10px' }}>
                    Non-Conformity Log — Deck Department
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        NCR #
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Crew
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Details
                      </th>
                      <th>
                        Corrective Action
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        NCR-048
                      </td>
                      <td>
                        28 May 2026
                      </td>
                      <td>
                        AB J. Santos
                      </td>
                      <td>
                        Rest &lt; 10h/24h
                      </td>
                      <td>
                        9.0h rest due to extended cargo watch
                      </td>
                      <td>
                        Compensatory rest granted next day — 16h rest
                      </td>
                      <td>
                        <span className="b gn">
                          Closed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        NCR-045
                      </td>
                      <td>
                        15 May 2026
                      </td>
                      <td>
                        Bosun B. Osei
                      </td>
                      <td>
                        Rest &lt; 77h/7d
                      </td>
                      <td>
                        75h rest in 7-day period during dry dock prep
                      </td>
                      <td>
                        Work schedule adjusted, extra rest day provided
                      </td>
                      <td>
                        <span className="b gn">
                          Closed
                        </span>
                      </td>
                    </tr>
                  </table>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-plus"></i>
                      New NCR
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-file-export"></i>
                      Export for PSC
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-crewchange' ? ' active' : ''}`} id="s-crewchange">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-right-left" style={{ color: 'var(--tl)' }}></i>
                    Crew Change — Deck Dept.
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-plus"></i>
                      New Change
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['cx'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('cx', 0)}>
                    Upcoming Changes
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['cx'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('cx', 1)}>
                    Handover Checklist
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['cx'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('cx', 2)}>
                    Sign-On/Off Log
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['cx'] ?? 0) === 0 ? ' active' : ''}`} id="cx-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Upcoming Crew Changes — Deck Department
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Crew
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        Contract End
                      </th>
                      <th>
                        Relief Due
                      </th>
                      <th>
                        Relief Name
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        B. Osei
                      </td>
                      <td>
                        Bosun
                      </td>
                      <td>
                        10 Jul 2026
                      </td>
                      <td>
                        08 Jul 2026
                      </td>
                      <td>
                        P. Asante (Ghanaian)
                      </td>
                      <td>
                        <span className="b gn">
                          Confirmed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M. Volkov
                      </td>
                      <td>
                        AB 1
                      </td>
                      <td>
                        05 Oct 2026
                      </td>
                      <td>
                        03 Oct 2026
                      </td>
                      <td>
                        TBD
                      </td>
                      <td>
                        <span className="b am">
                          Pending
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        J. Santos
                      </td>
                      <td>
                        AB 2
                      </td>
                      <td>
                        12 Sep 2026
                      </td>
                      <td>
                        10 Sep 2026
                      </td>
                      <td>
                        TBD
                      </td>
                      <td>
                        <span className="b gy">
                          Not Started
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['cx'] ?? 0) === 1 ? ' active' : ''}`} id="cx-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Handover Checklist — Departing Crew
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Departing Crew
                      </label>
                      <select>
                        <option>
                          Select...
                        </option>
                        <option>
                          Bosun B. Osei
                        </option>
                        <option>
                          AB M. Volkov
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Relief Crew
                      </label>
                      <input type="text" placeholder="Auto-filled from crew change plan" />
                    </div>
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Completed
                      </th>
                      <th>
                        Verified By
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Cabin handover & inventory
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Tools & equipment returned
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Outstanding work orders briefed
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Watch handover completed
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        OOW
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Safety equipment location briefed
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Personal effects packed
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Sign-off papers completed
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        Master
                      </td>
                    </tr>
                  </table>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-check"></i>
                    Complete Handover
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['cx'] ?? 0) === 2 ? ' active' : ''}`} id="cx-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Sign-On / Sign-Off Log — Deck Department
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Crew
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Port
                      </th>
                      <th>
                        Remarks
                      </th>
                    </tr>
                    <tr>
                      <td>
                        01 May 2026
                      </td>
                      <td>
                        A. Popov
                      </td>
                      <td>
                        AB 3
                      </td>
                      <td>
                        <span className="b gn">
                          Sign-On
                        </span>
                      </td>
                      <td>
                        Rotterdam
                      </td>
                      <td>
                        Joined vessel — familiarization completed
                      </td>
                    </tr>
                    <tr>
                      <td>
                        01 May 2026
                      </td>
                      <td>
                        V. Kozlov
                      </td>
                      <td>
                        AB 3
                      </td>
                      <td>
                        <span className="b rd">
                          Sign-Off
                        </span>
                      </td>
                      <td>
                        Rotterdam
                      </td>
                      <td>
                        Contract completed — good performance
                      </td>
                    </tr>
                    <tr>
                      <td>
                        20 May 2026
                      </td>
                      <td>
                        L. Nguyen
                      </td>
                      <td>
                        OS 2
                      </td>
                      <td>
                        <span className="b gn">
                          Sign-On
                        </span>
                      </td>
                      <td>
                        Singapore
                      </td>
                      <td>
                        First voyage — extra supervision assigned
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-familiarization' ? ' active' : ''}`} id="s-familiarization">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-graduation-cap" style={{ color: 'var(--gn)' }}></i>
                    Familiarization & Safety Induction
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['fm'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('fm', 0)}>
                    Pending Inductions
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['fm'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('fm', 1)}>
                    Familiarization Checklist
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['fm'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('fm', 2)}>
                    Completed Records
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['fm'] ?? 0) === 0 ? ' active' : ''}`} id="fm-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Pending Safety Inductions — Deck Department
                  </h4>
                  <div className="info-bar" style={{ background: '#E8F5E9', borderColor: 'var(--gn)' }}>
                    <i className="fa-solid fa-info-circle" style={{ color: 'var(--gn)' }}></i>
                    Per ISM Code 6.3, all new crew must complete familiarization within 2 weeks of joining. C/O conducts deck department inductions.
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Crew
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        Joined
                      </th>
                      <th>
                        Deadline
                      </th>
                      <th>
                        Progress
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                    <tr>
                      <td>
                        L. Nguyen
                      </td>
                      <td>
                        OS 2
                      </td>
                      <td>
                        20 May 2026
                      </td>
                      <td>
                        03 Jun 2026
                      </td>
                      <td>
                        <span className="b gn">
                          Completed
                        </span>
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        A. Popov
                      </td>
                      <td>
                        AB 3
                      </td>
                      <td>
                        01 May 2026
                      </td>
                      <td>
                        15 May 2026
                      </td>
                      <td>
                        <span className="b gn">
                          Completed
                        </span>
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['fm'] ?? 0) === 1 ? ' active' : ''}`} id="fm-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Familiarization Checklist
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        New Crew Member
                      </label>
                      <select>
                        <option>
                          Select crew member...
                        </option>
                        <option>
                          OS L. Nguyen
                        </option>
                        <option>
                          AB A. Popov
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Conducted By
                      </label>
                      <input type="text" value="C/O S. Raghavan" readOnly style={{ background: '#f5f5f5' }} />
                    </div>
                    <div className="fi">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Done
                      </th>
                      <th>
                        Date
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Emergency escape routes & muster station
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        20 May
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Location of LSA — life rafts, lifebuoys, EPIRB
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        20 May
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Location of FFA — extinguishers, hydrants, BA sets
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        20 May
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Emergency duties on muster list
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        21 May
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Ship-specific safety procedures
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        21 May
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Deck machinery operations — winches, cranes
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        22 May
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring arrangements & dangers
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        22 May
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Enclosed space entry procedures
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        23 May
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Working at height procedures
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        23 May
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo handling safety briefing
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        24 May
                      </td>
                    </tr>
                  </table>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-check"></i>
                    Complete & Sign
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['fm'] ?? 0) === 2 ? ' active' : ''}`} id="fm-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Completed Familiarization Records
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Crew
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        Joined
                      </th>
                      <th>
                        Completed
                      </th>
                      <th>
                        Conducted By
                      </th>
                      <th>
                        Score
                      </th>
                    </tr>
                    <tr>
                      <td>
                        L. Nguyen
                      </td>
                      <td>
                        OS 2
                      </td>
                      <td>
                        20 May 2026
                      </td>
                      <td>
                        28 May 2026
                      </td>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        <span className="b gn">
                          Pass
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        A. Popov
                      </td>
                      <td>
                        AB 3
                      </td>
                      <td>
                        01 May 2026
                      </td>
                      <td>
                        10 May 2026
                      </td>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        <span className="b gn">
                          Pass
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        D. Mensah
                      </td>
                      <td>
                        OS 1
                      </td>
                      <td>
                        15 Apr 2026
                      </td>
                      <td>
                        25 Apr 2026
                      </td>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        <span className="b gn">
                          Pass
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-appraisal' ? ' active' : ''}`} id="s-appraisal">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-star" style={{ color: 'var(--warn)' }}></i>
                    Crew Appraisal — Deck Dept.
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ap'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ap', 0)}>
                    Pending Appraisals
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ap'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ap', 1)}>
                    Appraisal Form
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ap'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ap', 2)}>
                    Completed Appraisals
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ap'] ?? 0) === 0 ? ' active' : ''}`} id="ap-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Pending Appraisals — Deck Department
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Crew
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        Due Date
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                    <tr>
                      <td>
                        B. Osei
                      </td>
                      <td>
                        Bosun
                      </td>
                      <td>
                        30 Jun 2026
                      </td>
                      <td>
                        End of Contract
                      </td>
                      <td>
                        <span className="b am">
                          Due Soon
                        </span>
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-p">
                          Start
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        AB M. Volkov
                      </td>
                      <td>
                        AB 1
                      </td>
                      <td>
                        05 Jul 2026
                      </td>
                      <td>
                        Mid-Contract
                      </td>
                      <td>
                        <span className="b bl">
                          Upcoming
                        </span>
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          Schedule
                        </button>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ap'] ?? 0) === 1 ? ' active' : ''}`} id="ap-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Appraisal Form
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Crew Member
                      </label>
                      <select>
                        <option>
                          Select...
                        </option>
                        <option>
                          Bosun B. Osei
                        </option>
                        <option>
                          AB M. Volkov
                        </option>
                        <option>
                          AB J. Santos
                        </option>
                        <option>
                          AB A. Popov
                        </option>
                        <option>
                          OS D. Mensah
                        </option>
                        <option>
                          OS L. Nguyen
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Appraisal Type
                      </label>
                      <select>
                        <option>
                          Mid-Contract
                        </option>
                        <option>
                          End of Contract
                        </option>
                        <option>
                          Special
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Period
                      </label>
                      <input type="text" placeholder="e.g., Jan 2026 — Jun 2026" />
                    </div>
                  </div>
                  <h4 style={{ margin: '12px 0 8px' }}>
                    Performance Ratings
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Category
                      </th>
                      <th>
                        Rating (1-5)
                      </th>
                      <th>
                        Comments
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Professional Knowledge
                      </td>
                      <td>
                        <select>
                          <option>
                            5 — Excellent
                          </option>
                          <option>
                            4 — Good
                          </option>
                          <option>
                            3 — Satisfactory
                          </option>
                          <option>
                            2 — Below Average
                          </option>
                          <option>
                            1 — Poor
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="Comments..." />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Safety Awareness
                      </td>
                      <td>
                        <select>
                          <option>
                            5 — Excellent
                          </option>
                          <option>
                            4 — Good
                          </option>
                          <option>
                            3 — Satisfactory
                          </option>
                          <option>
                            2 — Below Average
                          </option>
                          <option>
                            1 — Poor
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="Comments..." />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Teamwork & Cooperation
                      </td>
                      <td>
                        <select>
                          <option>
                            5 — Excellent
                          </option>
                          <option>
                            4 — Good
                          </option>
                          <option>
                            3 — Satisfactory
                          </option>
                          <option>
                            2 — Below Average
                          </option>
                          <option>
                            1 — Poor
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="Comments..." />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Initiative & Reliability
                      </td>
                      <td>
                        <select>
                          <option>
                            5 — Excellent
                          </option>
                          <option>
                            4 — Good
                          </option>
                          <option>
                            3 — Satisfactory
                          </option>
                          <option>
                            2 — Below Average
                          </option>
                          <option>
                            1 — Poor
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="Comments..." />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Discipline & Conduct
                      </td>
                      <td>
                        <select>
                          <option>
                            5 — Excellent
                          </option>
                          <option>
                            4 — Good
                          </option>
                          <option>
                            3 — Satisfactory
                          </option>
                          <option>
                            2 — Below Average
                          </option>
                          <option>
                            1 — Poor
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="Comments..." />
                      </td>
                    </tr>
                  </table>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Overall Recommendation
                      </label>
                      <select>
                        <option>
                          Recommend for re-employment
                        </option>
                        <option>
                          Recommend with reservations
                        </option>
                        <option>
                          Do not recommend
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Recommend for Promotion?
                      </label>
                      <select>
                        <option>
                          No
                        </option>
                        <option>
                          Yes — ready now
                        </option>
                        <option>
                          Yes — after next contract
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Overall Comments
                      </label>
                      <textarea placeholder="Summary of performance, areas for improvement, training needs..."></textarea>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit to Master
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ap'] ?? 0) === 2 ? ' active' : ''}`} id="ap-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Completed Appraisals
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Crew
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        Period
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Overall
                      </th>
                      <th>
                        Recommendation
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                    <tr>
                      <td>
                        V. Kozlov
                      </td>
                      <td>
                        AB 3
                      </td>
                      <td>
                        Nov 2025–Apr 2026
                      </td>
                      <td>
                        End of Contract
                      </td>
                      <td>
                        <span className="b gn">
                          4.2/5
                        </span>
                      </td>
                      <td>
                        Re-employ
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        D. Mensah
                      </td>
                      <td>
                        OS 1
                      </td>
                      <td>
                        Apr 2026–Jun 2026
                      </td>
                      <td>
                        Mid-Contract
                      </td>
                      <td>
                        <span className="b gn">
                          3.8/5
                        </span>
                      </td>
                      <td>
                        Continue
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-musterlist' ? ' active' : ''}`} id="s-musterlist">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-list-check" style={{ color: 'var(--gn)' }}></i>
                    Muster List
                    <span className="owner-badge">
                      <i className="fa-solid fa-crown"></i>
                      OWNER
                    </span>
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-pen"></i>
                      Edit
                    </button>
                    <button className="tbtn tbtn-s tbtn-sm">
                      <i className="fa-solid fa-print"></i>
                      Print
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ml'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ml', 0)}>
                    Muster List Overview
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ml'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ml', 1)}>
                    Edit Assignments
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ml'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ml', 2)}>
                    Emergency Duties Matrix
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ml'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ml', 3)}>
                    Drill Attendance
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ml'] ?? 0) === 4 ? ' active' : ''}`} data-tabindex="4" onClick={() => portalHandlers.onTab('ml', 4)}>
                    Revision History
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ml'] ?? 0) === 0 ? ' active' : ''}`} id="ml-0">
                  <div className="info-bar" style={{ background: '#FFF3E0', borderColor: 'var(--am)' }}>
                    <i className="fa-solid fa-crown" style={{ color: 'var(--am)' }}></i>
                    <strong>
                      You are the Muster List Owner.
                    </strong>
                    C/O is responsible for maintaining and updating the muster list. All changes require Master approval before posting.
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    Current Muster List — Rev. 8 (03 Jun 2026)
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        No.
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        Name
                      </th>
                      <th>
                        General Alarm
                      </th>
                      <th>
                        Fire Alarm
                      </th>
                      <th>
                        MOB
                      </th>
                      <th>
                        Muster Station
                      </th>
                    </tr>
                    <tr>
                      <td>
                        1
                      </td>
                      <td>
                        Master
                      </td>
                      <td>
                        Capt. V. Mehta
                      </td>
                      <td>
                        Bridge — overall command
                      </td>
                      <td>
                        Bridge — command
                      </td>
                      <td>
                        Bridge — command
                      </td>
                      <td>
                        Bridge
                      </td>
                    </tr>
                    <tr style={{ background: '#FFF3E0' }}>
                      <td>
                        2
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        S. Raghavan
                      </td>
                      <td>
                        Muster station leader
                      </td>
                      <td>
                        Fire Party Leader
                      </td>
                      <td>
                        FRC crew
                      </td>
                      <td>
                        Muster Station
                      </td>
                    </tr>
                    <tr>
                      <td>
                        3
                      </td>
                      <td>
                        2/O
                      </td>
                      <td>
                        K. Tanaka
                      </td>
                      <td>
                        GMDSS equipment
                      </td>
                      <td>
                        BA team leader (deck)
                      </td>
                      <td>
                        Bridge lookout
                      </td>
                      <td>
                        Bridge
                      </td>
                    </tr>
                    <tr>
                      <td>
                        4
                      </td>
                      <td>
                        3/O
                      </td>
                      <td>
                        R. Fernandez
                      </td>
                      <td>
                        Head count
                      </td>
                      <td>
                        Muster check
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Muster Station
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5
                      </td>
                      <td>
                        C/E
                      </td>
                      <td>
                        P. Rajendra
                      </td>
                      <td>
                        FRC launch
                      </td>
                      <td>
                        Engine Control Party
                      </td>
                      <td>
                        ECR standby
                      </td>
                      <td>
                        ECR
                      </td>
                    </tr>
                    <tr>
                      <td>
                        6
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        M. Hassan
                      </td>
                      <td>
                        Fire pump
                      </td>
                      <td>
                        Fire Party
                      </td>
                      <td>
                        FRC launch
                      </td>
                      <td>
                        Muster Station
                      </td>
                    </tr>
                    <tr>
                      <td>
                        7
                      </td>
                      <td>
                        3/E
                      </td>
                      <td>
                        A. Petrov
                      </td>
                      <td>
                        Ventilation shutoff
                      </td>
                      <td>
                        Fire Party
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Muster Station
                      </td>
                    </tr>
                    <tr>
                      <td>
                        8
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        J. Santos
                      </td>
                      <td>
                        Emergency power
                      </td>
                      <td>
                        Technical Party
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Muster Station
                      </td>
                    </tr>
                    <tr>
                      <td>
                        9
                      </td>
                      <td>
                        Bosun
                      </td>
                      <td>
                        B. Osei
                      </td>
                      <td>
                        FRC crew
                      </td>
                      <td>
                        Hose party
                      </td>
                      <td>
                        FRC crew
                      </td>
                      <td>
                        Muster Station
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10
                      </td>
                      <td>
                        AB 1
                      </td>
                      <td>
                        M. Volkov
                      </td>
                      <td>
                        FRC assist
                      </td>
                      <td>
                        BA Controller
                      </td>
                      <td>
                        Lookout
                      </td>
                      <td>
                        Muster Station
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11
                      </td>
                      <td>
                        AB 2
                      </td>
                      <td>
                        J. Santos
                      </td>
                      <td>
                        Life raft ladder
                      </td>
                      <td>
                        Hose team
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Muster Station
                      </td>
                    </tr>
                    <tr>
                      <td>
                        12
                      </td>
                      <td>
                        AB 3
                      </td>
                      <td>
                        A. Popov
                      </td>
                      <td>
                        Life raft ladder
                      </td>
                      <td>
                        Hose team
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Muster Station
                      </td>
                    </tr>
                    <tr>
                      <td>
                        13
                      </td>
                      <td>
                        Cook
                      </td>
                      <td>
                        R. Perera
                      </td>
                      <td>
                        First aid
                      </td>
                      <td>
                        Medic Party
                      </td>
                      <td>
                        Hospital prep
                      </td>
                      <td>
                        Muster Station
                      </td>
                    </tr>
                  </table>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-print"></i>
                      Print Muster List
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-file-pdf"></i>
                      Export PDF
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ml'] ?? 0) === 1 ? ' active' : ''}`} id="ml-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Edit Muster List Assignments
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Select Crew Member
                      </label>
                      <select>
                        <option>
                          Select...
                        </option>
                        <option>
                          Master — Capt. V. Mehta
                        </option>
                        <option>
                          C/O — S. Raghavan
                        </option>
                        <option>
                          2/O — K. Tanaka
                        </option>
                        <option>
                          3/O — R. Fernandez
                        </option>
                        <option>
                          C/E — P. Rajendra
                        </option>
                        <option>
                          2/E — M. Hassan
                        </option>
                        <option>
                          3/E — A. Petrov
                        </option>
                        <option>
                          ETO — J. Santos
                        </option>
                        <option>
                          Bosun — B. Osei
                        </option>
                        <option>
                          AB 1 — M. Volkov
                        </option>
                        <option>
                          AB 2 — J. Santos
                        </option>
                        <option>
                          AB 3 — A. Popov
                        </option>
                        <option>
                          Cook — R. Perera
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        General Alarm Duty
                      </label>
                      <input type="text" placeholder="e.g., Muster station leader, FRC crew..." />
                    </div>
                    <div className="fi">
                      <label>
                        Fire Alarm Duty
                      </label>
                      <input type="text" placeholder="e.g., Fire Party Leader, BA team..." />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        MOB Duty
                      </label>
                      <input type="text" placeholder="e.g., FRC crew, lookout, hospital prep..." />
                    </div>
                    <div className="fi">
                      <label>
                        Muster Station
                      </label>
                      <select>
                        <option>
                          Muster Station
                        </option>
                        <option>
                          Bridge
                        </option>
                        <option>
                          ECR
                        </option>
                        <option>
                          Engine Room
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Reason for Change
                      </label>
                      <textarea placeholder="e.g., Crew rotation — new AB assigned to hose team..."></textarea>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-save"></i>
                      Save & Submit to Master
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-eye"></i>
                      Preview Changes
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ml'] ?? 0) === 2 ? ' active' : ''}`} id="ml-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Emergency Duties Matrix
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Emergency
                      </th>
                      <th>
                        Fire Party
                      </th>
                      <th>
                        Medic Party
                      </th>
                      <th>
                        Technical Party
                      </th>
                      <th>
                        Engine Control
                      </th>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Fire Alarm
                        </strong>
                      </td>
                      <td>
                        C/O, 2/O, 2/E, Bosun, ABs
                      </td>
                      <td>
                        Cook
                      </td>
                      <td>
                        ETO, Motorman
                      </td>
                      <td>
                        C/E, 1/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Abandon Ship
                        </strong>
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Cook
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        C/E (FRC)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          MOB
                        </strong>
                      </td>
                      <td>
                        C/O, Bosun, AB (FRC)
                      </td>
                      <td>
                        Cook, C/O (hospital)
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        C/E (ECR)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Flooding
                        </strong>
                      </td>
                      <td>
                        All deck crew
                      </td>
                      <td>
                        Cook
                      </td>
                      <td>
                        ETO (power)
                      </td>
                      <td>
                        C/E, 2/E (pumps)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Pollution
                        </strong>
                      </td>
                      <td>
                        Bosun, ABs (containment)
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        C/E (valves)
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ml'] ?? 0) === 3 ? ' active' : ''}`} id="ml-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Drill Attendance vs. Muster List
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Drill
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Required
                      </th>
                      <th>
                        Present
                      </th>
                      <th>
                        Absent
                      </th>
                      <th>
                        Compliance
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Fire Drill
                      </td>
                      <td>
                        05 Jun 2026
                      </td>
                      <td>
                        13
                      </td>
                      <td>
                        13
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="b gn">
                          100%
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Abandon Ship
                      </td>
                      <td>
                        28 May 2026
                      </td>
                      <td>
                        13
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        1 (OS Nguyen — on watch)
                      </td>
                      <td>
                        <span className="b am">
                          92%
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MOB Drill
                      </td>
                      <td>
                        20 May 2026
                      </td>
                      <td>
                        13
                      </td>
                      <td>
                        13
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="b gn">
                          100%
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ml'] ?? 0) === 4 ? ' active' : ''}`} id="ml-4">
                  <h4 style={{ marginBottom: '10px' }}>
                    Muster List Revision History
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
                        Change Description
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
                        C/O S. Raghavan
                      </td>
                      <td>
                        <span className="b gn">
                          Master Approved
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
                        3/O R. Fernandez assigned — muster check duties
                      </td>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        <span className="b gn">
                          Master Approved
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Rev. 6
                      </td>
                      <td>
                        01 May 2026
                      </td>
                      <td>
                        AB A. Popov joined — replaced V. Kozlov on muster list
                      </td>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        <span className="b gn">
                          Master Approved
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Rev. 5
                      </td>
                      <td>
                        01 Apr 2026
                      </td>
                      <td>
                        Annual review — all assignments verified and approved
                      </td>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        <span className="b gn">
                          Master Approved
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-cabins' ? ' active' : ''}`} id="s-cabins">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-door-open" style={{ color: 'var(--tl)' }}></i>
                    Cabin Assignment
                    <span className="owner-badge">
                      <i className="fa-solid fa-crown"></i>
                      OWNER
                    </span>
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-pen"></i>
                      Edit
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['cb'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('cb', 0)}>
                    Cabin Layout
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['cb'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('cb', 1)}>
                    Assign Cabins
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['cb'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('cb', 2)}>
                    Cabin Inventory
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['cb'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('cb', 3)}>
                    History Log
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['cb'] ?? 0) === 0 ? ' active' : ''}`} id="cb-0">
                  <div className="info-bar" style={{ background: '#FFF3E0', borderColor: 'var(--am)' }}>
                    <i className="fa-solid fa-crown" style={{ color: 'var(--am)' }}></i>
                    <strong>
                      You are the Cabin Assignment Owner.
                    </strong>
                    C/O assigns cabins for all crew. Cabin changes must be logged.
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    Current Cabin Assignments
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2', gap: '14px', marginBottom: '16px' }}>
                    <div style={{ padding: '12px', background: '#FFF3E0', border: '2px solid var(--am)', borderRadius: '8px' }}>
                      <h4 style={{ color: 'var(--am)', marginBottom: '8px' }}>
                        <i className="fa-solid fa-arrow-up"></i>
                        Bridge Deck
                      </h4>
                      <table className="tbl" style={{ margin: '0' }}>
                        <tr>
                          <td>
                            Cabin B01
                          </td>
                          <td>
                            <strong>
                              Master — Capt. V. Mehta
                            </strong>
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr style={{ background: '#FFF3E0' }}>
                          <td>
                            Cabin B02
                          </td>
                          <td>
                            <strong>
                              C/O — S. Raghavan
                            </strong>
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin B03
                          </td>
                          <td>
                            C/E — P. Rajendra
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                      </table>
                    </div>
                    <div style={{ padding: '12px', background: '#E3F2FD', border: '2px solid var(--bl)', borderRadius: '8px' }}>
                      <h4 style={{ color: 'var(--bl)', marginBottom: '8px' }}>
                        <i className="fa-solid fa-layer-group"></i>
                        A Deck
                      </h4>
                      <table className="tbl" style={{ margin: '0' }}>
                        <tr>
                          <td>
                            Cabin A01
                          </td>
                          <td>
                            2/O — K. Tanaka
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin A02
                          </td>
                          <td>
                            3/O — R. Fernandez
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin A03
                          </td>
                          <td>
                            2/E — M. Hassan
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin A04
                          </td>
                          <td>
                            3/E — A. Petrov
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin A05
                          </td>
                          <td>
                            ETO — J. Santos
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                      </table>
                    </div>
                    <div style={{ padding: '12px', background: '#E8F5E9', border: '2px solid var(--gn)', borderRadius: '8px' }}>
                      <h4 style={{ color: 'var(--gn)', marginBottom: '8px' }}>
                        <i className="fa-solid fa-layer-group"></i>
                        Main Deck
                      </h4>
                      <table className="tbl" style={{ margin: '0' }}>
                        <tr>
                          <td>
                            Cabin M01
                          </td>
                          <td>
                            Bosun — B. Osei
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin M02
                          </td>
                          <td>
                            AB 1 — M. Volkov
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin M03
                          </td>
                          <td>
                            AB 2 — J. Santos
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin M04
                          </td>
                          <td>
                            AB 3 — A. Popov
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin M05
                          </td>
                          <td>
                            OS 1 — D. Mensah
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin M06
                          </td>
                          <td>
                            OS 2 — L. Nguyen
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin M07
                          </td>
                          <td>
                            Cook — R. Perera
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin M08
                          </td>
                          <td>
                            — (Spare)
                          </td>
                          <td>
                            <span className="b gy">
                              Vacant
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cabin M09
                          </td>
                          <td>
                            — (Spare)
                          </td>
                          <td>
                            <span className="b gy">
                              Vacant
                            </span>
                          </td>
                        </tr>
                      </table>
                    </div>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['cb'] ?? 0) === 1 ? ' active' : ''}`} id="cb-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Assign / Reassign Cabin
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Crew Member
                      </label>
                      <select>
                        <option>
                          Select crew member...
                        </option>
                        <option>
                          Capt. V. Mehta
                        </option>
                        <option>
                          C/O S. Raghavan
                        </option>
                        <option>
                          2/O K. Tanaka
                        </option>
                        <option>
                          3/O R. Fernandez
                        </option>
                        <option>
                          C/E P. Rajendra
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
                          Bosun B. Osei
                        </option>
                        <option>
                          AB 1 M. Volkov
                        </option>
                        <option>
                          AB 2 J. Santos
                        </option>
                        <option>
                          AB 3 A. Popov
                        </option>
                        <option>
                          OS 1 D. Mensah
                        </option>
                        <option>
                          OS 2 L. Nguyen
                        </option>
                        <option>
                          Cook R. Perera
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Assign to Cabin
                      </label>
                      <select>
                        <option>
                          Select cabin...
                        </option>
                        <option>
                          B01 — Bridge Deck
                        </option>
                        <option>
                          B02 — Bridge Deck
                        </option>
                        <option>
                          B03 — Bridge Deck
                        </option>
                        <option>
                          A01 — A Deck
                        </option>
                        <option>
                          A02 — A Deck
                        </option>
                        <option>
                          A03 — A Deck
                        </option>
                        <option>
                          A04 — A Deck
                        </option>
                        <option>
                          A05 — A Deck
                        </option>
                        <option>
                          M01 — Main Deck
                        </option>
                        <option>
                          M02 — Main Deck
                        </option>
                        <option>
                          M03 — Main Deck
                        </option>
                        <option>
                          M04 — Main Deck
                        </option>
                        <option>
                          M05 — Main Deck
                        </option>
                        <option>
                          M06 — Main Deck
                        </option>
                        <option>
                          M07 — Main Deck
                        </option>
                        <option>
                          M08 — Main Deck (Spare)
                        </option>
                        <option>
                          M09 — Main Deck (Spare)
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Reason for Change
                      </label>
                      <select>
                        <option>
                          Crew change — new crew
                        </option>
                        <option>
                          Crew change — relief
                        </option>
                        <option>
                          Maintenance — cabin repair
                        </option>
                        <option>
                          Request — crew preference
                        </option>
                        <option>
                          Other
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Remarks
                      </label>
                      <textarea placeholder="Additional notes..."></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Assign Cabin
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['cb'] ?? 0) === 2 ? ' active' : ''}`} id="cb-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Cabin Inventory Checklist
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Select Cabin
                      </label>
                      <select>
                        <option>
                          Select cabin...
                        </option>
                        <option>
                          B01
                        </option>
                        <option>
                          B02
                        </option>
                        <option>
                          M08 (Spare)
                        </option>
                        <option>
                          M09 (Spare)
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Inspection Date
                      </label>
                      <input type="date" />
                    </div>
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Condition
                      </th>
                      <th>
                        Remarks
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Bed / Mattress
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Replace
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bedding (sheets, pillow)
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Replace
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Desk & Chair
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Replace
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Wardrobe / Locker
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Replace
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bathroom / Sanitary
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Repair
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Lighting
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Repair
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        A/C & Ventilation
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Repair
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                  </table>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-check"></i>
                    Save Inspection
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['cb'] ?? 0) === 3 ? ' active' : ''}`} id="cb-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Cabin Assignment History
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Cabin
                      </th>
                      <th>
                        Previous
                      </th>
                      <th>
                        New
                      </th>
                      <th>
                        Reason
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                    <tr>
                      <td>
                        01 May 2026
                      </td>
                      <td>
                        M04
                      </td>
                      <td>
                        V. Kozlov (AB 3)
                      </td>
                      <td>
                        A. Popov (AB 3)
                      </td>
                      <td>
                        Crew change
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        20 May 2026
                      </td>
                      <td>
                        M06
                      </td>
                      <td>
                        — (Vacant)
                      </td>
                      <td>
                        L. Nguyen (OS 2)
                      </td>
                      <td>
                        New crew
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        15 Apr 2026
                      </td>
                      <td>
                        M05
                      </td>
                      <td>
                        — (Vacant)
                      </td>
                      <td>
                        D. Mensah (OS 1)
                      </td>
                      <td>
                        New crew
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-cargo' ? ' active' : ''}`} id="s-cargo">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-boxes-stacked" style={{ color: 'var(--am)' }}></i>
                    Cargo Operations
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-plus"></i>
                      Log Entry
                    </button>
                    <button className="tbtn tbtn-s tbtn-sm">
                      <i className="fa-solid fa-print"></i>
                      Print Plan
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['cg'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('cg', 0)}>
                    Cargo Plan
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['cg'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('cg', 1)}>
                    Cargo Documents
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['cg'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('cg', 2)}>
                    Cargo Log
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['cg'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('cg', 3)}>
                    Cargo Hold Status
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['cg'] ?? 0) === 0 ? ' active' : ''}`} id="cg-0">
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                      <h4>
                        Current Cargo
                      </h4>
                      <div className="val" style={{ color: 'var(--am)' }}>
                        42,500
                      </div>
                      <div className="sub">
                        MT — Bulk wheat
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        Loading Progress
                      </h4>
                      <div className="val" style={{ color: 'var(--gn)' }}>
                        87%
                      </div>
                      <div className="sub">
                        Est. completion: 12 Jun 18:00
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Holds Active
                      </h4>
                      <div className="val" style={{ color: 'var(--bl)' }}>
                        3/5
                      </div>
                      <div className="sub">
                        Holds 1,2 full — Hold 3 loading
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--rd)' }}>
                      <h4>
                        Draft Fwd/Aft
                      </h4>
                      <div className="val" style={{ color: 'var(--rd)' }}>
                        9.2/10.1
                      </div>
                      <div className="sub">
                        Trim: 0.9m by stern
                      </div>
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    Cargo Distribution — Current Voyage
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Hold
                      </th>
                      <th>
                        Cargo
                      </th>
                      <th>
                        Quantity (MT)
                      </th>
                      <th>
                        B/L Qty
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Temp (°C)
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Hold 1
                      </td>
                      <td>
                        Bulk Wheat
                      </td>
                      <td>
                        12,500
                      </td>
                      <td>
                        12,500
                      </td>
                      <td>
                        <span className="b gn">
                          Full
                        </span>
                      </td>
                      <td>
                        24.5
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hold 2
                      </td>
                      <td>
                        Bulk Wheat
                      </td>
                      <td>
                        12,000
                      </td>
                      <td>
                        12,000
                      </td>
                      <td>
                        <span className="b gn">
                          Full
                        </span>
                      </td>
                      <td>
                        24.8
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hold 3
                      </td>
                      <td>
                        Bulk Wheat
                      </td>
                      <td>
                        8,700
                      </td>
                      <td>
                        10,000
                      </td>
                      <td>
                        <span className="b am">
                          Loading
                        </span>
                      </td>
                      <td>
                        25.1
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hold 4
                      </td>
                      <td>
                        Bulk Wheat
                      </td>
                      <td>
                        5,300
                      </td>
                      <td>
                        8,000
                      </td>
                      <td>
                        <span className="b bl">
                          Next
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hold 5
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
                        <span className="b gy">
                          Empty
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['cg'] ?? 0) === 1 ? ' active' : ''}`} id="cg-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Cargo Documents
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Document
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Received
                      </th>
                      <th>
                        From
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Bill of Lading (Draft)
                      </td>
                      <td>
                        <span className="b gn">
                          Received
                        </span>
                      </td>
                      <td>
                        09 Jun 2026
                      </td>
                      <td>
                        Shipper
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo Manifest
                      </td>
                      <td>
                        <span className="b gn">
                          Received
                        </span>
                      </td>
                      <td>
                        08 Jun 2026
                      </td>
                      <td>
                        Agent
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Stowage Plan
                      </td>
                      <td>
                        <span className="b gn">
                          Approved
                        </span>
                      </td>
                      <td>
                        07 Jun 2026
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mate's Receipt
                      </td>
                      <td>
                        <span className="b am">
                          Pending
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-p">
                          Create
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Letter of Protest
                      </td>
                      <td>
                        <span className="b gy">
                          Not Required
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          Template
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Draft Survey Report
                      </td>
                      <td>
                        <span className="b am">
                          Pending
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Surveyor
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          Upload
                        </button>
                      </td>
                    </tr>
                  </table>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-plus"></i>
                      Upload Document
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-file-export"></i>
                      Export Cargo File
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['cg'] ?? 0) === 2 ? ' active' : ''}`} id="cg-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Cargo Operations Log
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date/Time
                      </th>
                      <th>
                        Event
                      </th>
                      <th>
                        Hold
                      </th>
                      <th>
                        Details
                      </th>
                      <th>
                        By
                      </th>
                    </tr>
                    <tr>
                      <td>
                        11 Jun 06:00
                      </td>
                      <td>
                        Loading resumed
                      </td>
                      <td>
                        Hold 3
                      </td>
                      <td>
                        Shore crane #2 operational. Rate: ~500 MT/hr
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun 22:00
                      </td>
                      <td>
                        Loading suspended
                      </td>
                      <td>
                        Hold 3
                      </td>
                      <td>
                        Rain — hatches closed. Draft survey: Fwd 8.9, Aft 9.8
                      </td>
                      <td>
                        2/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun 18:00
                      </td>
                      <td>
                        Hold 2 completed
                      </td>
                      <td>
                        Hold 2
                      </td>
                      <td>
                        12,000 MT loaded. Hatch covers secured. Ullage check OK.
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun 08:00
                      </td>
                      <td>
                        Loading commenced
                      </td>
                      <td>
                        Hold 2
                      </td>
                      <td>
                        Remaining 4,000 MT. Weather clear.
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Add Log Entry
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Date/Time
                      </label>
                      <input type="datetime-local" />
                    </div>
                    <div className="fi">
                      <label>
                        Hold
                      </label>
                      <select>
                        <option>
                          Hold 1
                        </option>
                        <option>
                          Hold 2
                        </option>
                        <option>
                          Hold 3
                        </option>
                        <option>
                          Hold 4
                        </option>
                        <option>
                          Hold 5
                        </option>
                        <option>
                          All Holds
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Event Type
                      </label>
                      <select>
                        <option>
                          Loading commenced
                        </option>
                        <option>
                          Loading completed
                        </option>
                        <option>
                          Loading suspended
                        </option>
                        <option>
                          Loading resumed
                        </option>
                        <option>
                          Discharge commenced
                        </option>
                        <option>
                          Discharge completed
                        </option>
                        <option>
                          Hatch opened
                        </option>
                        <option>
                          Hatch closed
                        </option>
                        <option>
                          Draft survey
                        </option>
                        <option>
                          Ventilation check
                        </option>
                        <option>
                          Other
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Details
                      </label>
                      <textarea placeholder="Description of event..."></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Log Entry
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['cg'] ?? 0) === 3 ? ' active' : ''}`} id="cg-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Cargo Hold Status & Condition
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5', gap: '10px', marginBottom: '16px' }}>
                    <div style={{ padding: '14px', textAlign: 'center', border: '2px solid var(--gn)', borderRadius: '8px', background: '#E8F5E9' }}>
                      <div style={{ fontSize: '18px', fontWeight: '700', color: 'var(--gn)' }}>
                        HOLD 1
                      </div>
                      <div style={{ fontSize: '12px', margin: '4px 0' }}>
                        12,500 MT
                      </div>
                      <span className="b gn">
                        FULL
                      </span>
                      <div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '6px' }}>
                        Temp: 24.5°C
                      </div>
                    </div>
                    <div style={{ padding: '14px', textAlign: 'center', border: '2px solid var(--gn)', borderRadius: '8px', background: '#E8F5E9' }}>
                      <div style={{ fontSize: '18px', fontWeight: '700', color: 'var(--gn)' }}>
                        HOLD 2
                      </div>
                      <div style={{ fontSize: '12px', margin: '4px 0' }}>
                        12,000 MT
                      </div>
                      <span className="b gn">
                        FULL
                      </span>
                      <div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '6px' }}>
                        Temp: 24.8°C
                      </div>
                    </div>
                    <div style={{ padding: '14px', textAlign: 'center', border: '2px solid var(--am)', borderRadius: '8px', background: '#FFF3E0' }}>
                      <div style={{ fontSize: '18px', fontWeight: '700', color: 'var(--am)' }}>
                        HOLD 3
                      </div>
                      <div style={{ fontSize: '12px', margin: '4px 0' }}>
                        8,700 / 10,000
                      </div>
                      <span className="b am">
                        LOADING
                      </span>
                      <div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '6px' }}>
                        87% complete
                      </div>
                    </div>
                    <div style={{ padding: '14px', textAlign: 'center', border: '2px solid var(--bl)', borderRadius: '8px', background: '#E3F2FD' }}>
                      <div style={{ fontSize: '18px', fontWeight: '700', color: 'var(--bl)' }}>
                        HOLD 4
                      </div>
                      <div style={{ fontSize: '12px', margin: '4px 0' }}>
                        0 / 8,000
                      </div>
                      <span className="b bl">
                        NEXT
                      </span>
                      <div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '6px' }}>
                        Prepared
                      </div>
                    </div>
                    <div style={{ padding: '14px', textAlign: 'center', border: '2px solid var(--border)', borderRadius: '8px', background: '#FAFAFA' }}>
                      <div style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text2)' }}>
                        HOLD 5
                      </div>
                      <div style={{ fontSize: '12px', margin: '4px 0' }}>
                        Empty
                      </div>
                      <span className="b gy">
                        N/A
                      </span>
                      <div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '6px' }}>
                        Not planned
                      </div>
                    </div>
                  </div>
                  <h4>
                    Hold Condition Inspection
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Hold
                      </th>
                      <th>
                        Cleanliness
                      </th>
                      <th>
                        Bilges
                      </th>
                      <th>
                        Ventilation
                      </th>
                      <th>
                        Last Inspection
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Hold 1
                      </td>
                      <td>
                        <span className="b gn">
                          Pass
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          Dry
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                      <td>
                        07 Jun 2026
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hold 2
                      </td>
                      <td>
                        <span className="b gn">
                          Pass
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          Dry
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                      <td>
                        07 Jun 2026
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hold 3
                      </td>
                      <td>
                        <span className="b gn">
                          Pass
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          Dry
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                      <td>
                        08 Jun 2026
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hold 4
                      </td>
                      <td>
                        <span className="b gn">
                          Pass
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          Dry
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                      <td>
                        08 Jun 2026
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hold 5
                      </td>
                      <td>
                        <span className="b gy">
                          N/A
                        </span>
                      </td>
                      <td>
                        <span className="b gy">
                          N/A
                        </span>
                      </td>
                      <td>
                        <span className="b gy">
                          N/A
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-loaddisch' ? ' active' : ''}`} id="s-loaddisch">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-truck-loading" style={{ color: 'var(--gn)' }}></i>
                    Loading / Discharge Operations
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-plus"></i>
                      New Reading
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ld'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ld', 0)}>
                    Current Operation
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ld'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ld', 1)}>
                    Loading Sequence
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ld'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ld', 2)}>
                    Draft / Ullage Readings
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ld'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ld', 3)}>
                    SOF (Statement of Facts)
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ld'] ?? 0) === 0 ? ' active' : ''}`} id="ld-0">
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        Operation
                      </h4>
                      <div className="val" style={{ fontSize: '20px', color: 'var(--gn)' }}>
                        LOADING
                      </div>
                      <div className="sub">
                        Bulk Wheat — Jebel Ali
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                      <h4>
                        Commenced
                      </h4>
                      <div className="val" style={{ fontSize: '20px', color: 'var(--am)' }}>
                        08 Jun
                      </div>
                      <div className="sub">
                        06:00 LT
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Rate
                      </h4>
                      <div className="val" style={{ fontSize: '20px', color: 'var(--bl)' }}>
                        ~500
                      </div>
                      <div className="sub">
                        MT/hour (shore crane)
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--tl)' }}>
                      <h4>
                        ETC
                      </h4>
                      <div className="val" style={{ fontSize: '20px', color: 'var(--tl)' }}>
                        12 Jun
                      </div>
                      <div className="sub">
                        18:00 LT
                      </div>
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    Loading Progress Timeline
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Shift
                      </th>
                      <th>
                        Hold
                      </th>
                      <th>
                        Qty Loaded (MT)
                      </th>
                      <th>
                        Cumulative
                      </th>
                      <th>
                        Weather
                      </th>
                      <th>
                        Remarks
                      </th>
                    </tr>
                    <tr>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        Day
                      </td>
                      <td>
                        Hold 1
                      </td>
                      <td>
                        4,200
                      </td>
                      <td>
                        4,200
                      </td>
                      <td>
                        Clear
                      </td>
                      <td>
                        Loading commenced 06:00
                      </td>
                    </tr>
                    <tr>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        Night
                      </td>
                      <td>
                        Hold 1
                      </td>
                      <td>
                        4,100
                      </td>
                      <td>
                        8,300
                      </td>
                      <td>
                        Clear
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        09 Jun
                      </td>
                      <td>
                        Day
                      </td>
                      <td>
                        Hold 1
                      </td>
                      <td>
                        4,200
                      </td>
                      <td>
                        12,500
                      </td>
                      <td>
                        Clear
                      </td>
                      <td>
                        Hold 1 completed
                      </td>
                    </tr>
                    <tr>
                      <td>
                        09 Jun
                      </td>
                      <td>
                        Night
                      </td>
                      <td>
                        Hold 2
                      </td>
                      <td>
                        4,000
                      </td>
                      <td>
                        16,500
                      </td>
                      <td>
                        Clear
                      </td>
                      <td>
                        Shifted to Hold 2
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Day
                      </td>
                      <td>
                        Hold 2
                      </td>
                      <td>
                        4,000
                      </td>
                      <td>
                        20,500
                      </td>
                      <td>
                        Clear
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Night
                      </td>
                      <td>
                        H2/H3
                      </td>
                      <td>
                        4,000/2,200
                      </td>
                      <td>
                        26,700
                      </td>
                      <td>
                        Rain 22:00
                      </td>
                      <td>
                        H2 done. H3 suspended for rain
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        Day
                      </td>
                      <td>
                        Hold 3
                      </td>
                      <td>
                        6,500
                      </td>
                      <td>
                        33,200
                      </td>
                      <td>
                        Clear
                      </td>
                      <td>
                        Loading resumed 06:00
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ld'] ?? 0) === 1 ? ' active' : ''}`} id="ld-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Loading Sequence Plan
                  </h4>
                  <div className="info-bar" style={{ background: '#FFF3E0', borderColor: 'var(--am)' }}>
                    <i className="fa-solid fa-info-circle" style={{ color: 'var(--am)' }}></i>
                    Loading sequence approved by Master. All intermediate stability conditions checked and approved.
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Step
                      </th>
                      <th>
                        Hold
                      </th>
                      <th>
                        Quantity (MT)
                      </th>
                      <th>
                        Max Draft
                      </th>
                      <th>
                        GM (min)
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        1
                      </td>
                      <td>
                        Hold 1
                      </td>
                      <td>
                        12,500
                      </td>
                      <td>
                        F: 5.8 A: 7.2
                      </td>
                      <td>
                        1.85m
                      </td>
                      <td>
                        <span className="b gn">
                          Done
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        2
                      </td>
                      <td>
                        Hold 2
                      </td>
                      <td>
                        12,000
                      </td>
                      <td>
                        F: 7.4 A: 8.9
                      </td>
                      <td>
                        1.62m
                      </td>
                      <td>
                        <span className="b gn">
                          Done
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        3
                      </td>
                      <td>
                        Hold 3
                      </td>
                      <td>
                        10,000
                      </td>
                      <td>
                        F: 8.5 A: 9.6
                      </td>
                      <td>
                        1.48m
                      </td>
                      <td>
                        <span className="b am">
                          In Progress
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        4
                      </td>
                      <td>
                        Hold 4
                      </td>
                      <td>
                        8,000
                      </td>
                      <td>
                        F: 9.2 A: 10.1
                      </td>
                      <td>
                        1.35m
                      </td>
                      <td>
                        <span className="b bl">
                          Next
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5
                      </td>
                      <td>
                        Ballast adjust
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        F: 9.4 A: 10.0
                      </td>
                      <td>
                        1.50m
                      </td>
                      <td>
                        <span className="b gy">
                          Final
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ld'] ?? 0) === 2 ? ' active' : ''}`} id="ld-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Draft & Ullage Readings
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Reading Date/Time
                      </label>
                      <input type="datetime-local" />
                    </div>
                    <div className="fi">
                      <label>
                        Reading Type
                      </label>
                      <select>
                        <option>
                          Intermediate
                        </option>
                        <option>
                          Initial Survey
                        </option>
                        <option>
                          Final Survey
                        </option>
                      </select>
                    </div>
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Position
                      </th>
                      <th>
                        Port (m)
                      </th>
                      <th>
                        Starboard (m)
                      </th>
                      <th>
                        Mean (m)
                      </th>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Forward
                        </strong>
                      </td>
                      <td>
                        <input type="text" value="9.18" style={{ width: '80px' }} />
                      </td>
                      <td>
                        <input type="text" value="9.22" style={{ width: '80px' }} />
                      </td>
                      <td>
                        9.20
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Midship
                        </strong>
                      </td>
                      <td>
                        <input type="text" value="9.55" style={{ width: '80px' }} />
                      </td>
                      <td>
                        <input type="text" value="9.60" style={{ width: '80px' }} />
                      </td>
                      <td>
                        9.58
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Aft
                        </strong>
                      </td>
                      <td>
                        <input type="text" value="10.08" style={{ width: '80px' }} />
                      </td>
                      <td>
                        <input type="text" value="10.12" style={{ width: '80px' }} />
                      </td>
                      <td>
                        10.10
                      </td>
                    </tr>
                  </table>
                  <div className="form-row" style={{ marginTop: '12px' }}>
                    <div className="fi">
                      <label>
                        Trim
                      </label>
                      <input type="text" value="0.90m by stern" readOnly style={{ background: '#f5f5f5' }} />
                    </div>
                    <div className="fi">
                      <label>
                        Displacement
                      </label>
                      <input type="text" value="52,400 MT" readOnly style={{ background: '#f5f5f5' }} />
                    </div>
                    <div className="fi">
                      <label>
                        Cargo on Board
                      </label>
                      <input type="text" value="33,200 MT" readOnly style={{ background: '#f5f5f5' }} />
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Record Reading
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ld'] ?? 0) === 3 ? ' active' : ''}`} id="ld-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Statement of Facts (SOF)
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Event
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Time (LT)
                      </th>
                      <th>
                        Remarks
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Vessel arrived anchorage
                      </td>
                      <td>
                        07 Jun
                      </td>
                      <td>
                        14:00
                      </td>
                      <td>
                        Jebel Ali anchorage
                      </td>
                    </tr>
                    <tr>
                      <td>
                        NOR tendered
                      </td>
                      <td>
                        07 Jun
                      </td>
                      <td>
                        14:30
                      </td>
                      <td>
                        Via agent
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Vessel shifted to berth
                      </td>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        04:00
                      </td>
                      <td>
                        Berth #12
                      </td>
                    </tr>
                    <tr>
                      <td>
                        All fast
                      </td>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        05:00
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Gangway rigged
                      </td>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        05:15
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hatch opened — Hold 1
                      </td>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        05:30
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Loading commenced
                      </td>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        06:00
                      </td>
                      <td>
                        Hold 1
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Loading suspended (rain)
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        22:00
                      </td>
                      <td>
                        Hatches closed
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Loading resumed
                      </td>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        06:00
                      </td>
                      <td>
                        Hold 3
                      </td>
                    </tr>
                  </table>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-plus"></i>
                      Add SOF Entry
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-file-export"></i>
                      Export SOF
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-stability' ? ' active' : ''}`} id="s-stability">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-scale-balanced" style={{ color: 'var(--bl)' }}></i>
                    Stability & Ballast Management
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['sb'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('sb', 0)}>
                    Current Condition
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['sb'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('sb', 1)}>
                    Ballast Tanks
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['sb'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('sb', 2)}>
                    Stability Calculator
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['sb'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('sb', 3)}>
                    Ballast Water Management
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['sb'] ?? 0) === 0 ? ' active' : ''}`} id="sb-0">
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        GM
                      </h4>
                      <div className="val" style={{ color: 'var(--gn)' }}>
                        1.48m
                      </div>
                      <div className="sub">
                        Min required: 0.15m ✓
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Trim
                      </h4>
                      <div className="val" style={{ color: 'var(--bl)' }}>
                        0.9m
                      </div>
                      <div className="sub">
                        By stern — acceptable
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                      <h4>
                        Heel
                      </h4>
                      <div className="val" style={{ color: 'var(--am)' }}>
                        0.2°
                      </div>
                      <div className="sub">
                        Port — within limits
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--tl)' }}>
                      <h4>
                        Displacement
                      </h4>
                      <div className="val" style={{ color: 'var(--tl)' }}>
                        52,400
                      </div>
                      <div className="sub">
                        MT — summer mark: 55,800 MT
                      </div>
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    Current Stability Summary
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Parameter
                      </th>
                      <th>
                        Value
                      </th>
                      <th>
                        Limit
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        GM (metacentric height)
                      </td>
                      <td>
                        1.48m
                      </td>
                      <td>
                        ≥ 0.15m
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        GZ at 30°
                      </td>
                      <td>
                        0.52m
                      </td>
                      <td>
                        ≥ 0.20m
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Area under GZ 0-30°
                      </td>
                      <td>
                        0.082 m·rad
                      </td>
                      <td>
                        ≥ 0.055
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Area under GZ 30-40°
                      </td>
                      <td>
                        0.034 m·rad
                      </td>
                      <td>
                        ≥ 0.030
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Maximum GZ angle
                      </td>
                      <td>
                        38°
                      </td>
                      <td>
                        ≥ 25°
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Free surface correction
                      </td>
                      <td>
                        0.08m
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="b bl">
                          Info
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['sb'] ?? 0) === 1 ? ' active' : ''}`} id="sb-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Ballast Tank Status
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Tank
                      </th>
                      <th>
                        Capacity (m³)
                      </th>
                      <th>
                        Current (m³)
                      </th>
                      <th>
                        Fill %
                      </th>
                      <th>
                        SG
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Fore Peak
                      </td>
                      <td>
                        450
                      </td>
                      <td>
                        320
                      </td>
                      <td>
                        71%
                      </td>
                      <td>
                        1.025
                      </td>
                      <td>
                        <span className="b gn">
                          Stable
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Aft Peak
                      </td>
                      <td>
                        380
                      </td>
                      <td>
                        280
                      </td>
                      <td>
                        74%
                      </td>
                      <td>
                        1.025
                      </td>
                      <td>
                        <span className="b gn">
                          Stable
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        No.1 DB (P)
                      </td>
                      <td>
                        620
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        0%
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="b gy">
                          Empty
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        No.1 DB (S)
                      </td>
                      <td>
                        620
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        0%
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="b gy">
                          Empty
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        No.2 DB (P)
                      </td>
                      <td>
                        580
                      </td>
                      <td>
                        200
                      </td>
                      <td>
                        34%
                      </td>
                      <td>
                        1.025
                      </td>
                      <td>
                        <span className="b am">
                          Partial
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        No.2 DB (S)
                      </td>
                      <td>
                        580
                      </td>
                      <td>
                        200
                      </td>
                      <td>
                        34%
                      </td>
                      <td>
                        1.025
                      </td>
                      <td>
                        <span className="b am">
                          Partial
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        No.3 Topside (P)
                      </td>
                      <td>
                        420
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        0%
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="b gy">
                          Empty
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        No.3 Topside (S)
                      </td>
                      <td>
                        420
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        0%
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="b gy">
                          Empty
                        </span>
                      </td>
                    </tr>
                  </table>
                  <p style={{ fontSize: '12px', color: 'var(--text2)', marginTop: '8px' }}>
                    <strong>
                      Total ballast:
                    </strong>
                    1,000 m³ of 4,070 m³ capacity (24.6%)
                  </p>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['sb'] ?? 0) === 2 ? ' active' : ''}`} id="sb-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Stability Calculator
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Lightship Weight (MT)
                      </label>
                      <input type="number" value="9800" />
                    </div>
                    <div className="fi">
                      <label>
                        Cargo (MT)
                      </label>
                      <input type="number" value="33200" />
                    </div>
                    <div className="fi">
                      <label>
                        Ballast (MT)
                      </label>
                      <input type="number" value="1025" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Fuel Oil (MT)
                      </label>
                      <input type="number" value="1850" />
                    </div>
                    <div className="fi">
                      <label>
                        Diesel Oil (MT)
                      </label>
                      <input type="number" value="320" />
                    </div>
                    <div className="fi">
                      <label>
                        Fresh Water (MT)
                      </label>
                      <input type="number" value="180" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Stores & Provisions (MT)
                      </label>
                      <input type="number" value="45" />
                    </div>
                    <div className="fi">
                      <label>
                        Constant (MT)
                      </label>
                      <input type="number" value="150" />
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-calculator"></i>
                      Calculate Stability
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-file-export"></i>
                      Export to Loading Computer
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['sb'] ?? 0) === 3 ? ' active' : ''}`} id="sb-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Ballast Water Management Plan (BWMP)
                  </h4>
                  <div className="info-bar" style={{ background: '#E0F2F1', borderColor: 'var(--tl)' }}>
                    <i className="fa-solid fa-leaf" style={{ color: 'var(--tl)' }}></i>
                    BWM Convention D-2 standard. BWTS: Alfa Laval PureBallast — installed and operational.
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Tank
                      </th>
                      <th>
                        Water Origin
                      </th>
                      <th>
                        Lat/Long
                      </th>
                      <th>
                        Date Loaded
                      </th>
                      <th>
                        Treated (BWTS)
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Fore Peak
                      </td>
                      <td>
                        Jebel Ali
                      </td>
                      <td>
                        25.0°N 55.1°E
                      </td>
                      <td>
                        08 Jun 2026
                      </td>
                      <td>
                        <span className="b gn">
                          Yes
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          Compliant
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Aft Peak
                      </td>
                      <td>
                        Singapore
                      </td>
                      <td>
                        1.3°N 103.8°E
                      </td>
                      <td>
                        25 May 2026
                      </td>
                      <td>
                        <span className="b gn">
                          Yes
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          Compliant
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        No.2 DB (P/S)
                      </td>
                      <td>
                        Jebel Ali
                      </td>
                      <td>
                        25.0°N 55.1°E
                      </td>
                      <td>
                        09 Jun 2026
                      </td>
                      <td>
                        <span className="b gn">
                          Yes
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          Compliant
                        </span>
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Add Ballast Operation Entry
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Operation
                      </label>
                      <select>
                        <option>
                          Ballast intake
                        </option>
                        <option>
                          Ballast discharge
                        </option>
                        <option>
                          Internal transfer
                        </option>
                        <option>
                          BWTS treatment
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Tank
                      </label>
                      <select>
                        <option>
                          Fore Peak
                        </option>
                        <option>
                          Aft Peak
                        </option>
                        <option>
                          No.1 DB (P)
                        </option>
                        <option>
                          No.1 DB (S)
                        </option>
                        <option>
                          No.2 DB (P)
                        </option>
                        <option>
                          No.2 DB (S)
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Date/Time
                      </label>
                      <input type="datetime-local" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Volume (m³)
                      </label>
                      <input type="number" placeholder="Volume" />
                    </div>
                    <div className="fi">
                      <label>
                        Position (Lat/Long)
                      </label>
                      <input type="text" placeholder="e.g., 25.0°N 55.1°E" />
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Record Operation
                  </button>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-dg' ? ' active' : ''}`} id="s-dg">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-radiation" style={{ color: 'var(--rd)' }}></i>
                    Dangerous Goods (IMDG)
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dg'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('dg', 0)}>
                    DG Inventory
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dg'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('dg', 1)}>
                    Segregation Check
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dg'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('dg', 2)}>
                    DG Documents
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dg'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('dg', 3)}>
                    Report Incident
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dg'] ?? 0) === 0 ? ' active' : ''}`} id="dg-0">
                  <div className="info-bar" style={{ background: '#FFEBEE', borderColor: 'var(--rd)' }}>
                    <i className="fa-solid fa-radiation" style={{ color: 'var(--rd)' }}></i>
                    <strong>
                      No dangerous goods currently on board.
                    </strong>
                    This screen is pre-configured for when DG cargo is loaded.
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    DG Cargo — Current Voyage
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        UN No.
                      </th>
                      <th>
                        Proper Shipping Name
                      </th>
                      <th>
                        Class
                      </th>
                      <th>
                        PG
                      </th>
                      <th>
                        Qty
                      </th>
                      <th>
                        Stowage
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td colSpan="7" style={{ textAlign: 'center', color: 'var(--text2)', padding: '20px' }}>
                        No dangerous goods on this voyage
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Add DG Cargo
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        UN Number
                      </label>
                      <input type="text" placeholder="e.g., 1263" />
                    </div>
                    <div className="fi">
                      <label>
                        Proper Shipping Name
                      </label>
                      <input type="text" placeholder="e.g., Paint" />
                    </div>
                    <div className="fi">
                      <label>
                        IMDG Class
                      </label>
                      <select>
                        <option>
                          Class 1 — Explosives
                        </option>
                        <option>
                          Class 2 — Gases
                        </option>
                        <option>
                          Class 3 — Flammable Liquids
                        </option>
                        <option>
                          Class 4 — Flammable Solids
                        </option>
                        <option>
                          Class 5 — Oxidizing
                        </option>
                        <option>
                          Class 6 — Toxic
                        </option>
                        <option>
                          Class 7 — Radioactive
                        </option>
                        <option>
                          Class 8 — Corrosive
                        </option>
                        <option>
                          Class 9 — Misc.
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Packing Group
                      </label>
                      <select>
                        <option>
                          I — Great danger
                        </option>
                        <option>
                          II — Medium danger
                        </option>
                        <option>
                          III — Minor danger
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Quantity
                      </label>
                      <input type="text" placeholder="e.g., 5 drums x 200L" />
                    </div>
                    <div className="fi">
                      <label>
                        Stowage Location
                      </label>
                      <input type="text" placeholder="e.g., On deck, away from accommodation" />
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-plus"></i>
                    Add DG Entry
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dg'] ?? 0) === 1 ? ' active' : ''}`} id="dg-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    IMDG Segregation Matrix
                  </h4>
                  <div className="info-bar" style={{ background: '#E3F2FD', borderColor: 'var(--bl)' }}>
                    <i className="fa-solid fa-info-circle" style={{ color: 'var(--bl)' }}></i>
                    Segregation requirements per IMDG Code Chapter 7.2. C/O verifies segregation before loading DG cargo.
                  </div>
                  <table className="tbl" style={{ textAlign: 'center' }}>
                    <tr>
                      <th></th>
                      <th>
                        1
                      </th>
                      <th>
                        2.1
                      </th>
                      <th>
                        2.2
                      </th>
                      <th>
                        3
                      </th>
                      <th>
                        4.1
                      </th>
                      <th>
                        4.2
                      </th>
                      <th>
                        5.1
                      </th>
                      <th>
                        6.1
                      </th>
                      <th>
                        7
                      </th>
                      <th>
                        8
                      </th>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          1
                        </strong>
                      </td>
                      <td>
                        *
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        4
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          3
                        </strong>
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        *
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        X
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        1
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          5.1
                        </strong>
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        *
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        2
                      </td>
                    </tr>
                  </table>
                  <p style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '8px' }}>
                    1=Away from 2=Separated from 3=Separated by compartment 4=Separated longitudinally X=See IMDG *=Same class
                  </p>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dg'] ?? 0) === 2 ? ' active' : ''}`} id="dg-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    DG Documents Checklist
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Document
                      </th>
                      <th>
                        Required
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        DG Manifest / List
                      </td>
                      <td>
                        Before loading
                      </td>
                      <td>
                        <span className="b gy">
                          N/A — No DG
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DG Declaration (shipper)
                      </td>
                      <td>
                        Before loading
                      </td>
                      <td>
                        <span className="b gy">
                          N/A
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Container Packing Certificate
                      </td>
                      <td>
                        Container DG
                      </td>
                      <td>
                        <span className="b gy">
                          N/A
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Special Stowage Certificate
                      </td>
                      <td>
                        Class 1, 7
                      </td>
                      <td>
                        <span className="b gy">
                          N/A
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Emergency Response — EmS Guide
                      </td>
                      <td>
                        Always available
                      </td>
                      <td>
                        <span className="b gn">
                          On Board
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        IMDG Code (latest supplement)
                      </td>
                      <td>
                        Always available
                      </td>
                      <td>
                        <span className="b gn">
                          Amendment 41-22
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Medical First Aid Guide (MFAG)
                      </td>
                      <td>
                        Always available
                      </td>
                      <td>
                        <span className="b gn">
                          On Board
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dg'] ?? 0) === 3 ? ' active' : ''}`} id="dg-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Report DG Incident
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Incident Type
                      </label>
                      <select>
                        <option>
                          Leakage / Spillage
                        </option>
                        <option>
                          Damaged packaging
                        </option>
                        <option>
                          Fire / Smoke
                        </option>
                        <option>
                          Fumes / Gas release
                        </option>
                        <option>
                          Incorrect segregation found
                        </option>
                        <option>
                          Other
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        UN Number (if known)
                      </label>
                      <input type="text" placeholder="e.g., 1263" />
                    </div>
                    <div className="fi">
                      <label>
                        Location
                      </label>
                      <input type="text" placeholder="e.g., Hold 2, Bay 14" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Description
                      </label>
                      <textarea placeholder="Detailed description of the incident..."></textarea>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Immediate Action Taken
                      </label>
                      <textarea placeholder="Actions taken to mitigate..."></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-d" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-exclamation-triangle"></i>
                    Submit DG Incident Report
                  </button>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-deckmaint' ? ' active' : ''}`} id="s-deckmaint">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-wrench" style={{ color: 'var(--tl)' }}></i>
                    Deck Maintenance
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-plus"></i>
                      New WO
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dm'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('dm', 0)}>
                    Work Orders
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dm'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('dm', 1)}>
                    Painting Schedule
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dm'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('dm', 2)}>
                    Deck Inspection
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dm'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('dm', 3)}>
                    New Work Order
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dm'] ?? 0) === 0 ? ' active' : ''}`} id="dm-0">
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--tl)' }}>
                      <h4>
                        Open Work Orders
                      </h4>
                      <div className="val" style={{ color: 'var(--tl)' }}>
                        14
                      </div>
                      <div className="sub">
                        5 high priority
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        Completed This Month
                      </h4>
                      <div className="val" style={{ color: 'var(--gn)' }}>
                        22
                      </div>
                      <div className="sub">
                        88% completion rate
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--rd)' }}>
                      <h4>
                        Overdue
                      </h4>
                      <div className="val" style={{ color: 'var(--rd)' }}>
                        3
                      </div>
                      <div className="sub">
                        Pending parts/weather
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                      <h4>
                        Man-Hours Used
                      </h4>
                      <div className="val" style={{ color: 'var(--am)' }}>
                        186
                      </div>
                      <div className="sub">
                        This month
                      </div>
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    Active Deck Work Orders
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        WO #
                      </th>
                      <th>
                        Task
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Priority
                      </th>
                      <th>
                        Assigned
                      </th>
                      <th>
                        Due
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        DK-401
                      </td>
                      <td>
                        Hatch cover rubber seal replacement — Hold 2
                      </td>
                      <td>
                        Main Deck
                      </td>
                      <td>
                        <span className="b rd">
                          High
                        </span>
                      </td>
                      <td>
                        Bosun + AB1
                      </td>
                      <td>
                        15 Jun
                      </td>
                      <td>
                        <span className="b am">
                          In Progress
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DK-402
                      </td>
                      <td>
                        Mooring winch brake band — fwd
                      </td>
                      <td>
                        Forecastle
                      </td>
                      <td>
                        <span className="b rd">
                          High
                        </span>
                      </td>
                      <td>
                        Bosun + AB2
                      </td>
                      <td>
                        18 Jun
                      </td>
                      <td>
                        <span className="b bl">
                          Planned
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DK-403
                      </td>
                      <td>
                        Lifeboat davit greasing
                      </td>
                      <td>
                        Boat Deck
                      </td>
                      <td>
                        <span className="b am">
                          Medium
                        </span>
                      </td>
                      <td>
                        AB3
                      </td>
                      <td>
                        20 Jun
                      </td>
                      <td>
                        <span className="b bl">
                          Planned
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DK-404
                      </td>
                      <td>
                        Fire hydrant cap replacement — aft
                      </td>
                      <td>
                        Poop Deck
                      </td>
                      <td>
                        <span className="b am">
                          Medium
                        </span>
                      </td>
                      <td>
                        AB1
                      </td>
                      <td>
                        22 Jun
                      </td>
                      <td>
                        <span className="b gy">
                          Scheduled
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DK-405
                      </td>
                      <td>
                        Anchor chain marking at 30m intervals
                      </td>
                      <td>
                        Chain Locker
                      </td>
                      <td>
                        <span className="b bl">
                          Low
                        </span>
                      </td>
                      <td>
                        Bosun + OS
                      </td>
                      <td>
                        25 Jun
                      </td>
                      <td>
                        <span className="b gy">
                          Scheduled
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dm'] ?? 0) === 1 ? ' active' : ''}`} id="dm-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Painting Schedule — Current Quarter
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Area
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Planned
                      </th>
                      <th>
                        Weather Window
                      </th>
                      <th>
                        Est. Man-Hours
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Forecastle deck & fittings
                      </td>
                      <td>
                        Touch-up (anti-corrosive + topcoat)
                      </td>
                      <td>
                        Week 24
                      </td>
                      <td>
                        Clear, calm
                      </td>
                      <td>
                        24h
                      </td>
                      <td>
                        <span className="b am">
                          This Week
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Accommodation exterior — Port
                      </td>
                      <td>
                        Full repaint
                      </td>
                      <td>
                        Week 25
                      </td>
                      <td>
                        Clear, calm
                      </td>
                      <td>
                        40h
                      </td>
                      <td>
                        <span className="b bl">
                          Next Week
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mast & rigging
                      </td>
                      <td>
                        Touch-up
                      </td>
                      <td>
                        Week 26
                      </td>
                      <td>
                        Calm sea
                      </td>
                      <td>
                        16h
                      </td>
                      <td>
                        <span className="b gy">
                          Scheduled
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hatch coamings — all holds
                      </td>
                      <td>
                        Anti-corrosive
                      </td>
                      <td>
                        Week 27
                      </td>
                      <td>
                        In port
                      </td>
                      <td>
                        32h
                      </td>
                      <td>
                        <span className="b gy">
                          Scheduled
                        </span>
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Paint Stock
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Paint Type
                      </th>
                      <th>
                        Stock (L)
                      </th>
                      <th>
                        Min Stock
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Anti-corrosive primer (red)
                      </td>
                      <td>
                        120
                      </td>
                      <td>
                        50
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Topcoat — grey
                      </td>
                      <td>
                        80
                      </td>
                      <td>
                        40
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Topcoat — white
                      </td>
                      <td>
                        45
                      </td>
                      <td>
                        40
                      </td>
                      <td>
                        <span className="b am">
                          Low
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Deck paint — green
                      </td>
                      <td>
                        60
                      </td>
                      <td>
                        30
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Boot-top — black
                      </td>
                      <td>
                        30
                      </td>
                      <td>
                        20
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dm'] ?? 0) === 2 ? ' active' : ''}`} id="dm-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Deck Inspection Checklist
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Inspection Area
                      </label>
                      <select>
                        <option>
                          Forecastle
                        </option>
                        <option>
                          Main Deck — Port
                        </option>
                        <option>
                          Main Deck — Starboard
                        </option>
                        <option>
                          Poop Deck
                        </option>
                        <option>
                          Boat Deck
                        </option>
                        <option>
                          Bridge Wings
                        </option>
                        <option>
                          Accommodation — External
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Inspection Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Inspected By
                      </label>
                      <input type="text" value="C/O S. Raghavan" readOnly style={{ background: '#f5f5f5' }} />
                    </div>
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Condition
                      </th>
                      <th>
                        Action Required
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Deck plating — corrosion
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Poor — action needed
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Scuppers & freeing ports
                      </td>
                      <td>
                        <select>
                          <option>
                            Clear
                          </option>
                          <option>
                            Partially blocked
                          </option>
                          <option>
                            Blocked — clear immediately
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Handrails & guardrails
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Damaged — repair
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Deck lighting
                      </td>
                      <td>
                        <select>
                          <option>
                            All working
                          </option>
                          <option>
                            Partial
                          </option>
                          <option>
                            Not working
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Ventilators
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Damaged
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                  </table>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Save Inspection
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dm'] ?? 0) === 3 ? ' active' : ''}`} id="dm-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    New Deck Work Order
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Task Description
                      </label>
                      <input type="text" placeholder="e.g., Replace mooring rope #3 — fwd spring" />
                    </div>
                    <div className="fi">
                      <label>
                        Location
                      </label>
                      <select>
                        <option>
                          Forecastle
                        </option>
                        <option>
                          Main Deck
                        </option>
                        <option>
                          Poop Deck
                        </option>
                        <option>
                          Boat Deck
                        </option>
                        <option>
                          Bridge
                        </option>
                        <option>
                          Accommodation
                        </option>
                        <option>
                          Cargo Holds
                        </option>
                        <option>
                          Chain Locker
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Priority
                      </label>
                      <select>
                        <option>
                          Low
                        </option>
                        <option>
                          Medium
                        </option>
                        <option>
                          High
                        </option>
                        <option>
                          Critical
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Assign To
                      </label>
                      <select>
                        <option>
                          Bosun B. Osei
                        </option>
                        <option>
                          AB M. Volkov
                        </option>
                        <option>
                          AB J. Santos
                        </option>
                        <option>
                          AB A. Popov
                        </option>
                        <option>
                          OS D. Mensah
                        </option>
                        <option>
                          OS L. Nguyen
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Due Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Est. Man-Hours
                      </label>
                      <input type="number" placeholder="e.g., 4" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Materials Required
                      </label>
                      <textarea placeholder="List materials, spare parts, tools needed..."></textarea>
                    </div>
                    <div className="fi">
                      <label>
                        Safety Precautions
                      </label>
                      <textarea placeholder="PPE, permits, risk assessment reference..."></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-plus"></i>
                    Create Work Order
                  </button>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-mooring' ? ' active' : ''}`} id="s-mooring">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-anchor" style={{ color: 'var(--bl)' }}></i>
                    Mooring & Anchoring
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ma'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ma', 0)}>
                    Mooring Plan
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ma'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ma', 1)}>
                    Mooring Equipment
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ma'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ma', 2)}>
                    Anchoring Log
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ma'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ma', 3)}>
                    Mooring Inspection
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ma'] ?? 0) === 0 ? ' active' : ''}`} id="ma-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Current Mooring Arrangement
                  </h4>
                  <div className="info-bar" style={{ background: '#E3F2FD', borderColor: 'var(--bl)' }}>
                    <i className="fa-solid fa-anchor" style={{ color: 'var(--bl)' }}></i>
                    <strong>
                      Jebel Ali — Berth #12
                    </strong>
                    | Starboard side to | 6+2+2 arrangement | All lines good tension
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Line
                      </th>
                      <th>
                        Position
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Material
                      </th>
                      <th>
                        Condition
                      </th>
                      <th>
                        Tension
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Headline 1
                      </td>
                      <td>
                        Fwd
                      </td>
                      <td>
                        Head
                      </td>
                      <td>
                        HMPE
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        OK
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Headline 2
                      </td>
                      <td>
                        Fwd
                      </td>
                      <td>
                        Head
                      </td>
                      <td>
                        HMPE
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        OK
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fwd Spring
                      </td>
                      <td>
                        Fwd
                      </td>
                      <td>
                        Spring
                      </td>
                      <td>
                        HMPE
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        OK
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fwd Breast
                      </td>
                      <td>
                        Fwd
                      </td>
                      <td>
                        Breast
                      </td>
                      <td>
                        Polypropylene
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        OK
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Aft Spring
                      </td>
                      <td>
                        Aft
                      </td>
                      <td>
                        Spring
                      </td>
                      <td>
                        HMPE
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        OK
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Aft Breast
                      </td>
                      <td>
                        Aft
                      </td>
                      <td>
                        Breast
                      </td>
                      <td>
                        Polypropylene
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        OK
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Stern Line 1
                      </td>
                      <td>
                        Aft
                      </td>
                      <td>
                        Stern
                      </td>
                      <td>
                        HMPE
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        OK
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Stern Line 2
                      </td>
                      <td>
                        Aft
                      </td>
                      <td>
                        Stern
                      </td>
                      <td>
                        HMPE
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        OK
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ma'] ?? 0) === 1 ? ' active' : ''}`} id="ma-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Mooring Equipment Inventory
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Qty
                      </th>
                      <th>
                        Material
                      </th>
                      <th>
                        Length (m)
                      </th>
                      <th>
                        MBL (kN)
                      </th>
                      <th>
                        Condition
                      </th>
                      <th>
                        Last Inspected
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Mooring Rope #1
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        HMPE
                      </td>
                      <td>
                        220
                      </td>
                      <td>
                        980
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        01 Jun 2026
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring Rope #2
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        HMPE
                      </td>
                      <td>
                        220
                      </td>
                      <td>
                        980
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        01 Jun 2026
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring Rope #3
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        Polypropylene
                      </td>
                      <td>
                        200
                      </td>
                      <td>
                        620
                      </td>
                      <td>
                        <span className="b am">
                          Fair
                        </span>
                      </td>
                      <td>
                        01 Jun 2026
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring Rope #4
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        HMPE
                      </td>
                      <td>
                        220
                      </td>
                      <td>
                        980
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        01 Jun 2026
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Spare Rope
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        HMPE
                      </td>
                      <td>
                        220
                      </td>
                      <td>
                        980
                      </td>
                      <td>
                        <span className="b gn">
                          New
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Heaving Line
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        Polypropylene
                      </td>
                      <td>
                        30
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        01 Jun 2026
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Anchor & Chain Status
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Size
                      </th>
                      <th>
                        Length
                      </th>
                      <th>
                        Last Survey
                      </th>
                      <th>
                        Condition
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Port Anchor
                      </td>
                      <td>
                        6,000 kg
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        DD Mar 2025
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Starboard Anchor
                      </td>
                      <td>
                        6,000 kg
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        DD Mar 2025
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Port Chain
                      </td>
                      <td>
                        78mm stud
                      </td>
                      <td>
                        12 shackles (330m)
                      </td>
                      <td>
                        DD Mar 2025
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Starboard Chain
                      </td>
                      <td>
                        78mm stud
                      </td>
                      <td>
                        12 shackles (330m)
                      </td>
                      <td>
                        DD Mar 2025
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ma'] ?? 0) === 2 ? ' active' : ''}`} id="ma-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Anchoring Log
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Port/Anchorage
                      </th>
                      <th>
                        Anchor
                      </th>
                      <th>
                        Shackles
                      </th>
                      <th>
                        Depth (m)
                      </th>
                      <th>
                        Holding
                      </th>
                      <th>
                        Duration
                      </th>
                    </tr>
                    <tr>
                      <td>
                        07 Jun 2026
                      </td>
                      <td>
                        Jebel Ali Anchorage
                      </td>
                      <td>
                        Port
                      </td>
                      <td>
                        7
                      </td>
                      <td>
                        18
                      </td>
                      <td>
                        Good (sand/mud)
                      </td>
                      <td>
                        14 hrs
                      </td>
                    </tr>
                    <tr>
                      <td>
                        24 May 2026
                      </td>
                      <td>
                        Singapore Anchorage
                      </td>
                      <td>
                        Starboard
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        22
                      </td>
                      <td>
                        Good (mud)
                      </td>
                      <td>
                        8 hrs
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    New Anchoring Entry
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Date/Time
                      </label>
                      <input type="datetime-local" />
                    </div>
                    <div className="fi">
                      <label>
                        Position
                      </label>
                      <input type="text" placeholder="Lat/Long" />
                    </div>
                    <div className="fi">
                      <label>
                        Anchor Used
                      </label>
                      <select>
                        <option>
                          Port
                        </option>
                        <option>
                          Starboard
                        </option>
                        <option>
                          Both
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Shackles in Water
                      </label>
                      <input type="number" placeholder="e.g., 7" />
                    </div>
                    <div className="fi">
                      <label>
                        Depth (m)
                      </label>
                      <input type="number" placeholder="e.g., 18" />
                    </div>
                    <div className="fi">
                      <label>
                        Bottom Type
                      </label>
                      <select>
                        <option>
                          Mud
                        </option>
                        <option>
                          Sand
                        </option>
                        <option>
                          Sand/Mud
                        </option>
                        <option>
                          Clay
                        </option>
                        <option>
                          Rock
                        </option>
                        <option>
                          Coral
                        </option>
                      </select>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Log Entry
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ma'] ?? 0) === 3 ? ' active' : ''}`} id="ma-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Mooring Equipment Inspection
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Inspection Type
                      </label>
                      <select>
                        <option>
                          Monthly — visual
                        </option>
                        <option>
                          Quarterly — detailed
                        </option>
                        <option>
                          Annual — comprehensive
                        </option>
                        <option>
                          Pre-arrival
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Inspected By
                      </label>
                      <input type="text" value="C/O S. Raghavan" readOnly style={{ background: '#f5f5f5' }} />
                    </div>
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Condition
                      </th>
                      <th>
                        Remarks
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Mooring winch — fwd (P)
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Defective
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring winch — fwd (S)
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Defective
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring winch — aft (P)
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Defective
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring winch — aft (S)
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Defective
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fairleads & rollers
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Fair
                          </option>
                          <option>
                            Seized
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bollards
                      </td>
                      <td>
                        <select>
                          <option>
                            Good
                          </option>
                          <option>
                            Corroded
                          </option>
                          <option>
                            Cracked
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Snap-back zones marked
                      </td>
                      <td>
                        <select>
                          <option>
                            Yes — clearly visible
                          </option>
                          <option>
                            Faded — repaint
                          </option>
                          <option>
                            Missing
                          </option>
                        </select>
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                  </table>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Save Inspection
                  </button>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-stores' ? ' active' : ''}`} id="s-stores">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-warehouse" style={{ color: 'var(--am)' }}></i>
                    Stores & Inventory
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-plus"></i>
                      New Requisition
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['si'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('si', 0)}>
                    Deck Stores
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['si'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('si', 1)}>
                    Requisition
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['si'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('si', 2)}>
                    Received Stores Log
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['si'] ?? 0) === 0 ? ' active' : ''}`} id="si-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Deck Store Inventory
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Stock
                      </th>
                      <th>
                        Min Level
                      </th>
                      <th>
                        Unit
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Mooring rope — HMPE 220m
                      </td>
                      <td>
                        Mooring
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        Coil
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Wire rope — 16mm
                      </td>
                      <td>
                        Rigging
                      </td>
                      <td>
                        150
                      </td>
                      <td>
                        100
                      </td>
                      <td>
                        m
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Shackles — assorted
                      </td>
                      <td>
                        Rigging
                      </td>
                      <td>
                        24
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        pcs
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Anti-corrosive primer
                      </td>
                      <td>
                        Paint
                      </td>
                      <td>
                        120
                      </td>
                      <td>
                        50
                      </td>
                      <td>
                        L
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Topcoat white
                      </td>
                      <td>
                        Paint
                      </td>
                      <td>
                        45
                      </td>
                      <td>
                        40
                      </td>
                      <td>
                        L
                      </td>
                      <td>
                        <span className="b am">
                          Low
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Welding rods — 3.2mm
                      </td>
                      <td>
                        Workshop
                      </td>
                      <td>
                        15
                      </td>
                      <td>
                        10
                      </td>
                      <td>
                        kg
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PPE — hard hats
                      </td>
                      <td>
                        Safety
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        pcs
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PPE — safety gloves
                      </td>
                      <td>
                        Safety
                      </td>
                      <td>
                        20
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        pairs
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['si'] ?? 0) === 1 ? ' active' : ''}`} id="si-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    New Requisition
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Requisition Type
                      </label>
                      <select>
                        <option>
                          Deck Stores
                        </option>
                        <option>
                          Safety Equipment
                        </option>
                        <option>
                          Paint & Chemicals
                        </option>
                        <option>
                          Mooring Equipment
                        </option>
                        <option>
                          Navigation Stores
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
                          Urgent
                        </option>
                        <option>
                          Critical
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Required By Port
                      </label>
                      <input type="text" placeholder="e.g., Rotterdam" />
                    </div>
                  </div>
                  <h4 style={{ marginTop: '12px', marginBottom: '8px' }}>
                    Items
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item Description
                      </th>
                      <th>
                        Part No. / Spec
                      </th>
                      <th>
                        Qty
                      </th>
                      <th>
                        Unit
                      </th>
                    </tr>
                    <tr>
                      <td>
                        <input type="text" placeholder="Item 1" />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                      <td>
                        <input type="number" style={{ width: '60px' }} />
                      </td>
                      <td>
                        <input type="text" placeholder="pcs" style={{ width: '60px' }} />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input type="text" placeholder="Item 2" />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                      <td>
                        <input type="number" style={{ width: '60px' }} />
                      </td>
                      <td>
                        <input type="text" placeholder="" style={{ width: '60px' }} />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input type="text" placeholder="Item 3" />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                      <td>
                        <input type="number" style={{ width: '60px' }} />
                      </td>
                      <td>
                        <input type="text" placeholder="" style={{ width: '60px' }} />
                      </td>
                    </tr>
                  </table>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Justification / Remarks
                      </label>
                      <textarea placeholder="Reason for requisition..."></textarea>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Requisition
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['si'] ?? 0) === 2 ? ' active' : ''}`} id="si-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Received Stores Log
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Port
                      </th>
                      <th>
                        Req #
                      </th>
                      <th>
                        Items
                      </th>
                      <th>
                        Received By
                      </th>
                      <th>
                        Condition
                      </th>
                    </tr>
                    <tr>
                      <td>
                        25 May 2026
                      </td>
                      <td>
                        Singapore
                      </td>
                      <td>
                        DK-REQ-042
                      </td>
                      <td>
                        Mooring rope HMPE x2, Paint primer 60L
                      </td>
                      <td>
                        Bosun B. Osei
                      </td>
                      <td>
                        <span className="b gn">
                          All OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 May 2026
                      </td>
                      <td>
                        Rotterdam
                      </td>
                      <td>
                        DK-REQ-039
                      </td>
                      <td>
                        Shackles x12, Wire rope 100m, Welding rods 20kg
                      </td>
                      <td>
                        Bosun B. Osei
                      </td>
                      <td>
                        <span className="b gn">
                          All OK
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-lsaffa' ? ' active' : ''}`} id="s-lsaffa">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-life-ring" style={{ color: 'var(--rd)' }}></i>
                    LSA / FFA Inventory
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-s tbtn-sm">
                      <i className="fa-solid fa-file-export"></i>
                      Export
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['lf'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('lf', 0)}>
                    Life-Saving Appliances
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['lf'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('lf', 1)}>
                    Fire-Fighting Appliances
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['lf'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('lf', 2)}>
                    Service Schedule
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['lf'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('lf', 3)}>
                    Inspection Form
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['lf'] ?? 0) === 0 ? ' active' : ''}`} id="lf-0">
                  <div className="info-bar" style={{ background: '#FFF3E0', borderColor: 'var(--am)' }}>
                    <i className="fa-solid fa-crown" style={{ color: 'var(--am)' }}></i>
                    <strong>
                      C/O is responsible
                    </strong>
                    for all LSA and FFA equipment per SOLAS III/20 and II-2. Weekly checks, monthly inspections, annual servicing.
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    Life-Saving Appliances
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Qty
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Capacity
                      </th>
                      <th>
                        Last Service
                      </th>
                      <th>
                        Next Service
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Inflatable Life Raft
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        Port & Stbd
                      </td>
                      <td>
                        20 persons each
                      </td>
                      <td>
                        Mar 2026
                      </td>
                      <td>
                        Mar 2027
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fast Rescue Craft (FRC)
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        Starboard
                      </td>
                      <td>
                        6 persons
                      </td>
                      <td>
                        Mar 2026
                      </td>
                      <td>
                        Mar 2027
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Lifebuoys
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        Various
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Monthly check
                      </td>
                      <td>
                        Jun 2026
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Lifebuoys with light
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        Bridge wings
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Monthly check
                      </td>
                      <td>
                        Jun 2026
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Lifejackets (adult)
                      </td>
                      <td>
                        18
                      </td>
                      <td>
                        Cabins
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Annual
                      </td>
                      <td>
                        Mar 2027
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Immersion Suits
                      </td>
                      <td>
                        16
                      </td>
                      <td>
                        Cabins
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Annual
                      </td>
                      <td>
                        Mar 2027
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EPIRB
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        Bridge
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        May 2027
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        SART
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        Bridge
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        May 2027
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Pyrotechnics (parachute rockets)
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        Bridge
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Expiry: Aug 2027
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['lf'] ?? 0) === 1 ? ' active' : ''}`} id="lf-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Fire-Fighting Appliances
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Qty
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Last Check
                      </th>
                      <th>
                        Next Service
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        CO2 Extinguisher
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        E/R, Gallery, Accom
                      </td>
                      <td>
                        5 kg CO2
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        May 2027
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Dry Powder Ext.
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        Deck, Holds, Bridge
                      </td>
                      <td>
                        9 kg DCP
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        May 2027
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Foam Extinguisher
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        Deck, Paint store
                      </td>
                      <td>
                        9 L AFFF
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        May 2027
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        BA Sets
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        Fire station
                      </td>
                      <td>
                        SCBA 300 bar
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        Annual
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        BA Spare Cylinders
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        Fire station
                      </td>
                      <td>
                        300 bar
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        5-year hydro
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fire Hoses
                      </td>
                      <td>
                        10
                      </td>
                      <td>
                        Hydrant stations
                      </td>
                      <td>
                        45mm x 15m
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        Annual pressure test
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fireman's Outfit
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        Fire station
                      </td>
                      <td>
                        Complete set
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        Annual
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fire Blanket
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        Gallery, Workshop
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Monthly
                      </td>
                      <td>
                        Jun 2026
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['lf'] ?? 0) === 2 ? ' active' : ''}`} id="lf-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Service Schedule — Upcoming
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Service Type
                      </th>
                      <th>
                        Due Date
                      </th>
                      <th>
                        Service By
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Life Raft #2
                      </td>
                      <td>
                        Annual servicing
                      </td>
                      <td>
                        16 Jun 2026
                      </td>
                      <td>
                        Shore service station
                      </td>
                      <td>
                        <span className="b am">
                          Due in 5 days
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fire extinguishers (all)
                      </td>
                      <td>
                        Annual inspection
                      </td>
                      <td>
                        May 2027
                      </td>
                      <td>
                        Shore service
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EPIRB
                      </td>
                      <td>
                        Annual test & battery
                      </td>
                      <td>
                        May 2027
                      </td>
                      <td>
                        Shore approved
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        BA Sets — hydrostatic test
                      </td>
                      <td>
                        5-year pressure test
                      </td>
                      <td>
                        Mar 2028
                      </td>
                      <td>
                        Shore approved
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['lf'] ?? 0) === 3 ? ' active' : ''}`} id="lf-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    LSA/FFA Weekly Inspection
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Inspection Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Inspected By
                      </label>
                      <input type="text" value="C/O S. Raghavan" readOnly style={{ background: '#f5f5f5' }} />
                    </div>
                  </div>
                  <table className="tbl tbl-checklist">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Check
                      </th>
                      <th>
                        OK
                      </th>
                      <th>
                        Remarks
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Lifebuoys
                      </td>
                      <td>
                        All in position, retroreflective tape
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Life raft HRU
                      </td>
                      <td>
                        Expiry date, painter attached
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        FRC engine
                      </td>
                      <td>
                        Start test, fuel level
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EPIRB
                      </td>
                      <td>
                        In bracket, HRU intact, battery date
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fire extinguishers
                      </td>
                      <td>
                        Pressure gauge, seal, mounting
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        BA sets
                      </td>
                      <td>
                        Cylinder pressure, mask seal
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fire hoses
                      </td>
                      <td>
                        Connected, nozzle condition
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Emergency lighting
                      </td>
                      <td>
                        Battery test, all working
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                  </table>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-check"></i>
                    Submit Inspection Report
                  </button>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-ism' ? ' active' : ''}`} id="s-ism">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-shield-halved" style={{ color: 'var(--gn)' }}></i>
                    ISM / SMS Management
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['is'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('is', 0)}>
                    SMS Overview
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['is'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('is', 1)}>
                    Procedures & Forms
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['is'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('is', 2)}>
                    Non-Conformity
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['is'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('is', 3)}>
                    Internal Audit
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['is'] ?? 0) === 0 ? ' active' : ''}`} id="is-0">
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        SMS Status
                      </h4>
                      <div className="val" style={{ fontSize: '20px', color: 'var(--gn)' }}>
                        COMPLIANT
                      </div>
                      <div className="sub">
                        DOC valid until Feb 2028
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Open NCRs
                      </h4>
                      <div className="val" style={{ color: 'var(--bl)' }}>
                        2
                      </div>
                      <div className="sub">
                        1 major, 1 minor
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                      <h4>
                        Overdue Procedures
                      </h4>
                      <div className="val" style={{ color: 'var(--am)' }}>
                        0
                      </div>
                      <div className="sub">
                        All reviewed
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--tl)' }}>
                      <h4>
                        Last Internal Audit
                      </h4>
                      <div className="val" style={{ fontSize: '20px', color: 'var(--tl)' }}>
                        May 26
                      </div>
                      <div className="sub">
                        Next: Nov 2026
                      </div>
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    SMS Document Status
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Document
                      </th>
                      <th>
                        Rev.
                      </th>
                      <th>
                        Last Updated
                      </th>
                      <th>
                        Review Due
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Safety & Environmental Policy
                      </td>
                      <td>
                        Rev 12
                      </td>
                      <td>
                        Jan 2026
                      </td>
                      <td>
                        Jan 2027
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Emergency Procedures Manual
                      </td>
                      <td>
                        Rev 8
                      </td>
                      <td>
                        Jun 2026
                      </td>
                      <td>
                        Jun 2027
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Shipboard Operations Manual
                      </td>
                      <td>
                        Rev 15
                      </td>
                      <td>
                        Mar 2026
                      </td>
                      <td>
                        Mar 2027
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo Operations Procedures
                      </td>
                      <td>
                        Rev 6
                      </td>
                      <td>
                        Apr 2026
                      </td>
                      <td>
                        Apr 2027
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['is'] ?? 0) === 1 ? ' active' : ''}`} id="is-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Key Procedures — Quick Access
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Procedure
                      </th>
                      <th>
                        Reference
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Enclosed Space Entry
                      </td>
                      <td>
                        SOP-DK-012
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Working at Height
                      </td>
                      <td>
                        SOP-DK-015
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hot Work Procedure
                      </td>
                      <td>
                        SOP-SF-008
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo Hold Entry
                      </td>
                      <td>
                        SOP-CG-003
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring Operations
                      </td>
                      <td>
                        SOP-DK-020
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bunkering Operations
                      </td>
                      <td>
                        SOP-EN-005
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['is'] ?? 0) === 2 ? ' active' : ''}`} id="is-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Non-Conformity Reports
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        NCR #
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Corrective Action
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        NCR-2026-012
                      </td>
                      <td>
                        28 May
                      </td>
                      <td>
                        Safety Equipment
                      </td>
                      <td>
                        Fire extinguisher missing seal — gallery
                      </td>
                      <td>
                        Replaced seal. All FE checked.
                      </td>
                      <td>
                        <span className="b gn">
                          Closed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        NCR-2026-015
                      </td>
                      <td>
                        05 Jun
                      </td>
                      <td>
                        Procedure
                      </td>
                      <td>
                        Enclosed space entry permit not completed before hold inspection
                      </td>
                      <td>
                        Crew briefed. Procedure reinforced at TBT.
                      </td>
                      <td>
                        <span className="b am">
                          In Progress
                        </span>
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Raise New NCR
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Category
                      </label>
                      <select>
                        <option>
                          Safety Equipment
                        </option>
                        <option>
                          Procedure Deviation
                        </option>
                        <option>
                          Structural
                        </option>
                        <option>
                          Environmental
                        </option>
                        <option>
                          Documentation
                        </option>
                        <option>
                          Crew Competency
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Severity
                      </label>
                      <select>
                        <option>
                          Observation
                        </option>
                        <option>
                          Minor NCR
                        </option>
                        <option>
                          Major NCR
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Date Found
                      </label>
                      <input type="date" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Description
                      </label>
                      <textarea placeholder="Describe the non-conformity..."></textarea>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Proposed Corrective Action
                      </label>
                      <textarea placeholder="Corrective and preventive action..."></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit NCR
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['is'] ?? 0) === 3 ? ' active' : ''}`} id="is-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Internal Audit Schedule
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Area
                      </th>
                      <th>
                        Last Audit
                      </th>
                      <th>
                        Next Audit
                      </th>
                      <th>
                        Auditor
                      </th>
                      <th>
                        Findings
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Navigation & Bridge
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        Nov 2026
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        0 major, 1 obs
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo Operations
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        Nov 2026
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        0 major, 0 obs
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Safety Equipment (LSA/FFA)
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        Nov 2026
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        1 minor, 0 obs
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Crew Familiarization
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        Nov 2026
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        0 major, 0 obs
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-drills' ? ' active' : ''}`} id="s-drills">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-bell-concierge" style={{ color: 'var(--rd)' }}></i>
                    Drills & Training
                    <span className="owner-badge">
                      <i className="fa-solid fa-crown"></i>
                      COORDINATOR
                    </span>
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-plus"></i>
                      New Drill
                    </button>
                    <button className="tbtn tbtn-s tbtn-sm">
                      <i className="fa-solid fa-calendar"></i>
                      Calendar
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('dr', 0)}>
                    Drill Schedule
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('dr', 1)}>
                    Record Drill
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('dr', 2)}>
                    Training Matrix
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dr'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('dr', 3)}>
                    Toolbox Talks
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dr'] ?? 0) === 0 ? ' active' : ''}`} id="dr-0">
                  <div className="info-bar" style={{ background: '#FFF3E0', borderColor: 'var(--am)' }}>
                    <i className="fa-solid fa-crown" style={{ color: 'var(--am)' }}></i>
                    <strong>
                      C/O coordinates all drills.
                    </strong>
                    Fire/abandon ship monthly (SOLAS), MOB quarterly. All drills must be logged and reported.
                  </div>
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        Drills This Month
                      </h4>
                      <div className="val" style={{ color: 'var(--gn)' }}>
                        3
                      </div>
                      <div className="sub">
                        Fire, MOB, Pollution
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--rd)' }}>
                      <h4>
                        Overdue
                      </h4>
                      <div className="val" style={{ color: 'var(--rd)' }}>
                        1
                      </div>
                      <div className="sub">
                        Abandon ship — 3 days
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Next Drill
                      </h4>
                      <div className="val" style={{ fontSize: '18px', color: 'var(--bl)' }}>
                        13 Jun
                      </div>
                      <div className="sub">
                        Abandon Ship
                      </div>
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    Drill Schedule — 2026
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Drill Type
                      </th>
                      <th>
                        SOLAS Req.
                      </th>
                      <th>
                        Last Done
                      </th>
                      <th>
                        Next Due
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Fire Drill
                      </td>
                      <td>
                        Monthly
                      </td>
                      <td>
                        05 Jun 2026
                      </td>
                      <td>
                        05 Jul 2026
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Abandon Ship Drill
                      </td>
                      <td>
                        Monthly
                      </td>
                      <td>
                        28 May 2026
                      </td>
                      <td>
                        08 Jun 2026
                      </td>
                      <td>
                        <span className="b rd">
                          Overdue
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MOB Drill
                      </td>
                      <td>
                        Quarterly
                      </td>
                      <td>
                        20 May 2026
                      </td>
                      <td>
                        20 Aug 2026
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Pollution / SOPEP Drill
                      </td>
                      <td>
                        Quarterly
                      </td>
                      <td>
                        01 Jun 2026
                      </td>
                      <td>
                        01 Sep 2026
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Flooding Drill
                      </td>
                      <td>
                        6-Monthly
                      </td>
                      <td>
                        15 Mar 2026
                      </td>
                      <td>
                        15 Sep 2026
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Security Drill (ISPS)
                      </td>
                      <td>
                        Quarterly
                      </td>
                      <td>
                        10 Apr 2026
                      </td>
                      <td>
                        10 Jul 2026
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dr'] ?? 0) === 1 ? ' active' : ''}`} id="dr-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Record Completed Drill
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Drill Type
                      </label>
                      <select>
                        <option>
                          Fire Drill
                        </option>
                        <option>
                          Abandon Ship
                        </option>
                        <option>
                          Man Overboard
                        </option>
                        <option>
                          Pollution / SOPEP
                        </option>
                        <option>
                          Flooding
                        </option>
                        <option>
                          Security (ISPS)
                        </option>
                        <option>
                          Enclosed Space Rescue
                        </option>
                        <option>
                          Helicopter Operations
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Time
                      </label>
                      <input type="time" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Participants
                      </label>
                      <input type="number" placeholder="e.g., 13" />
                    </div>
                    <div className="fi">
                      <label>
                        Location
                      </label>
                      <input type="text" placeholder="e.g., Muster station, Main deck" />
                    </div>
                    <div className="fi">
                      <label>
                        Duration (min)
                      </label>
                      <input type="number" placeholder="e.g., 45" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Scenario
                      </label>
                      <textarea placeholder="e.g., Fire in engine room — smoke detected by fire detection panel zone 3..."></textarea>
                    </div>
                    <div className="fi">
                      <label>
                        Equipment Used
                      </label>
                      <textarea placeholder="e.g., 2x BA sets, fire hoses station 3 & 5, fire blanket..."></textarea>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Response Time (min)
                      </label>
                      <input type="number" placeholder="e.g., 5" />
                    </div>
                    <div className="fi">
                      <label>
                        Assessment
                      </label>
                      <select>
                        <option>
                          Satisfactory
                        </option>
                        <option>
                          Good
                        </option>
                        <option>
                          Needs Improvement
                        </option>
                        <option>
                          Unsatisfactory
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Observations & Lessons Learned
                      </label>
                      <textarea placeholder="What went well, what needs improvement..."></textarea>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-save"></i>
                      Save Drill Record
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-file-export"></i>
                      Generate Drill Report
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dr'] ?? 0) === 2 ? ' active' : ''}`} id="dr-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Training Matrix — Deck Department
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Training
                      </th>
                      <th>
                        C/O
                      </th>
                      <th>
                        2/O
                      </th>
                      <th>
                        3/O
                      </th>
                      <th>
                        Bosun
                      </th>
                      <th>
                        AB1
                      </th>
                      <th>
                        AB2
                      </th>
                      <th>
                        AB3
                      </th>
                      <th>
                        OS1
                      </th>
                      <th>
                        OS2
                      </th>
                    </tr>
                    <tr>
                      <td>
                        BA Set Operation
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b am">
                          Due
                        </span>
                      </td>
                      <td>
                        <span className="b am">
                          Due
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fire Hose Handling
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        FRC Operation
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gy">
                          N/A
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gy">
                          N/A
                        </span>
                      </td>
                      <td>
                        <span className="b gy">
                          N/A
                        </span>
                      </td>
                      <td>
                        <span className="b gy">
                          N/A
                        </span>
                      </td>
                      <td>
                        <span className="b gy">
                          N/A
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Enclosed Space Entry
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        First Aid
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b am">
                          Due
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          ✓
                        </span>
                      </td>
                      <td>
                        <span className="b am">
                          Due
                        </span>
                      </td>
                      <td>
                        <span className="b am">
                          Due
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dr'] ?? 0) === 3 ? ' active' : ''}`} id="dr-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Toolbox Talks (TBT) Log
                  </h4>
                  <table className="tbl">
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
                    <tr>
                      <td>
                        10 Jun 2026
                      </td>
                      <td>
                        Safe mooring operations — snap-back zones
                      </td>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        8
                      </td>
                      <td>
                        15 min
                      </td>
                    </tr>
                    <tr>
                      <td>
                        07 Jun 2026
                      </td>
                      <td>
                        Cargo hold entry — ventilation & gas testing
                      </td>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        20 min
                      </td>
                    </tr>
                    <tr>
                      <td>
                        03 Jun 2026
                      </td>
                      <td>
                        Heat stress awareness — summer operations
                      </td>
                      <td>
                        2/O K. Tanaka
                      </td>
                      <td>
                        7
                      </td>
                      <td>
                        15 min
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Schedule New TBT
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Topic
                      </label>
                      <input type="text" placeholder="e.g., Working at height — harness inspection" />
                    </div>
                    <div className="fi">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Conducted By
                      </label>
                      <select>
                        <option>
                          C/O S. Raghavan
                        </option>
                        <option>
                          2/O K. Tanaka
                        </option>
                        <option>
                          3/O R. Fernandez
                        </option>
                        <option>
                          Bosun B. Osei
                        </option>
                      </select>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-plus"></i>
                    Schedule TBT
                  </button>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-ptw' ? ' active' : ''}`} id="s-ptw">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-lock" style={{ color: 'var(--rd)' }}></i>
                    Permit to Work / LOTO
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-plus"></i>
                      New PTW
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('pw', 0)}>
                    Active Permits
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('pw', 1)}>
                    Issue New PTW
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('pw', 2)}>
                    Completed Permits
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('pw', 3)}>
                    LOTO Register
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} id="pw-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Active Permits to Work
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        PTW #
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Valid Until
                      </th>
                      <th>
                        Issued To
                      </th>
                      <th>
                        Authorized By
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        PTW-2026-089
                      </td>
                      <td>
                        <span className="b rd">
                          Hot Work
                        </span>
                      </td>
                      <td>
                        Main Deck — Fwd
                      </td>
                      <td>
                        11 Jun 17:00
                      </td>
                      <td>
                        Bosun B. Osei
                      </td>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        <span className="b gn">
                          Active
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PTW-2026-088
                      </td>
                      <td>
                        <span className="b am">
                          Working at Height
                        </span>
                      </td>
                      <td>
                        Mast
                      </td>
                      <td>
                        11 Jun 16:00
                      </td>
                      <td>
                        AB M. Volkov
                      </td>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        <span className="b gn">
                          Active
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} id="pw-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Issue New Permit to Work
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Permit Type
                      </label>
                      <select>
                        <option>
                          Hot Work
                        </option>
                        <option>
                          Working at Height
                        </option>
                        <option>
                          Enclosed Space Entry
                        </option>
                        <option>
                          Working Over Side
                        </option>
                        <option>
                          Electrical Work
                        </option>
                        <option>
                          Cold Work
                        </option>
                        <option>
                          Diving Operations
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Location
                      </label>
                      <input type="text" placeholder="Specific location..." />
                    </div>
                    <div className="fi">
                      <label>
                        Valid From
                      </label>
                      <input type="datetime-local" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Valid Until
                      </label>
                      <input type="datetime-local" />
                    </div>
                    <div className="fi">
                      <label>
                        Person in Charge
                      </label>
                      <select>
                        <option>
                          Bosun B. Osei
                        </option>
                        <option>
                          AB M. Volkov
                        </option>
                        <option>
                          AB J. Santos
                        </option>
                        <option>
                          AB A. Popov
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        No. of Workers
                      </label>
                      <input type="number" placeholder="e.g., 3" />
                    </div>
                  </div>
                  <h4 style={{ margin: '12px 0 8px' }}>
                    Safety Checklist
                  </h4>
                  <table className="tbl">
                    <tr>
                      <td>
                        <input type="checkbox" />
                        Risk assessment completed
                      </td>
                      <td>
                        <input type="checkbox" />
                        Area inspected
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input type="checkbox" />
                        PPE verified
                      </td>
                      <td>
                        <input type="checkbox" />
                        Fire watch arranged (hot work)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input type="checkbox" />
                        Gas test completed
                      </td>
                      <td>
                        <input type="checkbox" />
                        Communication arranged
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input type="checkbox" />
                        Adjacent spaces checked
                      </td>
                      <td>
                        <input type="checkbox" />
                        Rescue equipment standby
                      </td>
                    </tr>
                  </table>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Special Precautions
                      </label>
                      <textarea placeholder="Additional safety measures..."></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-file-circle-check"></i>
                    Issue Permit
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} id="pw-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Completed Permits — Last 30 Days
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        PTW #
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Duration
                      </th>
                      <th>
                        Incidents
                      </th>
                    </tr>
                    <tr>
                      <td>
                        PTW-087
                      </td>
                      <td>
                        Enclosed Space
                      </td>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        Hold 4
                      </td>
                      <td>
                        4 hrs
                      </td>
                      <td>
                        <span className="b gn">
                          None
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PTW-086
                      </td>
                      <td>
                        Hot Work
                      </td>
                      <td>
                        05 Jun
                      </td>
                      <td>
                        Workshop
                      </td>
                      <td>
                        6 hrs
                      </td>
                      <td>
                        <span className="b gn">
                          None
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PTW-085
                      </td>
                      <td>
                        Working at Height
                      </td>
                      <td>
                        02 Jun
                      </td>
                      <td>
                        Funnel
                      </td>
                      <td>
                        3 hrs
                      </td>
                      <td>
                        <span className="b gn">
                          None
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} id="pw-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    LOTO (Lock-Out Tag-Out) Register
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        LOTO #
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Locked By
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Reason
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        LOTO-041
                      </td>
                      <td>
                        Mooring winch #3 — Fwd Port
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Brake band replacement
                      </td>
                      <td>
                        <span className="b rd">
                          Locked
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        LOTO-040
                      </td>
                      <td>
                        Cargo crane #2
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        Wire rope replacement
                      </td>
                      <td>
                        <span className="b gn">
                          Released
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-risk' ? ' active' : ''}`} id="s-risk">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--am)' }}></i>
                    Risk Assessment
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-plus"></i>
                      New RA
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ra'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ra', 0)}>
                    Active Assessments
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ra'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ra', 1)}>
                    New Assessment
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ra'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ra', 2)}>
                    Risk Register
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ra'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ra', 3)}>
                    Templates
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ra'] ?? 0) === 0 ? ' active' : ''}`} id="ra-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Active Risk Assessments
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        RA #
                      </th>
                      <th>
                        Activity
                      </th>
                      <th>
                        Risk Level
                      </th>
                      <th>
                        Created
                      </th>
                      <th>
                        Valid Until
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                    <tr>
                      <td>
                        RA-156
                      </td>
                      <td>
                        Loading bulk wheat — cargo operations
                      </td>
                      <td>
                        <span className="b am">
                          Medium
                        </span>
                      </td>
                      <td>
                        07 Jun
                      </td>
                      <td>
                        Voyage end
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-155
                      </td>
                      <td>
                        Mooring winch brake band replacement
                      </td>
                      <td>
                        <span className="b rd">
                          High
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Task completion
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        RA-154
                      </td>
                      <td>
                        Painting at height — mast
                      </td>
                      <td>
                        <span className="b am">
                          Medium
                        </span>
                      </td>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        15 Jun
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ra'] ?? 0) === 1 ? ' active' : ''}`} id="ra-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    New Risk Assessment
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Activity / Task
                      </label>
                      <input type="text" placeholder="e.g., Enclosed space entry — Hold 4 bilge inspection" />
                    </div>
                    <div className="fi">
                      <label>
                        Location
                      </label>
                      <input type="text" placeholder="e.g., Cargo Hold 4" />
                    </div>
                    <div className="fi">
                      <label>
                        Assessment Date
                      </label>
                      <input type="date" />
                    </div>
                  </div>
                  <h4 style={{ margin: '12px 0 8px' }}>
                    Hazard Identification
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Hazard
                      </th>
                      <th>
                        Likelihood (1-5)
                      </th>
                      <th>
                        Severity (1-5)
                      </th>
                      <th>
                        Risk Score
                      </th>
                      <th>
                        Control Measures
                      </th>
                    </tr>
                    <tr>
                      <td>
                        <input type="text" placeholder="e.g., Oxygen deficiency" />
                      </td>
                      <td>
                        <select>
                          <option>
                            1
                          </option>
                          <option>
                            2
                          </option>
                          <option selected>
                            3
                          </option>
                          <option>
                            4
                          </option>
                          <option>
                            5
                          </option>
                        </select>
                      </td>
                      <td>
                        <select>
                          <option>
                            1
                          </option>
                          <option>
                            2
                          </option>
                          <option>
                            3
                          </option>
                          <option selected>
                            4
                          </option>
                          <option>
                            5
                          </option>
                        </select>
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        <input type="text" placeholder="Gas testing, ventilation, BA standby" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input type="text" placeholder="e.g., Slip/trip/fall" />
                      </td>
                      <td>
                        <select>
                          <option>
                            1
                          </option>
                          <option selected>
                            2
                          </option>
                          <option>
                            3
                          </option>
                          <option>
                            4
                          </option>
                          <option>
                            5
                          </option>
                        </select>
                      </td>
                      <td>
                        <select>
                          <option>
                            1
                          </option>
                          <option>
                            2
                          </option>
                          <option selected>
                            3
                          </option>
                          <option>
                            4
                          </option>
                          <option>
                            5
                          </option>
                        </select>
                      </td>
                      <td>
                        6
                      </td>
                      <td>
                        <input type="text" placeholder="Non-slip boots, adequate lighting" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                      <td>
                        <select>
                          <option>
                            1
                          </option>
                          <option>
                            2
                          </option>
                          <option>
                            3
                          </option>
                          <option>
                            4
                          </option>
                          <option>
                            5
                          </option>
                        </select>
                      </td>
                      <td>
                        <select>
                          <option>
                            1
                          </option>
                          <option>
                            2
                          </option>
                          <option>
                            3
                          </option>
                          <option>
                            4
                          </option>
                          <option>
                            5
                          </option>
                        </select>
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                  </table>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Overall Risk Level
                      </label>
                      <select>
                        <option>
                          Low (1-4)
                        </option>
                        <option>
                          Medium (5-12)
                        </option>
                        <option>
                          High (13-19)
                        </option>
                        <option>
                          Extreme (20-25)
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Approved By
                      </label>
                      <select>
                        <option>
                          C/O S. Raghavan
                        </option>
                        <option>
                          Master — Capt. V. Mehta
                        </option>
                      </select>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Save Risk Assessment
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ra'] ?? 0) === 2 ? ' active' : ''}`} id="ra-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Risk Register — Deck Operations
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Risk
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Level
                      </th>
                      <th>
                        Controls
                      </th>
                      <th>
                        Owner
                      </th>
                      <th>
                        Review
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Mooring operations — snap-back injury
                      </td>
                      <td>
                        Deck Ops
                      </td>
                      <td>
                        <span className="b rd">
                          High
                        </span>
                      </td>
                      <td>
                        Snap-back zones marked, TBT, min personnel
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        Monthly
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Working at height — fall from height
                      </td>
                      <td>
                        Maintenance
                      </td>
                      <td>
                        <span className="b rd">
                          High
                        </span>
                      </td>
                      <td>
                        Harness, PTW, 2-man rule
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        Per job
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo operations — falling objects
                      </td>
                      <td>
                        Cargo
                      </td>
                      <td>
                        <span className="b am">
                          Medium
                        </span>
                      </td>
                      <td>
                        Hard hats, exclusion zones, signals
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        Per operation
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Enclosed space — oxygen deficiency
                      </td>
                      <td>
                        Safety
                      </td>
                      <td>
                        <span className="b rd">
                          High
                        </span>
                      </td>
                      <td>
                        PTW, gas test, BA standby, rescue plan
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        Per entry
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ra'] ?? 0) === 3 ? ' active' : ''}`} id="ra-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Risk Assessment Templates
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Template
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Cargo Loading/Discharge — Bulk
                      </td>
                      <td>
                        Cargo
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-p">
                          Use Template
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring Operations
                      </td>
                      <td>
                        Deck Ops
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-p">
                          Use Template
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Working at Height
                      </td>
                      <td>
                        Maintenance
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-p">
                          Use Template
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Enclosed Space Entry
                      </td>
                      <td>
                        Safety
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-p">
                          Use Template
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Hot Work — Open Deck
                      </td>
                      <td>
                        Maintenance
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-p">
                          Use Template
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Anchoring Operations
                      </td>
                      <td>
                        Deck Ops
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-p">
                          Use Template
                        </button>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-incidents' ? ' active' : ''}`} id="s-incidents">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-file-circle-exclamation" style={{ color: 'var(--rd)' }}></i>
                    Incident Reporting
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ir'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ir', 0)}>
                    Recent Incidents
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ir'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ir', 1)}>
                    Report Incident
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ir'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ir', 2)}>
                    Near-Miss Log
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ir'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ir', 3)}>
                    Investigation
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ir'] ?? 0) === 0 ? ' active' : ''}`} id="ir-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Recent Incidents — Last 90 Days
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Ref
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Type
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
                    <tr>
                      <td>
                        INC-048
                      </td>
                      <td>
                        02 Jun
                      </td>
                      <td>
                        Near Miss
                      </td>
                      <td>
                        Unsecured tool fell from height during painting
                      </td>
                      <td>
                        <span className="b am">
                          Medium
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          Closed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        INC-047
                      </td>
                      <td>
                        18 May
                      </td>
                      <td>
                        Minor Injury
                      </td>
                      <td>
                        OS Mensah — hand abrasion during mooring
                      </td>
                      <td>
                        <span className="b am">
                          Low
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          Closed
                        </span>
                      </td>
                    </tr>
                  </table>
                  <div className="kpi-grid" style={{ marginTop: '16px' }}>
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        LTI Free Days
                      </h4>
                      <div className="val" style={{ color: 'var(--gn)' }}>
                        342
                      </div>
                      <div className="sub">
                        Last LTI: Jul 2025
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Near Misses YTD
                      </h4>
                      <div className="val" style={{ color: 'var(--bl)' }}>
                        8
                      </div>
                      <div className="sub">
                        Good reporting culture
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                      <h4>
                        Minor Injuries YTD
                      </h4>
                      <div className="val" style={{ color: 'var(--am)' }}>
                        2
                      </div>
                      <div className="sub">
                        Below fleet avg (3.5)
                      </div>
                    </div>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ir'] ?? 0) === 1 ? ' active' : ''}`} id="ir-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Report New Incident
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Incident Type
                      </label>
                      <select>
                        <option>
                          Near Miss
                        </option>
                        <option>
                          Minor Injury (First Aid)
                        </option>
                        <option>
                          Medical Treatment Case
                        </option>
                        <option>
                          Lost Time Injury
                        </option>
                        <option>
                          Property Damage
                        </option>
                        <option>
                          Environmental
                        </option>
                        <option>
                          Security
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Date/Time
                      </label>
                      <input type="datetime-local" />
                    </div>
                    <div className="fi">
                      <label>
                        Location
                      </label>
                      <input type="text" placeholder="e.g., Main deck fwd" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Person(s) Involved
                      </label>
                      <input type="text" placeholder="Name(s) and rank" />
                    </div>
                    <div className="fi">
                      <label>
                        Injury Type (if applicable)
                      </label>
                      <select>
                        <option>
                          None
                        </option>
                        <option>
                          Cut/Laceration
                        </option>
                        <option>
                          Bruise/Contusion
                        </option>
                        <option>
                          Sprain/Strain
                        </option>
                        <option>
                          Fracture
                        </option>
                        <option>
                          Burn
                        </option>
                        <option>
                          Eye Injury
                        </option>
                        <option>
                          Other
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Description
                      </label>
                      <textarea placeholder="Detailed description of what happened..."></textarea>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Immediate Actions Taken
                      </label>
                      <textarea placeholder="First aid, area secured, etc."></textarea>
                    </div>
                    <div className="fi">
                      <label>
                        Root Cause (preliminary)
                      </label>
                      <textarea placeholder="What led to this incident..."></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-d" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit Incident Report
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ir'] ?? 0) === 2 ? ' active' : ''}`} id="ir-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Near-Miss Log
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Reported By
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Potential
                      </th>
                      <th>
                        Action Taken
                      </th>
                    </tr>
                    <tr>
                      <td>
                        02 Jun
                      </td>
                      <td>
                        AB Popov
                      </td>
                      <td>
                        Unsecured tool fell from mast platform during painting
                      </td>
                      <td>
                        <span className="b rd">
                          High
                        </span>
                      </td>
                      <td>
                        Tool lanyards enforced. TBT conducted.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        20 May
                      </td>
                      <td>
                        OS Mensah
                      </td>
                      <td>
                        Slippery deck — oil spill near cargo crane base
                      </td>
                      <td>
                        <span className="b am">
                          Medium
                        </span>
                      </td>
                      <td>
                        Area cleaned immediately. Sawdust applied.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        12 May
                      </td>
                      <td>
                        Bosun Osei
                      </td>
                      <td>
                        Mooring rope parting at eye splice during tension test
                      </td>
                      <td>
                        <span className="b rd">
                          High
                        </span>
                      </td>
                      <td>
                        Rope replaced. All ropes inspected.
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ir'] ?? 0) === 3 ? ' active' : ''}`} id="ir-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Investigation — Incident INC-048
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Incident Ref
                      </label>
                      <input type="text" value="INC-048" readOnly style={{ background: '#f5f5f5' }} />
                    </div>
                    <div className="fi">
                      <label>
                        Investigation Date
                      </label>
                      <input type="text" value="03 Jun 2026" readOnly style={{ background: '#f5f5f5' }} />
                    </div>
                    <div className="fi">
                      <label>
                        Investigator
                      </label>
                      <input type="text" value="C/O S. Raghavan" readOnly style={{ background: '#f5f5f5' }} />
                    </div>
                  </div>
                  <h4 style={{ margin: '12px 0 8px' }}>
                    Root Cause Analysis (5-Why)
                  </h4>
                  <table className="tbl">
                    <tr>
                      <td>
                        <strong>
                          Why 1:
                        </strong>
                      </td>
                      <td>
                        Tool fell from height
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Why 2:
                        </strong>
                      </td>
                      <td>
                        Tool was not secured with lanyard
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Why 3:
                        </strong>
                      </td>
                      <td>
                        Worker removed lanyard for convenience
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Why 4:
                        </strong>
                      </td>
                      <td>
                        Lanyard was too short for the task
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Why 5:
                        </strong>
                      </td>
                      <td>
                        Proper length lanyards not available on board
                      </td>
                    </tr>
                  </table>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Corrective Actions
                      </label>
                      <textarea>
                        1. Ordered appropriate length tool lanyards (2m)
                  2. TBT on working at height — tool security
                  3. Added to PTW checklist: verify tool lanyards
                      </textarea>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-psc' ? ' active' : ''}`} id="s-psc">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-clipboard-check" style={{ color: 'var(--bl)' }}></i>
                    PSC Readiness
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('pc', 0)}>
                    PSC Checklist
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('pc', 1)}>
                    Deficiency Status
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['pc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('pc', 2)}>
                    Inspection History
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pc'] ?? 0) === 0 ? ' active' : ''}`} id="pc-0">
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        Readiness Score
                      </h4>
                      <div className="val" style={{ color: 'var(--gn)' }}>
                        94%
                      </div>
                      <div className="sub">
                        Above fleet avg (89%)
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--rd)' }}>
                      <h4>
                        Open Deficiencies
                      </h4>
                      <div className="val" style={{ color: 'var(--rd)' }}>
                        2
                      </div>
                      <div className="sub">
                        From last inspection
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Last PSC
                      </h4>
                      <div className="val" style={{ fontSize: '18px', color: 'var(--bl)' }}>
                        Apr 2026
                      </div>
                      <div className="sub">
                        Singapore — no detention
                      </div>
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    PSC Pre-Inspection Checklist — C/O Responsibilities
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Area
                      </th>
                      <th>
                        Check
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Remarks
                      </th>
                    </tr>
                    <tr>
                      <td>
                        LSA Equipment
                      </td>
                      <td>
                        All lifebuoys, life rafts, immersion suits in place
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        FFA Equipment
                      </td>
                      <td>
                        Fire extinguishers, BA sets, fire hoses
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Muster List
                      </td>
                      <td>
                        Posted, current revision, all crew assigned
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Emergency Plan
                      </td>
                      <td>
                        Posted at bridge, ECR, mess, corridors
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Drills
                      </td>
                      <td>
                        All drills current — records available
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="text" value="Abandon ship drill overdue" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Deck Condition
                      </td>
                      <td>
                        No corrosion, scuppers clear, markings visible
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring Equipment
                      </td>
                      <td>
                        Good condition, snap-back zones marked
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Navigation Lights
                      </td>
                      <td>
                        All working, spare bulbs available
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo Securing
                      </td>
                      <td>
                        CSM available, lashings inspected
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MARPOL
                      </td>
                      <td>
                        ORB, GRB up to date, decals present
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                      <td>
                        <input type="text" placeholder="" />
                      </td>
                    </tr>
                  </table>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-check-double"></i>
                    Mark All Complete
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pc'] ?? 0) === 1 ? ' active' : ''}`} id="pc-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Open Deficiencies from Last PSC
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Code
                      </th>
                      <th>
                        Description
                      </th>
                      <th>
                        Convention
                      </th>
                      <th>
                        Rectification Due
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        01315
                      </td>
                      <td>
                        Emergency lighting — 2 units not working in engine room
                      </td>
                      <td>
                        SOLAS
                      </td>
                      <td>
                        30 Jun 2026
                      </td>
                      <td>
                        <span className="b am">
                          In Progress
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        07125
                      </td>
                      <td>
                        Fire hose at station #4 — nozzle needs replacement
                      </td>
                      <td>
                        SOLAS II-2
                      </td>
                      <td>
                        30 Jun 2026
                      </td>
                      <td>
                        <span className="b am">
                          Ordered
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['pc'] ?? 0) === 2 ? ' active' : ''}`} id="pc-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    PSC Inspection History
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Port
                      </th>
                      <th>
                        Authority
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Deficiencies
                      </th>
                      <th>
                        Detention
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Apr 2026
                      </td>
                      <td>
                        Singapore
                      </td>
                      <td>
                        MPA
                      </td>
                      <td>
                        Initial
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        <span className="b gn">
                          No
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Jan 2026
                      </td>
                      <td>
                        Rotterdam
                      </td>
                      <td>
                        ILT
                      </td>
                      <td>
                        More Detailed
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        <span className="b gn">
                          No
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Oct 2025
                      </td>
                      <td>
                        Busan
                      </td>
                      <td>
                        KOMSA
                      </td>
                      <td>
                        Initial
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="b gn">
                          No
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-sire' ? ' active' : ''}`} id="s-sire">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-magnifying-glass" style={{ color: 'var(--tl)' }}></i>
                    SIRE / CDI Inspections
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['sr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('sr', 0)}>
                    Preparation
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['sr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('sr', 1)}>
                    Observation Status
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['sr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('sr', 2)}>
                    Inspection History
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['sr'] ?? 0) === 0 ? ' active' : ''}`} id="sr-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    SIRE 2.0 Preparation — C/O Areas
                  </h4>
                  <div className="info-bar" style={{ background: '#E0F2F1', borderColor: 'var(--tl)' }}>
                    <i className="fa-solid fa-info-circle" style={{ color: 'var(--tl)' }}></i>
                    SIRE 2.0 uses Compiled Inspection Reports (CIR). C/O is key respondent for: Cargo, Safety, Mooring, Deck, LSA/FFA.
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Chapter
                      </th>
                      <th>
                        C/O Responsible
                      </th>
                      <th>
                        Readiness
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Ch. 6 — Cargo & Ballast
                      </td>
                      <td>
                        Yes — Primary
                      </td>
                      <td>
                        <span className="b gn">
                          Ready
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Ch. 7 — Mooring
                      </td>
                      <td>
                        Yes — Primary
                      </td>
                      <td>
                        <span className="b gn">
                          Ready
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Ch. 8 — Safety Management
                      </td>
                      <td>
                        Shared with Master
                      </td>
                      <td>
                        <span className="b gn">
                          Ready
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Ch. 9 — Pollution Prevention
                      </td>
                      <td>
                        Yes — Primary
                      </td>
                      <td>
                        <span className="b gn">
                          Ready
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Ch. 10 — Safety Equipment
                      </td>
                      <td>
                        Yes — Primary
                      </td>
                      <td>
                        <span className="b am">
                          Review needed
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['sr'] ?? 0) === 1 ? ' active' : ''}`} id="sr-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Open SIRE Observations
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Observation
                      </th>
                      <th>
                        Chapter
                      </th>
                      <th>
                        Raised
                      </th>
                      <th>
                        Due
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Enclosed space entry rescue equipment — drill frequency to be increased
                      </td>
                      <td>
                        Ch. 10
                      </td>
                      <td>
                        Mar 2026
                      </td>
                      <td>
                        Jun 2026
                      </td>
                      <td>
                        <span className="b am">
                          In Progress
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['sr'] ?? 0) === 2 ? ' active' : ''}`} id="sr-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    SIRE Inspection History
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Port
                      </th>
                      <th>
                        Inspector
                      </th>
                      <th>
                        Observations
                      </th>
                      <th>
                        Result
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Mar 2026
                      </td>
                      <td>
                        Fujairah
                      </td>
                      <td>
                        OCIMF Inspector
                      </td>
                      <td>
                        1 observation
                      </td>
                      <td>
                        <span className="b gn">
                          Acceptable
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Nov 2025
                      </td>
                      <td>
                        Houston
                      </td>
                      <td>
                        OCIMF Inspector
                      </td>
                      <td>
                        0 observations
                      </td>
                      <td>
                        <span className="b gn">
                          Acceptable
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-deficiency' ? ' active' : ''}`} id="s-deficiency">
              <div className="card df-module">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-circle-exclamation" style={{ color: 'var(--rd)' }}></i>
                    Deficiency Tracking
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-s tbtn-sm">
                      <i className="fa-solid fa-file-export"></i>
                      Export Register
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('df', 0)}>
                    All Deficiencies
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('df', 1)}>
                    Rectification Plan
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('df', 2)}>
                    Analytics
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} id="df-0">
                  <div className="df-kpi-strip">
                    <div className="df-kpi-mini df-kpi-mini--open">
                      <i className="fa-solid fa-folder-open"></i>
                      <div>
                        <span className="df-kpi-mini__val">
                          4
                        </span>
                        <span className="df-kpi-mini__lbl">
                          Open Items
                        </span>
                      </div>
                    </div>
                    <div className="df-kpi-mini df-kpi-mini--psc">
                      <i className="fa-solid fa-shield-halved"></i>
                      <div>
                        <span className="df-kpi-mini__val">
                          2
                        </span>
                        <span className="df-kpi-mini__lbl">
                          PSC
                        </span>
                      </div>
                    </div>
                    <div className="df-kpi-mini df-kpi-mini--sire">
                      <i className="fa-solid fa-magnifying-glass"></i>
                      <div>
                        <span className="df-kpi-mini__val">
                          1
                        </span>
                        <span className="df-kpi-mini__lbl">
                          SIRE
                        </span>
                      </div>
                    </div>
                    <div className="df-kpi-mini df-kpi-mini--ncr">
                      <i className="fa-solid fa-clipboard-list"></i>
                      <div>
                        <span className="df-kpi-mini__val">
                          1
                        </span>
                        <span className="df-kpi-mini__lbl">
                          Internal NCR
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="section-title">
                    <i className="fa-solid fa-list-check"></i>
                    All Open Deficiencies
                  </div>
                  <div className="df-table-wrap">
                    <table className="tbl df-tbl">
                      <tr>
                        <th>
                          Source
                        </th>
                        <th>
                          Code
                        </th>
                        <th>
                          Description
                        </th>
                        <th>
                          Raised
                        </th>
                        <th>
                          Due
                        </th>
                        <th>
                          Owner
                        </th>
                        <th>
                          Status
                        </th>
                        <th></th>
                      </tr>
                      <tr>
                        <td>
                          <span className="b bl">
                            PSC
                          </span>
                        </td>
                        <td>
                          <strong>
                            01315
                          </strong>
                        </td>
                        <td>
                          Emergency lighting — E/R
                        </td>
                        <td>
                          Apr 2026
                        </td>
                        <td>
                          Jun 2026
                        </td>
                        <td>
                          C/E
                        </td>
                        <td>
                          <span className="df-pill df-pill--progress">
                            In Progress
                          </span>
                        </td>
                        <td>
                          <button className="tbtn tbtn-s tbtn-sm">
                            <i className="fa-solid fa-pen"></i>
                            Plan
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="b bl">
                            PSC
                          </span>
                        </td>
                        <td>
                          <strong>
                            07125
                          </strong>
                        </td>
                        <td>
                          Fire hose nozzle — station #4
                        </td>
                        <td>
                          Apr 2026
                        </td>
                        <td>
                          Jun 2026
                        </td>
                        <td>
                          C/O
                        </td>
                        <td>
                          <span className="df-pill df-pill--ordered">
                            Ordered
                          </span>
                        </td>
                        <td>
                          <button className="tbtn tbtn-s tbtn-sm">
                            <i className="fa-solid fa-pen"></i>
                            Plan
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="b tl">
                            SIRE
                          </span>
                        </td>
                        <td>
                          <strong>
                            CH10-01
                          </strong>
                        </td>
                        <td>
                          Enclosed space rescue drill frequency
                        </td>
                        <td>
                          Mar 2026
                        </td>
                        <td>
                          Jun 2026
                        </td>
                        <td>
                          C/O
                        </td>
                        <td>
                          <span className="df-pill df-pill--progress">
                            In Progress
                          </span>
                        </td>
                        <td>
                          <button className="tbtn tbtn-s tbtn-sm">
                            <i className="fa-solid fa-pen"></i>
                            Plan
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="b am">
                            Internal
                          </span>
                        </td>
                        <td>
                          <strong>
                            NCR-015
                          </strong>
                        </td>
                        <td>
                          ESE permit not completed before hold entry
                        </td>
                        <td>
                          Jun 2026
                        </td>
                        <td>
                          Jul 2026
                        </td>
                        <td>
                          C/O
                        </td>
                        <td>
                          <span className="df-pill df-pill--progress">
                            In Progress
                          </span>
                        </td>
                        <td>
                          <button className="tbtn tbtn-s tbtn-sm">
                            <i className="fa-solid fa-pen"></i>
                            Plan
                          </button>
                        </td>
                      </tr>
                    </table>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} id="df-1">
                  <div className="df-callout df-callout--info">
                    <i className="fa-solid fa-circle-info"></i>
                    <strong>
                      ISM Code 9.12:
                    </strong>
                    All deficiencies must have a documented rectification plan, target close date, and verifiable evidence before closure. Master approval required for PSC items.
                  </div>
                  <div className="df-form-panel">
                    <div className="section-title">
                      <i className="fa-solid fa-clipboard-check"></i>
                      Rectification Plan
                    </div>
                    <div className="df-form-grid df-form-grid--1">
                      <div className="fi df-fi">
                        <label>
                          <i className="fa-solid fa-filter"></i>
                          Select Deficiency
                        </label>
                        <select className="df-input">
                          <option>
                            PSC 07125 — Fire hose nozzle
                          </option>
                          <option>
                            SIRE CH10-01 — ESE drill
                          </option>
                          <option>
                            NCR-015 — ESE permit
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="df-form-grid">
                      <div className="fi df-fi">
                        <label>
                          <i className="fa-solid fa-list-ol"></i>
                          Action Plan
                        </label>
                        <textarea className="df-input df-input--tall" placeholder="Document step-by-step corrective actions...">
                          1. Nozzle ordered from supplier (PO-4521)
                  2. Expected delivery: Rotterdam, 25 Jun 2026
                  3. Bosun to replace and test
                  4. C/O to verify and close out
                        </textarea>
                        <span className="df-field-hint">
                          Number each step for audit traceability
                        </span>
                      </div>
                      <div className="fi df-fi">
                        <label>
                          <i className="fa-solid fa-camera"></i>
                          Evidence Required
                        </label>
                        <textarea className="df-input df-input--tall" placeholder="List supporting documents, photos, test records...">
                          Photo of new nozzle installed
                  Pressure test record
                  C/O sign-off
                        </textarea>
                        <span className="df-field-hint">
                          Evidence must be uploaded before close-out
                        </span>
                      </div>
                    </div>
                    <div className="df-form-grid">
                      <div className="fi df-fi">
                        <label>
                          <i className="fa-solid fa-calendar-check"></i>
                          Target Close Date
                        </label>
                        <input className="df-input" type="date" value="2026-06-28" />
                      </div>
                      <div className="fi df-fi">
                        <label>
                          <i className="fa-solid fa-user-tie"></i>
                          Responsible Person
                        </label>
                        <input className="df-input" type="text" value="C/O S. Raghavan" />
                      </div>
                    </div>
                    <div className="df-evidence-chips">
                      <span className="df-evidence-chip">
                        <i className="fa-solid fa-image"></i>
                        Photo evidence
                      </span>
                      <span className="df-evidence-chip">
                        <i className="fa-solid fa-file-lines"></i>
                        Test record
                      </span>
                      <span className="df-evidence-chip">
                        <i className="fa-solid fa-signature"></i>
                        Sign-off
                      </span>
                      <span className="df-evidence-chip df-evidence-chip--pending">
                        <i className="fa-solid fa-clock"></i>
                        Pending upload
                      </span>
                    </div>
                    <div className="df-form-actions">
                      <button className="tbtn tbtn-p">
                        <i className="fa-solid fa-floppy-disk"></i>
                        Update Rectification Plan
                      </button>
                      <button className="tbtn tbtn-s">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit for Master Review
                      </button>
                    </div>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} id="df-2">
                  <div className="section-title">
                    <i className="fa-solid fa-chart-pie"></i>
                    Deficiency Analytics
                  </div>
                  <div className="df-analytics-grid">
                    <div className="df-analytics-card df-analytics-card--gn">
                      <div className="df-analytics-card__icon">
                        <i className="fa-solid fa-circle-check"></i>
                      </div>
                      <div className="df-analytics-card__body">
                        <h4>
                          Closed This Year
                        </h4>
                        <div className="df-analytics-card__val">
                          12
                        </div>
                        <div className="df-analytics-card__sub">
                          Avg close time: 18 days
                        </div>
                      </div>
                    </div>
                    <div className="df-analytics-card df-analytics-card--rd">
                      <div className="df-analytics-card__icon">
                        <i className="fa-solid fa-folder-open"></i>
                      </div>
                      <div className="df-analytics-card__body">
                        <h4>
                          Currently Open
                        </h4>
                        <div className="df-analytics-card__val">
                          4
                        </div>
                        <div className="df-analytics-card__sub">
                          2 PSC · 1 SIRE · 1 Internal
                        </div>
                      </div>
                    </div>
                    <div className="df-analytics-card df-analytics-card--am">
                      <div className="df-analytics-card__icon">
                        <i className="fa-solid fa-hourglass-half"></i>
                      </div>
                      <div className="df-analytics-card__body">
                        <h4>
                          Overdue
                        </h4>
                        <div className="df-analytics-card__val">
                          0
                        </div>
                        <div className="df-analytics-card__sub">
                          All within deadline
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="df-callout df-callout--success">
                    <i className="fa-solid fa-check-circle"></i>
                    No overdue deficiencies. Next PSC window: Rotterdam, 25 Jun 2026.
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-emergency' ? ' active' : ''}`} id="s-emergency">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-bell" style={{ color: 'var(--rd)' }}></i>
                    Emergency Plan
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-s tbtn-sm">
                      <i className="fa-solid fa-print"></i>
                      Print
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
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ep'] ?? 0) === 0 ? ' active' : ''}`} id="ep-0">
                  <div style={{ textAlign: 'center', padding: '12px', background: 'linear-gradient(135deg', color: 'white', borderRadius: '8px', marginBottom: '16px' }}>
                    <h2 style={{ margin: '0', fontSize: '22px', letterSpacing: '1px' }}>
                      <i className="fa-solid fa-bell"></i>
                      EMERGENCY PLAN
                    </h2>
                    <p style={{ margin: '4px 0 0', fontSize: '14px', fontWeight: '600' }}>
                      MV CrewDex Pioneer
                    </p>
                    <p style={{ margin: '2px 0 0', fontSize: '12px', opacity: '0.9' }}>
                      Call Sign: VRBT7 &nbsp;·&nbsp; IMO No.: 9876543
                    </p>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                    <div style={{ padding: '14px', background: '#FFF3E0', border: '2px solid #EF6C00', borderRadius: '8px' }}>
                      <h4 style={{ margin: '0 0 6px', color: '#E65100' }}>
                        <i className="fa-solid fa-bullhorn"></i>
                        GENERAL ALARM
                      </h4>
                      <p style={{ margin: '0', fontSize: '13px', fontWeight: '600' }}>
                        SEVEN SHORT BLASTS FOLLOWED BY ONE LONG BLAST
                      </p>
                    </div>
                    <div style={{ padding: '14px', background: '#FFEBEE', border: '2px solid #C62828', borderRadius: '8px' }}>
                      <h4 style={{ margin: '0 0 6px', color: '#B71C1C' }}>
                        <i className="fa-solid fa-fire"></i>
                        FIRE ALARM
                      </h4>
                      <p style={{ margin: '0', fontSize: '13px', fontWeight: '600' }}>
                        CONTINUOUS SOUNDING OF ALARM BELLS
                      </p>
                    </div>
                  </div>
                  <div style={{ padding: '10px 14px', background: '#FFF3E0', borderLeft: '4px solid var(--am)', borderRadius: '4px', marginBottom: '16px', fontSize: '12px', color: 'var(--brand-dark)' }}>
                    <i className="fa-solid fa-anchor"></i>
                    <strong>
                      C/O ROLE:
                    </strong>
                    Muster station team leader. Fire party leader. FRC crew for MOB. Head count of all crew.
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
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
                    <tr>
                      <td>
                        <strong>
                          Master
                        </strong>
                      </td>
                      <td>
                        On Bridge. Overall command. Decision to abandon.
                      </td>
                    </tr>
                    <tr style={{ background: '#FFF3E0' }}>
                      <td>
                        <strong>
                          Chief Officer
                        </strong>
                      </td>
                      <td>
                        <strong>
                          Team leader at muster station. Launch life rafts on Master's order. Head count of all crew.
                        </strong>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          2/O
                        </strong>
                      </td>
                      <td>
                        Bring emergency GMDSS equipment and pyrotechnics to muster station.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Chief Engineer
                        </strong>
                      </td>
                      <td>
                        Launch FRC. Engine room emergency shutdown if ordered.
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
                          ABs
                        </strong>
                      </td>
                      <td>
                        Assist FRC, life raft ladder, muster station duties.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Cook
                        </strong>
                      </td>
                      <td>
                        First aid. Prepare hospital if casualties.
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ep'] ?? 0) === 1 ? ' active' : ''}`} id="ep-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    <i className="fa-solid fa-life-ring" style={{ color: 'var(--rd)' }}></i>
                    Abandon Ship Instructions
                  </h4>
                  <div style={{ padding: '14px', background: '#FFEBEE', border: '2px solid #C62828', borderRadius: '8px', marginBottom: '16px', lineHeight: '1.8', fontSize: '13px' }}>
                    <strong>
                      1.
                    </strong>
                    All crew muster with survival suits.
                    <br />
                    <strong>
                      2.
                    </strong>
                    Chief Mate counts all present, informs bridge.
                    <br />
                    <strong>
                      3.
                    </strong>
                    Master commands abandon ship via UHF.
                    <br />
                    <strong>
                      4.
                    </strong>
                    Rafts launched on bridge order. Chief Mate decides which rafts.
                    <br />
                    <strong>
                      5.
                    </strong>
                    Main engines stopped before launching.
                    <br />
                    <strong>
                      6.
                    </strong>
                    Release line kept onboard until last person enters raft.
                    <br />
                    <strong>
                      7.
                    </strong>
                    Bring all emergency equipment if possible.
                  </div>
                  <div style={{ padding: '12px', background: '#FFF3E0', border: '2px solid var(--am)', borderRadius: '8px' }}>
                    <h4 style={{ margin: '0 0 6px', color: 'var(--brand-dark)' }}>
                      <i className="fa-solid fa-anchor"></i>
                      C/O Specific — Abandon Ship
                    </h4>
                    <p style={{ fontSize: '13px', margin: '0', lineHeight: '1.7' }}>
                      &bull; Take charge at muster station
                      <br />
                      &bull; Verify head count — all personnel accounted for
                      <br />
                      &bull; Direct life raft launching sequence
                      <br />
                      &bull; Ensure embarkation ladder rigged
                      <br />
                      &bull; Last to leave (after Master)
                    </p>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ep'] ?? 0) === 2 ? ' active' : ''}`} id="ep-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    <i className="fa-solid fa-fire" style={{ color: 'var(--rd)' }}></i>
                    Fire Alarm Assignment
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                    <div style={{ border: '3px solid #C62828', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 0 8px rgba(198' }}>
                      <div style={{ padding: '10px', background: '#C62828', color: 'white', textAlign: 'center', fontWeight: '700' }}>
                        <i className="fa-solid fa-fire-extinguisher"></i>
                        FIRE PARTY — Chief Mate ★
                      </div>
                      <div style={{ padding: '12px', fontSize: '12px', lineHeight: '1.7', background: '#FFF5F5' }}>
                        <strong>
                          YOUR PARTY — Team:
                        </strong>
                        2/O, 2/E, Bosun, ABs
                        <br />
                        <strong style={{ color: '#C62828' }}>
                          Duties:
                        </strong>
                        BA team, hose party deploy, fire boundary cooling
                        <br />
                        &bull; BA Controller: AB 1
                        <br />
                        &bull; Bosun assists you
                        <br />
                        &bull; 2/O leads BA team on main deck & above
                      </div>
                    </div>
                    <div style={{ border: '2px solid #EF6C00', borderRadius: '8px', overflow: 'hidden' }}>
                      <div style={{ padding: '10px', background: '#EF6C00', color: 'white', textAlign: 'center', fontWeight: '700' }}>
                        <i className="fa-solid fa-kit-medical"></i>
                        MEDIC PARTY — Cook
                      </div>
                      <div style={{ padding: '12px', fontSize: '12px', lineHeight: '1.7' }}>
                        &bull; Prepare hospital
                        <br />
                        &bull; Take care of injured
                        <br />
                        &bull; Assist as required
                      </div>
                    </div>
                    <div style={{ border: '2px solid #1565C0', borderRadius: '8px', overflow: 'hidden' }}>
                      <div style={{ padding: '10px', background: '#1565C0', color: 'white', textAlign: 'center', fontWeight: '700' }}>
                        <i className="fa-solid fa-bolt"></i>
                        TECHNICAL PARTY — ETO
                      </div>
                      <div style={{ padding: '12px', fontSize: '12px', lineHeight: '1.7' }}>
                        &bull; Isolate electric supply to fire zone
                        <br />
                        &bull; Close air supply to spaces on fire
                        <br />
                        &bull; Fire dampers on Master's orders
                      </div>
                    </div>
                    <div style={{ border: '2px solid #2E7D32', borderRadius: '8px', overflow: 'hidden' }}>
                      <div style={{ padding: '10px', background: '#2E7D32', color: 'white', textAlign: 'center', fontWeight: '700' }}>
                        <i className="fa-solid fa-gear"></i>
                        ENGINE CONTROL — C/E
                      </div>
                      <div style={{ padding: '12px', fontSize: '12px', lineHeight: '1.7' }}>
                        &bull; Close fuel supply to fire zone
                        <br />
                        &bull; Run fire pumps
                        <br />
                        &bull; Prepare water mist & foam systems
                      </div>
                    </div>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ep'] ?? 0) === 3 ? ' active' : ''}`} id="ep-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    <i className="fa-solid fa-person-drowning" style={{ color: 'var(--rd)' }}></i>
                    Man Overboard Instructions
                  </h4>
                  <div style={{ padding: '14px', background: '#FFEBEE', border: '2px solid #C62828', borderRadius: '8px', marginBottom: '16px', lineHeight: '1.8', fontSize: '13px' }}>
                    <strong>
                      1.
                    </strong>
                    Throw lifebuoy, inform bridge, activate alarm.
                    <br />
                    <strong>
                      2.
                    </strong>
                    ABs and Bosun dress up and man FRC.
                    <br />
                    <strong>
                      3.
                    </strong>
                    Duty Engineer remove lashings, launch FRC.
                    <br />
                    <strong>
                      4.
                    </strong>
                    Use portable VHF for communication.
                    <br />
                    <strong>
                      5.
                    </strong>
                    Lower FRC on Master's order.
                    <br />
                    <strong>
                      6.
                    </strong>
                    Chief Mate and Cook prepare hospital.
                    <br />
                    <strong>
                      7.
                    </strong>
                    3 long blasts on the whistle.
                  </div>
                  <div style={{ padding: '12px', background: '#FFF3E0', border: '2px solid var(--am)', borderRadius: '8px' }}>
                    <h4 style={{ margin: '0 0 6px', color: 'var(--brand-dark)' }}>
                      <i className="fa-solid fa-anchor"></i>
                      C/O Specific — MOB
                    </h4>
                    <p style={{ fontSize: '13px', margin: '0', lineHeight: '1.7' }}>
                      &bull; Dress up and man FRC as crew leader
                      <br />
                      &bull; Direct Bosun and AB in FRC operations
                      <br />
                      &bull; Prepare hospital with Cook
                      <br />
                      &bull; Coordinate rescue from water
                    </p>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ep'] ?? 0) === 4 ? ' active' : ''}`} id="ep-4">
                  <h4 style={{ marginBottom: '10px' }}>
                    <i className="fa-solid fa-people-arrows" style={{ color: 'var(--bl)' }}></i>
                    Crew Substitute Chain
                  </h4>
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
                      <td>
                        <strong>
                          Chief Engineer
                        </strong>
                      </td>
                      <td>
                        2nd Engineer
                      </td>
                    </tr>
                    <tr style={{ background: '#FFF3E0' }}>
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
                          Cook
                        </strong>
                      </td>
                      <td>
                        Steward
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '16px' }}>
                    Emergency Contacts
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Contact
                      </th>
                      <th>
                        Number / Channel
                      </th>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          MRCC
                        </strong>
                      </td>
                      <td>
                        VHF Ch 16 / DSC 2187.5 kHz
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
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-marpol' ? ' active' : ''}`} id="s-marpol">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-leaf" style={{ color: 'var(--gn)' }}></i>
                    MARPOL / Environmental Logs
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['mp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('mp', 0)}>
                    Oil Record Book
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['mp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('mp', 1)}>
                    Garbage Record Book
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['mp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('mp', 2)}>
                    Ballast Water Record
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['mp'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('mp', 3)}>
                    SOPEP
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['mp'] ?? 0) === 0 ? ' active' : ''}`} id="mp-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Oil Record Book — Part I (Machinery Space)
                  </h4>
                  <table className="tbl">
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
                        Details
                      </th>
                      <th>
                        Signed
                      </th>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        C.11.1
                      </td>
                      <td>
                        Bilge water discharge through OWS
                      </td>
                      <td>
                        Estimated qty: 2.5 m³. OWS alarm: N/A. Oil content: &lt;15 ppm
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        D.13
                      </td>
                      <td>
                        Bunkering — FO
                      </td>
                      <td>
                        Grade: VLSFO 0.5%. Qty: 850 MT. Supplier: ADNOC Jebel Ali
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Add ORB Entry
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Operation Code
                      </label>
                      <select>
                        <option>
                          C.11 — Discharge overboard / disposal
                        </option>
                        <option>
                          C.12 — Transfer to slop/holding tank
                        </option>
                        <option>
                          D.13 — Bunkering
                        </option>
                        <option>
                          D.15 — Internal transfer
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Signed By
                      </label>
                      <select>
                        <option>
                          C/O S. Raghavan
                        </option>
                        <option>
                          C/E P. Rajendra
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Details
                      </label>
                      <textarea placeholder="Operation details as per MARPOL Annex I..."></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Log Entry
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['mp'] ?? 0) === 1 ? ' active' : ''}`} id="mp-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Garbage Record Book
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Operation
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
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        A — Plastics
                      </td>
                      <td>
                        Landed ashore
                      </td>
                      <td>
                        0.5
                      </td>
                      <td>
                        Jebel Ali
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        C — Domestic waste
                      </td>
                      <td>
                        Landed ashore
                      </td>
                      <td>
                        1.2
                      </td>
                      <td>
                        Jebel Ali
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        F — Food waste
                      </td>
                      <td>
                        Discharged at sea
                      </td>
                      <td>
                        0.3
                      </td>
                      <td>
                        24°N 56°E (>12nm)
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Add GRB Entry
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Category
                      </label>
                      <select>
                        <option>
                          A — Plastics
                        </option>
                        <option>
                          B — Food waste
                        </option>
                        <option>
                          C — Domestic waste
                        </option>
                        <option>
                          D — Cooking oil
                        </option>
                        <option>
                          E — Incinerator ash
                        </option>
                        <option>
                          F — Operational waste
                        </option>
                        <option>
                          I — E-waste
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Operation
                      </label>
                      <select>
                        <option>
                          Discharged at sea
                        </option>
                        <option>
                          Landed ashore
                        </option>
                        <option>
                          Incinerated
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Quantity (m³)
                      </label>
                      <input type="number" step="0.1" />
                    </div>
                    <div className="fi">
                      <label>
                        Location
                      </label>
                      <input type="text" placeholder="Port name or position" />
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Log Entry
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['mp'] ?? 0) === 2 ? ' active' : ''}`} id="mp-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Ballast Water Record Book
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Tank
                      </th>
                      <th>
                        Operation
                      </th>
                      <th>
                        Volume (m³)
                      </th>
                      <th>
                        Position
                      </th>
                      <th>
                        Method
                      </th>
                    </tr>
                    <tr>
                      <td>
                        09 Jun
                      </td>
                      <td>
                        No.2 DB (P/S)
                      </td>
                      <td>
                        Intake
                      </td>
                      <td>
                        400
                      </td>
                      <td>
                        25.0°N 55.1°E
                      </td>
                      <td>
                        BWTS
                      </td>
                    </tr>
                    <tr>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        Fore Peak
                      </td>
                      <td>
                        Intake
                      </td>
                      <td>
                        320
                      </td>
                      <td>
                        25.0°N 55.1°E
                      </td>
                      <td>
                        BWTS
                      </td>
                    </tr>
                    <tr>
                      <td>
                        25 May
                      </td>
                      <td>
                        Aft Peak
                      </td>
                      <td>
                        Intake
                      </td>
                      <td>
                        280
                      </td>
                      <td>
                        1.3°N 103.8°E
                      </td>
                      <td>
                        BWTS
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['mp'] ?? 0) === 3 ? ' active' : ''}`} id="mp-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    SOPEP — Shipboard Oil Pollution Emergency Plan
                  </h4>
                  <div className="info-bar" style={{ background: '#E8F5E9', borderColor: 'var(--gn)' }}>
                    <i className="fa-solid fa-leaf" style={{ color: 'var(--gn)' }}></i>
                    SOPEP current and approved. Last drill: 01 Jun 2026. Next drill due: 01 Sep 2026.
                  </div>
                  <h4 style={{ marginTop: '14px' }}>
                    SOPEP Equipment Status
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Qty
                      </th>
                      <th>
                        Location
                      </th>
                      <th>
                        Condition
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Oil booms
                      </td>
                      <td>
                        2 x 50m
                      </td>
                      <td>
                        Fwd store
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Absorbent pads
                      </td>
                      <td>
                        100
                      </td>
                      <td>
                        Deck store
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Absorbent rolls
                      </td>
                      <td>
                        4
                      </td>
                      <td>
                        Deck store
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Dispersant
                      </td>
                      <td>
                        200 L
                      </td>
                      <td>
                        Chemical store
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Sawdust
                      </td>
                      <td>
                        5 bags
                      </td>
                      <td>
                        Deck store
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Portable pump
                      </td>
                      <td>
                        1
                      </td>
                      <td>
                        Engine store
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-voyage' ? ' active' : ''}`} id="s-voyage">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-route" style={{ color: 'var(--bl)' }}></i>
                    Voyage Planning
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['vp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('vp', 0)}>
                    Current Voyage
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['vp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('vp', 1)}>
                    Passage Plan
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['vp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('vp', 2)}>
                    Weather Routing
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['vp'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('vp', 3)}>
                    Port Information
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['vp'] ?? 0) === 0 ? ' active' : ''}`} id="vp-0">
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Current Voyage
                      </h4>
                      <div className="val" style={{ fontSize: '16px', color: 'var(--bl)' }}>
                        V-2026-014
                      </div>
                      <div className="sub">
                        Jebel Ali → Rotterdam
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        ETA Next Port
                      </h4>
                      <div className="val" style={{ fontSize: '16px', color: 'var(--gn)' }}>
                        28 Jun 12:00
                      </div>
                      <div className="sub">
                        Rotterdam
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                      <h4>
                        Distance Remaining
                      </h4>
                      <div className="val" style={{ color: 'var(--am)' }}>
                        4,820
                      </div>
                      <div className="sub">
                        NM
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--tl)' }}>
                      <h4>
                        Avg Speed
                      </h4>
                      <div className="val" style={{ color: 'var(--tl)' }}>
                        12.5
                      </div>
                      <div className="sub">
                        kts (eco)
                      </div>
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    Voyage Legs
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Leg
                      </th>
                      <th>
                        From
                      </th>
                      <th>
                        To
                      </th>
                      <th>
                        Dist (NM)
                      </th>
                      <th>
                        ETA
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        1
                      </td>
                      <td>
                        Jebel Ali
                      </td>
                      <td>
                        Suez Canal
                      </td>
                      <td>
                        1,340
                      </td>
                      <td>
                        16 Jun
                      </td>
                      <td>
                        <span className="b gn">
                          Completed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        2
                      </td>
                      <td>
                        Suez Canal
                      </td>
                      <td>
                        Gibraltar
                      </td>
                      <td>
                        1,980
                      </td>
                      <td>
                        22 Jun
                      </td>
                      <td>
                        <span className="b bl">
                          In Transit
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        3
                      </td>
                      <td>
                        Gibraltar
                      </td>
                      <td>
                        Rotterdam
                      </td>
                      <td>
                        1,500
                      </td>
                      <td>
                        28 Jun
                      </td>
                      <td>
                        <span className="b gy">
                          Pending
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['vp'] ?? 0) === 1 ? ' active' : ''}`} id="vp-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Passage Plan — C/O Review
                  </h4>
                  <div className="info-bar" style={{ background: '#E3F2FD', borderColor: 'var(--bl)' }}>
                    <i className="fa-solid fa-info-circle" style={{ color: 'var(--bl)' }}></i>
                    C/O prepares the passage plan. Master approves before departure.
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        WP
                      </th>
                      <th>
                        Name
                      </th>
                      <th>
                        Lat
                      </th>
                      <th>
                        Lon
                      </th>
                      <th>
                        Course
                      </th>
                      <th>
                        Dist
                      </th>
                      <th>
                        Speed
                      </th>
                      <th>
                        Notes
                      </th>
                    </tr>
                    <tr>
                      <td>
                        1
                      </td>
                      <td>
                        Jebel Ali Pilot Station
                      </td>
                      <td>
                        25°00.0N
                      </td>
                      <td>
                        55°06.0E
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
                        Pilot boarding
                      </td>
                    </tr>
                    <tr>
                      <td>
                        2
                      </td>
                      <td>
                        Gulf of Oman
                      </td>
                      <td>
                        25°20.0N
                      </td>
                      <td>
                        56°30.0E
                      </td>
                      <td>
                        065°
                      </td>
                      <td>
                        85
                      </td>
                      <td>
                        12.5
                      </td>
                      <td>
                        TSS
                      </td>
                    </tr>
                    <tr>
                      <td>
                        3
                      </td>
                      <td>
                        Strait of Hormuz
                      </td>
                      <td>
                        26°34.0N
                      </td>
                      <td>
                        56°15.0E
                      </td>
                      <td>
                        330°
                      </td>
                      <td>
                        82
                      </td>
                      <td>
                        12.0
                      </td>
                      <td>
                        High traffic
                      </td>
                    </tr>
                    <tr>
                      <td>
                        4
                      </td>
                      <td>
                        Arabian Sea
                      </td>
                      <td>
                        23°00.0N
                      </td>
                      <td>
                        60°00.0E
                      </td>
                      <td>
                        245°
                      </td>
                      <td>
                        340
                      </td>
                      <td>
                        12.5
                      </td>
                      <td>
                        Open sea
                      </td>
                    </tr>
                  </table>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-save"></i>
                      Save Plan
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit to Master
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['vp'] ?? 0) === 2 ? ' active' : ''}`} id="vp-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Weather Routing
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Region
                      </th>
                      <th>
                        Wind
                      </th>
                      <th>
                        Sea State
                      </th>
                      <th>
                        Swell
                      </th>
                      <th>
                        Visibility
                      </th>
                      <th>
                        Advisory
                      </th>
                    </tr>
                    <tr>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        Arabian Sea
                      </td>
                      <td>
                        SW 15-20 kts
                      </td>
                      <td>
                        Moderate (2-3m)
                      </td>
                      <td>
                        SW 2m
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        <span className="b gn">
                          Clear
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        Gulf of Aden
                      </td>
                      <td>
                        SW 20-25 kts
                      </td>
                      <td>
                        Rough (3-4m)
                      </td>
                      <td>
                        SW 3m
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        <span className="b am">
                          Caution
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        16 Jun
                      </td>
                      <td>
                        Red Sea (N)
                      </td>
                      <td>
                        NW 10-15 kts
                      </td>
                      <td>
                        Slight (1-2m)
                      </td>
                      <td>
                        NW 1m
                      </td>
                      <td>
                        Good
                      </td>
                      <td>
                        <span className="b gn">
                          Clear
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['vp'] ?? 0) === 3 ? ' active' : ''}`} id="vp-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Port Information — Rotterdam
                  </h4>
                  <table className="tbl">
                    <tr>
                      <td>
                        <strong>
                          Port
                        </strong>
                      </td>
                      <td>
                        Rotterdam, Netherlands
                      </td>
                      <td>
                        <strong>
                          UNLOCODE
                        </strong>
                      </td>
                      <td>
                        NLRTM
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Terminal
                        </strong>
                      </td>
                      <td>
                        Europoort — Berth 7
                      </td>
                      <td>
                        <strong>
                          Max Draft
                        </strong>
                      </td>
                      <td>
                        14.5m
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Tidal Range
                        </strong>
                      </td>
                      <td>
                        1.8m
                      </td>
                      <td>
                        <strong>
                          Pilotage
                        </strong>
                      </td>
                      <td>
                        Compulsory
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Agent
                        </strong>
                      </td>
                      <td>
                        Inchcape Netherlands
                      </td>
                      <td>
                        <strong>
                          Contact
                        </strong>
                      </td>
                      <td>
                        +31 10 456 7890
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Port Requirements
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Requirement
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        EU MRV Report
                      </td>
                      <td>
                        <span className="b gn">
                          Submitted
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        EU ETS Compliance
                      </td>
                      <td>
                        <span className="b gn">
                          Current
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Ballast Water — D-2 Standard
                      </td>
                      <td>
                        <span className="b gn">
                          BWTS operational
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ISPS Pre-Arrival
                      </td>
                      <td>
                        <span className="b am">
                          Pending
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-portops' ? ' active' : ''}`} id="s-portops">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-anchor" style={{ color: 'var(--am)' }}></i>
                    Port Operations
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['po'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('po', 0)}>
                    Arrival Checklist
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['po'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('po', 1)}>
                    Departure Checklist
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['po'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('po', 2)}>
                    Port Log
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['po'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('po', 3)}>
                    Pilot Card
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['po'] ?? 0) === 0 ? ' active' : ''}`} id="po-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Port Arrival Checklist — C/O Duties
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Task
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Time
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Anchor stations / mooring stations prepared
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring lines ready fore and aft
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Pilot ladder rigged (SOLAS compliant)
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Deck lighting checked
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Gangway / accommodation ladder ready
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo holds inspected (if applicable)
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Draft survey completed
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ISPS security level confirmed
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Rat guards fitted
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Ship-shore safety checklist with terminal
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                  </table>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-check-double"></i>
                    Complete Arrival Checklist
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['po'] ?? 0) === 1 ? ' active' : ''}`} id="po-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Port Departure Checklist — C/O Duties
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Task
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Time
                      </th>
                    </tr>
                    <tr>
                      <td>
                        All cargo secured / hatches closed
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Stability calculation verified
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Draft survey — departure
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Gangway / ladder stowed
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Pilot ladder rigged
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        All crew on board — head count confirmed
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Shore connections disconnected
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Mooring stations manned
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Navigation lights checked
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        <input type="time" />
                      </td>
                    </tr>
                  </table>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-check-double"></i>
                    Complete Departure Checklist
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['po'] ?? 0) === 2 ? ' active' : ''}`} id="po-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Port Log — Jebel Ali
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date/Time
                      </th>
                      <th>
                        Event
                      </th>
                      <th>
                        Remarks
                      </th>
                    </tr>
                    <tr>
                      <td>
                        09 Jun 06:00
                      </td>
                      <td>
                        Pilot boarded
                      </td>
                      <td>
                        Pilot A. Khalid
                      </td>
                    </tr>
                    <tr>
                      <td>
                        09 Jun 07:30
                      </td>
                      <td>
                        All fast
                      </td>
                      <td>
                        Berth 14, Port side alongside
                      </td>
                    </tr>
                    <tr>
                      <td>
                        09 Jun 08:00
                      </td>
                      <td>
                        Gangway down
                      </td>
                      <td>
                        Security watch posted
                      </td>
                    </tr>
                    <tr>
                      <td>
                        09 Jun 09:00
                      </td>
                      <td>
                        Commenced loading
                      </td>
                      <td>
                        Hold 1 — bulk wheat
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun 18:00
                      </td>
                      <td>
                        Loading completed
                      </td>
                      <td>
                        All holds
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun 20:00
                      </td>
                      <td>
                        Draft survey
                      </td>
                      <td>
                        Fwd 8.2m / Aft 9.1m / Mid 8.65m
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun 04:00
                      </td>
                      <td>
                        Pilot boarded
                      </td>
                      <td>
                        Departure
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun 05:30
                      </td>
                      <td>
                        Pilot away
                      </td>
                      <td>
                        Full away on passage
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['po'] ?? 0) === 3 ? ' active' : ''}`} id="po-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Pilot Card — MV CrewDex Pioneer
                  </h4>
                  <table className="tbl">
                    <tr>
                      <td>
                        <strong>
                          Vessel Name
                        </strong>
                      </td>
                      <td>
                        MV CrewDex Pioneer
                      </td>
                      <td>
                        <strong>
                          Call Sign
                        </strong>
                      </td>
                      <td>
                        VRBT7
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Flag
                        </strong>
                      </td>
                      <td>
                        Marshall Islands
                      </td>
                      <td>
                        <strong>
                          IMO No.
                        </strong>
                      </td>
                      <td>
                        9876543
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          LOA
                        </strong>
                      </td>
                      <td>
                        189.99 m
                      </td>
                      <td>
                        <strong>
                          Breadth
                        </strong>
                      </td>
                      <td>
                        32.26 m
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Displacement
                        </strong>
                      </td>
                      <td>
                        52,450 MT
                      </td>
                      <td>
                        <strong>
                          DWT
                        </strong>
                      </td>
                      <td>
                        38,200 MT
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          GT / NT
                        </strong>
                      </td>
                      <td>
                        28,350 / 15,200
                      </td>
                      <td>
                        <strong>
                          Draft (current)
                        </strong>
                      </td>
                      <td>
                        F: 8.2m A: 9.1m
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Engine Type
                        </strong>
                      </td>
                      <td>
                        MAN B&W 6S50ME-C
                      </td>
                      <td>
                        <strong>
                          BHP
                        </strong>
                      </td>
                      <td>
                        11,275
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Propeller
                        </strong>
                      </td>
                      <td>
                        Fixed pitch, RH
                      </td>
                      <td>
                        <strong>
                          Bow Thruster
                        </strong>
                      </td>
                      <td>
                        Yes — 1,200 kW
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-noon' ? ' active' : ''}`} id="s-noon">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-clock" style={{ color: 'var(--tl)' }}></i>
                    Noon Report
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['nr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('nr', 0)}>
                    Today's Report
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['nr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('nr', 1)}>
                    Submit Report
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['nr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('nr', 2)}>
                    History
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['nr'] ?? 0) === 0 ? ' active' : ''}`} id="nr-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Noon Report — 11 Jun 2026
                  </h4>
                  <table className="tbl">
                    <tr>
                      <td>
                        <strong>
                          Position
                        </strong>
                      </td>
                      <td>
                        22°45.0N, 59°30.0E
                      </td>
                      <td>
                        <strong>
                          Course
                        </strong>
                      </td>
                      <td>
                        285°
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Speed Made Good
                        </strong>
                      </td>
                      <td>
                        12.3 kts
                      </td>
                      <td>
                        <strong>
                          Distance 24h
                        </strong>
                      </td>
                      <td>
                        295 NM
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Distance to Go
                        </strong>
                      </td>
                      <td>
                        4,820 NM
                      </td>
                      <td>
                        <strong>
                          ETA Rotterdam
                        </strong>
                      </td>
                      <td>
                        28 Jun 12:00
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Wind
                        </strong>
                      </td>
                      <td>
                        SW 15 kts
                      </td>
                      <td>
                        <strong>
                          Sea State
                        </strong>
                      </td>
                      <td>
                        Moderate (Bf 4)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Swell
                        </strong>
                      </td>
                      <td>
                        SW 2.0m
                      </td>
                      <td>
                        <strong>
                          Visibility
                        </strong>
                      </td>
                      <td>
                        Good (>10 NM)
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Fuel Consumption (24h)
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Fuel Type
                      </th>
                      <th>
                        M/E
                      </th>
                      <th>
                        A/E
                      </th>
                      <th>
                        Boiler
                      </th>
                      <th>
                        Total
                      </th>
                      <th>
                        ROB
                      </th>
                    </tr>
                    <tr>
                      <td>
                        VLSFO 0.5%
                      </td>
                      <td>
                        28.5 MT
                      </td>
                      <td>
                        3.2 MT
                      </td>
                      <td>
                        0.8 MT
                      </td>
                      <td>
                        32.5 MT
                      </td>
                      <td>
                        620 MT
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MGO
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
                      <td>
                        85 MT
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['nr'] ?? 0) === 1 ? ' active' : ''}`} id="nr-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Submit Noon Report
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Time (LT)
                      </label>
                      <input type="time" value="12:00" />
                    </div>
                    <div className="fi">
                      <label>
                        Time Zone
                      </label>
                      <input type="text" placeholder="e.g., UTC+4" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Latitude
                      </label>
                      <input type="text" placeholder="e.g., 22°45.0N" />
                    </div>
                    <div className="fi">
                      <label>
                        Longitude
                      </label>
                      <input type="text" placeholder="e.g., 59°30.0E" />
                    </div>
                    <div className="fi">
                      <label>
                        Course
                      </label>
                      <input type="number" placeholder="285" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Speed (kts)
                      </label>
                      <input type="number" step="0.1" placeholder="12.3" />
                    </div>
                    <div className="fi">
                      <label>
                        RPM
                      </label>
                      <input type="number" placeholder="85" />
                    </div>
                    <div className="fi">
                      <label>
                        Slip (%)
                      </label>
                      <input type="number" step="0.1" placeholder="3.2" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Wind Dir/Force
                      </label>
                      <input type="text" placeholder="SW 15 kts" />
                    </div>
                    <div className="fi">
                      <label>
                        Sea State (Bf)
                      </label>
                      <select>
                        <option>
                          0 — Calm
                        </option>
                        <option>
                          1 — Light air
                        </option>
                        <option>
                          2 — Light breeze
                        </option>
                        <option>
                          3 — Gentle breeze
                        </option>
                        <option selected>
                          4 — Moderate
                        </option>
                        <option>
                          5 — Fresh breeze
                        </option>
                        <option>
                          6 — Strong breeze
                        </option>
                        <option>
                          7 — Near gale
                        </option>
                      </select>
                    </div>
                  </div>
                  <h4 style={{ margin: '12px 0 8px' }}>
                    Fuel (24h)
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        M/E VLSFO (MT)
                      </label>
                      <input type="number" step="0.1" />
                    </div>
                    <div className="fi">
                      <label>
                        A/E VLSFO (MT)
                      </label>
                      <input type="number" step="0.1" />
                    </div>
                    <div className="fi">
                      <label>
                        Boiler (MT)
                      </label>
                      <input type="number" step="0.1" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        ROB VLSFO (MT)
                      </label>
                      <input type="number" step="0.1" />
                    </div>
                    <div className="fi">
                      <label>
                        ROB MGO (MT)
                      </label>
                      <input type="number" step="0.1" />
                    </div>
                    <div className="fi">
                      <label>
                        FW ROB (MT)
                      </label>
                      <input type="number" step="0.1" />
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit Noon Report
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['nr'] ?? 0) === 2 ? ' active' : ''}`} id="nr-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Noon Report History
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Position
                      </th>
                      <th>
                        Dist (NM)
                      </th>
                      <th>
                        Speed
                      </th>
                      <th>
                        FO Cons
                      </th>
                      <th>
                        Weather
                      </th>
                    </tr>
                    <tr>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        22°45N 59°30E
                      </td>
                      <td>
                        295
                      </td>
                      <td>
                        12.3
                      </td>
                      <td>
                        32.5
                      </td>
                      <td>
                        Bf 4 SW
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        24°10N 56°20E
                      </td>
                      <td>
                        302
                      </td>
                      <td>
                        12.6
                      </td>
                      <td>
                        33.1
                      </td>
                      <td>
                        Bf 3 S
                      </td>
                    </tr>
                    <tr>
                      <td>
                        09 Jun
                      </td>
                      <td>
                        25°00N 55°06E
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        8.2
                      </td>
                      <td>
                        Bf 2 SE
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-shipcerts' ? ' active' : ''}`} id="s-shipcerts">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-certificate" style={{ color: 'var(--gn)' }}></i>
                    Ship Certificates
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['sc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('sc', 0)}>
                    Certificate Register
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['sc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('sc', 1)}>
                    Expiry Alerts
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['sc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('sc', 2)}>
                    Survey Status
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['sc'] ?? 0) === 0 ? ' active' : ''}`} id="sc-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Certificate Register
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Certificate
                      </th>
                      <th>
                        Issued
                      </th>
                      <th>
                        Expires
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Safety Management Certificate (SMC)
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        Feb 2029
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Document of Compliance (DOC)
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        Feb 2028
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo Ship Safety Construction
                      </td>
                      <td>
                        Jun 2023
                      </td>
                      <td>
                        Jun 2028
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo Ship Safety Equipment
                      </td>
                      <td>
                        Jun 2023
                      </td>
                      <td>
                        Jun 2028
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        IOPP Certificate
                      </td>
                      <td>
                        Jun 2023
                      </td>
                      <td>
                        Jun 2028
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        ISPS Certificate
                      </td>
                      <td>
                        Jun 2023
                      </td>
                      <td>
                        Jun 2028
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Load Line Certificate
                      </td>
                      <td>
                        Jun 2023
                      </td>
                      <td>
                        Jun 2028
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        BWM Certificate
                      </td>
                      <td>
                        Jan 2025
                      </td>
                      <td>
                        Jan 2030
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        P&I Certificate
                      </td>
                      <td>
                        Feb 2026
                      </td>
                      <td>
                        Feb 2027
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['sc'] ?? 0) === 1 ? ' active' : ''}`} id="sc-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Certificates Expiring in Next 6 Months
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Certificate
                      </th>
                      <th>
                        Expires
                      </th>
                      <th>
                        Days Remaining
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                    <tr>
                      <td>
                        P&I Certificate
                      </td>
                      <td>
                        Feb 2027
                      </td>
                      <td>
                        241
                      </td>
                      <td>
                        <span className="b gn">
                          On Track
                        </span>
                      </td>
                    </tr>
                  </table>
                  <div className="info-bar" style={{ background: '#E8F5E9', borderColor: 'var(--gn)' }}>
                    <i className="fa-solid fa-check-circle" style={{ color: 'var(--gn)' }}></i>
                    No certificates expiring within 90 days.
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['sc'] ?? 0) === 2 ? ' active' : ''}`} id="sc-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Survey Status
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Survey
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Last
                      </th>
                      <th>
                        Next Window
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Annual Safety Equipment
                      </td>
                      <td>
                        Annual
                      </td>
                      <td>
                        Jun 2025
                      </td>
                      <td>
                        Mar–Sep 2026
                      </td>
                      <td>
                        <span className="b am">
                          Due soon
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Intermediate Hull
                      </td>
                      <td>
                        Intermediate
                      </td>
                      <td>
                        Jun 2025
                      </td>
                      <td>
                        2027–2028
                      </td>
                      <td>
                        <span className="b gn">
                          On track
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bottom Survey
                      </td>
                      <td>
                        In-water
                      </td>
                      <td>
                        Dec 2024
                      </td>
                      <td>
                        2027
                      </td>
                      <td>
                        <span className="b gn">
                          On track
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-officiallog' ? ' active' : ''}`} id="s-officiallog">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-book" style={{ color: 'var(--bl)' }}></i>
                    Official Log Book
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ol'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ol', 0)}>
                    Recent Entries
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ol'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ol', 1)}>
                    New Entry
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['ol'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ol', 2)}>
                    Crew Entries
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ol'] ?? 0) === 0 ? ' active' : ''}`} id="ol-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Official Log Book — Recent Entries
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Entry #
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Details
                      </th>
                      <th>
                        Signed
                      </th>
                    </tr>
                    <tr>
                      <td>
                        OL-2026-089
                      </td>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        Voyage
                      </td>
                      <td>
                        Departed Jebel Ali bound for Rotterdam. Pilot away 0530.
                      </td>
                      <td>
                        Master
                      </td>
                    </tr>
                    <tr>
                      <td>
                        OL-2026-088
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Cargo
                      </td>
                      <td>
                        Loading completed all holds. Draft: F 8.2m A 9.1m.
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        OL-2026-087
                      </td>
                      <td>
                        05 Jun
                      </td>
                      <td>
                        Drill
                      </td>
                      <td>
                        Fire drill conducted. All crew participated. Duration 45 min.
                      </td>
                      <td>
                        Master
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ol'] ?? 0) === 1 ? ' active' : ''}`} id="ol-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    New Log Entry
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Entry Type
                      </label>
                      <select>
                        <option>
                          Voyage
                        </option>
                        <option>
                          Cargo
                        </option>
                        <option>
                          Drill
                        </option>
                        <option>
                          Crew
                        </option>
                        <option>
                          Disciplinary
                        </option>
                        <option>
                          Casualty/Incident
                        </option>
                        <option>
                          Weather
                        </option>
                        <option>
                          Births/Deaths
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Signed By
                      </label>
                      <select>
                        <option>
                          C/O S. Raghavan
                        </option>
                        <option>
                          Master — Capt. V. Mehta
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Entry Details
                      </label>
                      <textarea placeholder="Enter official log book entry..." rows="5"></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Record Entry
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['ol'] ?? 0) === 2 ? ' active' : ''}`} id="ol-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Crew-Related Entries
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Person
                      </th>
                      <th>
                        Details
                      </th>
                    </tr>
                    <tr>
                      <td>
                        09 Jun
                      </td>
                      <td>
                        Sign On
                      </td>
                      <td>
                        OS D. Mensah
                      </td>
                      <td>
                        Joined vessel at Jebel Ali. CDC #MH-4521.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        01 Jun
                      </td>
                      <td>
                        Sign Off
                      </td>
                      <td>
                        OS R. Fernandez
                      </td>
                      <td>
                        Signed off for leave at Singapore.
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-orders' ? ' active' : ''}`} id="s-orders">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-clipboard-list" style={{ color: 'var(--am)' }}></i>
                    Standing Orders
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['so'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('so', 0)}>
                    Master's Standing Orders
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['so'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('so', 1)}>
                    Night Orders
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['so'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('so', 2)}>
                    C/O Directives
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['so'] ?? 0) === 0 ? ' active' : ''}`} id="so-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Master's Standing Orders
                  </h4>
                  <div style={{ padding: '14px', background: '#FFF3E0', border: '2px solid var(--am)', borderRadius: '8px', marginBottom: '14px' }}>
                    <h4 style={{ margin: '0 0 6px', color: 'var(--brand-dark)' }}>
                      <i className="fa-solid fa-gavel"></i>
                      Standing Order — Effective 01 Jun 2026
                    </h4>
                    <p style={{ fontSize: '13px', margin: '0', lineHeight: '1.7' }}>
                      These Standing Orders are to be read and acknowledged by all watchkeeping officers. They supplement the company procedures and apply at all times unless specifically countermanded by the Master.
                    </p>
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Section
                      </th>
                      <th>
                        Topic
                      </th>
                      <th>
                        Acknowledged
                      </th>
                    </tr>
                    <tr>
                      <td>
                        1
                      </td>
                      <td>
                        General navigation principles
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        2
                      </td>
                      <td>
                        Calling the Master — thresholds
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        3
                      </td>
                      <td>
                        Restricted visibility procedures
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        4
                      </td>
                      <td>
                        Heavy weather preparations
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5
                      </td>
                      <td>
                        Anchoring / pilotage waters
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        6
                      </td>
                      <td>
                        UKC policy (minimum 2.0m at all times)
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        7
                      </td>
                      <td>
                        ECDIS / paper chart usage
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['so'] ?? 0) === 1 ? ' active' : ''}`} id="so-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Night Orders — 11 Jun 2026
                  </h4>
                  <div style={{ padding: '14px', background: '#F3E5F5', border: '2px solid #7B1FA2', borderRadius: '8px', marginBottom: '14px', fontSize: '13px', lineHeight: '1.8' }}>
                    <strong>
                      Master's Night Orders:
                    </strong>
                    <br />
                    1. Maintain course 285°, speed 12.5 kts.
                    <br />
                    2. Call me if visibility drops below 5 NM.
                    <br />
                    3. Call me for any vessel CPA less than 2 NM.
                    <br />
                    4. Several fishing vessels expected — maintain sharp lookout.
                    <br />
                    5. Call me at 0500 for Strait of Hormuz approach.
                    <br />
                    <div style={{ marginTop: '10px', textAlign: 'right', fontStyle: 'italic' }}>
                      — Capt. V. Mehta
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-check"></i>
                      Acknowledge
                    </button>
                  </div>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['so'] ?? 0) === 2 ? ' active' : ''}`} id="so-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    C/O Directives to Deck Department
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Directive
                      </th>
                      <th>
                        Acknowledged By
                      </th>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        All deck stores to be secured for sea before departure.
                      </td>
                      <td>
                        Bosun, 2/O, 3/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        Snap-back zones re-painted before next mooring ops.
                      </td>
                      <td>
                        Bosun
                      </td>
                    </tr>
                    <tr>
                      <td>
                        05 Jun
                      </td>
                      <td>
                        All ABs to practice BA set donning — target &lt;2 min.
                      </td>
                      <td>
                        All ABs
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Issue New Directive
                  </h4>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Directive
                      </label>
                      <textarea placeholder="Enter directive for deck department..."></textarea>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        To
                      </label>
                      <select multiple style={{ height: '60px' }}>
                        <option>
                          All Deck Officers
                        </option>
                        <option>
                          Bosun
                        </option>
                        <option>
                          All ABs
                        </option>
                        <option>
                          All OS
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
                          Urgent
                        </option>
                      </select>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-paper-plane"></i>
                    Issue Directive
                  </button>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-medical' ? ' active' : ''}`} id="s-medical">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-kit-medical" style={{ color: 'var(--rd)' }}></i>
                    Medical Log
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['md'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('md', 0)}>
                    Medical Chest
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['md'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('md', 1)}>
                    Treatment Log
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['md'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('md', 2)}>
                    Medical Contacts
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['md'] ?? 0) === 0 ? ' active' : ''}`} id="md-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Medical Chest Inventory
                  </h4>
                  <div className="info-bar" style={{ background: '#FFF3E0', borderColor: 'var(--am)' }}>
                    <i className="fa-solid fa-info-circle" style={{ color: 'var(--am)' }}></i>
                    C/O is responsible for maintaining the medical chest. Last inspection: 08 Jun 2026.
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Category
                      </th>
                      <th>
                        Items
                      </th>
                      <th>
                        Qty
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
                        Analgesics
                      </td>
                      <td>
                        Paracetamol 500mg
                      </td>
                      <td>
                        200 tabs
                      </td>
                      <td>
                        Mar 2028
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Antibiotics
                      </td>
                      <td>
                        Amoxicillin 500mg
                      </td>
                      <td>
                        100 caps
                      </td>
                      <td>
                        Jan 2027
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Dressings
                      </td>
                      <td>
                        Sterile gauze pads
                      </td>
                      <td>
                        50
                      </td>
                      <td>
                        Dec 2027
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Anti-seasickness
                      </td>
                      <td>
                        Cinnarizine 25mg
                      </td>
                      <td>
                        60 tabs
                      </td>
                      <td>
                        Sep 2026
                      </td>
                      <td>
                        <span className="b am">
                          Low
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Emergency
                      </td>
                      <td>
                        Adrenaline auto-injector
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        Nov 2026
                      </td>
                      <td>
                        <span className="b gn">
                          OK
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Oxygen
                      </td>
                      <td>
                        Medical O₂ cylinder
                      </td>
                      <td>
                        2
                      </td>
                      <td>
                        N/A
                      </td>
                      <td>
                        <span className="b gn">
                          Full
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['md'] ?? 0) === 1 ? ' active' : ''}`} id="md-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Treatment Log
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Patient
                      </th>
                      <th>
                        Complaint
                      </th>
                      <th>
                        Treatment
                      </th>
                      <th>
                        Outcome
                      </th>
                      <th>
                        Treated By
                      </th>
                    </tr>
                    <tr>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        AB J. Santos
                      </td>
                      <td>
                        Headache
                      </td>
                      <td>
                        Paracetamol 500mg x 2
                      </td>
                      <td>
                        Recovered
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        18 May
                      </td>
                      <td>
                        OS D. Mensah
                      </td>
                      <td>
                        Hand abrasion (mooring)
                      </td>
                      <td>
                        Wound cleaned, dressed
                      </td>
                      <td>
                        Healed
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    New Treatment Entry
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Patient
                      </label>
                      <select>
                        <option>
                          Select crew member...
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Treated By
                      </label>
                      <input type="text" value="C/O S. Raghavan" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Complaint
                      </label>
                      <textarea placeholder="Symptoms / complaint..."></textarea>
                    </div>
                    <div className="fi">
                      <label>
                        Treatment Given
                      </label>
                      <textarea placeholder="Medication, dosage, procedure..."></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-save"></i>
                    Log Treatment
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['md'] ?? 0) === 2 ? ' active' : ''}`} id="md-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Medical Contacts
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Service
                      </th>
                      <th>
                        Contact
                      </th>
                      <th>
                        Available
                      </th>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          TMAS (Telemedical Assistance)
                        </strong>
                      </td>
                      <td>
                        +39 06 5923 3333
                      </td>
                      <td>
                        24/7
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Company Medical Advisor
                        </strong>
                      </td>
                      <td>
                        +65 6789 0125
                      </td>
                      <td>
                        Office hours
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          P&I Medical
                        </strong>
                      </td>
                      <td>
                        +44 20 7234 5680
                      </td>
                      <td>
                        24/7
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Nearest RCC
                        </strong>
                      </td>
                      <td>
                        VHF Ch 16
                      </td>
                      <td>
                        24/7
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-welfare' ? ' active' : ''}`} id="s-welfare">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-heart" style={{ color: 'var(--rd)' }}></i>
                    Crew Welfare
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['cw'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('cw', 0)}>
                    Welfare Dashboard
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['cw'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('cw', 1)}>
                    Activities
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['cw'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('cw', 2)}>
                    Provisions
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['cw'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('cw', 3)}>
                    Feedback
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['cw'] ?? 0) === 0 ? ' active' : ''}`} id="cw-0">
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        Morale Index
                      </h4>
                      <div className="val" style={{ color: 'var(--gn)' }}>
                        4.2/5
                      </div>
                      <div className="sub">
                        Latest survey avg
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Shore Leave Days
                      </h4>
                      <div className="val" style={{ color: 'var(--bl)' }}>
                        12
                      </div>
                      <div className="sub">
                        This voyage (total crew)
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                      <h4>
                        Internet Credit
                      </h4>
                      <div className="val" style={{ color: 'var(--am)' }}>
                        85%
                      </div>
                      <div className="sub">
                        Monthly allocation remaining
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--tl)' }}>
                      <h4>
                        Provisions
                      </h4>
                      <div className="val" style={{ color: 'var(--tl)' }}>
                        28 days
                      </div>
                      <div className="sub">
                        Fresh provisions stock
                      </div>
                    </div>
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    Crew Welfare Tracker
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Area
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Last Checked
                      </th>
                      <th>
                        Notes
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Accommodation
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        08 Jun
                      </td>
                      <td>
                        All cabins inspected — satisfactory
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Food & Water
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Menu varied, fresh fruit available
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Recreation
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        06 Jun
                      </td>
                      <td>
                        Gym equipment maintained, TV/WiFi working
                      </td>
                    </tr>
                    <tr>
                      <td>
                        PPE Supply
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                      <td>
                        09 Jun
                      </td>
                      <td>
                        Adequate stock all sizes
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['cw'] ?? 0) === 1 ? ' active' : ''}`} id="cw-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Planned Welfare Activities
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Activity
                      </th>
                      <th>
                        Organized By
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        14 Jun
                      </td>
                      <td>
                        BBQ on deck (weather permitting)
                      </td>
                      <td>
                        C/O + Cook
                      </td>
                      <td>
                        <span className="b bl">
                          Planned
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        20 Jun
                      </td>
                      <td>
                        Movie night — mess room
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        <span className="b bl">
                          Planned
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        28 Jun
                      </td>
                      <td>
                        Shore leave — Rotterdam
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        <span className="b bl">
                          Planned
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['cw'] ?? 0) === 2 ? ' active' : ''}`} id="cw-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Provisions Status
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Category
                      </th>
                      <th>
                        Stock (days)
                      </th>
                      <th>
                        Next Supply
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Fresh vegetables
                      </td>
                      <td>
                        14
                      </td>
                      <td>
                        Rotterdam
                      </td>
                      <td>
                        <span className="b am">
                          Order placed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fresh fruit
                      </td>
                      <td>
                        10
                      </td>
                      <td>
                        Rotterdam
                      </td>
                      <td>
                        <span className="b am">
                          Order placed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Meat/Poultry
                      </td>
                      <td>
                        21
                      </td>
                      <td>
                        Rotterdam
                      </td>
                      <td>
                        <span className="b gn">
                          Adequate
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Dry stores
                      </td>
                      <td>
                        45
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fresh water
                      </td>
                      <td>
                        30+
                      </td>
                      <td>
                        FW generator running
                      </td>
                      <td>
                        <span className="b gn">
                          Good
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['cw'] ?? 0) === 3 ? ' active' : ''}`} id="cw-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Anonymous Crew Feedback
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Feedback
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                    <tr>
                      <td>
                        07 Jun
                      </td>
                      <td>
                        Food
                      </td>
                      <td>
                        Request more variety in lunch menu
                      </td>
                      <td>
                        Discussed with Cook — new rotation planned
                      </td>
                    </tr>
                    <tr>
                      <td>
                        02 Jun
                      </td>
                      <td>
                        Recreation
                      </td>
                      <td>
                        Treadmill belt needs replacement
                      </td>
                      <td>
                        Ordered — delivery at Rotterdam
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    Submit Feedback
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Category
                      </label>
                      <select>
                        <option>
                          Food
                        </option>
                        <option>
                          Accommodation
                        </option>
                        <option>
                          Recreation
                        </option>
                        <option>
                          Work Hours
                        </option>
                        <option>
                          Safety
                        </option>
                        <option>
                          Other
                        </option>
                      </select>
                    </div>
                    <div className="fi" style={{ gridColumn: '2/-1' }}>
                      <label>
                        Feedback
                      </label>
                      <textarea placeholder="Your feedback (anonymous)..."></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit
                  </button>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-grievance' ? ' active' : ''}`} id="s-grievance">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-hand-holding-heart" style={{ color: 'var(--tl)' }}></i>
                    Grievance Handling
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['gh'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('gh', 0)}>
                    Open Grievances
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['gh'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('gh', 1)}>
                    File Grievance
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['gh'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('gh', 2)}>
                    MLC Compliance
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['gh'] ?? 0) === 0 ? ' active' : ''}`} id="gh-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Open Grievances
                  </h4>
                  <div className="info-bar" style={{ background: '#E0F2F1', borderColor: 'var(--tl)' }}>
                    <i className="fa-solid fa-info-circle" style={{ color: 'var(--tl)' }}></i>
                    MLC 2006 requires onboard grievance procedures. C/O is designated grievance officer.
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Ref
                      </th>
                      <th>
                        Date Filed
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Summary
                      </th>
                      <th>
                        Stage
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        GR-003
                      </td>
                      <td>
                        01 Jun
                      </td>
                      <td>
                        Working Hours
                      </td>
                      <td>
                        Excessive overtime during cargo operations
                      </td>
                      <td>
                        Stage 1 — C/O
                      </td>
                      <td>
                        <span className="b am">
                          Under Review
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['gh'] ?? 0) === 1 ? ' active' : ''}`} id="gh-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    File New Grievance
                  </h4>
                  <div style={{ padding: '10px 14px', background: '#E0F2F1', borderLeft: '4px solid var(--tl)', borderRadius: '4px', marginBottom: '14px', fontSize: '12px' }}>
                    <strong>
                      Grievance Procedure (MLC 2006):
                    </strong>
                    Stage 1 → C/O (7 days) → Stage 2 → Master (14 days) → Stage 3 → Company DPA (30 days) → Stage 4 → Flag State
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Filed By
                      </label>
                      <input type="text" placeholder="Name and rank (or Anonymous)" />
                    </div>
                    <div className="fi">
                      <label>
                        Category
                      </label>
                      <select>
                        <option>
                          Working Hours
                        </option>
                        <option>
                          Wages / Overtime
                        </option>
                        <option>
                          Living Conditions
                        </option>
                        <option>
                          Food & Water
                        </option>
                        <option>
                          Bullying / Harassment
                        </option>
                        <option>
                          Safety Concern
                        </option>
                        <option>
                          Repatriation
                        </option>
                        <option>
                          Other
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Date
                      </label>
                      <input type="date" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Grievance Details
                      </label>
                      <textarea placeholder="Describe the grievance in detail..." rows="4"></textarea>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Desired Outcome
                      </label>
                      <textarea placeholder="What resolution is sought..."></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-file-circle-plus"></i>
                    Submit Grievance
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['gh'] ?? 0) === 2 ? ' active' : ''}`} id="gh-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    MLC Compliance — Grievance Related
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Requirement
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Grievance procedure posted in working language
                      </td>
                      <td>
                        <span className="b gn">
                          ✓ Compliant
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Grievance officer designated (C/O)
                      </td>
                      <td>
                        <span className="b gn">
                          ✓ Compliant
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Confidential filing option available
                      </td>
                      <td>
                        <span className="b gn">
                          ✓ Compliant
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        External contact details posted (Flag State, ITF)
                      </td>
                      <td>
                        <span className="b gn">
                          ✓ Compliant
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        No victimization policy in place
                      </td>
                      <td>
                        <span className="b gn">
                          ✓ Compliant
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-shorecomm' ? ' active' : ''}`} id="s-shorecomm">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-satellite-dish" style={{ color: 'var(--bl)' }}></i>
                    Shore Communication
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['sk'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('sk', 0)}>
                    Message Center
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['sk'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('sk', 1)}>
                    Send Message
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['sk'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('sk', 2)}>
                    Communication Log
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['sk'] ?? 0) === 0 ? ' active' : ''}`} id="sk-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Recent Messages
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        From/To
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
                    </tr>
                    <tr>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        ← Office (Ops)
                      </td>
                      <td>
                        Rotterdam berth confirmation — Berth 7
                      </td>
                      <td>
                        <span className="b bl">
                          Normal
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          Read
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        → Office (Tech)
                      </td>
                      <td>
                        Requisition: fire hose nozzle + mooring winch parts
                      </td>
                      <td>
                        <span className="b bl">
                          Normal
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          Sent
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        09 Jun
                      </td>
                      <td>
                        ← Charterer
                      </td>
                      <td>
                        Loading instruction — wheat grade specification
                      </td>
                      <td>
                        <span className="b am">
                          High
                        </span>
                      </td>
                      <td>
                        <span className="b gn">
                          Read
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['sk'] ?? 0) === 1 ? ' active' : ''}`} id="sk-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Send Message
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        To
                      </label>
                      <select>
                        <option>
                          Office — Operations
                        </option>
                        <option>
                          Office — Technical
                        </option>
                        <option>
                          Office — Crewing
                        </option>
                        <option>
                          Superintendent
                        </option>
                        <option>
                          DPA
                        </option>
                        <option>
                          Charterer
                        </option>
                        <option>
                          Agent — Rotterdam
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
                    <div className="fi">
                      <label>
                        Category
                      </label>
                      <select>
                        <option>
                          Operational
                        </option>
                        <option>
                          Technical
                        </option>
                        <option>
                          Crew
                        </option>
                        <option>
                          Safety
                        </option>
                        <option>
                          Cargo
                        </option>
                        <option>
                          Stores
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Subject
                      </label>
                      <input type="text" placeholder="Message subject..." />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Message
                      </label>
                      <textarea placeholder="Type your message..." rows="5"></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-paper-plane"></i>
                    Send Message
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['sk'] ?? 0) === 2 ? ' active' : ''}`} id="sk-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Communication Log
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Method
                      </th>
                      <th>
                        Contact
                      </th>
                      <th>
                        Subject
                      </th>
                      <th>
                        Recorded By
                      </th>
                    </tr>
                    <tr>
                      <td>
                        11 Jun 08:00
                      </td>
                      <td>
                        Email
                      </td>
                      <td>
                        Rotterdam Agent
                      </td>
                      <td>
                        ETA update, berth requirements
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun 15:00
                      </td>
                      <td>
                        Sat Phone
                      </td>
                      <td>
                        Superintendent
                      </td>
                      <td>
                        Discuss mooring winch repair plan
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        09 Jun 10:00
                      </td>
                      <td>
                        Email
                      </td>
                      <td>
                        Charterer
                      </td>
                      <td>
                        Loading progress update
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-suptlink' ? ' active' : ''}`} id="s-suptlink">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-user-tie" style={{ color: 'var(--am)' }}></i>
                    Superintendent Link
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['sl'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('sl', 0)}>
                    Superintendent Info
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['sl'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('sl', 1)}>
                    Pending Items
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['sl'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('sl', 2)}>
                    Meeting Notes
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['sl'] ?? 0) === 0 ? ' active' : ''}`} id="sl-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Fleet Superintendent
                  </h4>
                  <table className="tbl">
                    <tr>
                      <td>
                        <strong>
                          Name
                        </strong>
                      </td>
                      <td>
                        Capt. R. Nakamura
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Email
                        </strong>
                      </td>
                      <td>
                        r.nakamura@crewdex-shipping.com
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Phone
                        </strong>
                      </td>
                      <td>
                        +65 9123 4567
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Last Visit
                        </strong>
                      </td>
                      <td>
                        Singapore — 01 Jun 2026
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Next Visit
                        </strong>
                      </td>
                      <td>
                        Rotterdam — 28 Jun 2026 (planned)
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['sl'] ?? 0) === 1 ? ' active' : ''}`} id="sl-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Pending Items with Superintendent
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Target Date
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Mooring winch #3 brake band — spares
                      </td>
                      <td>
                        Technical
                      </td>
                      <td>
                        <span className="b am">
                          Awaiting parts
                        </span>
                      </td>
                      <td>
                        Rotterdam
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Fire hose nozzle station #4
                      </td>
                      <td>
                        Safety
                      </td>
                      <td>
                        <span className="b am">
                          Ordered
                        </span>
                      </td>
                      <td>
                        Rotterdam
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Treadmill belt replacement
                      </td>
                      <td>
                        Welfare
                      </td>
                      <td>
                        <span className="b bl">
                          Ordered
                        </span>
                      </td>
                      <td>
                        Rotterdam
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Crane wire certificate renewal
                      </td>
                      <td>
                        Technical
                      </td>
                      <td>
                        <span className="b gn">
                          Scheduled
                        </span>
                      </td>
                      <td>
                        Rotterdam
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['sl'] ?? 0) === 2 ? ' active' : ''}`} id="sl-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Superintendent Visit Notes
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Port
                      </th>
                      <th>
                        Key Discussion Points
                      </th>
                    </tr>
                    <tr>
                      <td>
                        01 Jun
                      </td>
                      <td>
                        Singapore
                      </td>
                      <td>
                        Crew performance review. PMS status. Upcoming drydock planning (2027). Cargo crane maintenance.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        15 Mar
                      </td>
                      <td>
                        Busan
                      </td>
                      <td>
                        Hull coating inspection. Ballast water system commissioning. Safety equipment survey.
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-dpachannel' ? ' active' : ''}`} id="s-dpachannel">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-shield-halved" style={{ color: 'var(--gn)' }}></i>
                    DPA Channel
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('dp', 0)}>
                    DPA Contact
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('dp', 1)}>
                    Safety Reports
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['dp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('dp', 2)}>
                    Confidential Channel
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dp'] ?? 0) === 0 ? ' active' : ''}`} id="dp-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Designated Person Ashore (DPA)
                  </h4>
                  <div style={{ padding: '14px', background: '#E8F5E9', border: '2px solid var(--gn)', borderRadius: '8px', marginBottom: '14px' }}>
                    <h4 style={{ margin: '0 0 6px', color: 'var(--gn)' }}>
                      <i className="fa-solid fa-shield-halved"></i>
                      ISM Code — Direct Line to DPA
                    </h4>
                    <p style={{ fontSize: '13px', margin: '0', lineHeight: '1.7' }}>
                      Any crew member can contact the DPA directly and confidentially regarding safety or pollution concerns, without going through the chain of command.
                    </p>
                  </div>
                  <table className="tbl">
                    <tr>
                      <td>
                        <strong>
                          DPA Name
                        </strong>
                      </td>
                      <td>
                        Capt. A. Petrov
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Email
                        </strong>
                      </td>
                      <td>
                        dpa@crewdex-shipping.com
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Direct Phone
                        </strong>
                      </td>
                      <td>
                        +65 6789 0100
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Emergency
                        </strong>
                      </td>
                      <td>
                        +65 9100 0001 (24/7)
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dp'] ?? 0) === 1 ? ' active' : ''}`} id="dp-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Safety Reports to DPA
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Report Type
                      </th>
                      <th>
                        Subject
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        05 Jun
                      </td>
                      <td>
                        Monthly Safety Report
                      </td>
                      <td>
                        May 2026 — 0 LTI, 2 near miss, 3 drills
                      </td>
                      <td>
                        <span className="b gn">
                          Acknowledged
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        05 May
                      </td>
                      <td>
                        Monthly Safety Report
                      </td>
                      <td>
                        Apr 2026 — 0 LTI, 1 near miss, 4 drills
                      </td>
                      <td>
                        <span className="b gn">
                          Acknowledged
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['dp'] ?? 0) === 2 ? ' active' : ''}`} id="dp-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Confidential Safety Report to DPA
                  </h4>
                  <div className="info-bar" style={{ background: '#E8F5E9', borderColor: 'var(--gn)' }}>
                    <i className="fa-solid fa-lock" style={{ color: 'var(--gn)' }}></i>
                    This report goes directly to the DPA. It is confidential and does not pass through the Master or company management chain.
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Your Identity (optional)
                      </label>
                      <input type="text" placeholder="Anonymous if left blank" />
                    </div>
                    <div className="fi">
                      <label>
                        Category
                      </label>
                      <select>
                        <option>
                          Safety Concern
                        </option>
                        <option>
                          Pollution Risk
                        </option>
                        <option>
                          Unsafe Practice
                        </option>
                        <option>
                          Fatigue / Rest Hours
                        </option>
                        <option>
                          Equipment Failure
                        </option>
                        <option>
                          Other
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Confidential Report
                      </label>
                      <textarea placeholder="Describe the safety or pollution concern..." rows="5"></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-d" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-lock"></i>
                    Submit Confidential Report
                  </button>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-circulars' ? ' active' : ''}`} id="s-circulars">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-bullhorn" style={{ color: 'var(--bl)' }}></i>
                    Circulars & Notices
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['cr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('cr', 0)}>
                    Company Circulars
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['cr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('cr', 1)}>
                    Flag State Notices
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['cr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('cr', 2)}>
                    Port State Advisories
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['cr'] ?? 0) === 0 ? ' active' : ''}`} id="cr-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Company Circulars
                  </h4>
                  <table className="tbl">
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
                        Priority
                      </th>
                      <th>
                        Acknowledged
                      </th>
                    </tr>
                    <tr>
                      <td>
                        CIR-2026-045
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Updated mooring safety guidelines — snap-back zones
                      </td>
                      <td>
                        <span className="b rd">
                          Urgent
                        </span>
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CIR-2026-044
                      </td>
                      <td>
                        05 Jun
                      </td>
                      <td>
                        EU ETS compliance requirements — Q3 2026
                      </td>
                      <td>
                        <span className="b bl">
                          Normal
                        </span>
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CIR-2026-043
                      </td>
                      <td>
                        01 Jun
                      </td>
                      <td>
                        Revised enclosed space entry procedure
                      </td>
                      <td>
                        <span className="b am">
                          Important
                        </span>
                      </td>
                      <td>
                        <input type="checkbox" checked />
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['cr'] ?? 0) === 1 ? ' active' : ''}`} id="cr-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Flag State Notices — Marshall Islands
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Notice
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Subject
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                    <tr>
                      <td>
                        MN 2-011-74
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        Amendments to MARPOL Annex VI
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MN 7-044-2
                      </td>
                      <td>
                        Apr 2026
                      </td>
                      <td>
                        SIRE 2.0 Implementation guidance
                      </td>
                      <td>
                        <button className="tbtn tbtn-sm tbtn-s">
                          View
                        </button>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['cr'] ?? 0) === 2 ? ' active' : ''}`} id="cr-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Port State Advisories
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Region
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Advisory
                      </th>
                      <th>
                        Impact
                      </th>
                    </tr>
                    <tr>
                      <td>
                        EU / Rotterdam
                      </td>
                      <td>
                        Jun 2026
                      </td>
                      <td>
                        Enhanced PSC campaign — fire safety
                      </td>
                      <td>
                        <span className="b am">
                          Medium
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Suez Canal
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        Updated pilotage requirements
                      </td>
                      <td>
                        <span className="b bl">
                          Low
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-monthlyreport' ? ' active' : ''}`} id="s-monthlyreport">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-chart-bar" style={{ color: 'var(--bl)' }}></i>
                    Monthly Report
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['mr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('mr', 0)}>
                    Report Summary
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['mr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('mr', 1)}>
                    Generate Report
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['mr'] ?? 0) === 0 ? ' active' : ''}`} id="mr-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Monthly Report — May 2026
                  </h4>
                  <div className="kpi-grid">
                    <div className="kpi" style={{ borderColor: 'var(--gn)' }}>
                      <h4>
                        LTI
                      </h4>
                      <div className="val" style={{ color: 'var(--gn)' }}>
                        0
                      </div>
                      <div className="sub">
                        342 LTI-free days
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--bl)' }}>
                      <h4>
                        Drills
                      </h4>
                      <div className="val" style={{ color: 'var(--bl)' }}>
                        4
                      </div>
                      <div className="sub">
                        All completed on time
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--am)' }}>
                      <h4>
                        Near Misses
                      </h4>
                      <div className="val" style={{ color: 'var(--am)' }}>
                        2
                      </div>
                      <div className="sub">
                        All investigated
                      </div>
                    </div>
                    <div className="kpi" style={{ borderColor: 'var(--tl)' }}>
                      <h4>
                        Deck Maint.
                      </h4>
                      <div className="val" style={{ color: 'var(--tl)' }}>
                        92%
                      </div>
                      <div className="sub">
                        PMS completion rate
                      </div>
                    </div>
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Category
                      </th>
                      <th>
                        Details
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Cargo Operations
                      </td>
                      <td>
                        2 voyages completed. No cargo claims. Holds cleaned and inspected.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Safety & Drills
                      </td>
                      <td>
                        Fire drill (×2), MOB drill, pollution drill. All satisfactory.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Deck Maintenance
                      </td>
                      <td>
                        PMS 92% complete. Mooring winch brake band under repair.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Deficiencies
                      </td>
                      <td>
                        2 PSC items in progress. 1 SIRE observation being addressed.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Crew Matters
                      </td>
                      <td>
                        1 crew change (OS). No medical cases requiring shore attention.
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['mr'] ?? 0) === 1 ? ' active' : ''}`} id="mr-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Generate Monthly Report
                  </h4>
                  <div className="form-row">
                    <div className="fi">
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
                    <div className="fi">
                      <label>
                        Format
                      </label>
                      <select>
                        <option>
                          PDF Report
                        </option>
                        <option>
                          Excel Summary
                        </option>
                      </select>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-file-export"></i>
                      Generate Report
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-paper-plane"></i>
                      Send to Office
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-voyagereport' ? ' active' : ''}`} id="s-voyagereport">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-ship" style={{ color: 'var(--tl)' }}></i>
                    Voyage Report
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['vr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('vr', 0)}>
                    Current Voyage
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['vr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('vr', 1)}>
                    Submit Report
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['vr'] ?? 0) === 0 ? ' active' : ''}`} id="vr-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Voyage Report — V-2026-014
                  </h4>
                  <table className="tbl">
                    <tr>
                      <td>
                        <strong>
                          Voyage
                        </strong>
                      </td>
                      <td>
                        V-2026-014
                      </td>
                      <td>
                        <strong>
                          Route
                        </strong>
                      </td>
                      <td>
                        Jebel Ali → Rotterdam
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Cargo
                        </strong>
                      </td>
                      <td>
                        Bulk wheat — 35,200 MT
                      </td>
                      <td>
                        <strong>
                          Charterer
                        </strong>
                      </td>
                      <td>
                        Global Grain Trading
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Departed
                        </strong>
                      </td>
                      <td>
                        11 Jun 0530
                      </td>
                      <td>
                        <strong>
                          ETA
                        </strong>
                      </td>
                      <td>
                        28 Jun 1200
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '14px' }}>
                    C/O Section — Deck & Cargo
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Details
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Loading Performance
                      </td>
                      <td>
                        5 holds loaded in 32 hours. Rate: 1,100 MT/hr avg.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Draft Survey
                      </td>
                      <td>
                        Departure: F 8.2m / A 9.1m / Trim 0.9m by stern
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo Condition
                      </td>
                      <td>
                        Dry, fumigated, ventilation as per shipper instructions
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Deck Condition
                      </td>
                      <td>
                        All lashings checked, stores secured for sea
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Weather Forecast
                      </td>
                      <td>
                        SW monsoon expected Arabian Sea — moderate conditions
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['vr'] ?? 0) === 1 ? ' active' : ''}`} id="vr-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Submit Voyage Report
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Voyage Ref
                      </label>
                      <input type="text" value="V-2026-014" />
                    </div>
                    <div className="fi">
                      <label>
                        Report Type
                      </label>
                      <select>
                        <option>
                          Departure Report
                        </option>
                        <option>
                          Arrival Report
                        </option>
                        <option>
                          Final Voyage Report
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        C/O Comments
                      </label>
                      <textarea placeholder="Cargo, deck, and safety remarks for this voyage..." rows="4"></textarea>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-paper-plane"></i>
                    Submit Report
                  </button>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-settings' ? ' active' : ''}`} id="s-settings">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gear" style={{ color: 'var(--gy)' }}></i>
                    Settings
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['st'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('st', 0)}>
                    Profile
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['st'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('st', 1)}>
                    Preferences
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['st'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('st', 2)}>
                    About
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['st'] ?? 0) === 0 ? ' active' : ''}`} id="st-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Officer Profile
                  </h4>
                  <table className="tbl">
                    <tr>
                      <td>
                        <strong>
                          Name
                        </strong>
                      </td>
                      <td>
                        S. Raghavan
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Rank
                        </strong>
                      </td>
                      <td>
                        Chief Officer
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          CDC No.
                        </strong>
                      </td>
                      <td>
                        IND-89012
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          COC
                        </strong>
                      </td>
                      <td>
                        Master (FG) — STCW II/2
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Joined Vessel
                        </strong>
                      </td>
                      <td>
                        15 Apr 2026
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Contract Ends
                        </strong>
                      </td>
                      <td>
                        15 Oct 2026
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['st'] ?? 0) === 1 ? ' active' : ''}`} id="st-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Preferences
                  </h4>
                  <table className="tbl">
                    <tr>
                      <td>
                        <strong>
                          Time Format
                        </strong>
                      </td>
                      <td>
                        <select>
                          <option selected>
                            24-hour
                          </option>
                          <option>
                            12-hour
                          </option>
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Date Format
                        </strong>
                      </td>
                      <td>
                        <select>
                          <option selected>
                            DD MMM YYYY
                          </option>
                          <option>
                            YYYY-MM-DD
                          </option>
                          <option>
                            MM/DD/YYYY
                          </option>
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Units
                        </strong>
                      </td>
                      <td>
                        <select>
                          <option selected>
                            Metric
                          </option>
                          <option>
                            Imperial
                          </option>
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Notifications
                        </strong>
                      </td>
                      <td>
                        <select>
                          <option selected>
                            All
                          </option>
                          <option>
                            Critical Only
                          </option>
                          <option>
                            None
                          </option>
                        </select>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Theme
                        </strong>
                      </td>
                      <td>
                        <select>
                          <option selected>
                            Amber/Orange
                          </option>
                        </select>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['st'] ?? 0) === 2 ? ' active' : ''}`} id="st-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    About CrewDex
                  </h4>
                  <table className="tbl">
                    <tr>
                      <td>
                        <strong>
                          Application
                        </strong>
                      </td>
                      <td>
                        CrewDex Chief Officer Portal
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Version
                        </strong>
                      </td>
                      <td>
                        3.0.0
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Vessel
                        </strong>
                      </td>
                      <td>
                        MV CrewDex Pioneer
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          IMO
                        </strong>
                      </td>
                      <td>
                        9876543
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Built By
                        </strong>
                      </td>
                      <td>
                        CrewDex Maritime Solutions
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
            <div className={`screen${portalHandlers.activeScreen === 's-myprofile' ? ' active' : ''}`} id="s-myprofile">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-user" style={{ color: 'var(--am)' }}></i>
                    My Profile
                  </h3>
                </div>
                <div className="portal-profile-shell">
                  <div className="portal-profile-side">
                    <div className="portal-profile-ava">
                      SR
                    </div>
                    <h4>
                      S. Raghavan
                    </h4>
                    <div className="portal-profile-rank">
                      Chief Officer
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
                          <input type="text" value="S. Raghavan" readOnly />
                        </div>
                        <div className="fi">
                          <label>
                            Rank
                          </label>
                          <input type="text" value="Chief Officer" readOnly />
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
                          <input type="email" value="s.raghavan@crewdex.com" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            CDC Number
                          </label>
                          <input type="text" value="IND-89012" readOnly />
                        </div>
                        <div className="fi">
                          <label>
                            Passport No.
                          </label>
                          <input type="text" value="T7654321" readOnly />
                        </div>
                        <div className="fi">
                          <label>
                            Seaman Book
                          </label>
                          <input type="text" value="SB-IN-2019-4521" readOnly />
                        </div>
                        <div className="fi">
                          <label>
                            RBAC Role
                          </label>
                          <input type="text" value="Chief Officer" readOnly />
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
                            CoC — Chief Mate Unlimited
                          </td>
                          <td>
                            IND-CM-44521
                          </td>
                          <td>
                            Jan 2022
                          </td>
                          <td>
                            Jan 2027
                          </td>
                          <td>
                            <span className="b gn">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            GMDSS — GOC
                          </td>
                          <td>
                            GOC-8810
                          </td>
                          <td>
                            Mar 2023
                          </td>
                          <td>
                            Mar 2028
                          </td>
                          <td>
                            <span className="b gn">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Medical Certificate
                          </td>
                          <td>
                            MED-2026-112
                          </td>
                          <td>
                            Mar 2026
                          </td>
                          <td>
                            Mar 2028
                          </td>
                          <td>
                            <span className="b gn">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Flag Endorsement (Marshall Is.)
                          </td>
                          <td>
                            MI-FE-33421
                          </td>
                          <td>
                            Feb 2026
                          </td>
                          <td>
                            Feb 2027
                          </td>
                          <td>
                            <span className="b gn">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Advanced Fire Fighting
                          </td>
                          <td>
                            AFF-5540
                          </td>
                          <td>
                            Aug 2023
                          </td>
                          <td>
                            Aug 2028
                          </td>
                          <td>
                            <span className="b gn">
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
                            MV CrewDex Pioneer
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              IMO
                            </strong>
                          </td>
                          <td>
                            9876543
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Flag
                            </strong>
                          </td>
                          <td>
                            Marshall Islands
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
                            01 Sep 2026
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Months On Board
                            </strong>
                          </td>
                          <td>
                            2.0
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
                    <i className="fa-solid fa-clock-rotate-left" style={{ color: 'var(--gy)' }}></i>
                    Audit Log
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(portalHandlers.activeTabs['al'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('al', 0)}>
                    Recent Activity
                  </button>
                  <button type="button" className={`tb${(portalHandlers.activeTabs['al'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('al', 1)}>
                    Search Log
                  </button>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['al'] ?? 0) === 0 ? ' active' : ''}`} id="al-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Recent Activity — C/O S. Raghavan
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Timestamp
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
                    <tr>
                      <td>
                        11 Jun 08:15
                      </td>
                      <td>
                        Viewed
                      </td>
                      <td>
                        Dashboard
                      </td>
                      <td>
                        Login — session started
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun 08:20
                      </td>
                      <td>
                        Updated
                      </td>
                      <td>
                        Cargo Ops
                      </td>
                      <td>
                        Updated cargo status — loading complete
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun 08:45
                      </td>
                      <td>
                        Submitted
                      </td>
                      <td>
                        Noon Report
                      </td>
                      <td>
                        Noon report for 11 Jun submitted
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun 18:00
                      </td>
                      <td>
                        Issued
                      </td>
                      <td>
                        PTW
                      </td>
                      <td>
                        PTW-2026-089 — Hot Work main deck
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun 15:00
                      </td>
                      <td>
                        Approved
                      </td>
                      <td>
                        Hours of Rest
                      </td>
                      <td>
                        Approved rest hours — 3 crew members
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(portalHandlers.activeTabs['al'] ?? 0) === 1 ? ' active' : ''}`} id="al-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Search Audit Log
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Date From
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Date To
                      </label>
                      <input type="date" />
                    </div>
                    <div className="fi">
                      <label>
                        Module
                      </label>
                      <select>
                        <option>
                          All Modules
                        </option>
                        <option>
                          Dashboard
                        </option>
                        <option>
                          Cargo
                        </option>
                        <option>
                          Safety
                        </option>
                        <option>
                          Crew
                        </option>
                        <option>
                          Documents
                        </option>
                      </select>
                    </div>
                  </div>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-search"></i>
                    Search
                  </button>
                </div>
              </div>
            </div>
            <div className="modal-overlay" id="modal-overlay"></div>
            <div className={`modal${portalHandlers.activeModal === 'modal-confirm' ? ' active' : ''}`} id="modal-confirm" style={{ padding: '0' }}>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <h3 style={{ fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px', margin: '0' }}>
                  <i className="fa-solid fa-check-circle" style={{ color: 'var(--gn)' }}></i>
                  Confirm Action
                </h3>
                <button className="close-btn" style={{ position: 'static' }}>
                  &times;
                </button>
              </div>
              <p style={{ padding: '20px' }}>
                Are you sure you want to proceed?
              </p>
              <div style={{ padding: '0 20px 16px', display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                <button className="tbtn tbtn-s">
                  Cancel
                </button>
                <button className="tbtn tbtn-p">
                  Confirm
                </button>
              </div>
            </div>
            <div className={`modal${portalHandlers.activeModal === 'modal-success' ? ' active' : ''}`} id="modal-success" style={{ padding: '0' }}>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <h3 style={{ fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px', margin: '0' }}>
                  <i className="fa-solid fa-circle-check" style={{ color: 'var(--gn)' }}></i>
                  Success
                </h3>
                <button className="close-btn" style={{ position: 'static' }}>
                  &times;
                </button>
              </div>
              <p style={{ padding: '20px' }}>
                Operation completed successfully.
              </p>
              <div style={{ padding: '0 20px 16px', textAlign: 'right' }}>
                <button className="tbtn tbtn-p">
                  OK
                </button>
              </div>
            </div>
    </div>
  </div>
);

export default ChiefOfficerPortalMainArea;
