import React from 'react';

const SecondOfficerPortalMainArea = ({ portalHandlers, contentRef, pageTitle, sessionInfo, handleRootClick }) => (
  <div className="main" onClick={handleRootClick}>
    <div className="topbar">
      <h2 id="page-title">{pageTitle}</h2>
      <div className="topbar-actions">
        <div className="topbar-r">
          <i className="fa-solid fa-bell" style={{ fontSize: '18px', color: 'var(--text2)', cursor: 'pointer' }} aria-hidden />
          <span className="badge">3</span>
          <i className="fa-solid fa-circle-user" style={{ fontSize: '28px', color: 'var(--brand)', cursor: 'pointer' }} aria-hidden />
        </div>
      </div>
    </div>
    <div className="content" ref={contentRef}>
            <div className={`screen${portalHandlers.activeScreen === 's-dash' ? ' active' : ''}`} id="s-dash">
              <div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-gauge-high" style={{ color: 'var(--brand)' }}></i>
                    2/O Dashboard
                  </h3>
                  <div className="ca">
                    <button className="btn btn-sm btn-danger">
                      <i className="fa-solid fa-exclamation-triangle"></i>
                      Emergency
                    </button>
                    <button className="btn btn-sm btn-outline">
                      <i className="fa-solid fa-sync"></i>
                      Refresh
                    </button>
                  </div>
                </div>
                <div style={{ padding: '20px 22px' }}>
                  <div className="kpi-grid">
                    <div className="kpi-card blue">
                      <h4>
                        Current Watch
                      </h4>
                      <div className="value">
                        1200-1600
                      </div>
                      <div className="sub">
                        Bridge watch
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        Charts Updated
                      </h4>
                      <div className="value">
                        98.5%
                      </div>
                      <div className="sub">
                        2 NTM corrections pending
                      </div>
                    </div>
                    <div className="kpi-card purple">
                      <h4>
                        Voyage Progress
                      </h4>
                      <div className="value">
                        67%
                      </div>
                      <div className="sub">
                        ETA: 18 Jun 14:00 LT
                      </div>
                    </div>
                    <div className="kpi-card amber">
                      <h4>
                        Medical Cases
                      </h4>
                      <div className="value">
                        1
                      </div>
                      <div className="sub">
                        Active treatment
                      </div>
                    </div>
                    <div className="kpi-card teal">
                      <h4>
                        PMS Compliance
                      </h4>
                      <div className="value">
                        97.2%
                      </div>
                      <div className="sub">
                        Navigation dept
                      </div>
                    </div>
                    <div className="kpi-card green">
                      <h4>
                        LSA Status
                      </h4>
                      <div className="value">
                        OK
                      </div>
                      <div className="sub">
                        All equipment serviceable
                      </div>
                    </div>
                    <div className="kpi-card blue">
                      <h4>
                        Crew Movement
                      </h4>
                      <div className="value">
                        2 / 1
                      </div>
                      <div className="sub">
                        Sign-on / Sign-off at Busan
                      </div>
                    </div>
                    <div className="kpi-card red">
                      <h4>
                        Overdue Tasks
                      </h4>
                      <div className="value">
                        1
                      </div>
                      <div className="sub">
                        EPIRB battery renewal
                      </div>
                    </div>
                  </div>
                  <h4 style={{ margin: '16px 0 10px' }}>
                    <i className="fa-solid fa-tasks" style={{ color: 'var(--brand)' }}></i>
                    Pending Actions
                  </h4>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          Action
                        </th>
                        <th>
                          Module
                        </th>
                        <th>
                          Priority
                        </th>
                        <th>
                          Due
                        </th>
                        <th>
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          Apply NTM Week 24/2024 corrections
                        </td>
                        <td>
                          Charts
                        </td>
                        <td>
                          <span className="status status-warning">
                            Urgent
                          </span>
                        </td>
                        <td>
                          15 Jun
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            <i className="fa-solid fa-arrow-right"></i>
                            Go
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          EPIRB battery renewal
                        </td>
                        <td>
                          LSA
                        </td>
                        <td>
                          <span className="status status-danger">
                            Overdue
                          </span>
                        </td>
                        <td>
                          10 Jun
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            <i className="fa-solid fa-arrow-right"></i>
                            Go
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Magnetic compass deviation check
                        </td>
                        <td>
                          Nav Equipment
                        </td>
                        <td>
                          <span className="status status-info">
                            Normal
                          </span>
                        </td>
                        <td>
                          18 Jun
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            <i className="fa-solid fa-arrow-right"></i>
                            Go
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Prepare cabin for incoming AB (Busan)
                        </td>
                        <td>
                          Crew Ops
                        </td>
                        <td>
                          <span className="status status-info">
                            Normal
                          </span>
                        </td>
                        <td>
                          18 Jun
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            <i className="fa-solid fa-arrow-right"></i>
                            Go
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Medical stores inventory — next port
                        </td>
                        <td>
                          Medical
                        </td>
                        <td>
                          <span className="status status-info">
                            Normal
                          </span>
                        </td>
                        <td>
                          18 Jun
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            <i className="fa-solid fa-arrow-right"></i>
                            Go
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          Lifeboat engine monthly test
                        </td>
                        <td>
                          LSA
                        </td>
                        <td>
                          <span className="status status-warning">
                            Urgent
                          </span>
                        </td>
                        <td>
                          16 Jun
                        </td>
                        <td>
                          <button className="btn btn-sm btn-outline">
                            <i className="fa-solid fa-arrow-right"></i>
                            Go
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <h4 style={{ margin: '16px 0 10px' }}>
                    <i className="fa-solid fa-bell" style={{ color: 'var(--rd)' }}></i>
                    Active Alerts
                  </h4>
                  <div className="alert-box alert-warning">
                    <i className="fa-solid fa-exclamation-circle"></i>
                    <strong>
                      Navigation:
                    </strong>
                    NTM corrections Week 24/2024 received — 2 charts require update before arrival Busan.
                  </div>
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-info-circle"></i>
                    <strong>
                      Weather:
                    </strong>
                    Heavy weather advisory for Korean Strait — expect NE swell 2-3m from 17 Jun.
                  </div>
                  <div className="alert-box alert-info">
                    <i className="fa-solid fa-people-arrows"></i>
                    <strong>
                      Crew Change:
                    </strong>
                    2 sign-on, 1 sign-off scheduled at Busan. Cabin preparation required.
                  </div>
                </div>
              </div>
            </div>
              <div className={`screen${portalHandlers.activeScreen === 's-pms' ? ' active' : ''}`} id="s-pms">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-gears" style={{ color: 'var(--brand)' }}></i>
                      TechDex PMS
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['pm'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('pm', 0)}>
                      PMS Dashboard
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['pm'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('pm', 1)}>
                      Launch PMS
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['pm'] ?? 0) === 0 ? ' active' : ''}`} id="pm-0">
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          Overall Compliance
                        </h4>
                        <div className="value">
                          97.2%
                        </div>
                        <div className="sub">
                          Navigation department
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Jobs This Month
                        </h4>
                        <div className="value">
                          12
                        </div>
                        <div className="sub">
                          10 completed, 2 pending
                        </div>
                      </div>
                      <div className="kpi-card amber">
                        <h4>
                          Due This Week
                        </h4>
                        <div className="value">
                          3
                        </div>
                        <div className="sub">
                          2 routine, 1 safety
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
                          EPIRB battery renewal
                        </div>
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Job Code
                          </th>
                          <th>
                            Equipment
                          </th>
                          <th>
                            Task
                          </th>
                          <th>
                            Due
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            NV-0601
                          </td>
                          <td>
                            ECDIS
                          </td>
                          <td>
                            Software update check
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <span className="status status-info">
                              Scheduled
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            NV-0602
                          </td>
                          <td>
                            Magnetic Compass
                          </td>
                          <td>
                            Deviation card check
                          </td>
                          <td>
                            18 Jun
                          </td>
                          <td>
                            <span className="status status-info">
                              Scheduled
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            NV-0603
                          </td>
                          <td>
                            EPIRB
                          </td>
                          <td>
                            Battery renewal
                          </td>
                          <td>
                            10 Jun
                          </td>
                          <td>
                            <span className="status status-danger">
                              Overdue
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            NV-0604
                          </td>
                          <td>
                            Lifeboat #1
                          </td>
                          <td>
                            Engine monthly test & inspection
                          </td>
                          <td>
                            16 Jun
                          </td>
                          <td>
                            <span className="status status-warning">
                              Due Soon
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['pm'] ?? 0) === 1 ? ' active' : ''}`} id="pm-1">
                    <div className="pms-launch">
                      <i className="fa-solid fa-gears"></i>
                      <h3>
                        TechDex Planned Maintenance System
                      </h3>
                      <p>
                        Access the full PMS for detailed job planning, component history, and maintenance records for all navigation and safety equipment.
                      </p>
                      <button type="button" className="pms-launch-btn">
                        <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden />
                        Launch TechDex PMS
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-charts' ? ' active' : ''}`} id="s-charts">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-map" style={{ color: 'var(--brand)' }}></i>
                      Chart Management
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ch'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ch', 0)}>
                      ECDIS Portfolio
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ch'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ch', 1)}>
                      Paper Charts
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ch'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ch', 2)}>
                      NTM Corrections
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ch'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ch', 3)}>
                      Chart Catalog
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ch'] ?? 0) === 0 ? ' active' : ''}`} id="ch-0">
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          ENC Cells Loaded
                        </h4>
                        <div className="value">
                          248
                        </div>
                        <div className="sub">
                          All voyage charts loaded
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Last ECDIS Update
                        </h4>
                        <div className="value">
                          12 Jun
                        </div>
                        <div className="sub">
                          Week 23/2024 applied
                        </div>
                      </div>
                      <div className="kpi-card amber">
                        <h4>
                          Pending Updates
                        </h4>
                        <div className="value">
                          2
                        </div>
                        <div className="sub">
                          Week 24/2024 received
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          ECDIS License
                        </h4>
                        <div className="value">
                          Valid
                        </div>
                        <div className="sub">
                          Expires: 31 Dec 2024
                        </div>
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            ENC Cell
                          </th>
                          <th>
                            Region
                          </th>
                          <th>
                            Scale
                          </th>
                          <th>
                            Edition
                          </th>
                          <th>
                            Last Update
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            KR4G0540
                          </td>
                          <td>
                            Busan Approach
                          </td>
                          <td>
                            1:45,000
                          </td>
                          <td>
                            Ed 12
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            KR5G0101
                          </td>
                          <td>
                            Busan Harbor
                          </td>
                          <td>
                            1:12,500
                          </td>
                          <td>
                            Ed 8
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            KR4G0538
                          </td>
                          <td>
                            Korean Strait
                          </td>
                          <td>
                            1:90,000
                          </td>
                          <td>
                            Ed 15
                          </td>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            <span className="status status-warning">
                              Update Pending
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              <i className="fa-solid fa-upload"></i>
                              Update
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            JP4G0180
                          </td>
                          <td>
                            Tsushima Strait
                          </td>
                          <td>
                            1:90,000
                          </td>
                          <td>
                            Ed 11
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Apply ECDIS Update
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Update Source
                        </label>
                        <select>
                          <option>
                            USB — NTM Weekly
                          </option>
                          <option>
                            ECDIS Online Update
                          </option>
                          <option>
                            CD/DVD Media
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Week / Edition
                        </label>
                        <input type="text" placeholder="e.g., Week 24/2024" />
                      </div>
                      <div className="form-group">
                        <label>
                          Date Applied
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Applied By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-upload"></i>
                        Record Update Applied
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ch'] ?? 0) === 1 ? ' active' : ''}`} id="ch-1">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <strong>
                        Paper Chart Portfolio:
                      </strong>
                      Carried as backup per SOLAS requirements. All paper charts to be corrected within 48 hours of NTM receipt.
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Chart No.
                          </th>
                          <th>
                            Title
                          </th>
                          <th>
                            Scale
                          </th>
                          <th>
                            Last Corrected
                          </th>
                          <th>
                            NTMs Applied
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            BA 656
                          </td>
                          <td>
                            Approaches to Busan
                          </td>
                          <td>
                            1:50,000
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            Up to W23
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            BA 657
                          </td>
                          <td>
                            Busan Harbor
                          </td>
                          <td>
                            1:12,500
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            Up to W23
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            BA 3294
                          </td>
                          <td>
                            Korea Strait — Western Part
                          </td>
                          <td>
                            1:200,000
                          </td>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            Up to W22
                          </td>
                          <td>
                            <span className="status status-warning">
                              Correction Due
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              <i className="fa-solid fa-pen"></i>
                              Correct
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            BA 3295
                          </td>
                          <td>
                            Korea Strait — Eastern Part
                          </td>
                          <td>
                            1:200,000
                          </td>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            Up to W22
                          </td>
                          <td>
                            <span className="status status-warning">
                              Correction Due
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              <i className="fa-solid fa-pen"></i>
                              Correct
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Record Chart Correction
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Chart Number
                        </label>
                        <input type="text" placeholder="e.g., BA 656" />
                      </div>
                      <div className="form-group">
                        <label>
                          NTM Reference
                        </label>
                        <input type="text" placeholder="e.g., W24/2024 No. 1234" />
                      </div>
                      <div className="form-group">
                        <label>
                          Correction Type
                        </label>
                        <select>
                          <option>
                            NTM Correction
                          </option>
                          <option>
                            T&P Notice
                          </option>
                          <option>
                            New Edition
                          </option>
                          <option>
                            Withdrawn — Replaced
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Date Corrected
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Corrected By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Correction
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ch'] ?? 0) === 2 ? ' active' : ''}`} id="ch-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            NTM Week
                          </th>
                          <th>
                            Received
                          </th>
                          <th>
                            Charts Affected
                          </th>
                          <th>
                            Applied
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Week 24/2024
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            2 charts
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              <i className="fa-solid fa-play"></i>
                              Apply
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Week 23/2024
                          </td>
                          <td>
                            7 Jun
                          </td>
                          <td>
                            4 charts
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Week 22/2024
                          </td>
                          <td>
                            31 May
                          </td>
                          <td>
                            3 charts
                          </td>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Week 21/2024
                          </td>
                          <td>
                            24 May
                          </td>
                          <td>
                            1 chart
                          </td>
                          <td>
                            26 May
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Log NTM Receipt
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          NTM Week
                        </label>
                        <input type="text" placeholder="e.g., Week 24/2024" />
                      </div>
                      <div className="form-group">
                        <label>
                          Date Received
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          No. of Charts Affected
                        </label>
                        <input type="number" placeholder="e.g., 4" />
                      </div>
                      <div className="form-group">
                        <label>
                          Source
                        </label>
                        <select>
                          <option>
                            ADMIRALTY NTM
                          </option>
                          <option>
                            NavArea Warning
                          </option>
                          <option>
                            T&P Notice
                          </option>
                          <option>
                            Local Notice to Mariners
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Remarks
                        </label>
                        <textarea placeholder="List chart numbers affected..."></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Log NTM
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ch'] ?? 0) === 3 ? ' active' : ''}`} id="ch-3">
                    <div className="form-grid" style={{ marginBottom: '12px' }}>
                      <div className="form-group">
                        <label>
                          Region Filter
                        </label>
                        <select>
                          <option>
                            All Regions
                          </option>
                          <option>
                            Korea & Japan
                          </option>
                          <option>
                            Southeast Asia
                          </option>
                          <option>
                            Indian Ocean
                          </option>
                          <option>
                            Mediterranean
                          </option>
                          <option>
                            Atlantic
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Chart Type
                        </label>
                        <select>
                          <option>
                            All Types
                          </option>
                          <option>
                            ENC Only
                          </option>
                          <option>
                            Paper Only
                          </option>
                        </select>
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Chart No.
                          </th>
                          <th>
                            Title
                          </th>
                          <th>
                            Scale
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Region
                          </th>
                          <th>
                            Onboard
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            BA 656
                          </td>
                          <td>
                            Approaches to Busan
                          </td>
                          <td>
                            1:50,000
                          </td>
                          <td>
                            Paper + ENC
                          </td>
                          <td>
                            Korea
                          </td>
                          <td>
                            <span className="status status-good">
                              Yes
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            BA 657
                          </td>
                          <td>
                            Busan Harbor
                          </td>
                          <td>
                            1:12,500
                          </td>
                          <td>
                            Paper + ENC
                          </td>
                          <td>
                            Korea
                          </td>
                          <td>
                            <span className="status status-good">
                              Yes
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            BA 3294
                          </td>
                          <td>
                            Korea Strait W
                          </td>
                          <td>
                            1:200,000
                          </td>
                          <td>
                            Paper + ENC
                          </td>
                          <td>
                            Korea
                          </td>
                          <td>
                            <span className="status status-good">
                              Yes
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            BA 4510
                          </td>
                          <td>
                            Busan to Nagoya
                          </td>
                          <td>
                            1:1,000,000
                          </td>
                          <td>
                            Paper + ENC
                          </td>
                          <td>
                            Japan
                          </td>
                          <td>
                            <span className="status status-good">
                              Yes
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-voyage' ? ' active' : ''}`} id="s-voyage">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-route" style={{ color: 'var(--brand)' }}></i>
                      Voyage Planning
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['vp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('vp', 0)}>
                      Current Passage
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['vp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('vp', 1)}>
                      Passage Plan
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['vp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('vp', 2)}>
                      Waypoints
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['vp'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('vp', 3)}>
                      Voyage History
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['vp'] ?? 0) === 0 ? ' active' : ''}`} id="vp-0">
                    <div className="kpi-grid">
                      <div className="kpi-card blue">
                        <h4>
                          From
                        </h4>
                        <div className="value">
                          Shanghai
                        </div>
                        <div className="sub">
                          Departed: 13 Jun 06:00 LT
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          To
                        </h4>
                        <div className="value">
                          Busan
                        </div>
                        <div className="sub">
                          ETA: 18 Jun 14:00 LT
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Distance
                        </h4>
                        <div className="value">
                          520 nm
                        </div>
                        <div className="sub">
                          348 nm completed
                        </div>
                      </div>
                      <div className="kpi-card purple">
                        <h4>
                          Avg Speed
                        </h4>
                        <div className="value">
                          13.2 kn
                        </div>
                        <div className="sub">
                          SOG last 24h
                        </div>
                      </div>
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      Voyage Summary
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Parameter
                          </th>
                          <th>
                            Planned
                          </th>
                          <th>
                            Actual
                          </th>
                          <th>
                            Variance
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Total Distance
                          </td>
                          <td>
                            520 nm
                          </td>
                          <td>
                            348 nm sailed
                          </td>
                          <td>
                            172 nm remaining
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Passage Time
                          </td>
                          <td>
                            40 hours
                          </td>
                          <td>
                            26 hours elapsed
                          </td>
                          <td>
                            14 hours remaining
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Average Speed
                          </td>
                          <td>
                            13.0 kn
                          </td>
                          <td>
                            13.2 kn
                          </td>
                          <td>
                            +0.2 kn
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Course (avg)
                          </td>
                          <td>
                            068° T
                          </td>
                          <td>
                            070° T
                          </td>
                          <td>
                            +2°
                          </td>
                        </tr>
                        <tr>
                          <td>
                            ETA Pilot Station
                          </td>
                          <td>
                            18 Jun 12:00
                          </td>
                          <td>
                            18 Jun 11:45
                          </td>
                          <td>
                            15 min early
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['vp'] ?? 0) === 1 ? ' active' : ''}`} id="vp-1">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <strong>
                        Passage Plan:
                      </strong>
                      Shanghai → Busan. Approved by Master 12 Jun 2024. Total 14 waypoints.
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            WPT
                          </th>
                          <th>
                            Name
                          </th>
                          <th>
                            Latitude
                          </th>
                          <th>
                            Longitude
                          </th>
                          <th>
                            Course
                          </th>
                          <th>
                            Dist (nm)
                          </th>
                          <th>
                            Speed
                          </th>
                          <th>
                            Notes
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            01
                          </td>
                          <td>
                            Shanghai Pilot Drop
                          </td>
                          <td>
                            31°23.5'N
                          </td>
                          <td>
                            122°05.2'E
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
                            Departure
                          </td>
                        </tr>
                        <tr>
                          <td>
                            02
                          </td>
                          <td>
                            Yangtze Fairway
                          </td>
                          <td>
                            31°10.0'N
                          </td>
                          <td>
                            122°30.0'E
                          </td>
                          <td>
                            135°
                          </td>
                          <td>
                            22
                          </td>
                          <td>
                            12 kn
                          </td>
                          <td>
                            TSS
                          </td>
                        </tr>
                        <tr>
                          <td>
                            03
                          </td>
                          <td>
                            Open Sea
                          </td>
                          <td>
                            30°45.0'N
                          </td>
                          <td>
                            123°00.0'E
                          </td>
                          <td>
                            112°
                          </td>
                          <td>
                            35
                          </td>
                          <td>
                            13 kn
                          </td>
                          <td>
                            Clear
                          </td>
                        </tr>
                        <tr>
                          <td>
                            04
                          </td>
                          <td>
                            East China Sea
                          </td>
                          <td>
                            30°00.0'N
                          </td>
                          <td>
                            124°30.0'E
                          </td>
                          <td>
                            095°
                          </td>
                          <td>
                            85
                          </td>
                          <td>
                            13 kn
                          </td>
                          <td></td>
                        </tr>
                        <tr>
                          <td>
                            05
                          </td>
                          <td>
                            Approach Korea Strait
                          </td>
                          <td>
                            34°00.0'N
                          </td>
                          <td>
                            128°30.0'E
                          </td>
                          <td>
                            052°
                          </td>
                          <td>
                            280
                          </td>
                          <td>
                            13 kn
                          </td>
                          <td>
                            TSS
                          </td>
                        </tr>
                        <tr>
                          <td>
                            06
                          </td>
                          <td>
                            Busan Pilot Station
                          </td>
                          <td>
                            35°03.0'N
                          </td>
                          <td>
                            129°02.0'E
                          </td>
                          <td>
                            020°
                          </td>
                          <td>
                            68
                          </td>
                          <td>
                            12 kn
                          </td>
                          <td>
                            Pilot
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Submit New Passage Plan
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          From Port
                        </label>
                        <input type="text" placeholder="e.g., Busan" />
                      </div>
                      <div className="form-group">
                        <label>
                          To Port
                        </label>
                        <input type="text" placeholder="e.g., Nagoya" />
                      </div>
                      <div className="form-group">
                        <label>
                          Planned ETD
                        </label>
                        <input type="datetime-local" />
                      </div>
                      <div className="form-group">
                        <label>
                          Planned ETA
                        </label>
                        <input type="datetime-local" />
                      </div>
                      <div className="form-group">
                        <label>
                          Total Distance (nm)
                        </label>
                        <input type="number" placeholder="e.g., 520" />
                      </div>
                      <div className="form-group">
                        <label>
                          Planned Speed (kn)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 13.0" />
                      </div>
                      <div className="form-group">
                        <label>
                          No. of Waypoints
                        </label>
                        <input type="number" placeholder="e.g., 14" />
                      </div>
                      <div className="form-group">
                        <label>
                          Special Notes
                        </label>
                        <textarea placeholder="TSS, restricted areas, weather routing notes..."></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit for Master Approval
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['vp'] ?? 0) === 2 ? ' active' : ''}`} id="vp-2">
                    <div className="alert-box alert-purple">
                      <i className="fa-solid fa-location-dot"></i>
                      <strong>
                        Active Waypoints:
                      </strong>
                      Current leg WPT 04 → WPT 05 | Course 052° T | Distance 280 nm | ETW: 17 Jun 18:00
                    </div>
                    <h4 style={{ margin: '12px 0 10px' }}>
                      Add Waypoint
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          WPT Number
                        </label>
                        <input type="number" placeholder="e.g., 7" />
                      </div>
                      <div className="form-group">
                        <label>
                          Name
                        </label>
                        <input type="text" placeholder="e.g., Diversion Point Alpha" />
                      </div>
                      <div className="form-group">
                        <label>
                          Latitude
                        </label>
                        <input type="text" placeholder="e.g., 34°30.0'N" />
                      </div>
                      <div className="form-group">
                        <label>
                          Longitude
                        </label>
                        <input type="text" placeholder="e.g., 128°45.0'E" />
                      </div>
                      <div className="form-group">
                        <label>
                          Planned Course (°T)
                        </label>
                        <input type="number" placeholder="e.g., 052" />
                      </div>
                      <div className="form-group">
                        <label>
                          Planned Speed (kn)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 13.0" />
                      </div>
                      <div className="form-group">
                        <label>
                          Remarks
                        </label>
                        <textarea placeholder="Reason for waypoint, navigation notes..."></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-plus"></i>
                        Add Waypoint
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['vp'] ?? 0) === 3 ? ' active' : ''}`} id="vp-3">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Voyage
                          </th>
                          <th>
                            From
                          </th>
                          <th>
                            To
                          </th>
                          <th>
                            Departed
                          </th>
                          <th>
                            Arrived
                          </th>
                          <th>
                            Distance
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            V-2024-042
                          </td>
                          <td>
                            Singapore
                          </td>
                          <td>
                            Shanghai
                          </td>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            1,620 nm
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            V-2024-041
                          </td>
                          <td>
                            Ho Chi Minh
                          </td>
                          <td>
                            Singapore
                          </td>
                          <td>
                            29 May
                          </td>
                          <td>
                            2 Jun
                          </td>
                          <td>
                            630 nm
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            V-2024-040
                          </td>
                          <td>
                            Hong Kong
                          </td>
                          <td>
                            Ho Chi Minh
                          </td>
                          <td>
                            22 May
                          </td>
                          <td>
                            26 May
                          </td>
                          <td>
                            880 nm
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            V-2024-039
                          </td>
                          <td>
                            Busan
                          </td>
                          <td>
                            Hong Kong
                          </td>
                          <td>
                            14 May
                          </td>
                          <td>
                            19 May
                          </td>
                          <td>
                            1,050 nm
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-navequip' ? ' active' : ''}`} id="s-navequip">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-satellite-dish" style={{ color: 'var(--tl)' }}></i>
                      Navigation Equipment
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ne'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ne', 0)}>
                      Equipment Status
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ne'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ne', 1)}>
                      GPS / GNSS
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ne'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ne', 2)}>
                      Radar Systems
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ne'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ne', 3)}>
                      Compass & Heading
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ne'] ?? 0) === 0 ? ' active' : ''}`} id="ne-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Equipment
                          </th>
                          <th>
                            Manufacturer
                          </th>
                          <th>
                            Model
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Last Tested
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            ECDIS #1 (Primary)
                          </td>
                          <td>
                            Furuno
                          </td>
                          <td>
                            FMD-3200
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            ECDIS #2 (Backup)
                          </td>
                          <td>
                            Furuno
                          </td>
                          <td>
                            FMD-3200
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            X-Band Radar
                          </td>
                          <td>
                            Furuno
                          </td>
                          <td>
                            FAR-2228
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            S-Band Radar
                          </td>
                          <td>
                            Furuno
                          </td>
                          <td>
                            FAR-2238S
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            GPS #1
                          </td>
                          <td>
                            Furuno
                          </td>
                          <td>
                            GP-170
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Gyro Compass
                          </td>
                          <td>
                            Yokogawa
                          </td>
                          <td>
                            CMZ-900
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Magnetic Compass
                          </td>
                          <td>
                            Cassens & Plath
                          </td>
                          <td>
                            Reflecta II
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Echo Sounder
                          </td>
                          <td>
                            Furuno
                          </td>
                          <td>
                            FE-800
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            AIS
                          </td>
                          <td>
                            Furuno
                          </td>
                          <td>
                            FA-170
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Speed Log
                          </td>
                          <td>
                            Consilium
                          </td>
                          <td>
                            SAL R2T
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            NAVTEX
                          </td>
                          <td>
                            Furuno
                          </td>
                          <td>
                            NX-700B
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Record Equipment Test
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Equipment
                        </label>
                        <select>
                          <option>
                            ECDIS #1
                          </option>
                          <option>
                            ECDIS #2
                          </option>
                          <option>
                            X-Band Radar
                          </option>
                          <option>
                            S-Band Radar
                          </option>
                          <option>
                            GPS #1
                          </option>
                          <option>
                            GPS #2
                          </option>
                          <option>
                            Gyro Compass
                          </option>
                          <option>
                            Magnetic Compass
                          </option>
                          <option>
                            Echo Sounder
                          </option>
                          <option>
                            AIS
                          </option>
                          <option>
                            Speed Log
                          </option>
                          <option>
                            NAVTEX
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Test Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Result
                        </label>
                        <select>
                          <option>
                            Operational — No defects
                          </option>
                          <option>
                            Operational — Minor defect noted
                          </option>
                          <option>
                            Defective — Workaround available
                          </option>
                          <option>
                            Defective — Out of service
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Remarks
                        </label>
                        <textarea placeholder="Test observations, readings, defects..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Tested By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Test Record
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ne'] ?? 0) === 1 ? ' active' : ''}`} id="ne-1">
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          GPS #1
                        </h4>
                        <div className="value">
                          3D Fix
                        </div>
                        <div className="sub">
                          12 satellites, HDOP 0.8
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          GPS #2
                        </h4>
                        <div className="value">
                          3D Fix
                        </div>
                        <div className="sub">
                          11 satellites, HDOP 0.9
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Position
                        </h4>
                        <div className="value">
                          33°15'N
                        </div>
                        <div className="sub">
                          127°42'E
                        </div>
                      </div>
                      <div className="kpi-card purple">
                        <h4>
                          DGPS
                        </h4>
                        <div className="value">
                          Active
                        </div>
                        <div className="sub">
                          Accuracy: ±2m
                        </div>
                      </div>
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      GPS Comparison Check
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Parameter
                          </th>
                          <th>
                            GPS #1
                          </th>
                          <th>
                            GPS #2
                          </th>
                          <th>
                            Difference
                          </th>
                          <th>
                            Limit
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Latitude
                          </td>
                          <td>
                            33°15.235'N
                          </td>
                          <td>
                            33°15.238'N
                          </td>
                          <td>
                            0.003'
                          </td>
                          <td>
                            0.05'
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Longitude
                          </td>
                          <td>
                            127°42.118'E
                          </td>
                          <td>
                            127°42.121'E
                          </td>
                          <td>
                            0.003'
                          </td>
                          <td>
                            0.05'
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            SOG
                          </td>
                          <td>
                            13.2 kn
                          </td>
                          <td>
                            13.1 kn
                          </td>
                          <td>
                            0.1 kn
                          </td>
                          <td>
                            0.5 kn
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            COG
                          </td>
                          <td>
                            068.5°
                          </td>
                          <td>
                            068.7°
                          </td>
                          <td>
                            0.2°
                          </td>
                          <td>
                            1.0°
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ne'] ?? 0) === 2 ? ' active' : ''}`} id="ne-2">
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          X-Band Radar
                        </h4>
                        <div className="value">
                          Normal
                        </div>
                        <div className="sub">
                          Range: 12nm | Heading-up
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          S-Band Radar
                        </h4>
                        <div className="value">
                          Normal
                        </div>
                        <div className="sub">
                          Range: 24nm | North-up
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          ARPA Targets
                        </h4>
                        <div className="value">
                          8
                        </div>
                        <div className="sub">
                          Being tracked
                        </div>
                      </div>
                      <div className="kpi-card purple">
                        <h4>
                          Magnetron Hours
                        </h4>
                        <div className="value">
                          4,250
                        </div>
                        <div className="sub">
                          X-Band (max 10,000)
                        </div>
                      </div>
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      Radar Performance Check
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Check Item
                          </th>
                          <th>
                            X-Band
                          </th>
                          <th>
                            S-Band
                          </th>
                          <th>
                            Standard
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Performance Monitor
                          </td>
                          <td>
                            92%
                          </td>
                          <td>
                            94%
                          </td>
                          <td>
                            >80%
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Bearing Accuracy
                          </td>
                          <td>
                            ±0.3°
                          </td>
                          <td>
                            ±0.4°
                          </td>
                          <td>
                            ±1.0°
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Range Accuracy
                          </td>
                          <td>
                            ±0.02nm
                          </td>
                          <td>
                            ±0.03nm
                          </td>
                          <td>
                            ±0.05nm
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Heading Marker
                          </td>
                          <td>
                            Aligned
                          </td>
                          <td>
                            Aligned
                          </td>
                          <td>
                            ±0.5°
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ne'] ?? 0) === 3 ? ' active' : ''}`} id="ne-3">
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          Gyro Heading
                        </h4>
                        <div className="value">
                          068.5°
                        </div>
                        <div className="sub">
                          Error: +0.2° High
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Magnetic Heading
                        </h4>
                        <div className="value">
                          063.0°
                        </div>
                        <div className="sub">
                          Variation: 5.5°W
                        </div>
                      </div>
                      <div className="kpi-card purple">
                        <h4>
                          Gyro Error
                        </h4>
                        <div className="value">
                          +0.2°
                        </div>
                        <div className="sub">
                          Last checked: 14 Jun
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Deviation
                        </h4>
                        <div className="value">
                          0.5° E
                        </div>
                        <div className="sub">
                          On current heading
                        </div>
                      </div>
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      Compass Error Log
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Time
                          </th>
                          <th>
                            Method
                          </th>
                          <th>
                            True Brg
                          </th>
                          <th>
                            Gyro Brg
                          </th>
                          <th>
                            Error
                          </th>
                          <th>
                            By
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            12:00
                          </td>
                          <td>
                            Sun azimuth
                          </td>
                          <td>
                            175.2°
                          </td>
                          <td>
                            175.4°
                          </td>
                          <td>
                            +0.2° High
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            18:30
                          </td>
                          <td>
                            Celestial (Polaris)
                          </td>
                          <td>
                            000.5°
                          </td>
                          <td>
                            000.8°
                          </td>
                          <td>
                            +0.3° High
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            06:00
                          </td>
                          <td>
                            Sun amplitude
                          </td>
                          <td>
                            065.8°
                          </td>
                          <td>
                            066.0°
                          </td>
                          <td>
                            +0.2° High
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Record Compass Error
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Time (UTC)
                        </label>
                        <input type="time" />
                      </div>
                      <div className="form-group">
                        <label>
                          Method
                        </label>
                        <select>
                          <option>
                            Sun azimuth
                          </option>
                          <option>
                            Sun amplitude
                          </option>
                          <option>
                            Celestial (Polaris)
                          </option>
                          <option>
                            Celestial (Star)
                          </option>
                          <option>
                            Transit bearing
                          </option>
                          <option>
                            Terrestrial
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          True Bearing (°)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 175.2" />
                      </div>
                      <div className="form-group">
                        <label>
                          Gyro Bearing (°)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 175.4" />
                      </div>
                      <div className="form-group">
                        <label>
                          Gyro Error
                        </label>
                        <input type="text" placeholder="Auto-calculated" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Observed By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Compass Error
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-bridgeequip' ? ' active' : ''}`} id="s-bridgeequip">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-desktop" style={{ color: 'var(--brand)' }}></i>
                      Bridge Equipment Status
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['be'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('be', 0)}>
                      Equipment Overview
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['be'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('be', 1)}>
                      Signal Equipment
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['be'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('be', 2)}>
                      Communication Equipment
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['be'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('be', 3)}>
                      Defect Log
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['be'] ?? 0) === 0 ? ' active' : ''}`} id="be-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Equipment
                          </th>
                          <th>
                            Location
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Last Checked
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Autopilot
                          </td>
                          <td>
                            Helm console
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Steering — NFU
                          </td>
                          <td>
                            Bridge wings
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Engine Telegraph
                          </td>
                          <td>
                            Helm console
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            VDR
                          </td>
                          <td>
                            Bridge
                          </td>
                          <td>
                            <span className="status status-good">
                              Recording
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            BNWAS
                          </td>
                          <td>
                            Bridge
                          </td>
                          <td>
                            <span className="status status-good">
                              Armed
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Searchlight
                          </td>
                          <td>
                            Wheelhouse top
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Anemometer
                          </td>
                          <td>
                            Foremast
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Rudder Angle Indicator
                          </td>
                          <td>
                            Helm console
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['be'] ?? 0) === 1 ? ' active' : ''}`} id="be-1">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Equipment
                          </th>
                          <th>
                            Quantity
                          </th>
                          <th>
                            Expiry
                          </th>
                          <th>
                            Location
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Rocket Parachute Flares
                          </td>
                          <td>
                            12
                          </td>
                          <td>
                            Mar 2027
                          </td>
                          <td>
                            Bridge wings
                          </td>
                          <td>
                            <span className="status status-good">
                              In Date
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Hand Flares (Red)
                          </td>
                          <td>
                            6
                          </td>
                          <td>
                            Mar 2027
                          </td>
                          <td>
                            Bridge
                          </td>
                          <td>
                            <span className="status status-good">
                              In Date
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Smoke Signals
                          </td>
                          <td>
                            6
                          </td>
                          <td>
                            Mar 2027
                          </td>
                          <td>
                            Bridge
                          </td>
                          <td>
                            <span className="status status-good">
                              In Date
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Flag Set (International)
                          </td>
                          <td>
                            1 set
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            Flag locker
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Aldis Lamp
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            Bridge wings
                          </td>
                          <td>
                            <span className="status status-good">
                              Working
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['be'] ?? 0) === 2 ? ' active' : ''}`} id="be-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Equipment
                          </th>
                          <th>
                            Model
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Battery Expiry
                          </th>
                          <th>
                            Annual Test
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            VHF DSC Radio
                          </td>
                          <td>
                            Furuno FM-8900S
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            Sep 2024
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            MF/HF DSC Radio
                          </td>
                          <td>
                            Furuno FS-1575
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            Sep 2024
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Inmarsat-C #1
                          </td>
                          <td>
                            Furuno FELCOM 19
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            Sep 2024
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            EPIRB
                          </td>
                          <td>
                            McMurdo E8
                          </td>
                          <td>
                            <span className="status status-danger">
                              Battery Due
                            </span>
                          </td>
                          <td>
                            Jun 2024
                          </td>
                          <td>
                            Sep 2024
                          </td>
                          <td>
                            <button className="btn btn-sm btn-danger">
                              <i className="fa-solid fa-exclamation-triangle"></i>
                              Action
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            SART #1
                          </td>
                          <td>
                            McMurdo S4
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            Jan 2027
                          </td>
                          <td>
                            Sep 2024
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            SART #2
                          </td>
                          <td>
                            McMurdo S4
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            Jan 2027
                          </td>
                          <td>
                            Sep 2024
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['be'] ?? 0) === 3 ? ' active' : ''}`} id="be-3">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Equipment
                          </th>
                          <th>
                            Defect
                          </th>
                          <th>
                            Action
                          </th>
                          <th>
                            Status
                          </th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            EPIRB
                          </td>
                          <td>
                            Battery due for renewal
                          </td>
                          <td>
                            Ordered — expected Busan
                          </td>
                          <td>
                            <span className="status status-warning">
                              Open
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10 Jun
                          </td>
                          <td>
                            Searchlight
                          </td>
                          <td>
                            Slight flicker on startup
                          </td>
                          <td>
                            Spare bulb available
                          </td>
                          <td>
                            <span className="status status-info">
                              Planned
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Log Equipment Defect
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Equipment
                        </label>
                        <input type="text" placeholder="e.g., EPIRB" />
                      </div>
                      <div className="form-group">
                        <label>
                          Defect Description
                        </label>
                        <textarea placeholder="Describe the defect observed..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Impact on Operations
                        </label>
                        <select>
                          <option>
                            None — Workaround available
                          </option>
                          <option>
                            Reduced capability
                          </option>
                          <option>
                            Equipment out of service
                          </option>
                          <option>
                            Safety critical
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Action Taken / Planned
                        </label>
                        <textarea placeholder="Immediate actions and planned repairs..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Reported By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Defect
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-nautpubs' ? ' active' : ''}`} id="s-nautpubs">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-book-atlas" style={{ color: 'var(--purple)' }}></i>
                      Nautical Publications
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['np'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('np', 0)}>
                      Publication Inventory
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['np'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('np', 1)}>
                      Correction Log
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['np'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('np', 2)}>
                      Annual Ordering
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['np'] ?? 0) === 0 ? ' active' : ''}`} id="np-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Publication
                          </th>
                          <th>
                            Title
                          </th>
                          <th>
                            Edition
                          </th>
                          <th>
                            Last Corrected
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            ALRS Vol 1
                          </td>
                          <td>
                            Maritime Radio Stations — Coast Stations
                          </td>
                          <td>
                            2023
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            ALRS Vol 2
                          </td>
                          <td>
                            Maritime Radio Stations — GMDSS
                          </td>
                          <td>
                            2023
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            ALRS Vol 3
                          </td>
                          <td>
                            Maritime Safety Information
                          </td>
                          <td>
                            2023
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            ALRS Vol 6
                          </td>
                          <td>
                            Pilot Services, VTS & Port Operations
                          </td>
                          <td>
                            2024
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            ATT Vol 1
                          </td>
                          <td>
                            Tide Tables — UK & Ireland
                          </td>
                          <td>
                            2024
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Sailing Directions NP42
                          </td>
                          <td>
                            Japan Pilot Vol 1
                          </td>
                          <td>
                            2022
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Sailing Directions NP44
                          </td>
                          <td>
                            South & East Coasts of Korea
                          </td>
                          <td>
                            2021
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Nautical Almanac
                          </td>
                          <td>
                            2024 Edition
                          </td>
                          <td>
                            2024
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            IAMSAR Vol III
                          </td>
                          <td>
                            Mobile Facilities
                          </td>
                          <td>
                            2022
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            International Code of Signals
                          </td>
                          <td>
                            2005 Edition with supplements
                          </td>
                          <td>
                            2005
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['np'] ?? 0) === 1 ? ' active' : ''}`} id="np-1">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Publication
                          </th>
                          <th>
                            NTM Ref
                          </th>
                          <th>
                            Correction
                          </th>
                          <th>
                            By
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            ALRS Vol 6
                          </td>
                          <td>
                            W23/2024
                          </td>
                          <td>
                            Busan VTS frequency updated
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            Sailing Dir NP44
                          </td>
                          <td>
                            W23/2024
                          </td>
                          <td>
                            New anchorage limits Busan approach
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            ALRS Vol 1
                          </td>
                          <td>
                            W22/2024
                          </td>
                          <td>
                            Shanghai MRCC contact updated
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Record Publication Correction
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Publication
                        </label>
                        <select>
                          <option>
                            ALRS Vol 1
                          </option>
                          <option>
                            ALRS Vol 2
                          </option>
                          <option>
                            ALRS Vol 3
                          </option>
                          <option>
                            ALRS Vol 6
                          </option>
                          <option>
                            Sailing Directions NP42
                          </option>
                          <option>
                            Sailing Directions NP44
                          </option>
                          <option>
                            Other
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          NTM Reference
                        </label>
                        <input type="text" placeholder="e.g., W24/2024 No. 456" />
                      </div>
                      <div className="form-group">
                        <label>
                          Correction Description
                        </label>
                        <textarea placeholder="Describe the correction applied..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Date Applied
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Applied By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Correction
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['np'] ?? 0) === 2 ? ' active' : ''}`} id="np-2">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <strong>
                        Annual Order:
                      </strong>
                      Submit publication requirements for next year 90 days before current editions expire. Office will arrange procurement and delivery to next convenient port.
                    </div>
                    <h4 style={{ margin: '12px 0 10px' }}>
                      Submit Publication Order
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Publication
                        </label>
                        <input type="text" placeholder="e.g., Nautical Almanac 2025" />
                      </div>
                      <div className="form-group">
                        <label>
                          Type
                        </label>
                        <select>
                          <option>
                            New Edition
                          </option>
                          <option>
                            Replacement (damaged)
                          </option>
                          <option>
                            Additional Copy
                          </option>
                          <option>
                            New Requirement
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Required By
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Justification
                        </label>
                        <textarea placeholder="Reason for order..."></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Order Request
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-weather' ? ' active' : ''}`} id="s-weather">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-cloud-sun" style={{ color: 'var(--tl)' }}></i>
                      Weather & Routing
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['wx'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('wx', 0)}>
                      Current Weather
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['wx'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('wx', 1)}>
                      Forecast
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['wx'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('wx', 2)}>
                      Weather Routing
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['wx'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('wx', 3)}>
                      Heavy Weather Log
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['wx'] ?? 0) === 0 ? ' active' : ''}`} id="wx-0">
                    <div className="kpi-grid">
                      <div className="kpi-card blue">
                        <h4>
                          Wind
                        </h4>
                        <div className="value">
                          NE 18 kn
                        </div>
                        <div className="sub">
                          Beaufort 5
                        </div>
                      </div>
                      <div className="kpi-card teal">
                        <h4>
                          Sea State
                        </h4>
                        <div className="value">
                          1.8m
                        </div>
                        <div className="sub">
                          NE swell
                        </div>
                      </div>
                      <div className="kpi-card purple">
                        <h4>
                          Barometer
                        </h4>
                        <div className="value">
                          1012 hPa
                        </div>
                        <div className="sub">
                          Steady
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Visibility
                        </h4>
                        <div className="value">
                          12 nm
                        </div>
                        <div className="sub">
                          Good
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Air Temp
                        </h4>
                        <div className="value">
                          24°C
                        </div>
                        <div className="sub">
                          Sea: 22°C
                        </div>
                      </div>
                      <div className="kpi-card amber">
                        <h4>
                          Cloud
                        </h4>
                        <div className="value">
                          5/8
                        </div>
                        <div className="sub">
                          Cumulus, base 2000ft
                        </div>
                      </div>
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      Weather Observation Log
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Time
                          </th>
                          <th>
                            Wind
                          </th>
                          <th>
                            Sea
                          </th>
                          <th>
                            Swell
                          </th>
                          <th>
                            Baro
                          </th>
                          <th>
                            Vis
                          </th>
                          <th>
                            By
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            12:00
                          </td>
                          <td>
                            NE 18kn
                          </td>
                          <td>
                            1.8m
                          </td>
                          <td>
                            NE 1.5m
                          </td>
                          <td>
                            1012
                          </td>
                          <td>
                            12nm
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            08:00
                          </td>
                          <td>
                            NE 15kn
                          </td>
                          <td>
                            1.5m
                          </td>
                          <td>
                            NE 1.2m
                          </td>
                          <td>
                            1013
                          </td>
                          <td>
                            15nm
                          </td>
                          <td>
                            3/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            04:00
                          </td>
                          <td>
                            NE 12kn
                          </td>
                          <td>
                            1.2m
                          </td>
                          <td>
                            NE 1.0m
                          </td>
                          <td>
                            1014
                          </td>
                          <td>
                            15nm
                          </td>
                          <td>
                            C/O
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Record Weather Observation
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date / Time (UTC)
                        </label>
                        <input type="datetime-local" />
                      </div>
                      <div className="form-group">
                        <label>
                          Wind Direction
                        </label>
                        <select>
                          <option>
                            N
                          </option>
                          <option>
                            NE
                          </option>
                          <option>
                            E
                          </option>
                          <option>
                            SE
                          </option>
                          <option>
                            S
                          </option>
                          <option>
                            SW
                          </option>
                          <option>
                            W
                          </option>
                          <option>
                            NW
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Wind Speed (kn)
                        </label>
                        <input type="number" placeholder="e.g., 18" />
                      </div>
                      <div className="form-group">
                        <label>
                          Sea Height (m)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 1.8" />
                      </div>
                      <div className="form-group">
                        <label>
                          Swell Height (m)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 1.5" />
                      </div>
                      <div className="form-group">
                        <label>
                          Swell Direction
                        </label>
                        <select>
                          <option>
                            N
                          </option>
                          <option>
                            NE
                          </option>
                          <option>
                            E
                          </option>
                          <option>
                            SE
                          </option>
                          <option>
                            S
                          </option>
                          <option>
                            SW
                          </option>
                          <option>
                            W
                          </option>
                          <option>
                            NW
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Barometer (hPa)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 1012.5" />
                      </div>
                      <div className="form-group">
                        <label>
                          Visibility (nm)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 12" />
                      </div>
                      <div className="form-group">
                        <label>
                          Air Temp (°C)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 24" />
                      </div>
                      <div className="form-group">
                        <label>
                          Sea Temp (°C)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 22" />
                      </div>
                      <div className="form-group">
                        <label>
                          Cloud Cover (oktas)
                        </label>
                        <select>
                          <option>
                            0 — Clear
                          </option>
                          <option>
                            1-2 — Few
                          </option>
                          <option>
                            3-4 — Scattered
                          </option>
                          <option>
                            5-7 — Broken
                          </option>
                          <option>
                            8 — Overcast
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Observed By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Observation
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['wx'] ?? 0) === 1 ? ' active' : ''}`} id="wx-1">
                    <div className="alert-box alert-warning">
                      <i className="fa-solid fa-exclamation-triangle"></i>
                      <strong>
                        Advisory:
                      </strong>
                      Heavy weather expected Korean Strait from 17 Jun — NE swell 2-3m, wind gusting 30 kn. Monitor closely.
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date/Time
                          </th>
                          <th>
                            Wind
                          </th>
                          <th>
                            Sea
                          </th>
                          <th>
                            Swell
                          </th>
                          <th>
                            Baro
                          </th>
                          <th>
                            Remarks
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            17 Jun 00:00
                          </td>
                          <td>
                            NE 22kn
                          </td>
                          <td>
                            2.2m
                          </td>
                          <td>
                            NE 2.0m
                          </td>
                          <td>
                            1010
                          </td>
                          <td>
                            Increasing
                          </td>
                        </tr>
                        <tr>
                          <td>
                            17 Jun 06:00
                          </td>
                          <td>
                            NE 28kn
                          </td>
                          <td>
                            2.8m
                          </td>
                          <td>
                            NE 2.5m
                          </td>
                          <td>
                            1008
                          </td>
                          <td>
                            Peak expected
                          </td>
                        </tr>
                        <tr>
                          <td>
                            17 Jun 12:00
                          </td>
                          <td>
                            NE 25kn
                          </td>
                          <td>
                            2.5m
                          </td>
                          <td>
                            NE 2.2m
                          </td>
                          <td>
                            1009
                          </td>
                          <td>
                            Moderating
                          </td>
                        </tr>
                        <tr>
                          <td>
                            17 Jun 18:00
                          </td>
                          <td>
                            NE 20kn
                          </td>
                          <td>
                            2.0m
                          </td>
                          <td>
                            NE 1.8m
                          </td>
                          <td>
                            1010
                          </td>
                          <td>
                            Easing
                          </td>
                        </tr>
                        <tr>
                          <td>
                            18 Jun 00:00
                          </td>
                          <td>
                            NE 15kn
                          </td>
                          <td>
                            1.5m
                          </td>
                          <td>
                            NE 1.2m
                          </td>
                          <td>
                            1012
                          </td>
                          <td>
                            Moderate
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['wx'] ?? 0) === 2 ? ' active' : ''}`} id="wx-2">
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          Routing Status
                        </h4>
                        <div className="value">
                          Active
                        </div>
                        <div className="sub">
                          Optimized route in use
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Route Savings
                        </h4>
                        <div className="value">
                          2.5 hrs
                        </div>
                        <div className="sub">
                          vs. Great Circle route
                        </div>
                      </div>
                      <div className="kpi-card purple">
                        <h4>
                          Next Update
                        </h4>
                        <div className="value">
                          17 Jun
                        </div>
                        <div className="sub">
                          12:00 UTC
                        </div>
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Advisory
                          </th>
                          <th>
                            Recommendation
                          </th>
                          <th>
                            Action Taken
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            WR Advisory #3
                          </td>
                          <td>
                            Alter to 055°T to avoid worst swell axis
                          </td>
                          <td>
                            Accepted — course altered
                          </td>
                        </tr>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            WR Advisory #2
                          </td>
                          <td>
                            Maintain current track
                          </td>
                          <td>
                            Noted — no change
                          </td>
                        </tr>
                        <tr>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            WR Advisory #1
                          </td>
                          <td>
                            Initial routing — southern route via 30°N
                          </td>
                          <td>
                            Accepted — route uploaded to ECDIS
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['wx'] ?? 0) === 3 ? ' active' : ''}`} id="wx-3">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Max Wind
                          </th>
                          <th>
                            Max Sea
                          </th>
                          <th>
                            Actions Taken
                          </th>
                          <th>
                            Duration
                          </th>
                          <th>
                            Damage
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            28 May
                          </td>
                          <td>
                            SW 40kn
                          </td>
                          <td>
                            4.5m
                          </td>
                          <td>
                            Reduced to 8kn, altered course, secured deck
                          </td>
                          <td>
                            18 hrs
                          </td>
                          <td>
                            1 container lashing parted (secured)
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10 Apr
                          </td>
                          <td>
                            NW 35kn
                          </td>
                          <td>
                            3.8m
                          </td>
                          <td>
                            Reduced to 10kn, heavy weather ballast
                          </td>
                          <td>
                            12 hrs
                          </td>
                          <td>
                            Nil
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Log Heavy Weather Event
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date / Start Time
                        </label>
                        <input type="datetime-local" />
                      </div>
                      <div className="form-group">
                        <label>
                          Date / End Time
                        </label>
                        <input type="datetime-local" />
                      </div>
                      <div className="form-group">
                        <label>
                          Max Wind (kn)
                        </label>
                        <input type="number" placeholder="e.g., 40" />
                      </div>
                      <div className="form-group">
                        <label>
                          Max Sea Height (m)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 4.5" />
                      </div>
                      <div className="form-group">
                        <label>
                          Actions Taken
                        </label>
                        <textarea placeholder="Speed reduction, course alteration, cargo securing..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Damage / Incidents
                        </label>
                        <textarea placeholder="Any damage or incidents during heavy weather..."></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Heavy Weather Log
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-watchsched' ? ' active' : ''}`} id="s-watchsched">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-clock" style={{ color: 'var(--brand)' }}></i>
                      Watch Schedule
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ws'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ws', 0)}>
                      Current Schedule
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ws'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ws', 1)}>
                      Watch Handover
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ws'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ws', 2)}>
                      Schedule Management
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ws'] ?? 0) === 0 ? ' active' : ''}`} id="ws-0">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <strong>
                        Current Watch:
                      </strong>
                      2/O — 1200-1600 Bridge Watch | Relieving: 3/O at 1600
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Watch
                          </th>
                          <th>
                            Officer
                          </th>
                          <th>
                            Rating
                          </th>
                          <th>
                            From
                          </th>
                          <th>
                            To
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Morning
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            AB Ramos
                          </td>
                          <td>
                            04:00
                          </td>
                          <td>
                            08:00
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Forenoon
                          </td>
                          <td>
                            3/O
                          </td>
                          <td>
                            AB Kim
                          </td>
                          <td>
                            08:00
                          </td>
                          <td>
                            12:00
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Afternoon
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            AB Singh
                          </td>
                          <td>
                            12:00
                          </td>
                          <td>
                            16:00
                          </td>
                          <td>
                            <span className="status status-info">
                              In Progress
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Dog Watch 1
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            AB Ramos
                          </td>
                          <td>
                            16:00
                          </td>
                          <td>
                            18:00
                          </td>
                          <td>
                            <span className="status status-purple">
                              Upcoming
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Dog Watch 2
                          </td>
                          <td>
                            3/O
                          </td>
                          <td>
                            AB Kim
                          </td>
                          <td>
                            18:00
                          </td>
                          <td>
                            20:00
                          </td>
                          <td>
                            <span className="status status-purple">
                              Upcoming
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            First
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            AB Singh
                          </td>
                          <td>
                            20:00
                          </td>
                          <td>
                            00:00
                          </td>
                          <td>
                            <span className="status status-purple">
                              Upcoming
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Middle
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            AB Ramos
                          </td>
                          <td>
                            00:00
                          </td>
                          <td>
                            04:00
                          </td>
                          <td>
                            <span className="status status-purple">
                              Upcoming
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ws'] ?? 0) === 1 ? ' active' : ''}`} id="ws-1">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Watch Handover Checklist
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Vessel position verified on ECDIS and chart
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Course, speed, and engine status confirmed
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Traffic situation assessed — all targets identified
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Weather conditions and forecast reviewed
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Navigation warnings (NAVTEX) checked
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Gyro error and compass comparison noted
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Standing / Night orders read and understood
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Any special instructions from Master noted
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        BNWAS status confirmed
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Lookout briefed and posted
                      </span>
                    </div>
                    <div className="form-grid" style={{ marginTop: '14px' }}>
                      <div className="form-group">
                        <label>
                          Relieving Officer
                        </label>
                        <input type="text" placeholder="e.g., 3/O" />
                      </div>
                      <div className="form-group">
                        <label>
                          Handover Time
                        </label>
                        <input type="time" />
                      </div>
                      <div className="form-group">
                        <label>
                          Remarks
                        </label>
                        <textarea placeholder="Any special notes for relieving officer..."></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-check-circle"></i>
                        Complete Handover
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ws'] ?? 0) === 2 ? ' active' : ''}`} id="ws-2">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Update Watch Schedule
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Effective Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Watch System
                        </label>
                        <select>
                          <option>
                            4-on / 8-off (3 watch)
                          </option>
                          <option>
                            6-on / 6-off (2 watch)
                          </option>
                          <option>
                            Port Watch
                          </option>
                          <option>
                            Standby — Arrival / Departure
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Reason for Change
                        </label>
                        <textarea placeholder="e.g., Port approach, reduced manning, drill schedule..."></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Update Schedule
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-bridgelog' ? ' active' : ''}`} id="s-bridgelog">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-book" style={{ color: 'var(--brand)' }}></i>
                      Bridge Log
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['bl'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('bl', 0)}>
                      Todays Entries
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['bl'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('bl', 1)}>
                      Record Entry
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['bl'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('bl', 2)}>
                      Log History
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['bl'] ?? 0) === 0 ? ' active' : ''}`} id="bl-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Time (UTC)
                          </th>
                          <th>
                            Event
                          </th>
                          <th>
                            Details
                          </th>
                          <th>
                            By
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            12:00
                          </td>
                          <td>
                            Weather observation
                          </td>
                          <td>
                            NE 18kn, sea 1.8m, vis 12nm, baro 1012
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            12:00
                          </td>
                          <td>
                            Noon position
                          </td>
                          <td>
                            33°15.2'N 127°42.1'E — DR vs GPS: 0.1nm
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            11:45
                          </td>
                          <td>
                            Watch takeover
                          </td>
                          <td>
                            2/O relieved 3/O, all systems normal
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10:30
                          </td>
                          <td>
                            Course alteration
                          </td>
                          <td>
                            Altered course from 065°T to 068°T — traffic avoidance
                          </td>
                          <td>
                            3/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            08:15
                          </td>
                          <td>
                            Compass error check
                          </td>
                          <td>
                            Gyro error +0.3° High by sun azimuth
                          </td>
                          <td>
                            3/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            08:00
                          </td>
                          <td>
                            Watch takeover
                          </td>
                          <td>
                            3/O relieved C/O, all in order
                          </td>
                          <td>
                            3/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            06:00
                          </td>
                          <td>
                            Weather observation
                          </td>
                          <td>
                            NE 12kn, sea 1.2m, vis 15nm, baro 1014
                          </td>
                          <td>
                            C/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            04:00
                          </td>
                          <td>
                            Watch takeover
                          </td>
                          <td>
                            C/O relieved 2/O, night orders complied
                          </td>
                          <td>
                            C/O
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['bl'] ?? 0) === 1 ? ' active' : ''}`} id="bl-1">
                    <h4 style={{ margin: '0 0 10px' }}>
                      New Bridge Log Entry
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date / Time (UTC)
                        </label>
                        <input type="datetime-local" />
                      </div>
                      <div className="form-group">
                        <label>
                          Event Type
                        </label>
                        <select>
                          <option>
                            Weather observation
                          </option>
                          <option>
                            Course alteration
                          </option>
                          <option>
                            Speed change
                          </option>
                          <option>
                            Watch takeover
                          </option>
                          <option>
                            Compass error check
                          </option>
                          <option>
                            Noon position
                          </option>
                          <option>
                            Traffic encounter
                          </option>
                          <option>
                            Navigation warning received
                          </option>
                          <option>
                            Equipment test
                          </option>
                          <option>
                            Master called / informed
                          </option>
                          <option>
                            Drill / Exercise
                          </option>
                          <option>
                            Port approach
                          </option>
                          <option>
                            Pilot boarding / disembarking
                          </option>
                          <option>
                            Anchoring
                          </option>
                          <option>
                            Berthing / Unberthing
                          </option>
                          <option>
                            Other
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Position (Lat/Long)
                        </label>
                        <input type="text" placeholder="e.g., 33°15.2'N 127°42.1'E" />
                      </div>
                      <div className="form-group">
                        <label>
                          Course (°T)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 068.5" />
                      </div>
                      <div className="form-group">
                        <label>
                          Speed (kn)
                        </label>
                        <input type="number" step="0.1" placeholder="e.g., 13.2" />
                      </div>
                      <div className="form-group">
                        <label>
                          Details
                        </label>
                        <textarea placeholder="Full description of the event..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Entered By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Entry
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['bl'] ?? 0) === 2 ? ' active' : ''}`} id="bl-2">
                    <div className="form-grid" style={{ marginBottom: '12px' }}>
                      <div className="form-group">
                        <label>
                          Date Range
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Event Type
                        </label>
                        <select>
                          <option>
                            All Events
                          </option>
                          <option>
                            Weather
                          </option>
                          <option>
                            Course/Speed
                          </option>
                          <option>
                            Watch
                          </option>
                          <option>
                            Navigation
                          </option>
                        </select>
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Time
                          </th>
                          <th>
                            Event
                          </th>
                          <th>
                            Details
                          </th>
                          <th>
                            By
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            18:30
                          </td>
                          <td>
                            Compass error
                          </td>
                          <td>
                            Gyro error +0.3° High by Polaris
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            15:00
                          </td>
                          <td>
                            CPA traffic
                          </td>
                          <td>
                            Container vessel CPA 1.2nm — no action required
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            12:00
                          </td>
                          <td>
                            Noon position
                          </td>
                          <td>
                            31°45.0'N 124°30.0'E
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            06:15
                          </td>
                          <td>
                            Departure
                          </td>
                          <td>
                            Shanghai pilot disembarked — sea passage commenced
                          </td>
                          <td>
                            C/O
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-nightorders' ? ' active' : ''}`} id="s-nightorders">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-moon" style={{ color: 'var(--purple)' }}></i>
                      Night Orders
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['no'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('no', 0)}>
                      Current Night Orders
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['no'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('no', 1)}>
                      Issue Night Orders
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['no'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('no', 2)}>
                      History
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['no'] ?? 0) === 0 ? ' active' : ''}`} id="no-0">
                    <div className="alert-box alert-purple">
                      <i className="fa-solid fa-moon"></i>
                      <strong>
                        Night Orders:
                      </strong>
                      Issued by Master — 14 Jun 2024, 20:00 UTC. Valid until sunrise.
                    </div>
                    <div style={{ padding: '8px 0' }}>
                      <h4 style={{ margin: '0 0 10px' }}>
                        Standing Orders
                      </h4>
                      <div className="checklist-item">
                        <input type="checkbox" />
                        <span>
                          Call Master if visibility drops below 3 nm
                        </span>
                      </div>
                      <div className="checklist-item">
                        <input type="checkbox" />
                        <span>
                          Call Master if wind exceeds BF 7
                        </span>
                      </div>
                      <div className="checklist-item">
                        <input type="checkbox" />
                        <span>
                          Call Master if CPA less than 2 nm with any vessel
                        </span>
                      </div>
                      <div className="checklist-item">
                        <input type="checkbox" />
                        <span>
                          Call Master if course alteration greater than 10° required
                        </span>
                      </div>
                      <div className="checklist-item">
                        <input type="checkbox" />
                        <span>
                          Call Master if any doubt about safety of navigation
                        </span>
                      </div>
                    </div>
                    <div style={{ padding: '8px 0' }}>
                      <h4 style={{ margin: '0 0 10px' }}>
                        Specific Night Orders for Tonight
                      </h4>
                      <div className="checklist-item">
                        <input type="checkbox" />
                        <span>
                          Monitor Korean Strait TSS carefully — heavy traffic expected
                        </span>
                      </div>
                      <div className="checklist-item">
                        <input type="checkbox" />
                        <span>
                          Expect increased swell from NE from midnight — monitor vessel motion
                        </span>
                      </div>
                      <div className="checklist-item">
                        <input type="checkbox" />
                        <span>
                          Fishing vessel concentration expected around 34°N 128°E — extra lookout
                        </span>
                      </div>
                      <div className="checklist-item">
                        <input type="checkbox" />
                        <span>
                          Next waypoint (WPT 05) — call Master 30 min before arrival
                        </span>
                      </div>
                    </div>
                    <div className="form-grid" style={{ marginTop: '14px' }}>
                      <div className="form-group">
                        <label>
                          Watch Officer Acknowledgement
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                      <div className="form-group">
                        <label>
                          Acknowledged At
                        </label>
                        <input type="time" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-check"></i>
                        Acknowledge Night Orders
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['no'] ?? 0) === 1 ? ' active' : ''}`} id="no-1">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Draft Night Orders (Master Only)
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Expected Weather
                        </label>
                        <textarea placeholder="Wind, sea state, visibility forecast..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Navigation Concerns
                        </label>
                        <textarea placeholder="Traffic, shoals, TSS, waypoints..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Special Instructions
                        </label>
                        <textarea placeholder="Any specific orders for tonight's watch officers..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Call Master Conditions (additional)
                        </label>
                        <textarea placeholder="Any additional conditions beyond standing orders..."></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Issue Night Orders
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['no'] ?? 0) === 2 ? ' active' : ''}`} id="no-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Key Points
                          </th>
                          <th>
                            Acknowledged By
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            Korean Strait TSS, NE swell, fishing vessels, WPT 05 call
                          </td>
                          <td>
                            2/O, 3/O, C/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            Open sea — routine passage, monitor weather
                          </td>
                          <td>
                            2/O, 3/O, C/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            Shanghai departure — traffic separation, pilot drop
                          </td>
                          <td>
                            2/O, 3/O, C/O
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-medlocker' ? ' active' : ''}`} id="s-medlocker">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-kit-medical" style={{ color: 'var(--rd)' }}></i>
                      Medical Locker
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ml'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ml', 0)}>
                      Inventory
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ml'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ml', 1)}>
                      Controlled Drugs
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ml'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ml', 2)}>
                      Expiry Tracker
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ml'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ml', 3)}>
                      Order / Requisition
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ml'] ?? 0) === 0 ? ' active' : ''}`} id="ml-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Category
                          </th>
                          <th>
                            Item
                          </th>
                          <th>
                            Qty
                          </th>
                          <th>
                            Min Stock
                          </th>
                          <th>
                            Expiry
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            First Aid
                          </td>
                          <td>
                            Bandages (assorted)
                          </td>
                          <td>
                            50
                          </td>
                          <td>
                            20
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            First Aid
                          </td>
                          <td>
                            Adhesive dressings
                          </td>
                          <td>
                            100
                          </td>
                          <td>
                            40
                          </td>
                          <td>
                            Dec 2025
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            First Aid
                          </td>
                          <td>
                            Burn dressings
                          </td>
                          <td>
                            15
                          </td>
                          <td>
                            10
                          </td>
                          <td>
                            Mar 2025
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Medications
                          </td>
                          <td>
                            Paracetamol 500mg
                          </td>
                          <td>
                            200
                          </td>
                          <td>
                            100
                          </td>
                          <td>
                            Sep 2025
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Medications
                          </td>
                          <td>
                            Ibuprofen 400mg
                          </td>
                          <td>
                            100
                          </td>
                          <td>
                            50
                          </td>
                          <td>
                            Jul 2025
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Medications
                          </td>
                          <td>
                            Amoxicillin 500mg
                          </td>
                          <td>
                            60
                          </td>
                          <td>
                            30
                          </td>
                          <td>
                            Aug 2025
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Medications
                          </td>
                          <td>
                            Seasickness tablets
                          </td>
                          <td>
                            150
                          </td>
                          <td>
                            50
                          </td>
                          <td>
                            Dec 2025
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Equipment
                          </td>
                          <td>
                            Disposable gloves (pairs)
                          </td>
                          <td>
                            80
                          </td>
                          <td>
                            40
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Equipment
                          </td>
                          <td>
                            Splints
                          </td>
                          <td>
                            6
                          </td>
                          <td>
                            4
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Equipment
                          </td>
                          <td>
                            Cervical collars
                          </td>
                          <td>
                            3
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ml'] ?? 0) === 1 ? ' active' : ''}`} id="ml-1">
                    <div className="alert-box alert-danger">
                      <i className="fa-solid fa-lock"></i>
                      <strong>
                        Controlled Drugs Register:
                      </strong>
                      Access restricted to Master and 2/O. All administrations must be recorded with witness signature.
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Drug
                          </th>
                          <th>
                            Category
                          </th>
                          <th>
                            Qty
                          </th>
                          <th>
                            Expiry
                          </th>
                          <th>
                            Last Verified
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Morphine 10mg/ml
                          </td>
                          <td>
                            Schedule II
                          </td>
                          <td>
                            5 ampoules
                          </td>
                          <td>
                            Jun 2025
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Verified
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Diazepam 10mg
                          </td>
                          <td>
                            Schedule IV
                          </td>
                          <td>
                            10 tablets
                          </td>
                          <td>
                            Sep 2025
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Verified
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Codeine 30mg
                          </td>
                          <td>
                            Schedule II
                          </td>
                          <td>
                            20 tablets
                          </td>
                          <td>
                            Mar 2025
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Verified
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Record Administration
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Drug
                        </label>
                        <select>
                          <option>
                            Morphine 10mg/ml
                          </option>
                          <option>
                            Diazepam 10mg
                          </option>
                          <option>
                            Codeine 30mg
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Quantity Used
                        </label>
                        <input type="number" placeholder="e.g., 1" />
                      </div>
                      <div className="form-group">
                        <label>
                          Patient Name
                        </label>
                        <input type="text" placeholder="Crew member name" />
                      </div>
                      <div className="form-group">
                        <label>
                          Reason
                        </label>
                        <textarea placeholder="Medical reason for administration..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Administered By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                      <div className="form-group">
                        <label>
                          Witness
                        </label>
                        <input type="text" placeholder="Witness name (required)" />
                      </div>
                      <div className="form-group">
                        <label>
                          Date / Time
                        </label>
                        <input type="datetime-local" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-danger">
                        <i className="fa-solid fa-syringe"></i>
                        Record Administration
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ml'] ?? 0) === 2 ? ' active' : ''}`} id="ml-2">
                    <div className="alert-box alert-warning">
                      <i className="fa-solid fa-clock"></i>
                      <strong>
                        Expiry Alert:
                      </strong>
                      0 items expiring within 30 days. Next expiry: Burn dressings — Mar 2025.
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Item
                          </th>
                          <th>
                            Expiry
                          </th>
                          <th>
                            Qty
                          </th>
                          <th>
                            Days Remaining
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Burn dressings
                          </td>
                          <td>
                            Mar 2025
                          </td>
                          <td>
                            15
                          </td>
                          <td>
                            270
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Morphine 10mg/ml
                          </td>
                          <td>
                            Jun 2025
                          </td>
                          <td>
                            5
                          </td>
                          <td>
                            365
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Ibuprofen 400mg
                          </td>
                          <td>
                            Jul 2025
                          </td>
                          <td>
                            100
                          </td>
                          <td>
                            395
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Amoxicillin 500mg
                          </td>
                          <td>
                            Aug 2025
                          </td>
                          <td>
                            60
                          </td>
                          <td>
                            425
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ml'] ?? 0) === 3 ? ' active' : ''}`} id="ml-3">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Submit Medical Stores Requisition
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Item Required
                        </label>
                        <input type="text" placeholder="e.g., Paracetamol 500mg" />
                      </div>
                      <div className="form-group">
                        <label>
                          Quantity
                        </label>
                        <input type="number" placeholder="e.g., 100" />
                      </div>
                      <div className="form-group">
                        <label>
                          Priority
                        </label>
                        <select>
                          <option>
                            Routine
                          </option>
                          <option>
                            Urgent — Next Port
                          </option>
                          <option>
                            Emergency — Immediate
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Reason
                        </label>
                        <select>
                          <option>
                            Stock replenishment
                          </option>
                          <option>
                            Expired — replacement
                          </option>
                          <option>
                            Additional requirement
                          </option>
                          <option>
                            Damaged — replacement
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Preferred Port of Delivery
                        </label>
                        <input type="text" placeholder="e.g., Busan" />
                      </div>
                      <div className="form-group">
                        <label>
                          Remarks
                        </label>
                        <textarea placeholder="Additional notes..."></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Requisition
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-medlog' ? ' active' : ''}`} id="s-medlog">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-notes-medical" style={{ color: 'var(--rd)' }}></i>
                      Medical Log
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['md'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('md', 0)}>
                      Active Cases
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['md'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('md', 1)}>
                      Record Consultation
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['md'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('md', 2)}>
                      Telemedicine
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['md'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('md', 3)}>
                      Case History
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['md'] ?? 0) === 0 ? ' active' : ''}`} id="md-0">
                    <table>
                      <thead>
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
                            Diagnosis
                          </th>
                          <th>
                            Treatment
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            AB Santos
                          </td>
                          <td>
                            Lower back pain
                          </td>
                          <td>
                            Muscle strain
                          </td>
                          <td>
                            Ibuprofen, rest, light duties
                          </td>
                          <td>
                            <span className="status status-warning">
                              Active
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-pen"></i>
                              Update
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10 Jun
                          </td>
                          <td>
                            OS Chen
                          </td>
                          <td>
                            Minor laceration — right hand
                          </td>
                          <td>
                            Superficial wound
                          </td>
                          <td>
                            Cleaned, dressed, tetanus check
                          </td>
                          <td>
                            <span className="status status-good">
                              Resolved
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['md'] ?? 0) === 1 ? ' active' : ''}`} id="md-1">
                    <h4 style={{ margin: '0 0 10px' }}>
                      New Medical Consultation
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date / Time
                        </label>
                        <input type="datetime-local" />
                      </div>
                      <div className="form-group">
                        <label>
                          Patient Name
                        </label>
                        <input type="text" placeholder="Crew member name" />
                      </div>
                      <div className="form-group">
                        <label>
                          Rank / Position
                        </label>
                        <select>
                          <option>
                            Master
                          </option>
                          <option>
                            C/O
                          </option>
                          <option>
                            2/O
                          </option>
                          <option>
                            3/O
                          </option>
                          <option>
                            C/E
                          </option>
                          <option>
                            2/E
                          </option>
                          <option>
                            3/E
                          </option>
                          <option>
                            4/E
                          </option>
                          <option>
                            ETO
                          </option>
                          <option>
                            Bosun
                          </option>
                          <option>
                            AB
                          </option>
                          <option>
                            OS
                          </option>
                          <option>
                            Fitter
                          </option>
                          <option>
                            Oiler
                          </option>
                          <option>
                            Wiper
                          </option>
                          <option>
                            Cook
                          </option>
                          <option>
                            Steward
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Chief Complaint
                        </label>
                        <textarea placeholder="Patient's main complaint in their own words..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Vital Signs
                        </label>
                        <input type="text" placeholder="BP, Pulse, Temp, SpO2" />
                      </div>
                      <div className="form-group">
                        <label>
                          Assessment / Diagnosis
                        </label>
                        <textarea placeholder="Clinical assessment..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Treatment Given
                        </label>
                        <textarea placeholder="Medications, procedures, advice given..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Fitness for Duty
                        </label>
                        <select>
                          <option>
                            Fit for full duties
                          </option>
                          <option>
                            Fit — light duties only
                          </option>
                          <option>
                            Unfit — rest required
                          </option>
                          <option>
                            Requires evacuation — telemedical advice
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Follow-up Required
                        </label>
                        <select>
                          <option>
                            No follow-up needed
                          </option>
                          <option>
                            Review in 24 hours
                          </option>
                          <option>
                            Review in 48 hours
                          </option>
                          <option>
                            Daily review until resolved
                          </option>
                          <option>
                            Next port — shore medical
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Attended By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Consultation
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['md'] ?? 0) === 2 ? ' active' : ''}`} id="md-2">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-phone"></i>
                      <strong>
                        Telemedicine:
                      </strong>
                      TMAS (Telemedical Maritime Assistance Service) available 24/7 via Inmarsat or satellite phone.
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Patient Name
                        </label>
                        <input type="text" placeholder="Crew member name" />
                      </div>
                      <div className="form-group">
                        <label>
                          TMAS Center
                        </label>
                        <select>
                          <option>
                            CIRM — Rome
                          </option>
                          <option>
                            CCMM — Toulouse
                          </option>
                          <option>
                            JP TMAS — Tokyo
                          </option>
                          <option>
                            Other
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Contact Method
                        </label>
                        <select>
                          <option>
                            Inmarsat-C
                          </option>
                          <option>
                            Satellite Phone
                          </option>
                          <option>
                            Email
                          </option>
                          <option>
                            VHF — Coast Station Relay
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Date / Time of Call
                        </label>
                        <input type="datetime-local" />
                      </div>
                      <div className="form-group">
                        <label>
                          Summary of Advice
                        </label>
                        <textarea placeholder="Medical advice received from TMAS..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Action Taken
                        </label>
                        <textarea placeholder="Actions taken based on TMAS advice..."></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save TMAS Record
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['md'] ?? 0) === 3 ? ' active' : ''}`} id="md-3">
                    <table>
                      <thead>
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
                            Outcome
                          </th>
                          <th>
                            Duration
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            AB Santos
                          </td>
                          <td>
                            Lower back pain
                          </td>
                          <td>
                            Under treatment — light duties
                          </td>
                          <td>
                            Ongoing
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10 Jun
                          </td>
                          <td>
                            OS Chen
                          </td>
                          <td>
                            Laceration — right hand
                          </td>
                          <td>
                            Healed, returned to full duties
                          </td>
                          <td>
                            3 days
                          </td>
                        </tr>
                        <tr>
                          <td>
                            25 May
                          </td>
                          <td>
                            AB Ramos
                          </td>
                          <td>
                            Headache / fever
                          </td>
                          <td>
                            Resolved — viral URTI
                          </td>
                          <td>
                            2 days
                          </td>
                        </tr>
                        <tr>
                          <td>
                            15 May
                          </td>
                          <td>
                            Cook Ali
                          </td>
                          <td>
                            Burns — left forearm
                          </td>
                          <td>
                            Healed, shore medical at Singapore
                          </td>
                          <td>
                            5 days
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-medequip' ? ' active' : ''}`} id="s-medequip">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-stethoscope" style={{ color: 'var(--rd)' }}></i>
                      Medical Equipment
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['me'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('me', 0)}>
                      Equipment List
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['me'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('me', 1)}>
                      Calibration Log
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['me'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('me', 2)}>
                      Maintenance
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['me'] ?? 0) === 0 ? ' active' : ''}`} id="me-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Equipment
                          </th>
                          <th>
                            Location
                          </th>
                          <th>
                            Last Tested
                          </th>
                          <th>
                            Next Due
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            AED (Defibrillator)
                          </td>
                          <td>
                            Bridge deck hospital
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            14 Jul
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Pulse Oximeter
                          </td>
                          <td>
                            Hospital
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Blood Pressure Monitor
                          </td>
                          <td>
                            Hospital
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Thermometer (digital)
                          </td>
                          <td>
                            Hospital
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Oxygen Cylinder #1
                          </td>
                          <td>
                            Hospital
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              Full (200 bar)
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Oxygen Cylinder #2
                          </td>
                          <td>
                            Hospital
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              Full (195 bar)
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Stretcher (Neil Robertson)
                          </td>
                          <td>
                            Bosun store
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              Serviceable
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Stretcher (folding)
                          </td>
                          <td>
                            Hospital
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              Serviceable
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Resuscitation Kit
                          </td>
                          <td>
                            Hospital
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['me'] ?? 0) === 1 ? ' active' : ''}`} id="me-1">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Equipment
                          </th>
                          <th>
                            Calibration Date
                          </th>
                          <th>
                            Next Due
                          </th>
                          <th>
                            By
                          </th>
                          <th>
                            Result
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Blood Pressure Monitor
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            14 Sep
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            <span className="status status-good">
                              Pass
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Thermometer
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            14 Sep
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            <span className="status status-good">
                              Pass
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Record Calibration
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Equipment
                        </label>
                        <select>
                          <option>
                            Blood Pressure Monitor
                          </option>
                          <option>
                            Thermometer
                          </option>
                          <option>
                            Pulse Oximeter
                          </option>
                          <option>
                            Oxygen Regulator
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Result
                        </label>
                        <select>
                          <option>
                            Pass — within limits
                          </option>
                          <option>
                            Adjusted — now within limits
                          </option>
                          <option>
                            Fail — needs replacement
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Calibrated By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Calibration
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['me'] ?? 0) === 2 ? ' active' : ''}`} id="me-2">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Record Equipment Maintenance
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Equipment
                        </label>
                        <select>
                          <option>
                            AED
                          </option>
                          <option>
                            Oxygen Cylinder #1
                          </option>
                          <option>
                            Oxygen Cylinder #2
                          </option>
                          <option>
                            Stretcher (Neil Robertson)
                          </option>
                          <option>
                            Resuscitation Kit
                          </option>
                          <option>
                            Other
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Work Done
                        </label>
                        <textarea placeholder="Describe maintenance performed..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Parts Replaced
                        </label>
                        <input type="text" placeholder="e.g., AED pads, battery" />
                      </div>
                      <div className="form-group">
                        <label>
                          Next Due
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Maintained By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Maintenance
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-lsa' ? ' active' : ''}`} id="s-lsa">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-life-ring" style={{ color: 'var(--am)' }}></i>
                      LSA Equipment
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ls'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ls', 0)}>
                      Equipment Overview
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ls'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ls', 1)}>
                      Lifeboat Checks
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ls'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ls', 2)}>
                      Life Raft Checks
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ls'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ls', 3)}>
                      Inspection Log
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ls'] ?? 0) === 0 ? ' active' : ''}`} id="ls-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Equipment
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
                            Service Due
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Lifeboat #1 (Port)
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            Boat deck P/S
                          </td>
                          <td>
                            30 persons
                          </td>
                          <td>
                            Sep 2024
                          </td>
                          <td>
                            <span className="status status-good">
                              Serviceable
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Lifeboat #2 (Stbd)
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            Boat deck P/S
                          </td>
                          <td>
                            30 persons
                          </td>
                          <td>
                            Sep 2024
                          </td>
                          <td>
                            <span className="status status-good">
                              Serviceable
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Rescue Boat
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            Boat deck Stbd
                          </td>
                          <td>
                            6 persons
                          </td>
                          <td>
                            Sep 2024
                          </td>
                          <td>
                            <span className="status status-good">
                              Serviceable
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Inflatable Life Raft
                          </td>
                          <td>
                            4
                          </td>
                          <td>
                            Boat deck
                          </td>
                          <td>
                            25 persons each
                          </td>
                          <td>
                            Mar 2025
                          </td>
                          <td>
                            <span className="status status-good">
                              Serviceable
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Lifebuoys
                          </td>
                          <td>
                            14
                          </td>
                          <td>
                            Various
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            <span className="status status-good">
                              All in place
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Lifejackets
                          </td>
                          <td>
                            30
                          </td>
                          <td>
                            Cabins + stores
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Immersion Suits
                          </td>
                          <td>
                            25
                          </td>
                          <td>
                            Cabins
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Line Throwing Apparatus
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            Bridge wings
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            <span className="status status-good">
                              Serviceable
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ls'] ?? 0) === 1 ? ' active' : ''}`} id="ls-1">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Lifeboat Weekly Checks
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Visual inspection — hull, davit, falls
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Engine start and run (minimum 3 min)
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Fuel level check
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Battery condition and charge
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Provisions and water check
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Flares, signals — expiry and condition
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Painter and release gear
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Navigation lights tested
                      </span>
                    </div>
                    <div className="form-grid" style={{ marginTop: '14px' }}>
                      <div className="form-group">
                        <label>
                          Lifeboat
                        </label>
                        <select>
                          <option>
                            Lifeboat #1 (Port)
                          </option>
                          <option>
                            Lifeboat #2 (Stbd)
                          </option>
                          <option>
                            Rescue Boat
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Engine Run Time (min)
                        </label>
                        <input type="number" placeholder="e.g., 5" />
                      </div>
                      <div className="form-group">
                        <label>
                          Defects Found
                        </label>
                        <textarea placeholder="Any defects noted..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Checked By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Lifeboat Check
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ls'] ?? 0) === 2 ? ' active' : ''}`} id="ls-2">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Life Raft Inspection
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Cradle and securing straps — condition
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Hydrostatic release unit — condition and expiry
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Painter attached and secured
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Service sticker — date valid
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Container — no damage, drain holes clear
                      </span>
                    </div>
                    <div className="form-grid" style={{ marginTop: '14px' }}>
                      <div className="form-group">
                        <label>
                          Raft Number
                        </label>
                        <select>
                          <option>
                            Raft #1 (P Fwd)
                          </option>
                          <option>
                            Raft #2 (P Aft)
                          </option>
                          <option>
                            Raft #3 (S Fwd)
                          </option>
                          <option>
                            Raft #4 (S Aft)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          HRU Expiry
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Remarks
                        </label>
                        <textarea placeholder="Any findings..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Checked By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Raft Inspection
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ls'] ?? 0) === 3 ? ' active' : ''}`} id="ls-3">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Equipment
                          </th>
                          <th>
                            Inspection Type
                          </th>
                          <th>
                            Findings
                          </th>
                          <th>
                            By
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            Lifeboat #1
                          </td>
                          <td>
                            Weekly
                          </td>
                          <td>
                            Engine run 5 min — satisfactory
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            Lifeboat #2
                          </td>
                          <td>
                            Weekly
                          </td>
                          <td>
                            Engine run 5 min — satisfactory
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            Rescue Boat
                          </td>
                          <td>
                            Weekly
                          </td>
                          <td>
                            Engine run 3 min — OK
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            7 Jun
                          </td>
                          <td>
                            Lifeboat #1
                          </td>
                          <td>
                            Weekly
                          </td>
                          <td>
                            All satisfactory
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            7 Jun
                          </td>
                          <td>
                            Lifeboat #2
                          </td>
                          <td>
                            Weekly
                          </td>
                          <td>
                            All satisfactory
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-ffa' ? ' active' : ''}`} id="s-ffa">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-fire-extinguisher" style={{ color: 'var(--rd)' }}></i>
                      Fire Fighting Appliances (FFA)
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ff'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ff', 0)}>
                      Equipment Inventory
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ff'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ff', 1)}>
                      Fire Extinguishers
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ff'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ff', 2)}>
                      Fixed Systems
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ff'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ff', 3)}>
                      Inspection Log
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ff'] ?? 0) === 0 ? ' active' : ''}`} id="ff-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            System / Equipment
                          </th>
                          <th>
                            Location
                          </th>
                          <th>
                            Qty
                          </th>
                          <th>
                            Last Inspected
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            CO2 Fixed System
                          </td>
                          <td>
                            Engine Room
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            Mar 2024
                          </td>
                          <td>
                            <span className="status status-good">
                              Certified
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Fire Main / Hydrants
                          </td>
                          <td>
                            All decks
                          </td>
                          <td>
                            24
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Operational
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Fire Hoses
                          </td>
                          <td>
                            All decks
                          </td>
                          <td>
                            24
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Serviceable
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Portable Extinguishers (CO2)
                          </td>
                          <td>
                            Various
                          </td>
                          <td>
                            18
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Charged
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Portable Extinguishers (Foam)
                          </td>
                          <td>
                            Various
                          </td>
                          <td>
                            12
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Charged
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Portable Extinguishers (DCP)
                          </td>
                          <td>
                            Various
                          </td>
                          <td>
                            8
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Charged
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Fire Blankets
                          </td>
                          <td>
                            Galley, E/R
                          </td>
                          <td>
                            4
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              In Place
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Fireman's Outfit
                          </td>
                          <td>
                            Fire station
                          </td>
                          <td>
                            4 sets
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            EEBD
                          </td>
                          <td>
                            Cabins, E/R
                          </td>
                          <td>
                            16
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Serviceable
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Fire Detectors
                          </td>
                          <td>
                            All spaces
                          </td>
                          <td>
                            All spaces
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Functional
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ff'] ?? 0) === 1 ? ' active' : ''}`} id="ff-1">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Fire Extinguisher Monthly Check
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Location
                        </label>
                        <input type="text" placeholder="e.g., Bridge, A-Deck Corridor" />
                      </div>
                      <div className="form-group">
                        <label>
                          Type
                        </label>
                        <select>
                          <option>
                            CO2
                          </option>
                          <option>
                            Foam
                          </option>
                          <option>
                            DCP (Dry Chemical Powder)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Extinguisher ID
                        </label>
                        <input type="text" placeholder="e.g., CO2-B-01" />
                      </div>
                      <div className="form-group">
                        <label>
                          Weight / Pressure
                        </label>
                        <input type="text" placeholder="e.g., 6.2 kg / Green zone" />
                      </div>
                      <div className="form-group">
                        <label>
                          Condition
                        </label>
                        <select>
                          <option>
                            Good — no defects
                          </option>
                          <option>
                            Fair — minor cosmetic
                          </option>
                          <option>
                            Needs attention — pin/seal issue
                          </option>
                          <option>
                            Condemned — requires replacement
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Checked By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Check
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ff'] ?? 0) === 2 ? ' active' : ''}`} id="ff-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            System
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Coverage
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
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            CO2 Fixed (E/R)
                          </td>
                          <td>
                            Total flooding
                          </td>
                          <td>
                            Engine Room
                          </td>
                          <td>
                            Mar 2024
                          </td>
                          <td>
                            Mar 2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Certified
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Foam System
                          </td>
                          <td>
                            Deck foam
                          </td>
                          <td>
                            Cargo deck
                          </td>
                          <td>
                            Mar 2024
                          </td>
                          <td>
                            Mar 2025
                          </td>
                          <td>
                            <span className="status status-good">
                              Certified
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Sprinkler System
                          </td>
                          <td>
                            Wet pipe
                          </td>
                          <td>
                            Accommodation
                          </td>
                          <td>
                            Mar 2024
                          </td>
                          <td>
                            Mar 2025
                          </td>
                          <td>
                            <span className="status status-good">
                              Certified
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Emergency Fire Pump
                          </td>
                          <td>
                            Diesel driven
                          </td>
                          <td>
                            Ship-wide
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            14 Jul
                          </td>
                          <td>
                            <span className="status status-good">
                              Tested
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ff'] ?? 0) === 3 ? ' active' : ''}`} id="ff-3">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Equipment
                          </th>
                          <th>
                            Inspection
                          </th>
                          <th>
                            Result
                          </th>
                          <th>
                            By
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            Fire hydrants (all)
                          </td>
                          <td>
                            Monthly
                          </td>
                          <td>
                            All operational, caps free
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            Fireman's outfit
                          </td>
                          <td>
                            Monthly
                          </td>
                          <td>
                            Complete, BA cylinders full
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            EEBD (all)
                          </td>
                          <td>
                            Monthly
                          </td>
                          <td>
                            Seals intact, in date
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            Emergency fire pump
                          </td>
                          <td>
                            Weekly test
                          </td>
                          <td>
                            Started, run 5 min, pressure OK
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Record FFA Inspection
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Equipment
                        </label>
                        <input type="text" placeholder="e.g., Fire hydrants — C deck" />
                      </div>
                      <div className="form-group">
                        <label>
                          Inspection Type
                        </label>
                        <select>
                          <option>
                            Weekly
                          </option>
                          <option>
                            Monthly
                          </option>
                          <option>
                            Quarterly
                          </option>
                          <option>
                            Annual
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Result
                        </label>
                        <select>
                          <option>
                            Satisfactory
                          </option>
                          <option>
                            Minor defect noted
                          </option>
                          <option>
                            Major defect — action required
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Details
                        </label>
                        <textarea placeholder="Inspection findings..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Inspector
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Inspection
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-drills' ? ' active' : ''}`} id="s-drills">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-person-running" style={{ color: 'var(--am)' }}></i>
                      Safety Drills
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['dr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('dr', 0)}>
                      Drill Schedule
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['dr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('dr', 1)}>
                      Record Drill
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['dr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('dr', 2)}>
                      Drill History
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['dr'] ?? 0) === 0 ? ' active' : ''}`} id="dr-0">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <strong>
                        SOLAS Requirements:
                      </strong>
                      Abandon ship & fire drill — monthly. Man overboard — every 3 months. Enclosed space rescue — quarterly.
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Drill Type
                          </th>
                          <th>
                            Frequency
                          </th>
                          <th>
                            Last Conducted
                          </th>
                          <th>
                            Next Due
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Abandon Ship
                          </td>
                          <td>
                            Monthly
                          </td>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            5 Jul
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Fire Drill
                          </td>
                          <td>
                            Monthly
                          </td>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            5 Jul
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Man Overboard
                          </td>
                          <td>
                            3 Monthly
                          </td>
                          <td>
                            10 May
                          </td>
                          <td>
                            10 Aug
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Enclosed Space Rescue
                          </td>
                          <td>
                            Quarterly
                          </td>
                          <td>
                            15 Apr
                          </td>
                          <td>
                            15 Jul
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Oil Spill Response
                          </td>
                          <td>
                            Monthly
                          </td>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            5 Jul
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Steering Gear Failure
                          </td>
                          <td>
                            3 Monthly
                          </td>
                          <td>
                            15 Apr
                          </td>
                          <td>
                            15 Jul
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Security (ISPS)
                          </td>
                          <td>
                            Quarterly
                          </td>
                          <td>
                            20 Mar
                          </td>
                          <td>
                            20 Jun
                          </td>
                          <td>
                            <span className="status status-warning">
                              Due Soon
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['dr'] ?? 0) === 1 ? ' active' : ''}`} id="dr-1">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Record Drill Conducted
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Drill Type
                        </label>
                        <select>
                          <option>
                            Abandon Ship
                          </option>
                          <option>
                            Fire Drill
                          </option>
                          <option>
                            Man Overboard
                          </option>
                          <option>
                            Enclosed Space Rescue
                          </option>
                          <option>
                            Oil Spill Response
                          </option>
                          <option>
                            Steering Gear Failure
                          </option>
                          <option>
                            Security (ISPS)
                          </option>
                          <option>
                            Cargo Emergency
                          </option>
                          <option>
                            Medical Emergency
                          </option>
                          <option>
                            Blackout Recovery
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Time Started
                        </label>
                        <input type="time" />
                      </div>
                      <div className="form-group">
                        <label>
                          Duration (min)
                        </label>
                        <input type="number" placeholder="e.g., 45" />
                      </div>
                      <div className="form-group">
                        <label>
                          Participants
                        </label>
                        <input type="number" placeholder="e.g., 22 of 24 crew" />
                      </div>
                      <div className="form-group">
                        <label>
                          Scenario
                        </label>
                        <textarea placeholder="Brief description of drill scenario..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Observations
                        </label>
                        <textarea placeholder="Performance, timing, areas for improvement..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Deficiencies Found
                        </label>
                        <textarea placeholder="Any equipment or procedural issues..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Corrective Actions
                        </label>
                        <textarea placeholder="Actions to address deficiencies..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Conducted By
                        </label>
                        <input type="text" value="Master" readOnly />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Drill Record
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['dr'] ?? 0) === 2 ? ' active' : ''}`} id="dr-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Drill
                          </th>
                          <th>
                            Participants
                          </th>
                          <th>
                            Duration
                          </th>
                          <th>
                            Rating
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            Abandon Ship + Fire
                          </td>
                          <td>
                            22/24
                          </td>
                          <td>
                            45 min
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10 May
                          </td>
                          <td>
                            Man Overboard
                          </td>
                          <td>
                            20/24
                          </td>
                          <td>
                            30 min
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            5 May
                          </td>
                          <td>
                            Abandon Ship + Fire
                          </td>
                          <td>
                            24/24
                          </td>
                          <td>
                            50 min
                          </td>
                          <td>
                            <span className="status status-good">
                              Excellent
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            15 Apr
                          </td>
                          <td>
                            Enclosed Space Rescue
                          </td>
                          <td>
                            18/24
                          </td>
                          <td>
                            35 min
                          </td>
                          <td>
                            <span className="status status-info">
                              Satisfactory
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            5 Apr
                          </td>
                          <td>
                            Abandon Ship + Fire
                          </td>
                          <td>
                            23/24
                          </td>
                          <td>
                            40 min
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-resthours' ? ' active' : ''}`} id="s-resthours">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-bed" style={{ color: 'var(--purple)' }}></i>
                      Hours of Rest
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('hr', 0)}>
                      My Rest Hours
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('hr', 1)}>
                      Record Rest
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('hr', 2)}>
                      Compliance Report
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 0 ? ' active' : ''}`} id="hr-0">
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          24-Hour Rest
                        </h4>
                        <div className="value">
                          10.5 hrs
                        </div>
                        <div className="sub">
                          Min required: 10 hrs
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          7-Day Average
                        </h4>
                        <div className="value">
                          77 hrs
                        </div>
                        <div className="sub">
                          Min required: 77 hrs
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Compliance
                        </h4>
                        <div className="value">
                          100%
                        </div>
                        <div className="sub">
                          Last 30 days
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Consecutive Days
                        </h4>
                        <div className="value">
                          45
                        </div>
                        <div className="sub">
                          Without non-compliance
                        </div>
                      </div>
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      Today's Rest/Work Record
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Period
                          </th>
                          <th>
                            From
                          </th>
                          <th>
                            To
                          </th>
                          <th>
                            Hours
                          </th>
                          <th>
                            Type
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            1
                          </td>
                          <td>
                            00:00
                          </td>
                          <td>
                            04:00
                          </td>
                          <td>
                            4.0
                          </td>
                          <td>
                            <span className="status status-good">
                              Rest
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            2
                          </td>
                          <td>
                            04:00
                          </td>
                          <td>
                            08:00
                          </td>
                          <td>
                            4.0
                          </td>
                          <td>
                            <span className="status status-info">
                              Work (Watch)
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            3
                          </td>
                          <td>
                            08:00
                          </td>
                          <td>
                            11:30
                          </td>
                          <td>
                            3.5
                          </td>
                          <td>
                            <span className="status status-good">
                              Rest
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            4
                          </td>
                          <td>
                            11:30
                          </td>
                          <td>
                            12:00
                          </td>
                          <td>
                            0.5
                          </td>
                          <td>
                            <span className="status status-info">
                              Work (Prep)
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            5
                          </td>
                          <td>
                            12:00
                          </td>
                          <td>
                            16:00
                          </td>
                          <td>
                            4.0
                          </td>
                          <td>
                            <span className="status status-info">
                              Work (Watch)
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            6
                          </td>
                          <td>
                            16:00
                          </td>
                          <td>
                            19:30
                          </td>
                          <td>
                            3.5
                          </td>
                          <td>
                            <span className="status status-good">
                              Rest
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            7
                          </td>
                          <td>
                            19:30
                          </td>
                          <td>
                            20:00
                          </td>
                          <td>
                            0.5
                          </td>
                          <td>
                            <span className="status status-info">
                              Work (Prep)
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            8
                          </td>
                          <td>
                            20:00
                          </td>
                          <td>
                            00:00
                          </td>
                          <td>
                            4.0
                          </td>
                          <td>
                            <span className="status status-info">
                              Work (Watch)
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 1 ? ' active' : ''}`} id="hr-1">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Record Rest Period
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Rest From
                        </label>
                        <input type="time" />
                      </div>
                      <div className="form-group">
                        <label>
                          Rest To
                        </label>
                        <input type="time" />
                      </div>
                      <div className="form-group">
                        <label>
                          Work Type (adjacent)
                        </label>
                        <select>
                          <option>
                            Navigation Watch
                          </option>
                          <option>
                            Cargo Watch
                          </option>
                          <option>
                            Deck Maintenance
                          </option>
                          <option>
                            Administrative
                          </option>
                          <option>
                            Drills / Training
                          </option>
                          <option>
                            Port Duties
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Remarks
                        </label>
                        <textarea placeholder="Any interruptions, call-outs..."></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Rest Record
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 2 ? ' active' : ''}`} id="hr-2">
                    <div className="alert-box alert-success">
                      <i className="fa-solid fa-check-circle"></i>
                      <strong>
                        MLC Compliance:
                      </strong>
                      All crew rest hours compliant for the last 30 days. No exceptions recorded.
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Crew Member
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            24h Min Rest
                          </th>
                          <th>
                            7-Day Rest
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Self (2/O)
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            10.5 hrs
                          </td>
                          <td>
                            77 hrs
                          </td>
                          <td>
                            <span className="status status-good">
                              Compliant
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            AB Singh
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            11.0 hrs
                          </td>
                          <td>
                            78 hrs
                          </td>
                          <td>
                            <span className="status status-good">
                              Compliant
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            AB Ramos
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            10.5 hrs
                          </td>
                          <td>
                            77 hrs
                          </td>
                          <td>
                            <span className="status status-good">
                              Compliant
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            AB Kim
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            10.0 hrs
                          </td>
                          <td>
                            77 hrs
                          </td>
                          <td>
                            <span className="status status-good">
                              Compliant
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            OS Chen
                          </td>
                          <td>
                            OS
                          </td>
                          <td>
                            12.0 hrs
                          </td>
                          <td>
                            80 hrs
                          </td>
                          <td>
                            <span className="status status-good">
                              Compliant
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-marpol' ? ' active' : ''}`} id="s-marpol">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-leaf" style={{ color: 'var(--gn)' }}></i>
                      MARPOL Compliance
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['mp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('mp', 0)}>
                      Overview
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['mp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('mp', 1)}>
                      Garbage Record
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['mp'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('mp', 2)}>
                      Oil Record
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['mp'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('mp', 3)}>
                      Sewage & Ballast
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['mp'] ?? 0) === 0 ? ' active' : ''}`} id="mp-0">
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          Annex I (Oil)
                        </h4>
                        <div className="value">
                          Compliant
                        </div>
                        <div className="sub">
                          ORB Part I up to date
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Annex IV (Sewage)
                        </h4>
                        <div className="value">
                          Compliant
                        </div>
                        <div className="sub">
                          STP operational
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Annex V (Garbage)
                        </h4>
                        <div className="value">
                          Compliant
                        </div>
                        <div className="sub">
                          GRB up to date
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          BWM Convention
                        </h4>
                        <div className="value">
                          Compliant
                        </div>
                        <div className="sub">
                          BWTS operational
                        </div>
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            MARPOL Annex
                          </th>
                          <th>
                            Record Book
                          </th>
                          <th>
                            Last Entry
                          </th>
                          <th>
                            Port State Due
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Annex I — Oil Pollution
                          </td>
                          <td>
                            Oil Record Book Part I
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            Available
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Annex IV — Sewage
                          </td>
                          <td>
                            Sewage Treatment Log
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            Available
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Annex V — Garbage
                          </td>
                          <td>
                            Garbage Record Book
                          </td>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            Available
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Annex VI — Air Pollution
                          </td>
                          <td>
                            Engine emission records
                          </td>
                          <td>
                            C/E responsibility
                          </td>
                          <td>
                            Available
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            BWM Convention
                          </td>
                          <td>
                            Ballast Water Record Book
                          </td>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            Available
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['mp'] ?? 0) === 1 ? ' active' : ''}`} id="mp-1">
                    <table>
                      <thead>
                        <tr>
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
                            Quantity
                          </th>
                          <th>
                            Disposal Method
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            A — Plastics
                          </td>
                          <td>
                            Plastic packaging waste
                          </td>
                          <td>
                            0.3 m³
                          </td>
                          <td>
                            Retained for port reception
                          </td>
                        </tr>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            B — Food waste
                          </td>
                          <td>
                            Galley food waste (ground)
                          </td>
                          <td>
                            0.1 m³
                          </td>
                          <td>
                            Discharged to sea (>12nm)
                          </td>
                        </tr>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            C — Domestic waste
                          </td>
                          <td>
                            General domestic waste
                          </td>
                          <td>
                            0.2 m³
                          </td>
                          <td>
                            Retained for port reception
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10 Jun
                          </td>
                          <td>
                            F — Operational waste
                          </td>
                          <td>
                            Used rags, cleaning materials
                          </td>
                          <td>
                            0.1 m³
                          </td>
                          <td>
                            Retained for port reception
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Record Garbage Disposal
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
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
                            E — Incinerator ashes
                          </option>
                          <option>
                            F — Operational waste
                          </option>
                          <option>
                            I — E-waste
                          </option>
                          <option>
                            J — Cargo residues (non-HME)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Estimated Quantity (m³)
                        </label>
                        <input type="number" step="0.01" placeholder="e.g., 0.3" />
                      </div>
                      <div className="form-group">
                        <label>
                          Disposal Method
                        </label>
                        <select>
                          <option>
                            Discharged to sea
                          </option>
                          <option>
                            Discharged to port reception facility
                          </option>
                          <option>
                            Incinerated
                          </option>
                          <option>
                            Retained onboard
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Position (if at sea)
                        </label>
                        <input type="text" placeholder="e.g., 33°15'N 127°42'E" />
                      </div>
                      <div className="form-group">
                        <label>
                          Distance from Land (nm)
                        </label>
                        <input type="number" placeholder="e.g., 45" />
                      </div>
                      <div className="form-group">
                        <label>
                          Remarks
                        </label>
                        <textarea placeholder="Additional details..."></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Garbage Record
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['mp'] ?? 0) === 2 ? ' active' : ''}`} id="mp-2">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Record Oil / Bilge Operation
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Operation Type
                        </label>
                        <select>
                          <option>
                            Internal transfer of fuel oil
                          </option>
                          <option>
                            Bunkering
                          </option>
                          <option>
                            Discharge of bilge water through OWS
                          </option>
                          <option>
                            Accidental discharge
                          </option>
                          <option>
                            Disposal of oil residue
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Tank / Space
                        </label>
                        <input type="text" placeholder="e.g., Bilge well E/R" />
                      </div>
                      <div className="form-group">
                        <label>
                          Quantity (m³)
                        </label>
                        <input type="number" step="0.01" placeholder="e.g., 2.5" />
                      </div>
                      <div className="form-group">
                        <label>
                          OWS ppm Reading
                        </label>
                        <input type="number" placeholder="e.g., 8" />
                      </div>
                      <div className="form-group">
                        <label>
                          Remarks
                        </label>
                        <textarea placeholder="Details of operation..."></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save ORB Entry
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['mp'] ?? 0) === 3 ? ' active' : ''}`} id="mp-3">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Ballast Water Operations
                    </h4>
                    <table>
                      <thead>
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
                            Latitude
                          </th>
                          <th>
                            Longitude
                          </th>
                          <th>
                            Volume (m³)
                          </th>
                          <th>
                            Method
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            Fore Peak
                          </td>
                          <td>
                            De-ballast
                          </td>
                          <td>
                            31°00'N
                          </td>
                          <td>
                            123°30'E
                          </td>
                          <td>
                            450
                          </td>
                          <td>
                            BWTS treated
                          </td>
                        </tr>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            No.2 DB(P)
                          </td>
                          <td>
                            Ballast
                          </td>
                          <td>
                            30°45'N
                          </td>
                          <td>
                            123°00'E
                          </td>
                          <td>
                            680
                          </td>
                          <td>
                            BWTS treatment
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Record Ballast Operation
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date / Time
                        </label>
                        <input type="datetime-local" />
                      </div>
                      <div className="form-group">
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
                            No.1 DB(P)
                          </option>
                          <option>
                            No.1 DB(S)
                          </option>
                          <option>
                            No.2 DB(P)
                          </option>
                          <option>
                            No.2 DB(S)
                          </option>
                          <option>
                            No.3 DB(P)
                          </option>
                          <option>
                            No.3 DB(S)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Operation
                        </label>
                        <select>
                          <option>
                            Ballast
                          </option>
                          <option>
                            De-ballast
                          </option>
                          <option>
                            Transfer
                          </option>
                          <option>
                            Exchange
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Volume (m³)
                        </label>
                        <input type="number" placeholder="e.g., 450" />
                      </div>
                      <div className="form-group">
                        <label>
                          Position
                        </label>
                        <input type="text" placeholder="e.g., 31°00'N 123°30'E" />
                      </div>
                      <div className="form-group">
                        <label>
                          BWTS Status
                        </label>
                        <select>
                          <option>
                            BWTS Treatment — Active
                          </option>
                          <option>
                            Exchange Method — D-2
                          </option>
                          <option>
                            Not treated (exempt)
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Ballast Record
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-certs' ? ' active' : ''}`} id="s-certs">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-certificate" style={{ color: 'var(--brand)' }}></i>
                      My Certificates
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ct'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ct', 0)}>
                      Certificate List
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ct'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ct', 1)}>
                      Renewal Tracker
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ct'] ?? 0) === 0 ? ' active' : ''}`} id="ct-0">
                    <table>
                      <thead>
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
                            Issuing Authority
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            COC — Officer in Charge of Watch
                          </td>
                          <td>
                            NK-2024-0245
                          </td>
                          <td>
                            15 Mar 2022
                          </td>
                          <td>
                            14 Mar 2027
                          </td>
                          <td>
                            India MMD
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            GMDSS GOC
                          </td>
                          <td>
                            GOC-2024-1122
                          </td>
                          <td>
                            10 Jan 2022
                          </td>
                          <td>
                            09 Jan 2027
                          </td>
                          <td>
                            India MMD
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Medical First Aid (STCW)
                          </td>
                          <td>
                            MFA-2023-0089
                          </td>
                          <td>
                            20 Jun 2023
                          </td>
                          <td>
                            19 Jun 2028
                          </td>
                          <td>
                            India MMD
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Medical Care (STCW)
                          </td>
                          <td>
                            MC-2023-0077
                          </td>
                          <td>
                            22 Jun 2023
                          </td>
                          <td>
                            21 Jun 2028
                          </td>
                          <td>
                            India MMD
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Basic Safety Training (STCW)
                          </td>
                          <td>
                            BST-2020-0456
                          </td>
                          <td>
                            01 May 2020
                          </td>
                          <td>
                            30 Apr 2025
                          </td>
                          <td>
                            India MMD
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            SSO Certificate
                          </td>
                          <td>
                            SSO-2023-0034
                          </td>
                          <td>
                            15 Aug 2023
                          </td>
                          <td>
                            14 Aug 2028
                          </td>
                          <td>
                            India MMD
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            ECDIS (Type Specific — Furuno)
                          </td>
                          <td>
                            ECDIS-F-2024-112
                          </td>
                          <td>
                            01 Feb 2024
                          </td>
                          <td>
                            N/A
                          </td>
                          <td>
                            Furuno Academy
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Seaman Book
                          </td>
                          <td>
                            CDC-IND-2020-4567
                          </td>
                          <td>
                            15 May 2020
                          </td>
                          <td>
                            14 May 2030
                          </td>
                          <td>
                            India MMD
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Passport
                          </td>
                          <td>
                            T1234567
                          </td>
                          <td>
                            20 Jul 2022
                          </td>
                          <td>
                            19 Jul 2032
                          </td>
                          <td>
                            India
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ct'] ?? 0) === 1 ? ' active' : ''}`} id="ct-1">
                    <div className="alert-box alert-success">
                      <i className="fa-solid fa-check-circle"></i>
                      <strong>
                        All Clear:
                      </strong>
                      No certificates expiring within 90 days.
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Certificate
                          </th>
                          <th>
                            Expiry
                          </th>
                          <th>
                            Days Remaining
                          </th>
                          <th>
                            Action Required
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Basic Safety Training
                          </td>
                          <td>
                            30 Apr 2025
                          </td>
                          <td>
                            320
                          </td>
                          <td>
                            Renewal course 3 months prior
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            COC — OOW
                          </td>
                          <td>
                            14 Mar 2027
                          </td>
                          <td>
                            1,004
                          </td>
                          <td>
                            None
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            GMDSS GOC
                          </td>
                          <td>
                            09 Jan 2027
                          </td>
                          <td>
                            940
                          </td>
                          <td>
                            None
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-familiarization' ? ' active' : ''}`} id="s-familiarization">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-chalkboard-user" style={{ color: 'var(--tl)' }}></i>
                      Familiarization
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['fm'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('fm', 0)}>
                      My Checklist
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['fm'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('fm', 1)}>
                      Crew Familiarization
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['fm'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('fm', 2)}>
                      Record Session
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['fm'] ?? 0) === 0 ? ' active' : ''}`} id="fm-0">
                    <div className="alert-box alert-success">
                      <i className="fa-solid fa-check-circle"></i>
                      <strong>
                        Status:
                      </strong>
                      Familiarization complete — signed off by Master on 12 May 2024.
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      2/O Familiarization Checklist
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Ship's safety plan and muster list
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        LSA locations and operation
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        FFA locations and operation
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Navigation equipment — type specific
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        ECDIS operation (Furuno FMD-3200)
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Bridge procedures and standing orders
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Emergency procedures — all scenarios
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Medical locker and hospital familiarization
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        ISPS security duties
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        MARPOL procedures and record books
                      </span>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['fm'] ?? 0) === 1 ? ' active' : ''}`} id="fm-1">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Crew Member
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Joined
                          </th>
                          <th>
                            Familiarization Due
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            AB Singh
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            10 May
                          </td>
                          <td>
                            10 May
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            AB Ramos
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            01 Apr
                          </td>
                          <td>
                            01 Apr
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            AB Kim
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            15 Mar
                          </td>
                          <td>
                            15 Mar
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            OS Chen
                          </td>
                          <td>
                            OS
                          </td>
                          <td>
                            01 Jun
                          </td>
                          <td>
                            01 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['fm'] ?? 0) === 2 ? ' active' : ''}`} id="fm-2">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Record Familiarization Session
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Crew Member
                        </label>
                        <input type="text" placeholder="Name" />
                      </div>
                      <div className="form-group">
                        <label>
                          Rank
                        </label>
                        <select>
                          <option>
                            AB
                          </option>
                          <option>
                            OS
                          </option>
                          <option>
                            Cadet
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Topics Covered
                        </label>
                        <textarea placeholder="List familiarization topics covered..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Conducted By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Record
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-appraisal' ? ' active' : ''}`} id="s-appraisal">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-star" style={{ color: 'var(--am)' }}></i>
                      Appraisal
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ap'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ap', 0)}>
                      My Appraisal
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ap'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ap', 1)}>
                      Crew Under Me
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ap'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ap', 2)}>
                      Submit Appraisal
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ap'] ?? 0) === 0 ? ' active' : ''}`} id="ap-0">
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          Overall Rating
                        </h4>
                        <div className="value">
                          4.2/5
                        </div>
                        <div className="sub">
                          Last appraisal: 01 May 2024
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Contract
                        </h4>
                        <div className="value">
                          6+1
                        </div>
                        <div className="sub">
                          Started: 10 May 2024
                        </div>
                      </div>
                      <div className="kpi-card purple">
                        <h4>
                          Sea Service
                        </h4>
                        <div className="value">
                          3.5 yrs
                        </div>
                        <div className="sub">
                          Total as officer
                        </div>
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Competency
                          </th>
                          <th>
                            Rating
                          </th>
                          <th>
                            Comments
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Navigation & Watchkeeping
                          </td>
                          <td>
                            <span className="status status-good">
                              Excellent (5)
                            </span>
                          </td>
                          <td>
                            Strong passage planning, reliable watchkeeper
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Safety Awareness
                          </td>
                          <td>
                            <span className="status status-good">
                              Very Good (4)
                            </span>
                          </td>
                          <td>
                            Proactive with safety equipment checks
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Medical Duties
                          </td>
                          <td>
                            <span className="status status-good">
                              Very Good (4)
                            </span>
                          </td>
                          <td>
                            Handles medical cases confidently
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Leadership
                          </td>
                          <td>
                            <span className="status status-good">
                              Good (4)
                            </span>
                          </td>
                          <td>
                            Good team management on watch
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Communication
                          </td>
                          <td>
                            <span className="status status-good">
                              Good (4)
                            </span>
                          </td>
                          <td>
                            Clear reporting, professional radio procedures
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ap'] ?? 0) === 1 ? ' active' : ''}`} id="ap-1">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Name
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Last Appraisal
                          </th>
                          <th>
                            Rating
                          </th>
                          <th>
                            Next Due
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            AB Singh
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            01 May
                          </td>
                          <td>
                            <span className="status status-good">
                              4.0/5
                            </span>
                          </td>
                          <td>
                            01 Aug
                          </td>
                        </tr>
                        <tr>
                          <td>
                            AB Ramos
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            01 May
                          </td>
                          <td>
                            <span className="status status-good">
                              4.5/5
                            </span>
                          </td>
                          <td>
                            01 Aug
                          </td>
                        </tr>
                        <tr>
                          <td>
                            AB Kim
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            01 May
                          </td>
                          <td>
                            <span className="status status-good">
                              3.8/5
                            </span>
                          </td>
                          <td>
                            01 Aug
                          </td>
                        </tr>
                        <tr>
                          <td>
                            OS Chen
                          </td>
                          <td>
                            OS
                          </td>
                          <td>
                            01 Jun
                          </td>
                          <td>
                            <span className="status status-good">
                              3.5/5
                            </span>
                          </td>
                          <td>
                            01 Sep
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ap'] ?? 0) === 2 ? ' active' : ''}`} id="ap-2">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Submit Crew Appraisal
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Crew Member
                        </label>
                        <select>
                          <option>
                            AB Singh
                          </option>
                          <option>
                            AB Ramos
                          </option>
                          <option>
                            AB Kim
                          </option>
                          <option>
                            OS Chen
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Appraisal Period
                        </label>
                        <input type="text" placeholder="e.g., May-Jul 2024" />
                      </div>
                      <div className="form-group">
                        <label>
                          Seamanship
                        </label>
                        <select>
                          <option>
                            5 — Excellent
                          </option>
                          <option>
                            4 — Very Good
                          </option>
                          <option>
                            3 — Good
                          </option>
                          <option>
                            2 — Needs Improvement
                          </option>
                          <option>
                            1 — Unsatisfactory
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Safety Awareness
                        </label>
                        <select>
                          <option>
                            5 — Excellent
                          </option>
                          <option>
                            4 — Very Good
                          </option>
                          <option>
                            3 — Good
                          </option>
                          <option>
                            2 — Needs Improvement
                          </option>
                          <option>
                            1 — Unsatisfactory
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Discipline
                        </label>
                        <select>
                          <option>
                            5 — Excellent
                          </option>
                          <option>
                            4 — Very Good
                          </option>
                          <option>
                            3 — Good
                          </option>
                          <option>
                            2 — Needs Improvement
                          </option>
                          <option>
                            1 — Unsatisfactory
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Teamwork
                        </label>
                        <select>
                          <option>
                            5 — Excellent
                          </option>
                          <option>
                            4 — Very Good
                          </option>
                          <option>
                            3 — Good
                          </option>
                          <option>
                            2 — Needs Improvement
                          </option>
                          <option>
                            1 — Unsatisfactory
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Strengths
                        </label>
                        <textarea placeholder="Key strengths observed..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Areas for Improvement
                        </label>
                        <textarea placeholder="Areas to develop..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Recommendation
                        </label>
                        <select>
                          <option>
                            Recommend for promotion
                          </option>
                          <option>
                            Recommend for re-employment
                          </option>
                          <option>
                            Additional training recommended
                          </option>
                          <option>
                            Not recommended for re-employment
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Appraisal
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-deficiency' ? ' active' : ''}`} id="s-deficiency">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-clipboard-list" style={{ color: 'var(--rd)' }}></i>
                      Deficiency Log
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('df', 0)}>
                      Open Deficiencies
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('df', 1)}>
                      Log New Deficiency
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('df', 2)}>
                      Closed Deficiencies
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} id="df-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            #
                          </th>
                          <th>
                            Date
                          </th>
                          <th>
                            Department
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
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            DF-024
                          </td>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            Navigation
                          </td>
                          <td>
                            EPIRB battery due for renewal
                          </td>
                          <td>
                            <span className="status status-danger">
                              High
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Open
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-pen"></i>
                              Update
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            DF-023
                          </td>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            Navigation
                          </td>
                          <td>
                            Searchlight — intermittent flicker
                          </td>
                          <td>
                            <span className="status status-info">
                              Low
                            </span>
                          </td>
                          <td>
                            <span className="status status-info">
                              Planned
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-pen"></i>
                              Update
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            DF-022
                          </td>
                          <td>
                            10 Jun
                          </td>
                          <td>
                            Safety
                          </td>
                          <td>
                            Lifebuoy light #7 — weak battery
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Open
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-pen"></i>
                              Update
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} id="df-1">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Log New Deficiency
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date Found
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Department
                        </label>
                        <select>
                          <option>
                            Navigation
                          </option>
                          <option>
                            Safety
                          </option>
                          <option>
                            Medical
                          </option>
                          <option>
                            Deck
                          </option>
                          <option>
                            Hull
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Equipment / Location
                        </label>
                        <input type="text" placeholder="e.g., EPIRB, Bridge wing P/S" />
                      </div>
                      <div className="form-group">
                        <label>
                          Description
                        </label>
                        <textarea placeholder="Describe the deficiency in detail..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Priority
                        </label>
                        <select>
                          <option>
                            High — Safety critical
                          </option>
                          <option>
                            Medium — Affects operations
                          </option>
                          <option>
                            Low — Cosmetic / minor
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Immediate Action
                        </label>
                        <textarea placeholder="What was done immediately..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Parts / Stores Required
                        </label>
                        <input type="text" placeholder="e.g., EPIRB battery McMurdo E8" />
                      </div>
                      <div className="form-group">
                        <label>
                          Reported By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Log Deficiency
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} id="df-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            #
                          </th>
                          <th>
                            Date
                          </th>
                          <th>
                            Description
                          </th>
                          <th>
                            Closed
                          </th>
                          <th>
                            Resolution
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            DF-021
                          </td>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            Navigation light — P/S masthead flicker
                          </td>
                          <td>
                            8 Jun
                          </td>
                          <td>
                            Bulb replaced, tested OK
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            DF-020
                          </td>
                          <td>
                            28 May
                          </td>
                          <td>
                            Fire hose C-deck — coupling leaking
                          </td>
                          <td>
                            30 May
                          </td>
                          <td>
                            Coupling replaced from stores
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            DF-019
                          </td>
                          <td>
                            20 May
                          </td>
                          <td>
                            Lifebuoy light #3 — expired battery
                          </td>
                          <td>
                            22 May
                          </td>
                          <td>
                            Battery renewed from stores
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-incidents' ? ' active' : ''}`} id="s-incidents">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--rd)' }}></i>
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
                      Near Miss Log
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ir'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ir', 3)}>
                      Investigation
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ir'] ?? 0) === 0 ? ' active' : ''}`} id="ir-0">
                    <table>
                      <thead>
                        <tr>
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
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            28 May
                          </td>
                          <td>
                            Cargo
                          </td>
                          <td>
                            Container lashing parted — heavy weather
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
                          </td>
                          <td>
                            <span className="status status-good">
                              Closed
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            15 May
                          </td>
                          <td>
                            Injury
                          </td>
                          <td>
                            Cook — minor burn to forearm
                          </td>
                          <td>
                            <span className="status status-info">
                              Low
                            </span>
                          </td>
                          <td>
                            <span className="status status-good">
                              Closed
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ir'] ?? 0) === 1 ? ' active' : ''}`} id="ir-1">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Report New Incident
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date / Time
                        </label>
                        <input type="datetime-local" />
                      </div>
                      <div className="form-group">
                        <label>
                          Incident Type
                        </label>
                        <select>
                          <option>
                            Injury (crew)
                          </option>
                          <option>
                            Near Miss
                          </option>
                          <option>
                            Cargo Damage
                          </option>
                          <option>
                            Equipment Failure
                          </option>
                          <option>
                            Pollution
                          </option>
                          <option>
                            Collision / Grounding
                          </option>
                          <option>
                            Fire / Explosion
                          </option>
                          <option>
                            Security
                          </option>
                          <option>
                            Other
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Location
                        </label>
                        <input type="text" placeholder="e.g., Engine Room, Bridge, Main Deck" />
                      </div>
                      <div className="form-group">
                        <label>
                          Position (if at sea)
                        </label>
                        <input type="text" placeholder="e.g., 33°15'N 127°42'E" />
                      </div>
                      <div className="form-group">
                        <label>
                          Description
                        </label>
                        <textarea placeholder="Full description of what happened..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Persons Involved
                        </label>
                        <input type="text" placeholder="Names and ranks" />
                      </div>
                      <div className="form-group">
                        <label>
                          Injuries (if any)
                        </label>
                        <textarea placeholder="Nature and severity of injuries..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Immediate Actions Taken
                        </label>
                        <textarea placeholder="What was done immediately..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Severity
                        </label>
                        <select>
                          <option>
                            High — Serious injury / major damage
                          </option>
                          <option>
                            Medium — Minor injury / moderate damage
                          </option>
                          <option>
                            Low — No injury / minor damage
                          </option>
                          <option>
                            Near Miss — No consequence
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Weather Conditions
                        </label>
                        <input type="text" placeholder="e.g., NE 30kn, rough sea" />
                      </div>
                      <div className="form-group">
                        <label>
                          Reported By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-danger">
                        <i className="fa-solid fa-exclamation-triangle"></i>
                        Submit Incident Report
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ir'] ?? 0) === 2 ? ' active' : ''}`} id="ir-2">
                    <table>
                      <thead>
                        <tr>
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
                            Potential Severity
                          </th>
                          <th>
                            Corrective Action
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            Slip/Trip
                          </td>
                          <td>
                            Oil spill on E/R upper platform
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
                          </td>
                          <td>
                            Area cleaned, non-slip applied
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            Falling object
                          </td>
                          <td>
                            Tool dropped from height
                          </td>
                          <td>
                            <span className="status status-danger">
                              High
                            </span>
                          </td>
                          <td>
                            Tool tethering policy enforced
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            28 May
                          </td>
                          <td>
                            Electrical
                          </td>
                          <td>
                            Spark at junction box — C deck
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
                          </td>
                          <td>
                            ETO repaired loose connection
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Report Near Miss
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Category
                        </label>
                        <select>
                          <option>
                            Slip / Trip / Fall
                          </option>
                          <option>
                            Falling Object
                          </option>
                          <option>
                            Electrical
                          </option>
                          <option>
                            Chemical Exposure
                          </option>
                          <option>
                            Lifting / Manual Handling
                          </option>
                          <option>
                            Navigation
                          </option>
                          <option>
                            Mooring
                          </option>
                          <option>
                            Other
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Description
                        </label>
                        <textarea placeholder="What happened and what could have happened..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Corrective Action
                        </label>
                        <textarea placeholder="What was done to prevent recurrence..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Reported By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Submit Near Miss
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ir'] ?? 0) === 3 ? ' active' : ''}`} id="ir-3">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Investigation Form
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Incident Reference
                        </label>
                        <input type="text" placeholder="e.g., INC-2024-005" />
                      </div>
                      <div className="form-group">
                        <label>
                          Root Cause
                        </label>
                        <select>
                          <option>
                            Human error
                          </option>
                          <option>
                            Equipment failure
                          </option>
                          <option>
                            Procedural failure
                          </option>
                          <option>
                            Environmental / Weather
                          </option>
                          <option>
                            Insufficient training
                          </option>
                          <option>
                            Design deficiency
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Contributing Factors
                        </label>
                        <textarea placeholder="What factors contributed to the incident..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Corrective Actions
                        </label>
                        <textarea placeholder="Actions to prevent recurrence..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Responsible Person
                        </label>
                        <input type="text" placeholder="Who will implement corrective actions" />
                      </div>
                      <div className="form-group">
                        <label>
                          Target Completion Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Investigated By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Investigation
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-dailyreport' ? ' active' : ''}`} id="s-dailyreport">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-file-lines" style={{ color: 'var(--brand)' }}></i>
                      Daily Report (2/O)
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['dy'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('dy', 0)}>
                      Todays Report
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['dy'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('dy', 1)}>
                      Submit Report
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['dy'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('dy', 2)}>
                      Report History
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['dy'] ?? 0) === 0 ? ' active' : ''}`} id="dy-0">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <strong>
                        Daily Report:
                      </strong>
                      2/O is responsible for reporting navigation status, medical cases, safety equipment status, and chart corrections to the Master and shore office.
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      Report Summary — 14 Jun 2024
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Section
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Key Points
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Navigation
                          </td>
                          <td>
                            <span className="status status-good">
                              Normal
                            </span>
                          </td>
                          <td>
                            On passage Shanghai → Busan. ETA 18 Jun 14:00 LT.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Charts & Publications
                          </td>
                          <td>
                            <span className="status status-warning">
                              Action Needed
                            </span>
                          </td>
                          <td>
                            NTM Week 24/2024 — 2 charts pending correction.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Medical
                          </td>
                          <td>
                            <span className="status status-warning">
                              1 Active Case
                            </span>
                          </td>
                          <td>
                            AB Santos — lower back pain, light duties.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Safety Equipment
                          </td>
                          <td>
                            <span className="status status-warning">
                              1 Deficiency
                            </span>
                          </td>
                          <td>
                            EPIRB battery due — renewal ordered for Busan.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            LSA / FFA
                          </td>
                          <td>
                            <span className="status status-good">
                              Satisfactory
                            </span>
                          </td>
                          <td>
                            Weekly lifeboat checks completed.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Crew Rest Hours
                          </td>
                          <td>
                            <span className="status status-good">
                              Compliant
                            </span>
                          </td>
                          <td>
                            All crew compliant — no exceptions.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Drills
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
                            </span>
                          </td>
                          <td>
                            All drills current. ISPS drill due 20 Jun.
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['dy'] ?? 0) === 1 ? ' active' : ''}`} id="dy-1">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Submit Daily Report to Master / Shore
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Report Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Vessel Position (Noon)
                        </label>
                        <input type="text" placeholder="e.g., 33°15.2'N 127°42.1'E" />
                      </div>
                      <div className="form-group">
                        <label>
                          Course / Speed
                        </label>
                        <input type="text" placeholder="e.g., 068° T / 13.2 kn" />
                      </div>
                      <div className="form-group">
                        <label>
                          Weather Summary
                        </label>
                        <textarea placeholder="Wind, sea, swell, visibility, barometer..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Navigation Status
                        </label>
                        <textarea placeholder="Nav equipment status, compass errors, ECDIS updates..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Chart Corrections Status
                        </label>
                        <textarea placeholder="NTMs received/applied, charts pending..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Medical Report
                        </label>
                        <textarea placeholder="Active cases, treatments, fitness for duty..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Safety Equipment Status
                        </label>
                        <textarea placeholder="LSA/FFA status, deficiencies, tests conducted..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Crew Rest Hours Compliance
                        </label>
                        <select>
                          <option>
                            All Compliant
                          </option>
                          <option>
                            Exception(s) — see remarks
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Drills Conducted / Upcoming
                        </label>
                        <textarea placeholder="Drills done today, upcoming drill schedule..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Deficiencies Update
                        </label>
                        <textarea placeholder="New deficiencies, progress on existing ones..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Other Remarks
                        </label>
                        <textarea placeholder="Any other matters to report..."></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit to Master
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['dy'] ?? 0) === 2 ? ' active' : ''}`} id="dy-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Key Items
                          </th>
                          <th>
                            Submitted To
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            Departure Shanghai, all clear, compass errors noted
                          </td>
                          <td>
                            Master + Shore
                          </td>
                          <td>
                            <span className="status status-good">
                              Acknowledged
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            Pre-departure checks, NTM W23 applied, pilot arrangements
                          </td>
                          <td>
                            Master + Shore
                          </td>
                          <td>
                            <span className="status status-good">
                              Acknowledged
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            11 Jun
                          </td>
                          <td>
                            Port Shanghai — cargo watch, medical stores check
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            <span className="status status-good">
                              Acknowledged
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10 Jun
                          </td>
                          <td>
                            OS Chen laceration treated, EPIRB battery ordered
                          </td>
                          <td>
                            Master + Shore
                          </td>
                          <td>
                            <span className="status status-good">
                              Acknowledged
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-shorecomm' ? ' active' : ''}`} id="s-shorecomm">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-satellite" style={{ color: 'var(--tl)' }}></i>
                      Shore Communication
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['sc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('sc', 0)}>
                      Message Inbox
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['sc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('sc', 1)}>
                      Send Message
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['sc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('sc', 2)}>
                      Escalation to Shore
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['sc'] ?? 0) === 0 ? ' active' : ''}`} id="sc-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            From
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
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            Marine Superintendent
                          </td>
                          <td>
                            EPIRB battery — confirm Busan agent arranged
                          </td>
                          <td>
                            <span className="status status-info">
                              Normal
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Unread
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-reply"></i>
                              Reply
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            DPA Office
                          </td>
                          <td>
                            NTM Week 24/2024 — distribution notice
                          </td>
                          <td>
                            <span className="status status-info">
                              Normal
                            </span>
                          </td>
                          <td>
                            <span className="status status-good">
                              Read
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            13 Jun
                          </td>
                          <td>
                            Crewing Manager
                          </td>
                          <td>
                            AB Santos medical — update requested
                          </td>
                          <td>
                            <span className="status status-info">
                              Normal
                            </span>
                          </td>
                          <td>
                            <span className="status status-good">
                              Replied
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            Shore Office
                          </td>
                          <td>
                            Busan arrival procedures and agent details
                          </td>
                          <td>
                            <span className="status status-info">
                              Normal
                            </span>
                          </td>
                          <td>
                            <span className="status status-good">
                              Read
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['sc'] ?? 0) === 1 ? ' active' : ''}`} id="sc-1">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Compose Message to Shore
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          To
                        </label>
                        <select>
                          <option>
                            Marine Superintendent
                          </option>
                          <option>
                            DPA Office
                          </option>
                          <option>
                            Crewing Manager
                          </option>
                          <option>
                            Technical Superintendent
                          </option>
                          <option>
                            Shore Office (General)
                          </option>
                          <option>
                            P&I Club
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          CC
                        </label>
                        <input type="text" placeholder="e.g., Master, C/O" />
                      </div>
                      <div className="form-group">
                        <label>
                          Subject
                        </label>
                        <input type="text" placeholder="Message subject" />
                      </div>
                      <div className="form-group">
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
                            Emergency
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Category
                        </label>
                        <select>
                          <option>
                            Navigation
                          </option>
                          <option>
                            Medical
                          </option>
                          <option>
                            Safety Equipment
                          </option>
                          <option>
                            Deficiency Report
                          </option>
                          <option>
                            Crew Welfare
                          </option>
                          <option>
                            Administrative
                          </option>
                          <option>
                            Other
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Message
                        </label>
                        <textarea placeholder="Compose your message..." style={{ minHeight: '120px' }}></textarea>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Send Message
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['sc'] ?? 0) === 2 ? ' active' : ''}`} id="sc-2">
                    <div className="alert-box alert-danger">
                      <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      <strong>
                        Escalation:
                      </strong>
                      Use this form to escalate issues directly to shore management when immediate action is required.
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Escalation Category
                        </label>
                        <select>
                          <option>
                            Safety — Equipment deficiency critical
                          </option>
                          <option>
                            Medical — Crew evacuation required
                          </option>
                          <option>
                            Navigation — Equipment failure affecting seaworthiness
                          </option>
                          <option>
                            Regulatory — PSC / Flag State detention risk
                          </option>
                          <option>
                            Crew Welfare — Urgent intervention needed
                          </option>
                          <option>
                            Security — ISPS threat
                          </option>
                          <option>
                            Environmental — Pollution risk
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Escalate To
                        </label>
                        <select>
                          <option>
                            DPA (Designated Person Ashore)
                          </option>
                          <option>
                            Marine Superintendent
                          </option>
                          <option>
                            Fleet Director
                          </option>
                          <option>
                            Managing Director
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Summary
                        </label>
                        <input type="text" placeholder="One-line summary of escalation" />
                      </div>
                      <div className="form-group">
                        <label>
                          Full Description
                        </label>
                        <textarea placeholder="Detailed description of the issue requiring escalation..." style={{ minHeight: '100px' }}></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Immediate Risk
                        </label>
                        <textarea placeholder="What is at risk if not addressed immediately..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Action Requested from Shore
                        </label>
                        <textarea placeholder="What specific action do you need from shore management..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Supporting Evidence
                        </label>
                        <input type="text" placeholder="Reference photos, documents, incident reports..." />
                      </div>
                      <div className="form-group">
                        <label>
                          Raised By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-danger">
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                        Submit Escalation
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-aialerts' ? ' active' : ''}`} id="s-aialerts">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-robot" style={{ color: 'var(--brand)' }}></i>
                      AI Alerts & Recommendations
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ai'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ai', 0)}>
                      Active Alerts
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ai'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ai', 1)}>
                      Recommendations
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ai'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ai', 2)}>
                      Alert History
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ai'] ?? 0) === 0 ? ' active' : ''}`} id="ai-0">
                    <div className="alert-box alert-danger">
                      <i className="fa-solid fa-exclamation-circle"></i>
                      <strong>
                        CRITICAL:
                      </strong>
                      EPIRB battery expiry — immediate renewal required before next PSC inspection.
                    </div>
                    <div className="alert-box alert-warning">
                      <i className="fa-solid fa-exclamation-triangle"></i>
                      <strong>
                        CHARTS:
                      </strong>
                      NTM Week 24/2024 corrections pending — 2 charts must be updated before arrival Busan.
                    </div>
                    <div className="alert-box alert-warning">
                      <i className="fa-solid fa-wind"></i>
                      <strong>
                        WEATHER:
                      </strong>
                      Heavy weather advisory for Korean Strait from 17 Jun. NE swell 2-3m expected.
                    </div>
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-calendar-check"></i>
                      <strong>
                        DRILL:
                      </strong>
                      ISPS security drill due 20 Jun — coordinate with Master and CSO.
                    </div>
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-stethoscope"></i>
                      <strong>
                        MEDICAL:
                      </strong>
                      AB Santos — 48-hour follow-up due tomorrow.
                    </div>
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-people-arrows"></i>
                      <strong>
                        CREW CHANGE:
                      </strong>
                      2 sign-on, 1 sign-off at Busan — cabin preparation and handover required.
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ai'] ?? 0) === 1 ? ' active' : ''}`} id="ai-1">
                    <div className="kpi-grid">
                      <div className="kpi-card blue">
                        <h4>
                          Charts
                        </h4>
                        <div className="value">
                          Update NTMs
                        </div>
                        <div className="sub">
                          Apply W24/2024 corrections before Busan approach
                        </div>
                      </div>
                      <div className="kpi-card amber">
                        <h4>
                          Weather
                        </h4>
                        <div className="value">
                          Route Review
                        </div>
                        <div className="sub">
                          Consider speed reduction in Korean Strait
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Medical
                        </h4>
                        <div className="value">
                          Stock Check
                        </div>
                        <div className="sub">
                          Medical stores inventory before Busan
                        </div>
                      </div>
                      <div className="kpi-card purple">
                        <h4>
                          Crew Change
                        </h4>
                        <div className="value">
                          Prepare
                        </div>
                        <div className="sub">
                          Cabins, familiarization, handover docs ready
                        </div>
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Area
                          </th>
                          <th>
                            Recommendation
                          </th>
                          <th>
                            Priority
                          </th>
                          <th>
                            Due
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Navigation
                          </td>
                          <td>
                            Complete NTM corrections before Busan pilotage
                          </td>
                          <td>
                            <span className="status status-warning">
                              High
                            </span>
                          </td>
                          <td>
                            17 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-arrow-right"></i>
                              Go
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Crew Ops
                          </td>
                          <td>
                            Prepare cabin for incoming AB — Busan
                          </td>
                          <td>
                            <span className="status status-info">
                              Medium
                            </span>
                          </td>
                          <td>
                            18 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-arrow-right"></i>
                              Go
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Safety
                          </td>
                          <td>
                            Lifebuoy light #7 battery replacement
                          </td>
                          <td>
                            <span className="status status-info">
                              Medium
                            </span>
                          </td>
                          <td>
                            Next convenient
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-arrow-right"></i>
                              Go
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ai'] ?? 0) === 2 ? ' active' : ''}`} id="ai-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Alert
                          </th>
                          <th>
                            Category
                          </th>
                          <th>
                            Action Taken
                          </th>
                          <th>
                            Result
                          </th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            EPIRB battery expiry
                          </td>
                          <td>
                            Safety
                          </td>
                          <td>
                            Battery ordered via Busan agent
                          </td>
                          <td>
                            <span className="status status-warning">
                              In Progress
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            NTM W23 corrections due
                          </td>
                          <td>
                            Navigation
                          </td>
                          <td>
                            All corrections applied same day
                          </td>
                          <td>
                            <span className="status status-good">
                              Resolved
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10 Jun
                          </td>
                          <td>
                            Crew injury notification
                          </td>
                          <td>
                            Medical
                          </td>
                          <td>
                            OS Chen treated, shore office notified
                          </td>
                          <td>
                            <span className="status status-good">
                              Resolved
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            Drill schedule reminder
                          </td>
                          <td>
                            Safety
                          </td>
                          <td>
                            Combined abandon ship & fire drill
                          </td>
                          <td>
                            <span className="status status-good">
                              Resolved
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-settings' ? ' active' : ''}`} id="s-settings">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-cog" style={{ color: 'var(--gy)' }}></i>
                      Settings
                    </h3>
                  </div>
                  <div style={{ padding: '20px 22px' }}>
                    <h4 style={{ margin: '0 0 12px' }}>
                      Notification Preferences
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Chart correction alerts (NTM received)
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Weather warnings and advisories
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Safety equipment expiry alerts
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Drill schedule reminders
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Medical follow-up reminders
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        PMS job due alerts
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Certificate expiry warnings (90 days)
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        Shore office messages (non-urgent)
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Rest hours compliance alerts
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        Crew movement notifications
                      </span>
                    </div>
                    <div className="form-actions" style={{ marginTop: '14px' }}>
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Preferences
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-crewmove' ? ' active' : ''}`} id="s-crewmove">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-people-arrows" style={{ color: 'var(--brand)' }}></i>
                      Crew Movement
                    </h3>
                    <div className="ca">
                      <button className="btn btn-sm btn-outline">
                        <i className="fa-solid fa-print"></i>
                        Print List
                      </button>
                    </div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['cm'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('cm', 0)}>
                      Sign-On Schedule
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['cm'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('cm', 1)}>
                      Sign-Off Schedule
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['cm'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('cm', 2)}>
                      Current Crew List
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['cm'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('cm', 3)}>
                      Handover Status
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['cm'] ?? 0) === 0 ? ' active' : ''}`} id="cm-0">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <strong>
                        View Only:
                      </strong>
                      Sign-on data is managed by the Crewing Officer and Crewing Assistant. 2/O can view schedule and prepare cabin assignments & familiarization.
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      Upcoming Sign-On — Busan (18 Jun 2024)
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Name
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Nationality
                          </th>
                          <th>
                            Joining Date
                          </th>
                          <th>
                            Contract
                          </th>
                          <th>
                            Cabin
                          </th>
                          <th>
                            Familiarization
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Rajesh Kumar
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            Indian
                          </td>
                          <td>
                            18 Jun
                          </td>
                          <td>
                            9+1 months
                          </td>
                          <td>
                            <span className="status status-warning">
                              Not Assigned
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                            <button className="btn btn-sm btn-primary">
                              <i className="fa-solid fa-door-open"></i>
                              Assign Cabin
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Ahmed Hassan
                          </td>
                          <td>
                            OS
                          </td>
                          <td>
                            Egyptian
                          </td>
                          <td>
                            18 Jun
                          </td>
                          <td>
                            9+1 months
                          </td>
                          <td>
                            <span className="status status-warning">
                              Not Assigned
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                            <button className="btn btn-sm btn-primary">
                              <i className="fa-solid fa-door-open"></i>
                              Assign Cabin
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 8px' }}>
                      Future Sign-On
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Name
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Nationality
                          </th>
                          <th>
                            Port
                          </th>
                          <th>
                            Expected Date
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Wei Chen
                          </td>
                          <td>
                            Cook
                          </td>
                          <td>
                            Chinese
                          </td>
                          <td>
                            Nagoya
                          </td>
                          <td>
                            25 Jun
                          </td>
                          <td>
                            <span className="status status-info">
                              Confirmed
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Carlos Mendez
                          </td>
                          <td>
                            Fitter
                          </td>
                          <td>
                            Filipino
                          </td>
                          <td>
                            Nagoya
                          </td>
                          <td>
                            25 Jun
                          </td>
                          <td>
                            <span className="status status-info">
                              Confirmed
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['cm'] ?? 0) === 1 ? ' active' : ''}`} id="cm-1">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <strong>
                        View Only:
                      </strong>
                      Sign-off data is managed by the Crewing Officer and Crewing Assistant. 2/O can view schedule and coordinate cabin turnover.
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      Upcoming Sign-Off — Busan (18 Jun 2024)
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Name
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Nationality
                          </th>
                          <th>
                            Sign-Off Date
                          </th>
                          <th>
                            Contract End
                          </th>
                          <th>
                            Cabin
                          </th>
                          <th>
                            Handover
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Anil Sharma
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            Indian
                          </td>
                          <td>
                            18 Jun
                          </td>
                          <td>
                            17 Jun
                          </td>
                          <td>
                            C-12
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 8px' }}>
                      Future Sign-Off
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Name
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Port
                          </th>
                          <th>
                            Expected Date
                          </th>
                          <th>
                            Contract Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Park Min-Jun
                          </td>
                          <td>
                            Bosun
                          </td>
                          <td>
                            Nagoya
                          </td>
                          <td>
                            25 Jun
                          </td>
                          <td>
                            <span className="status status-warning">
                              Due
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jose Reyes
                          </td>
                          <td>
                            Wiper
                          </td>
                          <td>
                            Nagoya
                          </td>
                          <td>
                            25 Jun
                          </td>
                          <td>
                            <span className="status status-warning">
                              Due
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['cm'] ?? 0) === 2 ? ' active' : ''}`} id="cm-2">
                    <div className="kpi-grid">
                      <div className="kpi-card blue">
                        <h4>
                          Total Crew
                        </h4>
                        <div className="value">
                          22
                        </div>
                        <div className="sub">
                          Officers: 8 | Ratings: 14
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          All Certificates
                        </h4>
                        <div className="value">
                          Valid
                        </div>
                        <div className="sub">
                          No expiries within 90 days
                        </div>
                      </div>
                      <div className="kpi-card amber">
                        <h4>
                          Next Crew Change
                        </h4>
                        <div className="value">
                          Busan
                        </div>
                        <div className="sub">
                          18 Jun — 2 on / 1 off
                        </div>
                      </div>
                      <div className="kpi-card purple">
                        <h4>
                          Avg Contract
                        </h4>
                        <div className="value">
                          4.2 mo
                        </div>
                        <div className="sub">
                          Remaining average
                        </div>
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Name
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Nationality
                          </th>
                          <th>
                            Joined
                          </th>
                          <th>
                            Contract End
                          </th>
                          <th>
                            Cabin
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Capt. J. Anderson
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            British
                          </td>
                          <td>
                            01 Mar
                          </td>
                          <td>
                            01 Sep
                          </td>
                          <td>
                            Owner Suite
                          </td>
                          <td>
                            <span className="status status-good">
                              Active
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            R. Petrov
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            Russian
                          </td>
                          <td>
                            15 Mar
                          </td>
                          <td>
                            15 Sep
                          </td>
                          <td>
                            C-01
                          </td>
                          <td>
                            <span className="status status-good">
                              Active
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            S. Park
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            Korean
                          </td>
                          <td>
                            10 May
                          </td>
                          <td>
                            10 Nov
                          </td>
                          <td>
                            C-02
                          </td>
                          <td>
                            <span className="status status-good">
                              Active
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            M. Lopez
                          </td>
                          <td>
                            3/O
                          </td>
                          <td>
                            Filipino
                          </td>
                          <td>
                            20 Apr
                          </td>
                          <td>
                            20 Oct
                          </td>
                          <td>
                            C-03
                          </td>
                          <td>
                            <span className="status status-good">
                              Active
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            K. Nakamura
                          </td>
                          <td>
                            C/E
                          </td>
                          <td>
                            Japanese
                          </td>
                          <td>
                            01 Apr
                          </td>
                          <td>
                            01 Oct
                          </td>
                          <td>
                            C-04
                          </td>
                          <td>
                            <span className="status status-good">
                              Active
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            D. Müller
                          </td>
                          <td>
                            2/E
                          </td>
                          <td>
                            German
                          </td>
                          <td>
                            15 Apr
                          </td>
                          <td>
                            15 Oct
                          </td>
                          <td>
                            C-05
                          </td>
                          <td>
                            <span className="status status-good">
                              Active
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Anil Sharma
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            Indian
                          </td>
                          <td>
                            10 Dec
                          </td>
                          <td>
                            17 Jun
                          </td>
                          <td>
                            C-12
                          </td>
                          <td>
                            <span className="status status-warning">
                              Signing Off
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            A.B. Santos
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            Filipino
                          </td>
                          <td>
                            20 Jan
                          </td>
                          <td>
                            20 Jul
                          </td>
                          <td>
                            C-13
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medical
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['cm'] ?? 0) === 3 ? ' active' : ''}`} id="cm-3">
                    <div className="alert-box alert-purple">
                      <i className="fa-solid fa-handshake"></i>
                      <strong>
                        Handover Tracking:
                      </strong>
                      Monitor handover progress for sign-off crew and incoming crew familiarization status.
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      Sign-Off Handover — Busan
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Crew Member
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Personal Effects
                          </th>
                          <th>
                            Cabin Cleared
                          </th>
                          <th>
                            Doc Handover
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Anil Sharma
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            <span className="status status-warning">
                              Packing
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              No
                            </span>
                          </td>
                          <td>
                            <span className="status status-good">
                              Done
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              In Progress
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '16px 0 8px' }}>
                      Sign-On Familiarization — Busan
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Crew Member
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Safety Induction
                          </th>
                          <th>
                            Emergency Duties
                          </th>
                          <th>
                            Muster Station
                          </th>
                          <th>
                            Ship Tour
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Rajesh Kumar
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Not Started
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Ahmed Hassan
                          </td>
                          <td>
                            OS
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              Not Started
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-cabins' ? ' active' : ''}`} id="s-cabins">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-door-open" style={{ color: 'var(--brand)' }}></i>
                      Cabin Assignment
                    </h3>
                    <div className="ca">
                      <button className="btn btn-sm btn-primary">
                        <i className="fa-solid fa-user-plus"></i>
                        Quick Assign
                      </button>
                    </div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['cb'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('cb', 0)}>
                      Cabin Overview
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['cb'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('cb', 1)}>
                      Assign Cabin
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['cb'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('cb', 2)}>
                      Current Assignments
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['cb'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('cb', 3)}>
                      Cabin Maintenance
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['cb'] ?? 0) === 0 ? ' active' : ''}`} id="cb-0">
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          Total Cabins
                        </h4>
                        <div className="value">
                          25
                        </div>
                        <div className="sub">
                          Officer: 10 | Rating: 15
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Occupied
                        </h4>
                        <div className="value">
                          22
                        </div>
                        <div className="sub">
                          88% occupancy
                        </div>
                      </div>
                      <div className="kpi-card amber">
                        <h4>
                          Available
                        </h4>
                        <div className="value">
                          3
                        </div>
                        <div className="sub">
                          C-14, C-22, C-25
                        </div>
                      </div>
                      <div className="kpi-card red">
                        <h4>
                          Under Maintenance
                        </h4>
                        <div className="value">
                          0
                        </div>
                        <div className="sub">
                          All serviceable
                        </div>
                      </div>
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      Cabin Status by Deck
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Deck
                          </th>
                          <th>
                            Cabin No.
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Occupant
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            A Deck
                          </td>
                          <td>
                            Owner Suite
                          </td>
                          <td>
                            Single — VIP
                          </td>
                          <td>
                            Capt. J. Anderson
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            <span className="status status-good">
                              Occupied
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            A Deck
                          </td>
                          <td>
                            C-01
                          </td>
                          <td>
                            Single — Officer
                          </td>
                          <td>
                            R. Petrov
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            <span className="status status-good">
                              Occupied
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            A Deck
                          </td>
                          <td>
                            C-02
                          </td>
                          <td>
                            Single — Officer
                          </td>
                          <td>
                            S. Park
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            <span className="status status-good">
                              Occupied
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            A Deck
                          </td>
                          <td>
                            C-03
                          </td>
                          <td>
                            Single — Officer
                          </td>
                          <td>
                            M. Lopez
                          </td>
                          <td>
                            3/O
                          </td>
                          <td>
                            <span className="status status-good">
                              Occupied
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            B Deck
                          </td>
                          <td>
                            C-12
                          </td>
                          <td>
                            Single — Rating
                          </td>
                          <td>
                            Anil Sharma
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            <span className="status status-warning">
                              Signing Off
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            B Deck
                          </td>
                          <td>
                            C-14
                          </td>
                          <td>
                            Single — Rating
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-info">
                              Available
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              <i className="fa-solid fa-user-plus"></i>
                              Assign
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            C Deck
                          </td>
                          <td>
                            C-22
                          </td>
                          <td>
                            Single — Rating
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-info">
                              Available
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              <i className="fa-solid fa-user-plus"></i>
                              Assign
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            C Deck
                          </td>
                          <td>
                            C-25
                          </td>
                          <td>
                            Single — Rating
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-info">
                              Available
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              <i className="fa-solid fa-user-plus"></i>
                              Assign
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['cb'] ?? 0) === 1 ? ' active' : ''}`} id="cb-1">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <strong>
                        Cabin Assignment:
                      </strong>
                      2/O can assign cabins when C/O or Master is busy. Select a crew member and available cabin to create the assignment.
                    </div>
                    <h4 style={{ margin: '12px 0 10px' }}>
                      Assign Cabin to Crew Member
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Crew Member
                        </label>
                        <select>
                          <option>
                            — Select Crew Member —
                          </option>
                          <option>
                            Rajesh Kumar (AB) — Joining Busan 18 Jun
                          </option>
                          <option>
                            Ahmed Hassan (OS) — Joining Busan 18 Jun
                          </option>
                          <option>
                            Wei Chen (Cook) — Joining Nagoya 25 Jun
                          </option>
                          <option>
                            Carlos Mendez (Fitter) — Joining Nagoya 25 Jun
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Available Cabin
                        </label>
                        <select>
                          <option>
                            — Select Cabin —
                          </option>
                          <option>
                            C-14 (B Deck — Single Rating)
                          </option>
                          <option>
                            C-22 (C Deck — Single Rating)
                          </option>
                          <option>
                            C-25 (C Deck — Single Rating)
                          </option>
                          <option>
                            C-12 (B Deck — Available after sign-off 18 Jun)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Joining Port
                        </label>
                        <select>
                          <option>
                            Busan
                          </option>
                          <option>
                            Nagoya
                          </option>
                          <option>
                            Other
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Joining Date
                        </label>
                        <input type="date" />
                      </div>
                      <div className="form-group">
                        <label>
                          Cabin Readiness
                        </label>
                        <select>
                          <option>
                            Ready — Cleaned & prepared
                          </option>
                          <option>
                            Needs cleaning
                          </option>
                          <option>
                            Needs linen change
                          </option>
                          <option>
                            Minor repair needed
                          </option>
                          <option>
                            Not yet vacated
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Special Requirements
                        </label>
                        <textarea placeholder="Any special cabin requirements (medical, dietary, accessibility)..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Assigned By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                      <div className="form-group">
                        <label>
                          Approved By
                        </label>
                        <select>
                          <option>
                            Pending Approval
                          </option>
                          <option>
                            Master
                          </option>
                          <option>
                            C/O
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-user-plus"></i>
                        Assign Cabin
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['cb'] ?? 0) === 2 ? ' active' : ''}`} id="cb-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Cabin
                          </th>
                          <th>
                            Deck
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Occupant
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Joined
                          </th>
                          <th>
                            Contract End
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Owner Suite
                          </td>
                          <td>
                            A Deck
                          </td>
                          <td>
                            VIP
                          </td>
                          <td>
                            Capt. J. Anderson
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            01 Mar
                          </td>
                          <td>
                            01 Sep
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            C-01
                          </td>
                          <td>
                            A Deck
                          </td>
                          <td>
                            Officer
                          </td>
                          <td>
                            R. Petrov
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            15 Mar
                          </td>
                          <td>
                            15 Sep
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            C-02
                          </td>
                          <td>
                            A Deck
                          </td>
                          <td>
                            Officer
                          </td>
                          <td>
                            S. Park
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            10 May
                          </td>
                          <td>
                            10 Nov
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            C-03
                          </td>
                          <td>
                            A Deck
                          </td>
                          <td>
                            Officer
                          </td>
                          <td>
                            M. Lopez
                          </td>
                          <td>
                            3/O
                          </td>
                          <td>
                            20 Apr
                          </td>
                          <td>
                            20 Oct
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            C-04
                          </td>
                          <td>
                            A Deck
                          </td>
                          <td>
                            Officer
                          </td>
                          <td>
                            K. Nakamura
                          </td>
                          <td>
                            C/E
                          </td>
                          <td>
                            01 Apr
                          </td>
                          <td>
                            01 Oct
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            C-05
                          </td>
                          <td>
                            A Deck
                          </td>
                          <td>
                            Officer
                          </td>
                          <td>
                            D. Müller
                          </td>
                          <td>
                            2/E
                          </td>
                          <td>
                            15 Apr
                          </td>
                          <td>
                            15 Oct
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            C-12
                          </td>
                          <td>
                            B Deck
                          </td>
                          <td>
                            Rating
                          </td>
                          <td>
                            Anil Sharma
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            10 Dec
                          </td>
                          <td>
                            17 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-right-left"></i>
                              Reassign
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            C-13
                          </td>
                          <td>
                            B Deck
                          </td>
                          <td>
                            Rating
                          </td>
                          <td>
                            A.B. Santos
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            20 Jan
                          </td>
                          <td>
                            20 Jul
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['cb'] ?? 0) === 3 ? ' active' : ''}`} id="cb-3">
                    <h4 style={{ margin: '0 0 10px' }}>
                      Cabin Preparation Checklist — Busan Crew Change
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" defaultChecked />
                      <span>
                        C-12: Linen stripped, cabin cleaned (after Anil Sharma sign-off)
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        C-12: Fresh linen set provided
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        C-12: Welcome pack prepared (towels, soap, ship info)
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        C-14: Clean and prepare for Rajesh Kumar (AB)
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        C-14: Fresh linen set provided
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        C-22: Clean and prepare for Ahmed Hassan (OS)
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        C-22: Fresh linen set provided
                      </span>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      <span>
                        All new crew cabins: Safety card posted, muster station info displayed
                      </span>
                    </div>
                    <h4 style={{ margin: '16px 0 10px' }}>
                      Report Cabin Issue
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Cabin Number
                        </label>
                        <select>
                          <option>
                            C-12
                          </option>
                          <option>
                            C-14
                          </option>
                          <option>
                            C-22
                          </option>
                          <option>
                            C-25
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Issue Type
                        </label>
                        <select>
                          <option>
                            Plumbing
                          </option>
                          <option>
                            Electrical
                          </option>
                          <option>
                            A/C — Ventilation
                          </option>
                          <option>
                            Furniture
                          </option>
                          <option>
                            Cleanliness
                          </option>
                          <option>
                            Pest Control
                          </option>
                          <option>
                            Other
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Description
                        </label>
                        <textarea placeholder="Describe the issue..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Priority
                        </label>
                        <select>
                          <option>
                            Low — Next convenient
                          </option>
                          <option>
                            Medium — Before crew joining
                          </option>
                          <option>
                            High — Immediate attention
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Submit Cabin Issue
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-emergency' ? ' active' : ''}`} id="s-emergency">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-exclamation-triangle" style={{ color: 'var(--rd)' }}></i>
                      Emergency Situations
                    </h3>
                    <div className="ca">
                      <button className="btn btn-sm btn-danger" style={{ fontSize: '13px' }}>
                        <i className="fa-solid fa-exclamation-triangle"></i>
                        RAISE EMERGENCY
                      </button>
                    </div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['em'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('em', 0)}>
                      Raise Emergency
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['em'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('em', 1)}>
                      Active Emergencies
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['em'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('em', 2)}>
                      Emergency Contacts
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['em'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('em', 3)}>
                      Emergency Log
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['em'] ?? 0) === 0 ? ' active' : ''}`} id="em-0">
                    <div className="alert-box alert-danger">
                      <i className="fa-solid fa-exclamation-circle"></i>
                      <strong>
                        EMERGENCY:
                      </strong>
                      Use this form to raise an emergency situation. This will immediately notify the Master, Bridge Team, and Shore Office. Use only for genuine emergencies.
                    </div>
                    <h4 style={{ margin: '12px 0 10px' }}>
                      Raise Emergency Situation
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Emergency Type
                        </label>
                        <select>
                          <option>
                            — Select Emergency Type —
                          </option>
                          <option>
                            Man Overboard (MOB)
                          </option>
                          <option>
                            Fire / Explosion
                          </option>
                          <option>
                            Collision
                          </option>
                          <option>
                            Grounding
                          </option>
                          <option>
                            Flooding / Hull Breach
                          </option>
                          <option>
                            Abandon Ship
                          </option>
                          <option>
                            Medical Emergency — Life Threatening
                          </option>
                          <option>
                            Piracy / Armed Robbery / Stowaway
                          </option>
                          <option>
                            Oil Spill / Pollution
                          </option>
                          <option>
                            Cargo Shift / Structural Failure
                          </option>
                          <option>
                            SAR — Distress Signal Received
                          </option>
                          <option>
                            Navigation Equipment Total Failure
                          </option>
                          <option>
                            Steering Failure
                          </option>
                          <option>
                            Blackout — Total Power Failure
                          </option>
                          <option>
                            Security Threat (ISPS)
                          </option>
                          <option>
                            Other — Specify in description
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Severity Level
                        </label>
                        <select>
                          <option>
                            LEVEL 1 — Shipboard Emergency (vessel resources)
                          </option>
                          <option>
                            LEVEL 2 — Shore Assistance Required
                          </option>
                          <option>
                            LEVEL 3 — Abandon Ship / Immediate Danger to Life
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Location / Position
                        </label>
                        <input type="text" placeholder="e.g., 33°15.2'N 127°42.1'E or Engine Room, Frame 45" />
                      </div>
                      <div className="form-group">
                        <label>
                          Date / Time of Incident
                        </label>
                        <input type="datetime-local" />
                      </div>
                      <div className="form-group">
                        <label>
                          Number of Persons Affected
                        </label>
                        <input type="number" placeholder="e.g., 0" />
                      </div>
                      <div className="form-group">
                        <label>
                          Injuries / Casualties
                        </label>
                        <select>
                          <option>
                            None
                          </option>
                          <option>
                            Minor injuries — no medical evac
                          </option>
                          <option>
                            Serious injury — medical evac may be needed
                          </option>
                          <option>
                            Critical / Life threatening
                          </option>
                          <option>
                            Fatality
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Description of Emergency
                        </label>
                        <textarea placeholder="Describe the emergency situation in detail — what happened, when, how it was discovered..." style={{ minHeight: '100px' }}></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Immediate Actions Taken
                        </label>
                        <textarea placeholder="What actions have been taken so far — alarms raised, muster, containment..." style={{ minHeight: '80px' }}></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Assistance Required
                        </label>
                        <textarea placeholder="What assistance is needed — SAR, tug, medical evac, firefighting..."></textarea>
                      </div>
                      <div className="form-group">
                        <label>
                          Weather Conditions
                        </label>
                        <input type="text" placeholder="Wind, sea state, visibility at time of incident" />
                      </div>
                      <div className="form-group">
                        <label>
                          Raised By
                        </label>
                        <input type="text" defaultValue="2/O" />
                      </div>
                      <div className="form-group">
                        <label>
                          Master Notified
                        </label>
                        <select>
                          <option>
                            Yes — Master on bridge
                          </option>
                          <option>
                            Yes — Master informed by phone
                          </option>
                          <option>
                            Not yet — attempting to contact
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-danger" style={{ fontSize: '15px', padding: '12px 28px' }}>
                        <i className="fa-solid fa-exclamation-triangle"></i>
                        RAISE EMERGENCY
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['em'] ?? 0) === 1 ? ' active' : ''}`} id="em-1">
                    <div className="alert-box alert-success">
                      <i className="fa-solid fa-check-circle"></i>
                      <strong>
                        No Active Emergencies.
                      </strong>
                      There are currently no active emergency situations onboard.
                    </div>
                    <h4 style={{ margin: '12px 0 8px' }}>
                      If an emergency occurs, the following will be activated:
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Action
                          </th>
                          <th>
                            Responsible
                          </th>
                          <th>
                            Communication
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            General Alarm — 7 short + 1 long
                          </td>
                          <td>
                            OOW / Master
                          </td>
                          <td>
                            Bridge PA system
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Muster at stations
                          </td>
                          <td>
                            All crew
                          </td>
                          <td>
                            PA + Walkie-talkie Ch 1
                          </td>
                        </tr>
                        <tr>
                          <td>
                            MAYDAY / PAN PAN broadcast
                          </td>
                          <td>
                            OOW / Master
                          </td>
                          <td>
                            VHF Ch 16 + MF/HF DSC
                          </td>
                        </tr>
                        <tr>
                          <td>
                            EPIRB activation (if Level 3)
                          </td>
                          <td>
                            Master / OOW
                          </td>
                          <td>
                            406 MHz satellite
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Shore office notification
                          </td>
                          <td>
                            Master / 2/O
                          </td>
                          <td>
                            Inmarsat / Sat Phone
                          </td>
                        </tr>
                        <tr>
                          <td>
                            DPA notification
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            Emergency hotline
                          </td>
                        </tr>
                        <tr>
                          <td>
                            VDR event button pressed
                          </td>
                          <td>
                            OOW
                          </td>
                          <td>
                            VDR preserved
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['em'] ?? 0) === 2 ? ' active' : ''}`} id="em-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Contact
                          </th>
                          <th>
                            Name / Organization
                          </th>
                          <th>
                            Phone / Email
                          </th>
                          <th>
                            Available
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            DPA
                          </td>
                          <td>
                            Capt. Anderson — DPA Office
                          </td>
                          <td>
                            +65 9123 4567
                          </td>
                          <td>
                            24/7
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Marine Superintendent
                          </td>
                          <td>
                            Capt. Williams
                          </td>
                          <td>
                            +65 9234 5678
                          </td>
                          <td>
                            24/7
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            TMAS (Medical)
                          </td>
                          <td>
                            CIRM Rome
                          </td>
                          <td>
                            +39 06 5923 3333
                          </td>
                          <td>
                            24/7
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            P&I Club
                          </td>
                          <td>
                            West of England P&I
                          </td>
                          <td>
                            +44 20 7716 6000
                          </td>
                          <td>
                            24/7
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            SAR Authority
                          </td>
                          <td>
                            Korea Coast Guard (MRCC Busan)
                          </td>
                          <td>
                            VHF Ch 16 / +82 51 999 3333
                          </td>
                          <td>
                            24/7
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Port Agent (Busan)
                          </td>
                          <td>
                            Korea Marine Services
                          </td>
                          <td>
                            +82 51 462 1234
                          </td>
                          <td>
                            Office hrs
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Flag State (Panama)
                          </td>
                          <td>
                            Panama Maritime Authority
                          </td>
                          <td>
                            +507 501 5355
                          </td>
                          <td>
                            24/7
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Classification Society
                          </td>
                          <td>
                            Lloyd's Register
                          </td>
                          <td>
                            +44 20 7709 9166
                          </td>
                          <td>
                            24/7
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['em'] ?? 0) === 3 ? ' active' : ''}`} id="em-3">
                    <h4 style={{ margin: '0 0 8px' }}>
                      Past Emergency Situations
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Severity
                          </th>
                          <th>
                            Duration
                          </th>
                          <th>
                            Outcome
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            15 Mar 2024
                          </td>
                          <td>
                            Fire Drill — Galley scenario
                          </td>
                          <td>
                            <span className="status status-info">
                              Drill
                            </span>
                          </td>
                          <td>
                            35 min
                          </td>
                          <td>
                            Satisfactory — all crew mustered
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            28 Feb 2024
                          </td>
                          <td>
                            Medical Emergency — chest pain
                          </td>
                          <td>
                            <span className="status status-warning">
                              Level 1
                            </span>
                          </td>
                          <td>
                            4 hours
                          </td>
                          <td>
                            TMAS consulted, crew stable, disembarked at port
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10 Jan 2024
                          </td>
                          <td>
                            Steering failure — hydraulic leak
                          </td>
                          <td>
                            <span className="status status-warning">
                              Level 1
                            </span>
                          </td>
                          <td>
                            2 hours
                          </td>
                          <td>
                            Emergency steering engaged, repaired by E/R team
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            5 Dec 2023
                          </td>
                          <td>
                            Abandon Ship Drill
                          </td>
                          <td>
                            <span className="status status-info">
                              Drill
                            </span>
                          </td>
                          <td>
                            45 min
                          </td>
                          <td>
                            All crew mustered, lifeboats lowered to embarkation
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-myprofile' ? ' active' : ''}`} id="s-myprofile">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-user" style={{ color: 'var(--brand)' }}></i>
                      My Profile
                    </h3>
                  </div>
                  <div className="portal-profile-shell">
                    <div className="portal-profile-side">
                      <div className="portal-profile-ava" id="so-myp-ava">
                        2O
                      </div>
                      <h4 id="so-myp-name">
                        2nd Officer
                      </h4>
                      <div className="portal-profile-rank" id="so-myp-rank-label">
                        2nd Officer
                      </div>
                      <span className="status status-good">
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
                        <div className="form-grid">
                          <div className="form-group">
                            <label>
                              Full Name
                            </label>
                            <input type="text" id="so-myp-fullname" defaultValue={sessionInfo?.name || ''} />
                          </div>
                          <div className="form-group">
                            <label>
                              Rank
                            </label>
                            <input type="text" id="so-myp-rank" defaultValue={sessionInfo?.rank || ''} />
                          </div>
                          <div className="form-group">
                            <label>
                              Nationality
                            </label>
                            <input type="text" id="so-myp-nationality" value="Irish" readOnly />
                          </div>
                          <div className="form-group">
                            <label>
                              Email
                            </label>
                            <input type="email" id="so-myp-email" />
                          </div>
                          <div className="form-group">
                            <label>
                              CDC Number
                            </label>
                            <input type="text" id="so-myp-cdc" value="IE-2O-33821" readOnly />
                          </div>
                          <div className="form-group">
                            <label>
                              Passport No.
                            </label>
                            <input type="text" id="so-myp-passport" value="P9876543" readOnly />
                          </div>
                          <div className="form-group">
                            <label>
                              Seaman Book
                            </label>
                            <input type="text" id="so-myp-seaman" value="SB-IE-2019-4412" readOnly />
                          </div>
                          <div className="form-group">
                            <label>
                              RBAC Role
                            </label>
                            <input type="text" id="so-myp-rbac" readOnly />
                          </div>
                        </div>
                      </div>
                      <div className={`tp${(portalHandlers.activeTabs['myp'] ?? 0) === 1 ? ' active' : ''}`} id="myp-1">
                        <table>
                          <thead>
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
                          </thead>
                          <tbody>
                            <tr>
                              <td>
                                CoC — Officer of the Watch (II/1)
                              </td>
                              <td>
                                IE-2O-33821
                              </td>
                              <td>
                                May 2022
                              </td>
                              <td>
                                May 2027
                              </td>
                              <td>
                                <span className="status status-good">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                GMDSS — GOC
                              </td>
                              <td>
                                GOC-5521
                              </td>
                              <td>
                                Aug 2023
                              </td>
                              <td>
                                Aug 2028
                              </td>
                              <td>
                                <span className="status status-good">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                ECDIS Generic Training
                              </td>
                              <td>
                                ECDIS-2024-112
                              </td>
                              <td>
                                Jan 2024
                              </td>
                              <td>
                                —
                              </td>
                              <td>
                                <span className="status status-good">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                ARPA / Radar Observer
                              </td>
                              <td>
                                ARPA-8834
                              </td>
                              <td>
                                Mar 2021
                              </td>
                              <td>
                                —
                              </td>
                              <td>
                                <span className="status status-good">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Medical Certificate
                              </td>
                              <td>
                                MED-2026-089
                              </td>
                              <td>
                                Mar 2026
                              </td>
                              <td>
                                Mar 2028
                              </td>
                              <td>
                                <span className="status status-good">
                                  Valid
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Flag Endorsement (Marshall Is.)
                              </td>
                              <td>
                                MI-FE-18450
                              </td>
                              <td>
                                Feb 2026
                              </td>
                              <td>
                                Feb 2027
                              </td>
                              <td>
                                <span className="status status-good">
                                  Valid
                                </span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className={`tp${(portalHandlers.activeTabs['myp'] ?? 0) === 2 ? ' active' : ''}`} id="myp-2">
                        <table>
                          <tbody>
                            <tr>
                              <td>
                                <strong>
                                  Vessel
                                </strong>
                              </td>
                              <td id="so-myp-vessel">
                                MV CrewDex Voyager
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
                                10 May 2024
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <strong>
                                  Contract End
                                </strong>
                              </td>
                              <td>
                                10 Nov 2024
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <strong>
                                  Months On Board
                                </strong>
                              </td>
                              <td>
                                1.1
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
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
          </div>
        <div className={`modal${portalHandlers.activeModal === 'm-confirm' ? ' active' : ''}`} id="m-confirm">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-check-circle" style={{ color: 'var(--gn)' }}></i>
              Confirm Action
            </h3>
            <p>
              Are you sure you want to proceed with this action?
            </p>
            <div className="form-actions" style={{ marginTop: '16px' }}>
              <button className="btn btn-primary">
                <i className="fa-solid fa-check"></i>
                Confirm
              </button>
              <button className="btn btn-outline">
                <i className="fa-solid fa-times"></i>
                Cancel
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-success' ? ' active' : ''}`} id="m-success">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <div style={{ textAlign: 'center', padding: '30px 0' }}>
              <i className="fa-solid fa-circle-check" style={{ fontSize: '48px', color: 'var(--gn)' }}></i>
              <h3 style={{ marginTop: '16px' }}>
                Success!
              </h3>
              <p style={{ color: 'var(--text2)', marginTop: '8px' }}>
                Your record has been saved successfully.
              </p>
              <button className="btn btn-primary" style={{ marginTop: '20px' }}>
                OK
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-viewcrew' ? ' active' : ''}`} id="m-viewcrew">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-user" style={{ color: 'var(--brand)' }}></i>
              Crew Member Details
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>
                  Name
                </label>
                <input type="text" value="AB Singh" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Rank
                </label>
                <input type="text" value="Able Seaman" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Nationality
                </label>
                <input type="text" value="Indian" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Watch
                </label>
                <input type="text" value="1200-1600 / 0000-0400" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Joined
                </label>
                <input type="text" value="10 May 2024" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Contract Expiry
                </label>
                <input type="text" value="10 Nov 2024" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Certificates
                </label>
                <input type="text" value="All valid" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Medical Fitness
                </label>
                <input type="text" value="Fit — valid until Mar 2025" readOnly />
              </div>
            </div>
            <div className="form-actions" style={{ marginTop: '16px' }}>
              <button className="btn btn-outline">
                Close
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-emergency' ? ' active' : ''}`} id="m-emergency">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-exclamation-triangle" style={{ color: 'var(--rd)' }}></i>
              Emergency Contacts
            </h3>
            <table>
              <thead>
                <tr>
                  <th>
                    Contact
                  </th>
                  <th>
                    Name / Organization
                  </th>
                  <th>
                    Phone / Email
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    DPA
                  </td>
                  <td>
                    Capt. Anderson — DPA Office
                  </td>
                  <td>
                    +65 9123 4567
                  </td>
                </tr>
                <tr>
                  <td>
                    Marine Superintendent
                  </td>
                  <td>
                    Capt. Williams
                  </td>
                  <td>
                    +65 9234 5678
                  </td>
                </tr>
                <tr>
                  <td>
                    TMAS (Medical)
                  </td>
                  <td>
                    CIRM Rome
                  </td>
                  <td>
                    +39 06 5923 3333
                  </td>
                </tr>
                <tr>
                  <td>
                    P&I Club
                  </td>
                  <td>
                    West of England P&I
                  </td>
                  <td>
                    +44 20 7716 6000
                  </td>
                </tr>
                <tr>
                  <td>
                    SAR Authority
                  </td>
                  <td>
                    Korea Coast Guard (MRCC Busan)
                  </td>
                  <td>
                    VHF Ch 16 / +82 51 999 3333
                  </td>
                </tr>
                <tr>
                  <td>
                    Port Agent (Busan)
                  </td>
                  <td>
                    Korea Marine Services
                  </td>
                  <td>
                    +82 51 462 1234
                  </td>
                </tr>
              </tbody>
            </table>
            <div className="form-actions" style={{ marginTop: '16px' }}>
              <button className="btn btn-outline">
                Close
              </button>
            </div>
          </div>
        </div>
    </div>
);

export default SecondOfficerPortalMainArea;
