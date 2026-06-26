import React from 'react';

const ThirdOfficerPortalMainArea = ({ portalHandlers, contentRef, pageTitle, sessionInfo, handleRootClick }) => (
  <div className="main" onClick={handleRootClick}>
    <div className="topbar">
      <h2 id="page-title">{pageTitle}</h2>
      <div className="topbar-actions">
        <i className="fa-solid fa-bell" style={{ fontSize: '18px', color: 'var(--text2)', cursor: 'pointer' }} aria-hidden />
        <span className="badge">5</span>
        <i className="fa-solid fa-circle-user" style={{ fontSize: '28px', color: 'var(--brand)', cursor: 'pointer' }} aria-hidden />
      </div>
    </div>
    <div className="content" ref={contentRef}>
              <div className={`screen${portalHandlers.activeScreen === 's-dash' ? ' active' : ''}`} id="s-dash">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Dashboard — 3/O Safety Overview
                    </h3>
                    <div className="ca">
                      <button className="btn btn-danger">
                        <i className="fa-solid fa-exclamation-triangle"></i>
                        Emergency
                      </button>
                    </div>
                  </div>
                  <div style={{ padding: '20px 22px' }}>
                    <div className="kpi-grid">
                      <div className="kpi-card red">
                        <h4>
                          Safety Drills
                        </h4>
                        <div className="value">
                          3
                        </div>
                        <div className="sub">
                          Due this week
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          LSA Status
                        </h4>
                        <div className="value">
                          98%
                        </div>
                        <div className="sub">
                          Equipment ready
                        </div>
                      </div>
                      <div className="kpi-card amber">
                        <h4>
                          FFA Status
                        </h4>
                        <div className="value">
                          94%
                        </div>
                        <div className="sub">
                          2 items expiring
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          ISPS Level
                        </h4>
                        <div className="value">
                          1
                        </div>
                        <div className="sub">
                          Normal security
                        </div>
                      </div>
                      <div className="kpi-card purple">
                        <h4>
                          Open Permits
                        </h4>
                        <div className="value">
                          4
                        </div>
                        <div className="sub">
                          Active PTW
                        </div>
                      </div>
                      <div className="kpi-card teal">
                        <h4>
                          Risk Assessments
                        </h4>
                        <div className="value">
                          12
                        </div>
                        <div className="sub">
                          This month
                        </div>
                      </div>
                    </div>
                    <div className="alert-box alert-danger">
                      <i className="fa-solid fa-fire-extinguisher"></i>
                      <div>
                        <strong>
                          FFA Alert:
                        </strong>
                        CO2 system hydrostatic test due in 14 days. Schedule with Classification Society.
                      </div>
                    </div>
                    <div className="alert-box alert-warning">
                      <i className="fa-solid fa-burst"></i>
                      <div>
                        <strong>
                          Pyrotechnics:
                        </strong>
                        4 parachute flares expiring 15-Jul-2026. Order replacements.
                      </div>
                    </div>
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-person-running"></i>
                      <div>
                        <strong>
                          Drill Schedule:
                        </strong>
                        Abandon ship drill due 22-Jun-2026. Fire drill due 25-Jun-2026.
                      </div>
                    </div>
                    <div className="card">
                      <div className="ch">
                        <h3>
                          Pending Actions
                        </h3>
                      </div>
                      <div style={{ padding: '0' }}>
                        <table>
                          <thead>
                            <tr>
                              <th>
                                Task
                              </th>
                              <th>
                                Category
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
                                Abandon Ship Drill
                              </td>
                              <td>
                                <span className="status status-danger">
                                  Safety
                                </span>
                              </td>
                              <td>
                                <span className="status status-danger">
                                  High
                                </span>
                              </td>
                              <td>
                                22-Jun-2026
                              </td>
                              <td>
                                <button className="btn btn-sm btn-primary">
                                  Go
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                CO2 System Hydrostatic Test
                              </td>
                              <td>
                                <span className="status status-warning">
                                  FFA
                                </span>
                              </td>
                              <td>
                                <span className="status status-danger">
                                  High
                                </span>
                              </td>
                              <td>
                                03-Jul-2026
                              </td>
                              <td>
                                <button className="btn btn-sm btn-primary">
                                  Go
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Replace Expiring Pyrotechnics
                              </td>
                              <td>
                                <span className="status status-purple">
                                  Pyro
                                </span>
                              </td>
                              <td>
                                <span className="status status-warning">
                                  Medium
                                </span>
                              </td>
                              <td>
                                15-Jul-2026
                              </td>
                              <td>
                                <button className="btn btn-sm btn-primary">
                                  Go
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                ISPS Security Round
                              </td>
                              <td>
                                <span className="status status-info">
                                  Security
                                </span>
                              </td>
                              <td>
                                <span className="status status-info">
                                  Normal
                                </span>
                              </td>
                              <td>
                                Today
                              </td>
                              <td>
                                <button className="btn btn-sm btn-primary">
                                  Go
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Enclosed Space Entry Permit
                              </td>
                              <td>
                                <span className="status status-warning">
                                  Permit
                                </span>
                              </td>
                              <td>
                                <span className="status status-warning">
                                  Medium
                                </span>
                              </td>
                              <td>
                                20-Jun-2026
                              </td>
                              <td>
                                <button className="btn btn-sm btn-primary">
                                  Go
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                PPE Inventory Check
                              </td>
                              <td>
                                <span className="status status-good">
                                  PPE
                                </span>
                              </td>
                              <td>
                                <span className="status status-info">
                                  Normal
                                </span>
                              </td>
                              <td>
                                25-Jun-2026
                              </td>
                              <td>
                                <button className="btn btn-sm btn-primary">
                                  Go
                                </button>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-pms' ? ' active' : ''}`} id="s-pms">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      TechDex PMS — Safety Module
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div style={{ padding: '20px 22px' }}>
                    <div className="pms-launch">
                      <i className="fa-solid fa-gears"></i>
                      <h3>
                        TechDex PMS — Safety Module
                      </h3>
                      <p>
                        Access the Planned Maintenance System for safety equipment jobs assigned to 3rd Officer
                      </p>
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-external-link"></i>
                        Launch TechDex PMS
                      </button>
                    </div>
                    <div className="card" style={{ marginTop: '20px' }}>
                      <div className="ch">
                        <h3>
                          My PMS Jobs Summary
                        </h3>
                      </div>
                      <div style={{ padding: '0' }}>
                        <table>
                          <thead>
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
                                Action
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>
                                PMS-3O-0441
                              </td>
                              <td>
                                Lifeboat No.1
                              </td>
                              <td>
                                Monthly inspection & test
                              </td>
                              <td>
                                22-Jun-2026
                              </td>
                              <td>
                                <span className="status status-danger">
                                  Overdue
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
                                PMS-3O-0442
                              </td>
                              <td>
                                Fire Pump No.2
                              </td>
                              <td>
                                Quarterly performance test
                              </td>
                              <td>
                                25-Jun-2026
                              </td>
                              <td>
                                <span className="status status-warning">
                                  Due Soon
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
                                PMS-3O-0443
                              </td>
                              <td>
                                EPIRB
                              </td>
                              <td>
                                Monthly test & battery check
                              </td>
                              <td>
                                30-Jun-2026
                              </td>
                              <td>
                                <span className="status status-info">
                                  Scheduled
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
                                PMS-3O-0444
                              </td>
                              <td>
                                BA Set No.5
                              </td>
                              <td>
                                Annual cylinder hydrostatic test
                              </td>
                              <td>
                                05-Jul-2026
                              </td>
                              <td>
                                <span className="status status-info">
                                  Scheduled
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
                                PMS-3O-0445
                              </td>
                              <td>
                                CO2 Fixed System
                              </td>
                              <td>
                                Hydrostatic test (10-yearly)
                              </td>
                              <td>
                                03-Jul-2026
                              </td>
                              <td>
                                <span className="status status-warning">
                                  Due Soon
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
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-lsa' ? ' active' : ''}`} id="s-lsa">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Life-Saving Appliances (LSA)
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ls'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ls', 0)}>
                      Overview
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ls'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ls', 1)}>
                      Inspect
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ls'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ls', 2)}>
                      History
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ls'] ?? 0) === 0 ? ' active' : ''}`} id="ls-0">
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          Lifeboats
                        </h4>
                        <div className="value">
                          2
                        </div>
                        <div className="sub">
                          All serviceable
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Life Rafts
                        </h4>
                        <div className="value">
                          4
                        </div>
                        <div className="sub">
                          All valid
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Life Jackets
                        </h4>
                        <div className="value">
                          30
                        </div>
                        <div className="sub">
                          28 crew + 2 spare
                        </div>
                      </div>
                      <div className="kpi-card amber">
                        <h4>
                          Immersion Suits
                        </h4>
                        <div className="value">
                          28
                        </div>
                        <div className="sub">
                          1 needs repair
                        </div>
                      </div>
                    </div>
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
                            Qty
                          </th>
                          <th>
                            Last Inspected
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
                            Lifeboat No.1 (Enclosed)
                          </td>
                          <td>
                            Port Side
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            15-Jul-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            Lifeboat No.2 (Enclosed)
                          </td>
                          <td>
                            Stbd Side
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            15-Jul-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            Rescue Boat
                          </td>
                          <td>
                            Stbd Aft
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            15-Jul-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            Life Raft (25-person)
                          </td>
                          <td>
                            Boat Deck P&S
                          </td>
                          <td>
                            4
                          </td>
                          <td>
                            Mar-2026
                          </td>
                          <td>
                            Mar-2027
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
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
                            Life Jackets (Adult)
                          </td>
                          <td>
                            All Cabins + Bridge
                          </td>
                          <td>
                            30
                          </td>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            15-Jul-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            Immersion Suits
                          </td>
                          <td>
                            All Cabins
                          </td>
                          <td>
                            28
                          </td>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            15-Jul-2026
                          </td>
                          <td>
                            <span className="status status-warning">
                              1 Repair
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
                            Lifebuoys
                          </td>
                          <td>
                            Bridge Wings + Decks
                          </td>
                          <td>
                            12
                          </td>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            15-Jul-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            EPIRB
                          </td>
                          <td>
                            Bridge Wing Port
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            01-Jul-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            SART
                          </td>
                          <td>
                            Bridge
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            01-Jul-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                  <div className={`tp${(portalHandlers.activeTabs['ls'] ?? 0) === 1 ? ' active' : ''}`} id="ls-1">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <div>
                        Record LSA equipment inspection results. Monthly inspections are mandatory per SOLAS Ch. III.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Equipment Type
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            Lifeboat
                          </option>
                          <option>
                            Life Raft
                          </option>
                          <option>
                            Rescue Boat
                          </option>
                          <option>
                            Life Jacket
                          </option>
                          <option>
                            Immersion Suit
                          </option>
                          <option>
                            Lifebuoy
                          </option>
                          <option>
                            EPIRB
                          </option>
                          <option>
                            SART
                          </option>
                          <option>
                            Line Throwing Apparatus
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Equipment ID / Location
                        </label>
                        <input type="text" placeholder="e.g. Lifeboat No.1 - Port Side" />
                      </div>
                      <div className="form-group">
                        <label>
                          Inspection Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Inspector
                        </label>
                        <input type="text" value="3/O Park, Min-jun" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Inspection Checklist
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Physical condition — no damage, corrosion, or deterioration
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Markings & retro-reflective tape — visible and legible
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Securing arrangements — proper stowage and quick release
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Operational test performed (if applicable)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Hydrostatic release unit — within expiry date
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Accessories & equipment complete (painter, batteries, etc.)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Service/maintenance certificates valid
                    </div>
                    <div className="form-group" style={{ marginTop: '14px' }}>
                      <label>
                        Inspection Result
                      </label>
                      <select>
                        <option>
                          Pass
                        </option>
                        <option>
                          Pass with Observations
                        </option>
                        <option>
                          Fail — Repair Required
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Remarks / Deficiencies Found
                      </label>
                      <textarea placeholder="Record any deficiencies, observations, or follow-up actions..."></textarea>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Inspection
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-camera"></i>
                        Attach Photo
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ls'] ?? 0) === 2 ? ' active' : ''}`} id="ls-2">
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
                            Result
                          </th>
                          <th>
                            Inspector
                          </th>
                          <th>
                            Remarks
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            Lifeboat No.1
                          </td>
                          <td>
                            <span className="status status-good">
                              Pass
                            </span>
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            All satisfactory
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            Lifeboat No.2
                          </td>
                          <td>
                            <span className="status status-good">
                              Pass
                            </span>
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            All satisfactory
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            Immersion Suits
                          </td>
                          <td>
                            <span className="status status-warning">
                              Observation
                            </span>
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            Suit #14 zipper needs repair
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            EPIRB
                          </td>
                          <td>
                            <span className="status status-good">
                              Pass
                            </span>
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            Battery valid until 2028
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            SART x2
                          </td>
                          <td>
                            <span className="status status-good">
                              Pass
                            </span>
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            Batteries OK, test signal confirmed
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            15-May-2026
                          </td>
                          <td>
                            Life Jackets (All)
                          </td>
                          <td>
                            <span className="status status-good">
                              Pass
                            </span>
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            30 jackets, all good condition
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
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-ffa' ? ' active' : ''}`} id="s-ffa">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Fire Fighting Appliances (FFA)
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ff'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ff', 0)}>
                      Overview
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ff'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ff', 1)}>
                      Inspect
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ff'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ff', 2)}>
                      History
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ff'] ?? 0) === 0 ? ' active' : ''}`} id="ff-0">
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          Fire Extinguishers
                        </h4>
                        <div className="value">
                          42
                        </div>
                        <div className="sub">
                          All within service date
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Fire Pumps
                        </h4>
                        <div className="value">
                          3
                        </div>
                        <div className="sub">
                          All operational
                        </div>
                      </div>
                      <div className="kpi-card amber">
                        <h4>
                          CO2 System
                        </h4>
                        <div className="value">
                          1
                        </div>
                        <div className="sub">
                          Hydro test due Jul-2026
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Fire Detectors
                        </h4>
                        <div className="value">
                          65
                        </div>
                        <div className="sub">
                          All operational
                        </div>
                      </div>
                    </div>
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
                            Qty
                          </th>
                          <th>
                            Last Inspected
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
                            Portable CO2 Extinguishers
                          </td>
                          <td>
                            E/R, Accommodation
                          </td>
                          <td>
                            18
                          </td>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            01-Jul-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            Portable Foam Extinguishers
                          </td>
                          <td>
                            Accommodation, Galley
                          </td>
                          <td>
                            12
                          </td>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            01-Jul-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            Portable DCP Extinguishers
                          </td>
                          <td>
                            Deck, Steering Gear
                          </td>
                          <td>
                            12
                          </td>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            01-Jul-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            Fixed CO2 System (E/R)
                          </td>
                          <td>
                            CO2 Room
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            Jan-2026
                          </td>
                          <td>
                            Jul-2026
                          </td>
                          <td>
                            <span className="status status-warning">
                              Test Due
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
                            Fire Main & Hydrants
                          </td>
                          <td>
                            Throughout vessel
                          </td>
                          <td>
                            24
                          </td>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            15-Jul-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            Fire Pumps (Main + Emergency)
                          </td>
                          <td>
                            E/R + Emergency
                          </td>
                          <td>
                            3
                          </td>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            01-Jul-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            Fire Detection System
                          </td>
                          <td>
                            All spaces
                          </td>
                          <td>
                            65
                          </td>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            15-Jul-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            Fire Hoses & Nozzles
                          </td>
                          <td>
                            All fire stations
                          </td>
                          <td>
                            24
                          </td>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            15-Jul-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            International Shore Connection
                          </td>
                          <td>
                            Main Deck Port
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            15-Jul-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                  <div className={`tp${(portalHandlers.activeTabs['ff'] ?? 0) === 1 ? ' active' : ''}`} id="ff-1">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <div>
                        Record FFA equipment inspection. Monthly inspections per SOLAS Ch. II-2 and FSS Code.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Equipment Type
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            Portable Extinguisher (CO2)
                          </option>
                          <option>
                            Portable Extinguisher (Foam)
                          </option>
                          <option>
                            Portable Extinguisher (DCP)
                          </option>
                          <option>
                            Fixed CO2 System
                          </option>
                          <option>
                            Fire Pump
                          </option>
                          <option>
                            Fire Hydrant & Hose
                          </option>
                          <option>
                            Fire Detection Sensor
                          </option>
                          <option>
                            Fire Door
                          </option>
                          <option>
                            Emergency Fire Pump
                          </option>
                          <option>
                            International Shore Connection
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Equipment ID / Location
                        </label>
                        <input type="text" placeholder="e.g. CO2 Ext. #12 - E/R Upper Platform" />
                      </div>
                      <div className="form-group">
                        <label>
                          Inspection Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Inspector
                        </label>
                        <input type="text" value="3/O Park, Min-jun" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Inspection Checklist
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Physical condition — no damage or corrosion
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Pressure gauge reading within green zone
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Safety pin & tamper seal intact
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Nozzle/horn clear and undamaged
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Mounting bracket secure and accessible
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Weight check (CO2 extinguishers)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Service label current
                    </div>
                    <div className="form-group" style={{ marginTop: '14px' }}>
                      <label>
                        Result
                      </label>
                      <select>
                        <option>
                          Pass
                        </option>
                        <option>
                          Pass with Observations
                        </option>
                        <option>
                          Fail — Replace/Repair
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Remarks
                      </label>
                      <textarea placeholder="Any deficiencies or observations..."></textarea>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Inspection
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-camera"></i>
                        Attach Photo
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ff'] ?? 0) === 2 ? ' active' : ''}`} id="ff-2">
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
                            Result
                          </th>
                          <th>
                            Inspector
                          </th>
                          <th>
                            Remarks
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            Fire Hydrants (All)
                          </td>
                          <td>
                            <span className="status status-good">
                              Pass
                            </span>
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            All operational, caps in place
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            Fire Pumps x3
                          </td>
                          <td>
                            <span className="status status-good">
                              Pass
                            </span>
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            Performance within spec
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            All Portable Extinguishers
                          </td>
                          <td>
                            <span className="status status-good">
                              Pass
                            </span>
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            42 units, all gauges green
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            15-May-2026
                          </td>
                          <td>
                            Fire Detection System
                          </td>
                          <td>
                            <span className="status status-good">
                              Pass
                            </span>
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            65 sensors tested, all responded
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
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-pyrotechnics' ? ' active' : ''}`} id="s-pyrotechnics">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Pyrotechnics
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['py'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('py', 0)}>
                      Inventory
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['py'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('py', 1)}>
                      Disposal
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['py'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('py', 2)}>
                      Log
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['py'] ?? 0) === 0 ? ' active' : ''}`} id="py-0">
                    <div className="alert-box alert-warning">
                      <i className="fa-solid fa-burst"></i>
                      <div>
                        <strong>
                          Expiry Alert:
                        </strong>
                        4 parachute rocket flares expire 15-Jul-2026. Order replacements before next port.
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Item
                          </th>
                          <th>
                            Location
                          </th>
                          <th>
                            Qty
                          </th>
                          <th>
                            Manufacture Date
                          </th>
                          <th>
                            Expiry Date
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
                            Parachute Rocket Flares
                          </td>
                          <td>
                            Bridge Wings P&S
                          </td>
                          <td>
                            12
                          </td>
                          <td>
                            Jul-2023
                          </td>
                          <td>
                            Jul-2026
                          </td>
                          <td>
                            <span className="status status-warning">
                              Expiring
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
                            Hand Flares (Red)
                          </td>
                          <td>
                            Bridge + Lifeboats
                          </td>
                          <td>
                            12
                          </td>
                          <td>
                            Mar-2024
                          </td>
                          <td>
                            Mar-2027
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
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
                            Buoyant Smoke Signals
                          </td>
                          <td>
                            Bridge Wings
                          </td>
                          <td>
                            4
                          </td>
                          <td>
                            Mar-2024
                          </td>
                          <td>
                            Mar-2027
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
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
                            Line Throwing Apparatus
                          </td>
                          <td>
                            Bridge
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            Jan-2024
                          </td>
                          <td>
                            Jan-2028
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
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
                            Lifeboat Flares (Rocket)
                          </td>
                          <td>
                            Lifeboats 1 & 2
                          </td>
                          <td>
                            8
                          </td>
                          <td>
                            Mar-2024
                          </td>
                          <td>
                            Mar-2027
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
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
                            Lifeboat Hand Flares
                          </td>
                          <td>
                            Lifeboats 1 & 2
                          </td>
                          <td>
                            12
                          </td>
                          <td>
                            Mar-2024
                          </td>
                          <td>
                            Mar-2027
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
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
                  <div className={`tp${(portalHandlers.activeTabs['py'] ?? 0) === 1 ? ' active' : ''}`} id="py-1">
                    <div className="alert-box alert-danger">
                      <i className="fa-solid fa-exclamation-triangle"></i>
                      <div>
                        <strong>
                          Disposal Regulations:
                        </strong>
                        Expired pyrotechnics must be disposed of ashore through approved facilities. Never dispose at sea. Record all disposals in the Pyrotechnics Log.
                      </div>
                    </div>
                    <h4 style={{ marginBottom: '10px', fontSize: '14px' }}>
                      Expired Items Pending Disposal
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Item
                          </th>
                          <th>
                            Qty
                          </th>
                          <th>
                            Expired
                          </th>
                          <th>
                            Current Location
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Parachute Rocket Flares (2023 batch)
                          </td>
                          <td>
                            4
                          </td>
                          <td>
                            Jul-2026
                          </td>
                          <td>
                            Secure Store
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '20px 0 10px', fontSize: '14px' }}>
                      Record Disposal
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Item
                        </label>
                        <select>
                          <option>
                            Select expired item...
                          </option>
                          <option>
                            Parachute Rocket Flares (Jul-2023 batch)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Quantity Disposed
                        </label>
                        <input type="number" placeholder="0" />
                      </div>
                      <div className="form-group">
                        <label>
                          Disposal Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Disposal Location (Port)
                        </label>
                        <input type="text" placeholder="e.g. Busan, South Korea" />
                      </div>
                      <div className="form-group">
                        <label>
                          Disposal Facility
                        </label>
                        <input type="text" placeholder="e.g. Port Safety Services Ltd" />
                      </div>
                      <div className="form-group">
                        <label>
                          Receipt/Certificate No.
                        </label>
                        <input type="text" placeholder="Disposal receipt reference" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Remarks
                      </label>
                      <textarea placeholder="Any additional notes on disposal..."></textarea>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Record Disposal
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-upload"></i>
                        Upload Receipt
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['py'] ?? 0) === 2 ? ' active' : ''}`} id="py-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Action
                          </th>
                          <th>
                            Item
                          </th>
                          <th>
                            Qty
                          </th>
                          <th>
                            Details
                          </th>
                          <th>
                            Recorded By
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            <span className="status status-info">
                              Inspection
                            </span>
                          </td>
                          <td>
                            All Pyrotechnics
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            Monthly check completed
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            01-Mar-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Received
                            </span>
                          </td>
                          <td>
                            Hand Flares (Red)
                          </td>
                          <td>
                            12
                          </td>
                          <td>
                            New stock received at Singapore
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            01-Mar-2026
                          </td>
                          <td>
                            <span className="status status-danger">
                              Disposed
                            </span>
                          </td>
                          <td>
                            Hand Flares (Red)
                          </td>
                          <td>
                            6
                          </td>
                          <td>
                            Disposed at Singapore port facility
                          </td>
                          <td>
                            3/O Park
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
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-eebd' ? ' active' : ''}`} id="s-eebd">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      EEBD & BA Sets
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['eb'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('eb', 0)}>
                      Overview
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['eb'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('eb', 1)}>
                      Inspect
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['eb'] ?? 0) === 0 ? ' active' : ''}`} id="eb-0">
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          EEBD Units
                        </h4>
                        <div className="value">
                          18
                        </div>
                        <div className="sub">
                          All serviceable
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          BA Sets
                        </h4>
                        <div className="value">
                          6
                        </div>
                        <div className="sub">
                          All cylinders full
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Spare Cylinders
                        </h4>
                        <div className="value">
                          12
                        </div>
                        <div className="sub">
                          All charged
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Fireman Outfits
                        </h4>
                        <div className="value">
                          4
                        </div>
                        <div className="sub">
                          Complete sets
                        </div>
                      </div>
                    </div>
                    <h4 style={{ marginBottom: '10px', fontSize: '14px' }}>
                      EEBD Locations
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Location
                          </th>
                          <th>
                            Qty
                          </th>
                          <th>
                            Serial Numbers
                          </th>
                          <th>
                            Expiry / Service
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
                            Engine Room Upper Platform
                          </td>
                          <td>
                            4
                          </td>
                          <td>
                            EEBD-001 to 004
                          </td>
                          <td>
                            Jan-2028
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            Engine Room Lower Platform
                          </td>
                          <td>
                            4
                          </td>
                          <td>
                            EEBD-005 to 008
                          </td>
                          <td>
                            Jan-2028
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            Accommodation Alleyways
                          </td>
                          <td>
                            6
                          </td>
                          <td>
                            EEBD-009 to 014
                          </td>
                          <td>
                            Mar-2028
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            Steering Gear Room
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            EEBD-015, 016
                          </td>
                          <td>
                            Jan-2028
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            Paint Store
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            EEBD-017, 018
                          </td>
                          <td>
                            Mar-2028
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                    <h4 style={{ margin: '20px 0 10px', fontSize: '14px' }}>
                      BA Sets & Fireman's Outfits
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Item
                          </th>
                          <th>
                            Location
                          </th>
                          <th>
                            Qty
                          </th>
                          <th>
                            Cylinder Pressure
                          </th>
                          <th>
                            Last Test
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
                            BA Set No.1
                          </td>
                          <td>
                            Fire Station 1
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            300 bar
                          </td>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            BA Set No.2
                          </td>
                          <td>
                            Fire Station 1
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            300 bar
                          </td>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            BA Set No.3
                          </td>
                          <td>
                            Fire Station 2
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            295 bar
                          </td>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            BA Set No.4
                          </td>
                          <td>
                            Fire Station 2
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            300 bar
                          </td>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            BA Set No.5
                          </td>
                          <td>
                            E/R Entrance
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            290 bar
                          </td>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            BA Set No.6
                          </td>
                          <td>
                            E/R Entrance
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            300 bar
                          </td>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            Spare BA Cylinders
                          </td>
                          <td>
                            Fire Stations
                          </td>
                          <td>
                            12
                          </td>
                          <td>
                            300 bar (all)
                          </td>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Charged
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
                            Fireman's Outfit (Complete)
                          </td>
                          <td>
                            Fire Stations 1 & 2
                          </td>
                          <td>
                            4
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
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
                  <div className={`tp${(portalHandlers.activeTabs['eb'] ?? 0) === 1 ? ' active' : ''}`} id="eb-1">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Equipment Type
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            EEBD
                          </option>
                          <option>
                            BA Set
                          </option>
                          <option>
                            BA Cylinder
                          </option>
                          <option>
                            Fireman's Outfit
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Equipment ID
                        </label>
                        <input type="text" placeholder="e.g. BA Set No.3" />
                      </div>
                      <div className="form-group">
                        <label>
                          Location
                        </label>
                        <input type="text" placeholder="e.g. Fire Station 2" />
                      </div>
                      <div className="form-group">
                        <label>
                          Inspection Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      BA Set Checklist
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Face mask — clean, no cracks, seal intact
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Demand valve — operates correctly
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Cylinder pressure — minimum 270 bar
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Low pressure alarm — audible at 55 bar
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Harness straps — no wear or damage
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Buddy breathing connection — functional
                    </div>
                    <div className="form-group" style={{ marginTop: '14px' }}>
                      <label>
                        Cylinder Pressure (bar)
                      </label>
                      <input type="number" placeholder="300" />
                    </div>
                    <div className="form-group">
                      <label>
                        Result
                      </label>
                      <select>
                        <option>
                          Pass
                        </option>
                        <option>
                          Recharge Required
                        </option>
                        <option>
                          Fail — Repair Needed
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Remarks
                      </label>
                      <textarea placeholder="Any observations..."></textarea>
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
                      <i className="fa-solid fa-shield-halved"></i>
                      Safety Drills
                    </h3>
                    <div className="ca">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-plus"></i>
                        Propose Drill
                      </button>
                    </div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['dr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('dr', 0)}>
                      Schedule
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['dr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('dr', 1)}>
                      Conduct & Report
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['dr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('dr', 2)}>
                      Close Drill
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['dr'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('dr', 3)}>
                      History
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['dr'] ?? 0) === 0 ? ' active' : ''}`} id="dr-0">
                    <div className="alert-box alert-danger">
                      <i className="fa-solid fa-person-running"></i>
                      <div>
                        <strong>
                          SOLAS Requirement:
                        </strong>
                        Abandon ship & fire drills must be conducted monthly (within 7 days of crew change). All crew must participate.
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Drill Type
                          </th>
                          <th>
                            Scheduled Date
                          </th>
                          <th>
                            Time
                          </th>
                          <th>
                            Participants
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
                            Abandon Ship Drill
                          </td>
                          <td>
                            22-Jun-2026
                          </td>
                          <td>
                            10:00
                          </td>
                          <td>
                            All Crew (28)
                          </td>
                          <td>
                            <span className="status status-warning">
                              Upcoming
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              Prepare
                            </button>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Fire Drill
                          </td>
                          <td>
                            25-Jun-2026
                          </td>
                          <td>
                            14:00
                          </td>
                          <td>
                            All Crew (28)
                          </td>
                          <td>
                            <span className="status status-info">
                              Scheduled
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
                            Man Overboard (MOB) Drill
                          </td>
                          <td>
                            28-Jun-2026
                          </td>
                          <td>
                            11:00
                          </td>
                          <td>
                            Deck Team (12)
                          </td>
                          <td>
                            <span className="status status-info">
                              Scheduled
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
                            Oil Spill Response Drill
                          </td>
                          <td>
                            05-Jul-2026
                          </td>
                          <td>
                            09:00
                          </td>
                          <td>
                            Deck + Engine (20)
                          </td>
                          <td>
                            <span className="status status-info">
                              Scheduled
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
                            Enclosed Space Rescue Drill
                          </td>
                          <td>
                            10-Jul-2026
                          </td>
                          <td>
                            10:00
                          </td>
                          <td>
                            Rescue Team (8)
                          </td>
                          <td>
                            <span className="status status-info">
                              Scheduled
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
                  <div className={`tp${(portalHandlers.activeTabs['dr'] ?? 0) === 1 ? ' active' : ''}`} id="dr-1">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Drill Type
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            Abandon Ship
                          </option>
                          <option>
                            Fire Drill
                          </option>
                          <option>
                            Man Overboard (MOB)
                          </option>
                          <option>
                            Oil Spill Response
                          </option>
                          <option>
                            Enclosed Space Rescue
                          </option>
                          <option>
                            Steering Gear Failure
                          </option>
                          <option>
                            Cargo Emergency
                          </option>
                          <option>
                            Security Drill (ISPS)
                          </option>
                          <option>
                            Emergency Towing
                          </option>
                          <option>
                            Lifeboat Lowering
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Date & Time
                        </label>
                        <input type="datetime-local" value="2026-06-22T10:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          Location/Scenario
                        </label>
                        <input type="text" placeholder="e.g. Fire in Engine Room — Main Switchboard" />
                      </div>
                      <div className="form-group">
                        <label>
                          Conducted By
                        </label>
                        <input type="text" value="3/O Park, Min-jun" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Drill Evaluation
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Alarm Response Time
                        </label>
                        <select>
                          <option>
                            Excellent (&lt; 2 min)
                          </option>
                          <option>
                            Good (2-4 min)
                          </option>
                          <option>
                            Acceptable (4-6 min)
                          </option>
                          <option>
                            Poor (> 6 min)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Muster Completion
                        </label>
                        <select>
                          <option>
                            All crew mustered
                          </option>
                          <option>
                            1-2 crew missing
                          </option>
                          <option>
                            3+ crew missing
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Equipment Operation
                        </label>
                        <select>
                          <option>
                            All equipment functional
                          </option>
                          <option>
                            Minor issues noted
                          </option>
                          <option>
                            Major issues found
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Communication
                        </label>
                        <select>
                          <option>
                            Clear & effective
                          </option>
                          <option>
                            Some confusion
                          </option>
                          <option>
                            Needs improvement
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Drill Narrative
                      </label>
                      <textarea placeholder="Describe drill scenario, actions taken, crew performance, and observations..." style={{ minHeight: '100px' }}></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Deficiencies / Areas for Improvement
                      </label>
                      <textarea placeholder="List any deficiencies found and corrective actions needed..."></textarea>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Drill Report
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-user-check"></i>
                        Record Attendance
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['dr'] ?? 0) === 2 ? ' active' : ''}`} id="dr-2">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-clipboard-check"></i>
                      <div>
                        <strong>
                          Close Drill Job:
                        </strong>
                        After conducting a drill, close the job ticket with evidence, crew performance notes, and submit the report to C/O for acknowledgment.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Select Drill
                        </label>
                        <select>
                          <option>
                            Select completed drill...
                          </option>
                          <option>
                            15-Jun — Fire Drill (All Crew)
                          </option>
                          <option>
                            10-Jun — Abandon Ship Drill (All Crew)
                          </option>
                          <option>
                            01-Jun — MOB Drill (Deck Team)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Closed By
                        </label>
                        <input type="text" value="3/O Park, Min-jun" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Drill Date
                        </label>
                        <input type="date" value="2026-06-15" />
                      </div>
                      <div className="form-group">
                        <label>
                          Completion Time
                        </label>
                        <input type="time" value="10:45" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Drill Closure Checklist
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Drill completed as per scenario
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      All crew attendance recorded
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Equipment used has been returned and stowed
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Any equipment deficiencies reported to C/O
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Debrief conducted with participating crew
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Lessons learned documented
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Follow-up training identified (if required)
                    </div>
                    <div className="form-group" style={{ marginTop: '14px' }}>
                      <label>
                        Drill Performance Summary
                      </label>
                      <textarea placeholder="Summarize crew performance, response times, effectiveness of procedures..." style={{ minHeight: '80px' }}></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Corrective Actions Required
                      </label>
                      <textarea placeholder="List any corrective actions, additional training needs, or equipment replacements required..."></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Evidence
                      </label>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Photo/Video Evidence
                        </label>
                        <button className="btn btn-outline">
                          <i className="fa-solid fa-camera"></i>
                          Upload Evidence
                        </button>
                      </div>
                      <div className="form-group">
                        <label>
                          Attendance Sheet
                        </label>
                        <button className="btn btn-outline">
                          <i className="fa-solid fa-paperclip"></i>
                          Attach Attendance
                        </button>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Submit Closure To
                      </label>
                      <select>
                        <option>
                          Select officer...
                        </option>
                        <option>
                          C/O — Mr. Williams
                        </option>
                        <option>
                          Master — Capt. Anderson
                        </option>
                      </select>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Drill Closure
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['dr'] ?? 0) === 3 ? ' active' : ''}`} id="dr-3">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Drill Type
                          </th>
                          <th>
                            Participants
                          </th>
                          <th>
                            Response Time
                          </th>
                          <th>
                            Rating
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            Fire Drill
                          </td>
                          <td>
                            28/28
                          </td>
                          <td>
                            2 min 15 sec
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            10-Jun-2026
                          </td>
                          <td>
                            Abandon Ship
                          </td>
                          <td>
                            28/28
                          </td>
                          <td>
                            3 min 45 sec
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                            01-Jun-2026
                          </td>
                          <td>
                            MOB Drill
                          </td>
                          <td>
                            12/12
                          </td>
                          <td>
                            1 min 50 sec
                          </td>
                          <td>
                            <span className="status status-good">
                              Excellent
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
                            25-May-2026
                          </td>
                          <td>
                            Oil Spill Response
                          </td>
                          <td>
                            20/20
                          </td>
                          <td>
                            4 min 10 sec
                          </td>
                          <td>
                            <span className="status status-warning">
                              Acceptable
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
                            15-May-2026
                          </td>
                          <td>
                            Enclosed Space Rescue
                          </td>
                          <td>
                            8/8
                          </td>
                          <td>
                            3 min 30 sec
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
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
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-riskassess' ? ' active' : ''}`} id="s-riskassess">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Risk Assessment
                    </h3>
                    <div className="ca">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-plus"></i>
                        New Assessment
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
                      Close Assessment
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ra'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('ra', 3)}>
                      Closed
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ra'] ?? 0) === 0 ? ' active' : ''}`} id="ra-0">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <div>
                        <strong>
                          3/O Role:
                        </strong>
                        You prepare the risk assessment. C/O or Master reviews and approves before work commences.
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            RA No.
                          </th>
                          <th>
                            Task/Activity
                          </th>
                          <th>
                            Date
                          </th>
                          <th>
                            Risk Level
                          </th>
                          <th>
                            Controls
                          </th>
                          <th>
                            Reviewed By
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
                            RA-2026-045
                          </td>
                          <td>
                            Hot Work — Cargo Deck Repair
                          </td>
                          <td>
                            19-Jun-2026
                          </td>
                          <td>
                            <span className="status status-danger">
                              High
                            </span>
                          </td>
                          <td>
                            6 controls
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <span className="status status-good">
                              Approved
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
                            RA-2026-044
                          </td>
                          <td>
                            Working at Height — Mast Lights
                          </td>
                          <td>
                            18-Jun-2026
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
                          </td>
                          <td>
                            5 controls
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <span className="status status-good">
                              Approved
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
                            RA-2026-043
                          </td>
                          <td>
                            Enclosed Space Entry — Ballast Tank
                          </td>
                          <td>
                            17-Jun-2026
                          </td>
                          <td>
                            <span className="status status-danger">
                              High
                            </span>
                          </td>
                          <td>
                            8 controls
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            <span className="status status-good">
                              Approved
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
                            RA-2026-046
                          </td>
                          <td>
                            Lifeboat Lowering Drill
                          </td>
                          <td>
                            19-Jun-2026
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
                          </td>
                          <td>
                            5 controls
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending Review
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
                            RA-2026-042
                          </td>
                          <td>
                            Mooring Operations — Busan
                          </td>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
                          </td>
                          <td>
                            7 controls
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <span className="status status-good">
                              Completed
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
                  <div className={`tp${(portalHandlers.activeTabs['ra'] ?? 0) === 1 ? ' active' : ''}`} id="ra-1">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-info-circle"></i>
                      <div>
                        Complete risk assessment before commencing any non-routine or high-risk task. Use 5x5 risk matrix methodology.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          RA Number
                        </label>
                        <input type="text" value="RA-2026-046" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Task / Activity
                        </label>
                        <input type="text" placeholder="e.g. Lifeboat lowering & recovery" />
                      </div>
                      <div className="form-group">
                        <label>
                          Location
                        </label>
                        <input type="text" placeholder="e.g. Boat Deck, Port Side" />
                      </div>
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Assessor
                        </label>
                        <input type="text" value="3/O Park, Min-jun" />
                      </div>
                      <div className="form-group">
                        <label>
                          Persons Involved
                        </label>
                        <input type="text" placeholder="e.g. Bosun, AB x2, OS x1" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Hazard Identification
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Hazard 1
                        </label>
                        <input type="text" placeholder="e.g. Fall from height" />
                      </div>
                      <div className="form-group">
                        <label>
                          Likelihood (1-5)
                        </label>
                        <select>
                          <option>
                            1 — Rare
                          </option>
                          <option>
                            2 — Unlikely
                          </option>
                          <option selected>
                            3 — Possible
                          </option>
                          <option>
                            4 — Likely
                          </option>
                          <option>
                            5 — Almost Certain
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Severity (1-5)
                        </label>
                        <select>
                          <option>
                            1 — Negligible
                          </option>
                          <option>
                            2 — Minor
                          </option>
                          <option>
                            3 — Moderate
                          </option>
                          <option selected>
                            4 — Major
                          </option>
                          <option>
                            5 — Catastrophic
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Control Measure
                        </label>
                        <input type="text" placeholder="e.g. Safety harness, toolbox talk" />
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Hazard 2
                        </label>
                        <input type="text" placeholder="e.g. Mechanical failure of davit" />
                      </div>
                      <div className="form-group">
                        <label>
                          Likelihood (1-5)
                        </label>
                        <select>
                          <option>
                            1 — Rare
                          </option>
                          <option selected>
                            2 — Unlikely
                          </option>
                          <option>
                            3 — Possible
                          </option>
                          <option>
                            4 — Likely
                          </option>
                          <option>
                            5 — Almost Certain
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Severity (1-5)
                        </label>
                        <select>
                          <option>
                            1 — Negligible
                          </option>
                          <option>
                            2 — Minor
                          </option>
                          <option>
                            3 — Moderate
                          </option>
                          <option selected>
                            4 — Major
                          </option>
                          <option>
                            5 — Catastrophic
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Control Measure
                        </label>
                        <input type="text" placeholder="e.g. PMS maintenance current, visual inspection" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Residual Risk Level
                      </label>
                      <select>
                        <option>
                          Low — Acceptable
                        </option>
                        <option selected>
                          Medium — Proceed with Caution
                        </option>
                        <option>
                          High — Additional Controls Required
                        </option>
                        <option>
                          Extreme — Stop Work, Escalate to Master
                        </option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>
                        Additional Comments
                      </label>
                      <textarea placeholder="Additional safety considerations, PPE requirements, etc."></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Submit To (Review & Approval)
                      </label>
                      <select>
                        <option>
                          C/O — Mr. Williams
                        </option>
                        <option>
                          Master — Capt. Anderson
                        </option>
                      </select>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit for C/O Review
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-print"></i>
                        Print for Toolbox Talk
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ra'] ?? 0) === 2 ? ' active' : ''}`} id="ra-2">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-clipboard-check"></i>
                      <div>
                        <strong>
                          Close Assessment:
                        </strong>
                        After the assessed task is completed, close the RA with completion notes, evidence, and submit to the reviewing officer for acknowledgment.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          RA Number
                        </label>
                        <select>
                          <option>
                            Select approved assessment...
                          </option>
                          <option>
                            RA-2026-045 — Hot Work (Cargo Deck Repair)
                          </option>
                          <option>
                            RA-2026-044 — Working at Height (Mast Lights)
                          </option>
                          <option>
                            RA-2026-043 — Enclosed Space Entry (Ballast Tank)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Closed By
                        </label>
                        <input type="text" value="3/O Park, Min-jun" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Task Start Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Task Completion Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Closure Verification
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      All identified hazards were controlled as planned
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      No additional hazards were encountered
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      All control measures were implemented
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      No incidents or near-misses during the task
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Work area restored to safe condition
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      All personnel debriefed
                    </div>
                    <div className="form-group" style={{ marginTop: '14px' }}>
                      <label>
                        Completion Summary
                      </label>
                      <textarea placeholder="Describe how the task was completed, whether controls were effective, and any lessons learned..." style={{ minHeight: '80px' }}></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Deviations from Risk Assessment
                      </label>
                      <textarea placeholder="Were there any deviations from the original RA? Any new hazards discovered?"></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Evidence / Photos
                      </label>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Photo Evidence
                        </label>
                        <button className="btn btn-outline">
                          <i className="fa-solid fa-camera"></i>
                          Upload Photos
                        </button>
                      </div>
                      <div className="form-group">
                        <label>
                          Supporting Documents
                        </label>
                        <button className="btn btn-outline">
                          <i className="fa-solid fa-paperclip"></i>
                          Attach Files
                        </button>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Submit Closure To (Reviewing Officer)
                      </label>
                      <select>
                        <option>
                          Select reviewing officer...
                        </option>
                        <option>
                          C/O — Mr. Williams (reviewed RA-044, RA-045)
                        </option>
                        <option>
                          Master — Capt. Anderson (reviewed RA-043)
                        </option>
                      </select>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit RA Closure
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ra'] ?? 0) === 3 ? ' active' : ''}`} id="ra-3">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            RA No.
                          </th>
                          <th>
                            Task/Activity
                          </th>
                          <th>
                            Closed Date
                          </th>
                          <th>
                            Closed By
                          </th>
                          <th>
                            Submitted To
                          </th>
                          <th>
                            Acknowledged
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            RA-2026-042
                          </td>
                          <td>
                            Mooring Operations — Busan
                          </td>
                          <td>
                            16-Jun-2026
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <span className="status status-good">
                              Acknowledged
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
                            RA-2026-039
                          </td>
                          <td>
                            Cargo Hatch Cover Maintenance
                          </td>
                          <td>
                            12-Jun-2026
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <span className="status status-good">
                              Acknowledged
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
                            RA-2026-036
                          </td>
                          <td>
                            Anchor Windlass Brake Test
                          </td>
                          <td>
                            08-Jun-2026
                          </td>
                          <td>
                            3/O Park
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
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-ppe' ? ' active' : ''}`} id="s-ppe">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      PPE Management
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['pp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('pp', 0)}>
                      Inventory
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['pp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('pp', 1)}>
                      Issue PPE
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['pp'] ?? 0) === 0 ? ' active' : ''}`} id="pp-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            PPE Item
                          </th>
                          <th>
                            Store Location
                          </th>
                          <th>
                            In Stock
                          </th>
                          <th>
                            Min Level
                          </th>
                          <th>
                            Issued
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
                            Safety Helmets
                          </td>
                          <td>
                            Bosun Store
                          </td>
                          <td>
                            35
                          </td>
                          <td>
                            10
                          </td>
                          <td>
                            28
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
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
                            Safety Goggles
                          </td>
                          <td>
                            Bosun Store
                          </td>
                          <td>
                            20
                          </td>
                          <td>
                            10
                          </td>
                          <td>
                            15
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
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
                            Safety Gloves (Leather)
                          </td>
                          <td>
                            Bosun Store
                          </td>
                          <td>
                            40 pairs
                          </td>
                          <td>
                            20
                          </td>
                          <td>
                            25
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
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
                            Safety Boots
                          </td>
                          <td>
                            Bosun Store
                          </td>
                          <td>
                            12 pairs
                          </td>
                          <td>
                            5
                          </td>
                          <td>
                            28
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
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
                            Ear Protection (Muffs)
                          </td>
                          <td>
                            Bosun Store
                          </td>
                          <td>
                            15
                          </td>
                          <td>
                            10
                          </td>
                          <td>
                            10
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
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
                            Dust Masks (Disposable)
                          </td>
                          <td>
                            Bosun Store
                          </td>
                          <td>
                            50
                          </td>
                          <td>
                            30
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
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
                            Chemical Splash Goggles
                          </td>
                          <td>
                            E/R Store
                          </td>
                          <td>
                            8
                          </td>
                          <td>
                            5
                          </td>
                          <td>
                            4
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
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
                            Safety Harness (Full Body)
                          </td>
                          <td>
                            Bosun Store
                          </td>
                          <td>
                            6
                          </td>
                          <td>
                            4
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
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
                            Welding Helmets
                          </td>
                          <td>
                            Workshop
                          </td>
                          <td>
                            3
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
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
                  <div className={`tp${(portalHandlers.activeTabs['pp'] ?? 0) === 1 ? ' active' : ''}`} id="pp-1">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          PPE Item
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            Safety Helmet
                          </option>
                          <option>
                            Safety Goggles
                          </option>
                          <option>
                            Safety Gloves (Leather)
                          </option>
                          <option>
                            Safety Boots
                          </option>
                          <option>
                            Ear Protection (Muffs)
                          </option>
                          <option>
                            Dust Masks
                          </option>
                          <option>
                            Chemical Splash Goggles
                          </option>
                          <option>
                            Safety Harness
                          </option>
                          <option>
                            Welding Helmet
                          </option>
                          <option>
                            Coveralls
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Issued To
                        </label>
                        <select>
                          <option>
                            Select crew member...
                          </option>
                          <option>
                            AB Kim, Seung-ho
                          </option>
                          <option>
                            AB Lee, Dong-wook
                          </option>
                          <option>
                            OS Ramos, Juan
                          </option>
                          <option>
                            OS Santos, Pedro
                          </option>
                          <option>
                            Bosun Tanaka, Hiroshi
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Quantity
                        </label>
                        <input type="number" value="1" />
                      </div>
                      <div className="form-group">
                        <label>
                          Date Issued
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Reason
                        </label>
                        <select>
                          <option>
                            New Issue
                          </option>
                          <option>
                            Replacement (Damaged)
                          </option>
                          <option>
                            Replacement (Worn Out)
                          </option>
                          <option>
                            Task-Specific
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Size
                        </label>
                        <select>
                          <option>
                            S
                          </option>
                          <option>
                            M
                          </option>
                          <option selected>
                            L
                          </option>
                          <option>
                            XL
                          </option>
                          <option>
                            XXL
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Issue PPE
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-permits' ? ' active' : ''}`} id="s-permits">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Permit to Work
                    </h3>
                    <div className="ca">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-plus"></i>
                        Request Permit
                      </button>
                    </div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('pw', 0)}>
                      Active Permits
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('pw', 1)}>
                      Request Permit
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('pw', 2)}>
                      Close Job
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('pw', 3)}>
                      Closed Jobs
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 0 ? ' active' : ''}`} id="pw-0">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-file-shield"></i>
                      <div>
                        <strong>
                          Permit to Work:
                        </strong>
                        3/O prepares and requests permits. Approval is given by C/O or Master. No work shall commence without an approved permit.
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            PTW No.
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Work Description
                          </th>
                          <th>
                            Location
                          </th>
                          <th>
                            Valid Until
                          </th>
                          <th>
                            Approved By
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
                            PTW-2026-089
                          </td>
                          <td>
                            <span className="status status-danger">
                              Hot Work
                            </span>
                          </td>
                          <td>
                            Welding repair — deck scupper
                          </td>
                          <td>
                            Main Deck Fwd
                          </td>
                          <td>
                            19-Jun 18:00
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            <span className="status status-">
                              Active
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
                            PTW-2026-088
                          </td>
                          <td>
                            <span className="status status-warning">
                              Cold Work
                            </span>
                          </td>
                          <td>
                            Electrical maintenance — lighting
                          </td>
                          <td>
                            Accommodation A-Deck
                          </td>
                          <td>
                            20-Jun 08:00
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            <span className="status status-">
                              Active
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
                            PTW-2026-087
                          </td>
                          <td>
                            <span className="status status-purple">
                              Enclosed Space
                            </span>
                          </td>
                          <td>
                            Ballast tank inspection
                          </td>
                          <td>
                            No.3 DB Tank P
                          </td>
                          <td>
                            19-Jun 16:00
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            <span className="status status-">
                              Active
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
                            PTW-2026-090
                          </td>
                          <td>
                            <span className="status status-info">
                              Working Aloft
                            </span>
                          </td>
                          <td>
                            Radar scanner inspection
                          </td>
                          <td>
                            Mast Top
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending Approval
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
                            PTW-2026-086
                          </td>
                          <td>
                            <span className="status status-info">
                              Working Aloft
                            </span>
                          </td>
                          <td>
                            Navigation light replacement
                          </td>
                          <td>
                            Foremast
                          </td>
                          <td>
                            18-Jun 17:00
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            <span className="status status-good">
                              Closed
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
                  <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 1 ? ' active' : ''}`} id="pw-1">
                    <div className="alert-box alert-warning">
                      <i className="fa-solid fa-info-circle"></i>
                      <div>
                        <strong>
                          Request Only:
                        </strong>
                        As 3/O, you prepare the permit request with precautions checklist. The permit must be approved by C/O or Master before work commences.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Permit Type
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            Hot Work
                          </option>
                          <option>
                            Cold Work
                          </option>
                          <option>
                            Enclosed Space Entry
                          </option>
                          <option>
                            Working Aloft / Over Side
                          </option>
                          <option>
                            Electrical Isolation
                          </option>
                          <option>
                            Diving Operations
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Work Description
                        </label>
                        <input type="text" placeholder="Describe the work to be done" />
                      </div>
                      <div className="form-group">
                        <label>
                          Location
                        </label>
                        <input type="text" placeholder="Exact location on vessel" />
                      </div>
                      <div className="form-group">
                        <label>
                          Start Date/Time
                        </label>
                        <input type="datetime-local" value="2026-06-19T08:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          End Date/Time
                        </label>
                        <input type="datetime-local" value="2026-06-19T16:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          Person in Charge
                        </label>
                        <input type="text" placeholder="Name and rank" />
                      </div>
                      <div className="form-group">
                        <label>
                          Requested By
                        </label>
                        <input type="text" value="3/O Park, Min-jun" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Related Risk Assessment
                        </label>
                        <input type="text" placeholder="e.g. RA-2026-046" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Precautions Checklist (Prepared by 3/O)
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Risk Assessment completed and attached
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Toolbox talk conducted with all personnel
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Area inspected and prepared
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Fire watch arranged (hot work)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Ventilation adequate
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      PPE verified for all personnel
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Atmosphere tested (enclosed space)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Communication arrangements in place
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Emergency rescue equipment standing by
                    </div>
                    <div className="form-group" style={{ marginTop: '14px' }}>
                      <label>
                        Special Precautions
                      </label>
                      <textarea placeholder="List any additional precautions specific to this task..."></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Request Approval From
                      </label>
                      <select>
                        <option>
                          Select...
                        </option>
                        <option>
                          C/O — Mr. Williams
                        </option>
                        <option>
                          Master — Capt. Anderson
                        </option>
                      </select>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Request for Approval
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 2 ? ' active' : ''}`} id="pw-2">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-clipboard-check"></i>
                      <div>
                        <strong>
                          Job Closure:
                        </strong>
                        After completing the permitted work, close the job with evidence, notes, and submit to the approving officer for their review and acknowledgment.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Permit No.
                        </label>
                        <select>
                          <option>
                            Select approved permit...
                          </option>
                          <option>
                            PTW-2026-089 — Hot Work (Welding deck scupper)
                          </option>
                          <option>
                            PTW-2026-088 — Cold Work (Electrical lighting)
                          </option>
                          <option>
                            PTW-2026-087 — Enclosed Space (DB Tank)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Closed By
                        </label>
                        <input type="text" value="3/O Park, Min-jun" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Work Start Time
                        </label>
                        <input type="datetime-local" value="2026-06-19T08:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          Work End Time
                        </label>
                        <input type="datetime-local" value="2026-06-19T15:30" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Closure Checklist
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      All work completed as per permit scope
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Work area cleaned and restored to safe condition
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      All tools and equipment removed from work area
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Fire watch maintained for required period (hot work)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Ventilation restored to normal (enclosed space)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      All personnel accounted for and withdrawn from space
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Isolation removed / systems restored to normal
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Final atmosphere test satisfactory (enclosed space)
                    </div>
                    <div className="form-group" style={{ marginTop: '14px' }}>
                      <label>
                        Work Completion Summary
                      </label>
                      <textarea placeholder="Describe what was done, any deviations from the plan, and final status of the work..." style={{ minHeight: '80px' }}></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Observations / Issues Found During Work
                      </label>
                      <textarea placeholder="Any unexpected findings, additional deficiencies discovered, or follow-up actions needed..."></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Evidence / Documentation
                      </label>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Photo Evidence
                        </label>
                        <button className="btn btn-outline">
                          <i className="fa-solid fa-camera"></i>
                          Upload Photos
                        </button>
                      </div>
                      <div className="form-group">
                        <label>
                          Supporting Documents
                        </label>
                        <button className="btn btn-outline">
                          <i className="fa-solid fa-paperclip"></i>
                          Attach Files
                        </button>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Submit Closure To (Approving Officer)
                      </label>
                      <select>
                        <option>
                          Select approving officer...
                        </option>
                        <option>
                          C/O — Mr. Williams (approved PTW-088, PTW-089)
                        </option>
                        <option>
                          Master — Capt. Anderson (approved PTW-087)
                        </option>
                      </select>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Job Closure
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['pw'] ?? 0) === 3 ? ' active' : ''}`} id="pw-3">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            PTW No.
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Work Description
                          </th>
                          <th>
                            Closed Date
                          </th>
                          <th>
                            Closed By
                          </th>
                          <th>
                            Submitted To
                          </th>
                          <th>
                            Acknowledged
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            PTW-2026-086
                          </td>
                          <td>
                            <span className="status status-info">
                              Working Aloft
                            </span>
                          </td>
                          <td>
                            Navigation light replacement
                          </td>
                          <td>
                            18-Jun-2026
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <span className="status status-good">
                              Acknowledged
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
                            PTW-2026-083
                          </td>
                          <td>
                            <span className="status status-danger">
                              Hot Work
                            </span>
                          </td>
                          <td>
                            Pipe welding — steering gear room
                          </td>
                          <td>
                            12-Jun-2026
                          </td>
                          <td>
                            3/O Park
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
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PTW-2026-080
                          </td>
                          <td>
                            <span className="status status-purple">
                              Enclosed Space
                            </span>
                          </td>
                          <td>
                            Fore peak tank inspection
                          </td>
                          <td>
                            10-Jun-2026
                          </td>
                          <td>
                            3/O Park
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
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-isps' ? ' active' : ''}`} id="s-isps">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      ISPS Security
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['is'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('is', 0)}>
                      Security Status
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['is'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('is', 1)}>
                      Security Round
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['is'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('is', 2)}>
                      Visitor Log
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['is'] ?? 0) === 0 ? ' active' : ''}`} id="is-0">
                    <div className="kpi-grid">
                      <div className="kpi-card blue">
                        <h4>
                          Security Level
                        </h4>
                        <div className="value">
                          Level 1
                        </div>
                        <div className="sub">
                          Normal operations
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Last Security Round
                        </h4>
                        <div className="value">
                          06:00
                        </div>
                        <div className="sub">
                          Today — All clear
                        </div>
                      </div>
                      <div className="kpi-card teal">
                        <h4>
                          Access Control
                        </h4>
                        <div className="value">
                          Active
                        </div>
                        <div className="sub">
                          Gangway watch posted
                        </div>
                      </div>
                      <div className="kpi-card purple">
                        <h4>
                          PFSO Contact
                        </h4>
                        <div className="value">
                          Current
                        </div>
                        <div className="sub">
                          Last contact: 18-Jun
                        </div>
                      </div>
                    </div>
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-lock"></i>
                      <div>
                        <strong>
                          ISPS Status:
                        </strong>
                        Security Level 1 — Normal. Maintain routine security measures. Next security drill due 30-Jun-2026.
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Security Round Schedule
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Round Time
                          </th>
                          <th>
                            Areas
                          </th>
                          <th>
                            Completed By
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
                            06:00
                          </td>
                          <td>
                            Full vessel patrol
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            <span className="status status-good">
                              Completed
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
                            12:00
                          </td>
                          <td>
                            Deck + accommodation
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
                              Start
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            18:00
                          </td>
                          <td>
                            Full vessel patrol
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-info">
                              Scheduled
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
                            00:00
                          </td>
                          <td>
                            Deck + E/R exterior
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="status status-info">
                              Scheduled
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
                  <div className={`tp${(portalHandlers.activeTabs['is'] ?? 0) === 1 ? ' active' : ''}`} id="is-1">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Round Date/Time
                        </label>
                        <input type="datetime-local" value="2026-06-19T12:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          Officer on Duty
                        </label>
                        <input type="text" value="3/O Park, Min-jun" />
                      </div>
                      <div className="form-group">
                        <label>
                          Security Level
                        </label>
                        <select>
                          <option selected>
                            Level 1 — Normal
                          </option>
                          <option>
                            Level 2 — Heightened
                          </option>
                          <option>
                            Level 3 — Exceptional
                          </option>
                        </select>
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Security Round Checklist
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Gangway — access control in place, visitor log maintained
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Deck areas — no unauthorized persons, stores secure
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Accommodation — doors locked, no unauthorized access
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Engine room — access points secured
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Steering gear room — locked, no signs of tampering
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Bridge — secure, SSAS system operational
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Restricted areas — properly marked and secured
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      CCTV system — operational, recording
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Ship-shore interface — monitored
                    </div>
                    <div className="form-group" style={{ marginTop: '14px' }}>
                      <label>
                        Findings / Anomalies
                      </label>
                      <textarea placeholder="Record any security concerns or observations..."></textarea>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Complete Security Round
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['is'] ?? 0) === 2 ? ' active' : ''}`} id="is-2">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-id-card"></i>
                      <div>
                        All visitors must be recorded. Photo ID required. Visitors must be escorted at all times.
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Name
                          </th>
                          <th>
                            Company
                          </th>
                          <th>
                            Purpose
                          </th>
                          <th>
                            Time In
                          </th>
                          <th>
                            Time Out
                          </th>
                          <th>
                            Escorted By
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            19-Jun-2026
                          </td>
                          <td>
                            Mr. Choi, Sung-min
                          </td>
                          <td>
                            KR Classification
                          </td>
                          <td>
                            Annual Survey
                          </td>
                          <td>
                            08:30
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            19-Jun-2026
                          </td>
                          <td>
                            Mr. Hayashi, Kenji
                          </td>
                          <td>
                            Navi-Tech Co.
                          </td>
                          <td>
                            ECDIS Update
                          </td>
                          <td>
                            09:00
                          </td>
                          <td>
                            11:30
                          </td>
                          <td>
                            2/O Johnson
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            18-Jun-2026
                          </td>
                          <td>
                            Ms. Rodriguez, Ana
                          </td>
                          <td>
                            Ship Chandler
                          </td>
                          <td>
                            Provisions Delivery
                          </td>
                          <td>
                            14:00
                          </td>
                          <td>
                            15:30
                          </td>
                          <td>
                            AB Kim
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '20px 0 10px', fontSize: '14px' }}>
                      Register Visitor
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Visitor Name
                        </label>
                        <input type="text" placeholder="Full name" />
                      </div>
                      <div className="form-group">
                        <label>
                          Company / Organization
                        </label>
                        <input type="text" placeholder="Company name" />
                      </div>
                      <div className="form-group">
                        <label>
                          ID Type & Number
                        </label>
                        <input type="text" placeholder="e.g. Passport #KR123456" />
                      </div>
                      <div className="form-group">
                        <label>
                          Purpose of Visit
                        </label>
                        <input type="text" placeholder="e.g. Classification Survey" />
                      </div>
                      <div className="form-group">
                        <label>
                          Time In
                        </label>
                        <input type="time" value="09:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          Escorted By
                        </label>
                        <select>
                          <option>
                            Select crew member...
                          </option>
                          <option>
                            C/O Williams
                          </option>
                          <option>
                            2/O Johnson
                          </option>
                          <option>
                            3/O Park
                          </option>
                          <option>
                            Bosun Tanaka
                          </option>
                          <option>
                            AB Kim
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Register Visitor
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-securitylog' ? ' active' : ''}`} id="s-securitylog">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Security Log
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div style={{ padding: '20px 22px' }}>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date/Time
                          </th>
                          <th>
                            Event Type
                          </th>
                          <th>
                            Description
                          </th>
                          <th>
                            Recorded By
                          </th>
                          <th>
                            Security Level
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            19-Jun 08:30
                          </td>
                          <td>
                            <span className="status status-info">
                              Visitor
                            </span>
                          </td>
                          <td>
                            KR Classification surveyor embarked for annual survey
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            Level 1
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            19-Jun 06:00
                          </td>
                          <td>
                            <span className="status status-good">
                              Round
                            </span>
                          </td>
                          <td>
                            Security round completed — all clear
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            Level 1
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            18-Jun 22:00
                          </td>
                          <td>
                            <span className="status status-good">
                              Round
                            </span>
                          </td>
                          <td>
                            Security round completed — all clear
                          </td>
                          <td>
                            2/O Johnson
                          </td>
                          <td>
                            Level 1
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            18-Jun 18:15
                          </td>
                          <td>
                            <span className="status status-warning">
                              Event
                            </span>
                          </td>
                          <td>
                            Gangway watch reports unidentified person on quay — identified as port security
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            Level 1
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            18-Jun 14:00
                          </td>
                          <td>
                            <span className="status status-info">
                              Visitor
                            </span>
                          </td>
                          <td>
                            Ship chandler delivery — provisions
                          </td>
                          <td>
                            AB Kim
                          </td>
                          <td>
                            Level 1
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            18-Jun 06:00
                          </td>
                          <td>
                            <span className="status status-good">
                              Round
                            </span>
                          </td>
                          <td>
                            Security round completed — all clear
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            Level 1
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            17-Jun 15:00
                          </td>
                          <td>
                            <span className="status status-info">
                              Declaration
                            </span>
                          </td>
                          <td>
                            DoS exchanged with Busan Port Facility
                          </td>
                          <td>
                            Master Anderson
                          </td>
                          <td>
                            Level 1
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '20px 0 10px', fontSize: '14px' }}>
                      Record Security Event
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Event Type
                        </label>
                        <select>
                          <option>
                            Security Round
                          </option>
                          <option>
                            Visitor Entry/Exit
                          </option>
                          <option>
                            Security Breach Attempt
                          </option>
                          <option>
                            Suspicious Activity
                          </option>
                          <option>
                            DoS Exchange
                          </option>
                          <option>
                            Security Level Change
                          </option>
                          <option>
                            SSAS Test
                          </option>
                          <option>
                            Security Drill
                          </option>
                          <option>
                            Other
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Date/Time
                        </label>
                        <input type="datetime-local" value="2026-06-19T12:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          Security Level
                        </label>
                        <select>
                          <option selected>
                            Level 1
                          </option>
                          <option>
                            Level 2
                          </option>
                          <option>
                            Level 3
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Description
                      </label>
                      <textarea placeholder="Describe the security event in detail..."></textarea>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Record Event
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-watchsched' ? ' active' : ''}`} id="s-watchsched">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Watch Schedule
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ws'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ws', 0)}>
                      Current Schedule
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ws'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ws', 1)}>
                      Watch Handover
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ws'] ?? 0) === 0 ? ' active' : ''}`} id="ws-0">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-clock"></i>
                      <div>
                        <strong>
                          3/O Watch:
                        </strong>
                        0800-1200 & 2000-0000. Current watch: 0800-1200 (Day Watch). Bridge team: 3/O Park + AB Lee.
                      </div>
                    </div>
                    <h4 style={{ marginBottom: '10px', fontSize: '14px' }}>
                      Bridge Watch Schedule — June 2026
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Watch
                          </th>
                          <th>
                            OOW
                          </th>
                          <th>
                            Helmsman/Lookout
                          </th>
                          <th>
                            Period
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
                            0000-0400
                          </td>
                          <td>
                            2/O Johnson
                          </td>
                          <td>
                            AB Kim Seung-ho
                          </td>
                          <td>
                            Night
                          </td>
                          <td>
                            <span className="status status-good">
                              Active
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
                            0400-0800
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            AB Santos Pedro
                          </td>
                          <td>
                            Morning
                          </td>
                          <td>
                            <span className="status status-good">
                              Active
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: '600', color: 'var(--brand)' }}>
                            0800-1200
                          </td>
                          <td style={{ fontWeight: '600' }}>
                            3/O Park Min-jun
                          </td>
                          <td>
                            AB Lee Dong-wook
                          </td>
                          <td>
                            Day
                          </td>
                          <td>
                            <span className="status status-">
                              On Watch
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
                            1200-1600
                          </td>
                          <td>
                            2/O Johnson
                          </td>
                          <td>
                            AB Kim Seung-ho
                          </td>
                          <td>
                            Afternoon
                          </td>
                          <td>
                            <span className="status status-info">
                              Scheduled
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
                            1600-2000
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            AB Santos Pedro
                          </td>
                          <td>
                            Evening
                          </td>
                          <td>
                            <span className="status status-info">
                              Scheduled
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: '600', color: 'var(--brand)' }}>
                            2000-0000
                          </td>
                          <td style={{ fontWeight: '600' }}>
                            3/O Park Min-jun
                          </td>
                          <td>
                            OS Ramos Juan
                          </td>
                          <td>
                            First Watch
                          </td>
                          <td>
                            <span className="status status-info">
                              Scheduled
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
                  <div className={`tp${(portalHandlers.activeTabs['ws'] ?? 0) === 1 ? ' active' : ''}`} id="ws-1">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Handing Over
                        </label>
                        <input type="text" value="3/O Park, Min-jun" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Taking Over
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            2/O Johnson
                          </option>
                          <option>
                            C/O Williams
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Date/Time
                        </label>
                        <input type="datetime-local" value="2026-06-19T12:00" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Handover Checklist
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Course and speed briefed
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Traffic situation explained
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Weather conditions and forecast briefed
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Nav equipment status confirmed
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Master's night/standing orders reviewed
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Any ongoing operations or special circumstances
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Compass error checked and recorded
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Position verified on ECDIS and chart
                    </div>
                    <div className="form-group" style={{ marginTop: '14px' }}>
                      <label>
                        Handover Notes
                      </label>
                      <textarea placeholder="Key information for relieving officer..."></textarea>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Complete Handover
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-bridgelog' ? ' active' : ''}`} id="s-bridgelog">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Bridge Log
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['bl'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('bl', 0)}>
                      Log Entries
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['bl'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('bl', 1)}>
                      New Entry
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['bl'] ?? 0) === 0 ? ' active' : ''}`} id="bl-0">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-book"></i>
                      <div>
                        <strong>
                          Bridge Log:
                        </strong>
                        Record all significant events during watch. Entries are permanent and cannot be deleted.
                      </div>
                    </div>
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
                            Position
                          </th>
                          <th>
                            OOW
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            11:30
                          </td>
                          <td>
                            Course Alteration
                          </td>
                          <td>
                            Altered course to 245°T for waypoint WP-15
                          </td>
                          <td>
                            35°04.2'N 129°12.5'E
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10:45
                          </td>
                          <td>
                            Vessel Sighted
                          </td>
                          <td>
                            Bulk carrier crossing ahead — CPA 1.2 NM
                          </td>
                          <td>
                            35°05.1'N 129°10.8'E
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10:00
                          </td>
                          <td>
                            Compass Check
                          </td>
                          <td>
                            Gyro error: 0.5°W, Magnetic var: 7°W
                          </td>
                          <td>
                            35°06.0'N 129°08.2'E
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            08:00
                          </td>
                          <td>
                            Watch Commenced
                          </td>
                          <td>
                            Took over watch from C/O Williams. Course 248°T, Speed 12.5 kts
                          </td>
                          <td>
                            35°08.5'N 129°02.1'E
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            04:00
                          </td>
                          <td>
                            Watch Commenced
                          </td>
                          <td>
                            C/O took over from 2/O. Visibility good, sea state 3
                          </td>
                          <td>
                            35°12.3'N 128°45.6'E
                          </td>
                          <td>
                            C/O Williams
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
                  <div className={`tp${(portalHandlers.activeTabs['bl'] ?? 0) === 1 ? ' active' : ''}`} id="bl-1">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Time (UTC)
                        </label>
                        <input type="time" value="12:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          Event Type
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            Watch Commenced/Ended
                          </option>
                          <option>
                            Course Alteration
                          </option>
                          <option>
                            Speed Change
                          </option>
                          <option>
                            Vessel Sighted / Traffic
                          </option>
                          <option>
                            Weather Change
                          </option>
                          <option>
                            Position Fix
                          </option>
                          <option>
                            Compass Check
                          </option>
                          <option>
                            Navigation Equipment
                          </option>
                          <option>
                            Anchor Operations
                          </option>
                          <option>
                            Pilot Embarked/Disembarked
                          </option>
                          <option>
                            Safety Event
                          </option>
                          <option>
                            Master on Bridge
                          </option>
                          <option>
                            Other
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          OOW
                        </label>
                        <input type="text" value="3/O Park, Min-jun" />
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Latitude
                        </label>
                        <input type="text" placeholder="e.g. 35°04.2'N" />
                      </div>
                      <div className="form-group">
                        <label>
                          Longitude
                        </label>
                        <input type="text" placeholder="e.g. 129°12.5'E" />
                      </div>
                      <div className="form-group">
                        <label>
                          Course
                        </label>
                        <input type="text" placeholder="e.g. 245°T" />
                      </div>
                      <div className="form-group">
                        <label>
                          Speed (kts)
                        </label>
                        <input type="number" placeholder="12.5" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Log Entry
                      </label>
                      <textarea placeholder="Describe the event in detail..." style={{ minHeight: '80px' }}></textarea>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Record Entry
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-nightorders' ? ' active' : ''}`} id="s-nightorders">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Night Orders
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div style={{ padding: '20px 22px' }}>
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-moon"></i>
                      <div>
                        <strong>
                          Night Orders:
                        </strong>
                        Standing and voyage-specific night orders from the Master. All watchkeepers must read and sign before commencing night watch.
                      </div>
                    </div>
                    <div className="card" style={{ marginTop: '10px' }}>
                      <div className="ch">
                        <h3>
                          Standing Night Orders
                        </h3>
                        <div className="ca">
                          <span className="status status-good">
                            Effective
                          </span>
                        </div>
                      </div>
                      <div style={{ padding: '16px 22px', fontSize: '13px', lineHeight: '1.7' }}>
                        <p>
                          <strong>
                            1.
                          </strong>
                          Call me immediately if visibility falls below 3 nautical miles.
                        </p>
                        <p>
                          <strong>
                            2.
                          </strong>
                          Call me if any vessel approaches within CPA of 2 NM or TCPA less than 15 minutes.
                        </p>
                        <p>
                          <strong>
                            3.
                          </strong>
                          Call me if the wind exceeds Force 7 or sea state deteriorates significantly.
                        </p>
                        <p>
                          <strong>
                            4.
                          </strong>
                          Call me before any course alteration greater than 10 degrees.
                        </p>
                        <p>
                          <strong>
                            5.
                          </strong>
                          Call me if there is any doubt regarding the safety of navigation.
                        </p>
                        <p>
                          <strong>
                            6.
                          </strong>
                          Call me if any navigational equipment malfunctions.
                        </p>
                        <p>
                          <strong>
                            7.
                          </strong>
                          Call me if any security-related incident occurs.
                        </p>
                        <p>
                          <strong>
                            8.
                          </strong>
                          Maintain proper lookout at all times per COLREGS Rule 5.
                        </p>
                        <p>
                          <strong>
                            9.
                          </strong>
                          Record position fixes every 30 minutes during night watches.
                        </p>
                        <p>
                          <strong>
                            10.
                          </strong>
                          Check UMS alarm status at E/R at each watch relief.
                        </p>
                        <p style={{ marginTop: '16px' }}>
                          <strong>
                            Master:
                          </strong>
                          Capt. Anderson, James &nbsp;
                          <strong>
                            Date:
                          </strong>
                          01-Jun-2026
                        </p>
                      </div>
                    </div>
                    <div className="card" style={{ marginTop: '16px' }}>
                      <div className="ch">
                        <h3>
                          Voyage Night Orders — 19 Jun 2026
                        </h3>
                        <div className="ca">
                          <span className="status status-">
                            Current
                          </span>
                        </div>
                      </div>
                      <div style={{ padding: '16px 22px', fontSize: '13px', lineHeight: '1.7' }}>
                        <p>
                          <strong>
                            Voyage:
                          </strong>
                          Busan → Shanghai &nbsp;
                          <strong>
                            ETA:
                          </strong>
                          21-Jun-2026 08:00 LT
                        </p>
                        <p>
                          <strong>
                            Special Instructions:
                          </strong>
                        </p>
                        <p>
                          1. TSS Korea Strait — maintain designated traffic lane, monitor VHF Ch.16 and Ch.12 (Busan VTS).
                        </p>
                        <p>
                          2. Heavy fishing activity expected between 34°N and 33°N — maintain extra vigilance and use radar overlay.
                        </p>
                        <p>
                          3. Current set expected 0.5-1.0 kt NW — check for set and drift during night fixes.
                        </p>
                        <p>
                          4. Reduce speed if overtaking fishing vessels in restricted waters.
                        </p>
                        <p style={{ marginTop: '16px' }}>
                          <strong>
                            Master:
                          </strong>
                          Capt. Anderson &nbsp;
                          <strong>
                            Time:
                          </strong>
                          19:30 UTC
                        </p>
                      </div>
                    </div>
                    <h4 style={{ margin: '20px 0 10px', fontSize: '14px' }}>
                      Acknowledgment
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Watch
                          </th>
                          <th>
                            OOW
                          </th>
                          <th>
                            Read & Signed
                          </th>
                          <th>
                            Time
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            2000-0000
                          </td>
                          <td>
                            3/O Park
                          </td>
                          <td>
                            <span className="status status-good">
                              Signed
                            </span>
                          </td>
                          <td>
                            19:45
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            0000-0400
                          </td>
                          <td>
                            2/O Johnson
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <button className="btn btn-sm btn-primary">
                              Sign
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            0400-0800
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <span className="status status-warning">
                              Pending
                            </span>
                          </td>
                          <td>
                            —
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
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-marpol' ? ' active' : ''}`} id="s-marpol">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      MARPOL Compliance
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['mp'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('mp', 0)}>
                      Overview
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['mp'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('mp', 1)}>
                      Garbage Record
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['mp'] ?? 0) === 0 ? ' active' : ''}`} id="mp-0">
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          Oil Record Book
                        </h4>
                        <div className="value">
                          Current
                        </div>
                        <div className="sub">
                          Last entry: Today
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Garbage Record
                        </h4>
                        <div className="value">
                          Current
                        </div>
                        <div className="sub">
                          Last entry: Today
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          SOPEP
                        </h4>
                        <div className="value">
                          Valid
                        </div>
                        <div className="sub">
                          Rev. 3 — Jan 2026
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Ballast Water
                        </h4>
                        <div className="value">
                          Compliant
                        </div>
                        <div className="sub">
                          BWM Plan current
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
                            Annex I — Oil
                          </td>
                          <td>
                            Oil Record Book Part I
                          </td>
                          <td>
                            19-Jun-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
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
                            Annex IV — Sewage
                          </td>
                          <td>
                            Sewage Record
                          </td>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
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
                            Annex V — Garbage
                          </td>
                          <td>
                            Garbage Record Book
                          </td>
                          <td>
                            19-Jun-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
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
                            Annex VI — Air
                          </td>
                          <td>
                            Ozone Depleting Sub. Record
                          </td>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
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
                            BWM Convention
                          </td>
                          <td>
                            Ballast Water Record Book
                          </td>
                          <td>
                            17-Jun-2026
                          </td>
                          <td>
                            <span className="status status-good">
                              Current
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
                  <div className={`tp${(portalHandlers.activeTabs['mp'] ?? 0) === 1 ? ' active' : ''}`} id="mp-1">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-leaf"></i>
                      <div>
                        <strong>
                          MARPOL Annex V:
                        </strong>
                        Record all garbage discharges, whether to sea (where permitted), shore reception, or incineration.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Time (UTC)
                        </label>
                        <input type="time" value="10:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          Position
                        </label>
                        <input type="text" placeholder="e.g. 35°04.2'N 129°12.5'E" />
                      </div>
                      <div className="form-group">
                        <label>
                          Disposal Method
                        </label>
                        <select>
                          <option>
                            Discharged to Shore Reception
                          </option>
                          <option>
                            Discharged to Sea (Food waste, >12nm)
                          </option>
                          <option>
                            Incinerated
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Category
                        </label>
                        <select>
                          <option>
                            A — Plastics
                          </option>
                          <option>
                            B — Food Waste
                          </option>
                          <option>
                            C — Domestic Waste
                          </option>
                          <option>
                            D — Cooking Oil
                          </option>
                          <option>
                            E — Incinerator Ashes
                          </option>
                          <option>
                            F — Operational Waste
                          </option>
                          <option>
                            I — E-waste
                          </option>
                          <option>
                            J — Cargo Residues (Non-HME)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Estimated Amount (m³)
                        </label>
                        <input type="number" placeholder="0.5" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Remarks
                      </label>
                      <textarea placeholder="Any additional notes..."></textarea>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Record Entry
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-resthours' ? ' active' : ''}`} id="s-resthours">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Hours of Rest
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('hr', 0)}>
                      My Rest Hours
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['hr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('hr', 1)}>
                      Record Hours
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 0 ? ' active' : ''}`} id="hr-0">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-bed"></i>
                      <div>
                        <strong>
                          MLC 2006 / STCW:
                        </strong>
                        Minimum 10 hours rest in any 24h period (may be divided into max 2 periods, one ≥ 6h). Minimum 77 hours in any 7-day period.
                      </div>
                    </div>
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          Last 24h Rest
                        </h4>
                        <div className="value">
                          10.5h
                        </div>
                        <div className="sub">
                          Compliant (min 10h)
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Last 7 Days
                        </h4>
                        <div className="value">
                          78.5h
                        </div>
                        <div className="sub">
                          Compliant (min 77h)
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Work Today
                        </h4>
                        <div className="value">
                          8.0h
                        </div>
                        <div className="sub">
                          0800-1200, 2000-0000
                        </div>
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      My Hours — This Week
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Work Period 1
                          </th>
                          <th>
                            Work Period 2
                          </th>
                          <th>
                            Work Period 3
                          </th>
                          <th>
                            Total Work
                          </th>
                          <th>
                            Total Rest
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            19-Jun (Today)
                          </td>
                          <td>
                            0800-1200
                          </td>
                          <td>
                            2000-0000
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            8.0h
                          </td>
                          <td>
                            16.0h
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            18-Jun
                          </td>
                          <td>
                            0800-1200
                          </td>
                          <td>
                            1400-1600
                          </td>
                          <td>
                            2000-0000
                          </td>
                          <td>
                            10.0h
                          </td>
                          <td>
                            14.0h
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            17-Jun
                          </td>
                          <td>
                            0800-1200
                          </td>
                          <td>
                            2000-0000
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            8.0h
                          </td>
                          <td>
                            16.0h
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            16-Jun
                          </td>
                          <td>
                            0800-1200
                          </td>
                          <td>
                            1400-1700
                          </td>
                          <td>
                            2000-0000
                          </td>
                          <td>
                            11.0h
                          </td>
                          <td>
                            13.0h
                          </td>
                          <td>
                            <span className="status status-good">
                              OK
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            15-Jun
                          </td>
                          <td>
                            0600-1200
                          </td>
                          <td>
                            1400-1600
                          </td>
                          <td>
                            2000-0000
                          </td>
                          <td>
                            12.0h
                          </td>
                          <td>
                            12.0h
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
                  <div className={`tp${(portalHandlers.activeTabs['hr'] ?? 0) === 1 ? ' active' : ''}`} id="hr-1">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Crew Member
                        </label>
                        <input type="text" value="3/O Park, Min-jun" readOnly />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Work Periods
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Period 1 Start
                        </label>
                        <input type="time" value="08:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          Period 1 End
                        </label>
                        <input type="time" value="12:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          Period 2 Start
                        </label>
                        <input type="time" value="20:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          Period 2 End
                        </label>
                        <input type="time" value="00:00" />
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Period 3 Start (if any)
                        </label>
                        <input type="time" />
                      </div>
                      <div className="form-group">
                        <label>
                          Period 3 End
                        </label>
                        <input type="time" />
                      </div>
                      <div className="form-group">
                        <label>
                          Total Work Hours
                        </label>
                        <input type="text" value="8.0" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Total Rest Hours
                        </label>
                        <input type="text" value="16.0" readOnly />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Comments
                      </label>
                      <textarea placeholder="e.g. Drill participation, emergency duties..."></textarea>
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
              <div className={`screen${portalHandlers.activeScreen === 's-enclosedspace' ? ' active' : ''}`} id="s-enclosedspace">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Enclosed Space Entry
                    </h3>
                    <div className="ca">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-plus"></i>
                        Request Entry Permit
                      </button>
                    </div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['es'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('es', 0)}>
                      Active Permits
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['es'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('es', 1)}>
                      New Entry Permit
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['es'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('es', 2)}>
                      Close Entry
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['es'] ?? 0) === 0 ? ' active' : ''}`} id="es-0">
                    <div className="alert-box alert-danger">
                      <i className="fa-solid fa-door-closed"></i>
                      <div>
                        <strong>
                          WARNING:
                        </strong>
                        Enclosed space entry is one of the highest-risk activities on board. NEVER enter without a valid permit, atmosphere testing, and rescue team standing by.
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Permit No.
                          </th>
                          <th>
                            Space
                          </th>
                          <th>
                            Purpose
                          </th>
                          <th>
                            Entry Team
                          </th>
                          <th>
                            Rescue Team
                          </th>
                          <th>
                            Valid Until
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
                            ESE-2026-012
                          </td>
                          <td>
                            No.3 DB Tank Port
                          </td>
                          <td>
                            Internal inspection
                          </td>
                          <td>
                            Bosun + AB Kim
                          </td>
                          <td>
                            3/O Park + AB Lee
                          </td>
                          <td>
                            19-Jun 16:00
                          </td>
                          <td>
                            <span className="status status-">
                              Active
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                            <button className="btn btn-sm btn-primary">
                              Close
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '20px 0 10px', fontSize: '14px' }}>
                      Recent Entries (Closed)
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Permit No.
                          </th>
                          <th>
                            Space
                          </th>
                          <th>
                            Date
                          </th>
                          <th>
                            Duration
                          </th>
                          <th>
                            Result
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            ESE-2026-011
                          </td>
                          <td>
                            Fore Peak Tank
                          </td>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            2h 15min
                          </td>
                          <td>
                            <span className="status status-good">
                              Safe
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
                            ESE-2026-010
                          </td>
                          <td>
                            Cargo Hold No.2
                          </td>
                          <td>
                            10-Jun-2026
                          </td>
                          <td>
                            3h 30min
                          </td>
                          <td>
                            <span className="status status-good">
                              Safe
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
                  <div className={`tp${(portalHandlers.activeTabs['es'] ?? 0) === 1 ? ' active' : ''}`} id="es-1">
                    <div className="alert-box alert-danger">
                      <i className="fa-solid fa-exclamation-triangle"></i>
                      <div>
                        <strong>
                          MANDATORY:
                        </strong>
                        Complete ALL sections. This permit requires Master's approval before any entry.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Permit No.
                        </label>
                        <input type="text" value="ESE-2026-013" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Space to be Entered
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            Ballast Tank
                          </option>
                          <option>
                            Cargo Hold
                          </option>
                          <option>
                            Fore Peak Tank
                          </option>
                          <option>
                            Aft Peak Tank
                          </option>
                          <option>
                            Chain Locker
                          </option>
                          <option>
                            Void Space
                          </option>
                          <option>
                            Cofferdam
                          </option>
                          <option>
                            Duct Keel
                          </option>
                          <option>
                            Pump Room
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Specific Location
                        </label>
                        <input type="text" placeholder="e.g. No.3 DB Tank Port" />
                      </div>
                      <div className="form-group">
                        <label>
                          Purpose of Entry
                        </label>
                        <input type="text" placeholder="e.g. Internal inspection, cleaning" />
                      </div>
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Estimated Duration
                        </label>
                        <input type="text" placeholder="e.g. 2 hours" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Pre-Entry Checks
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Space isolated (valves locked, blanked)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Space cleaned / gas-freed (if applicable)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Ventilation running (minimum 24 hours or as required)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Atmosphere tested — O2: ___% (20.9% required)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Atmosphere tested — HC: ___% LEL (&lt; 1% required)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Atmosphere tested — H2S: ___ ppm (&lt; 5 ppm required)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Atmosphere tested — CO: ___ ppm (&lt; 25 ppm required)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Risk Assessment completed
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Toolbox talk conducted
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Rescue team briefed and standing by
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Communication equipment tested
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      BA sets / EEBD at entry point
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Rescue harness and lifeline ready
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Lighting adequate
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Entry Team Leader
                        </label>
                        <input type="text" placeholder="Name and rank" />
                      </div>
                      <div className="form-group">
                        <label>
                          Entry Team Members
                        </label>
                        <input type="text" placeholder="Names and ranks" />
                      </div>
                      <div className="form-group">
                        <label>
                          Rescue Team Leader
                        </label>
                        <input type="text" placeholder="Name and rank" />
                      </div>
                      <div className="form-group">
                        <label>
                          Standby Person
                        </label>
                        <input type="text" placeholder="Name — remains at entry point" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Atmosphere Readings
                      </label>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          O2 (%)
                        </label>
                        <input type="number" step="0.1" placeholder="20.9" />
                      </div>
                      <div className="form-group">
                        <label>
                          HC (% LEL)
                        </label>
                        <input type="number" step="0.1" placeholder="0" />
                      </div>
                      <div className="form-group">
                        <label>
                          H2S (ppm)
                        </label>
                        <input type="number" step="0.1" placeholder="0" />
                      </div>
                      <div className="form-group">
                        <label>
                          CO (ppm)
                        </label>
                        <input type="number" step="0.1" placeholder="0" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Approved By
                      </label>
                      <select>
                        <option>
                          Master — Capt. Anderson
                        </option>
                      </select>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Submit for Master Approval
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-print"></i>
                        Print Permit
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['es'] ?? 0) === 2 ? ' active' : ''}`} id="es-2">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-clipboard-check"></i>
                      <div>
                        <strong>
                          Close Entry Permit:
                        </strong>
                        After all personnel have exited the space, close the permit with atmosphere readings, completion notes, evidence, and submit to Master for acknowledgment.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Permit No.
                        </label>
                        <select>
                          <option>
                            Select active permit...
                          </option>
                          <option>
                            ESE-2026-012 — No.3 DB Tank Port (Internal inspection)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Closed By
                        </label>
                        <input type="text" value="3/O Park, Min-jun" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Entry Start Time
                        </label>
                        <input type="datetime-local" value="2026-06-19T09:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          Entry End Time
                        </label>
                        <input type="datetime-local" value="2026-06-19T13:30" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Exit Verification Checklist
                    </h4>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      All personnel have exited the space
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      All personnel accounted for (headcount verified)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      All tools and equipment removed from space
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Space access secured and locked
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Ventilation stopped / restored to normal
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Entry point sealed / manhole cover replaced
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Rescue equipment stowed
                    </div>
                    <div className="form-group" style={{ marginTop: '14px' }}>
                      <label>
                        Final Atmosphere Readings (on exit)
                      </label>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          O2 (%)
                        </label>
                        <input type="number" step="0.1" placeholder="20.9" />
                      </div>
                      <div className="form-group">
                        <label>
                          HC (% LEL)
                        </label>
                        <input type="number" step="0.1" placeholder="0" />
                      </div>
                      <div className="form-group">
                        <label>
                          H2S (ppm)
                        </label>
                        <input type="number" step="0.1" placeholder="0" />
                      </div>
                      <div className="form-group">
                        <label>
                          CO (ppm)
                        </label>
                        <input type="number" step="0.1" placeholder="0" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Work Completion Summary
                      </label>
                      <textarea placeholder="Describe what was done inside the space, findings, condition of the space..." style={{ minHeight: '80px' }}></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Any Deficiencies / Follow-up Required
                      </label>
                      <textarea placeholder="Note any structural issues, coating damage, or follow-up work needed..."></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Evidence
                      </label>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Photo Evidence
                        </label>
                        <button className="btn btn-outline">
                          <i className="fa-solid fa-camera"></i>
                          Upload Photos
                        </button>
                      </div>
                      <div className="form-group">
                        <label>
                          Atmosphere Test Records
                        </label>
                        <button className="btn btn-outline">
                          <i className="fa-solid fa-paperclip"></i>
                          Attach Records
                        </button>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Submit Closure To
                      </label>
                      <select>
                        <option>
                          Master — Capt. Anderson
                        </option>
                      </select>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Entry Closure
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-certs' ? ' active' : ''}`} id="s-certs">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      My Certificates
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div style={{ padding: '20px 22px' }}>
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
                            Issued By
                          </th>
                          <th>
                            Issue Date
                          </th>
                          <th>
                            Expiry Date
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
                            COC — Officer in Charge of Nav Watch
                          </td>
                          <td>
                            KR-OOW-2024-5567
                          </td>
                          <td>
                            Korea Maritime Admin
                          </td>
                          <td>
                            15-Mar-2024
                          </td>
                          <td>
                            15-Mar-2029
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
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
                            GMDSS GOC
                          </td>
                          <td>
                            GOC-KR-8832
                          </td>
                          <td>
                            Korea Maritime Admin
                          </td>
                          <td>
                            20-Mar-2024
                          </td>
                          <td>
                            20-Mar-2029
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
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
                            STCW Basic Safety Training
                          </td>
                          <td>
                            BST-KR-11245
                          </td>
                          <td>
                            Korea Maritime Admin
                          </td>
                          <td>
                            01-Jan-2024
                          </td>
                          <td>
                            01-Jan-2029
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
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
                            Advanced Fire Fighting
                          </td>
                          <td>
                            AFF-KR-4421
                          </td>
                          <td>
                            Korea Maritime Training
                          </td>
                          <td>
                            10-Feb-2024
                          </td>
                          <td>
                            10-Feb-2029
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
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
                            Medical First Aid (MFA)
                          </td>
                          <td>
                            MFA-KR-3378
                          </td>
                          <td>
                            Korea Maritime Training
                          </td>
                          <td>
                            15-Feb-2024
                          </td>
                          <td>
                            15-Feb-2029
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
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
                            Proficiency in Survival Craft
                          </td>
                          <td>
                            PSC-KR-6612
                          </td>
                          <td>
                            Korea Maritime Training
                          </td>
                          <td>
                            20-Feb-2024
                          </td>
                          <td>
                            20-Feb-2029
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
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
                            Ship Security Officer (SSO)
                          </td>
                          <td>
                            SSO-KR-2245
                          </td>
                          <td>
                            Korea Maritime Training
                          </td>
                          <td>
                            01-Mar-2024
                          </td>
                          <td>
                            01-Mar-2029
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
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
                            ECDIS Type-Specific
                          </td>
                          <td>
                            ECDIS-JRC-882
                          </td>
                          <td>
                            JRC Training Centre
                          </td>
                          <td>
                            05-Mar-2024
                          </td>
                          <td>
                            05-Mar-2029
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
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
                            Seaman's Book
                          </td>
                          <td>
                            SB-KR-2024-8821
                          </td>
                          <td>
                            Korea Maritime Admin
                          </td>
                          <td>
                            01-Jan-2024
                          </td>
                          <td>
                            01-Jan-2034
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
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
                            Yellow Fever Vaccination
                          </td>
                          <td>
                            VAX-YF-5543
                          </td>
                          <td>
                            Seoul Medical Centre
                          </td>
                          <td>
                            10-Jan-2024
                          </td>
                          <td>
                            Lifetime
                          </td>
                          <td>
                            <span className="status status-good">
                              Valid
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
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-familiarization' ? ' active' : ''}`} id="s-familiarization">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Familiarization
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div style={{ padding: '20px 22px' }}>
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-chalkboard-user"></i>
                      <div>
                        <strong>
                          Familiarization Status:
                        </strong>
                        All mandatory familiarization items completed. Safety equipment familiarization due for new joiners at Busan crew change.
                      </div>
                    </div>
                    <h4 style={{ marginBottom: '10px', fontSize: '14px' }}>
                      My Familiarization Record
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Topic
                          </th>
                          <th>
                            Completed Date
                          </th>
                          <th>
                            Conducted By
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
                            Ship-Specific Safety Familiarization
                          </td>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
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
                            Emergency Duties & Muster Station
                          </td>
                          <td>
                            01-Jun-2026
                          </td>
                          <td>
                            Master Anderson
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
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
                            LSA Equipment Locations & Operation
                          </td>
                          <td>
                            02-Jun-2026
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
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
                            FFA Equipment & Fire Stations
                          </td>
                          <td>
                            02-Jun-2026
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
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
                            Bridge Equipment & ECDIS
                          </td>
                          <td>
                            03-Jun-2026
                          </td>
                          <td>
                            2/O Johnson
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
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
                            ISPS Security Procedures
                          </td>
                          <td>
                            03-Jun-2026
                          </td>
                          <td>
                            Master Anderson
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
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
                            SOPEP / SMPEP Procedures
                          </td>
                          <td>
                            04-Jun-2026
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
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
                            Enclosed Space Entry Procedures
                          </td>
                          <td>
                            04-Jun-2026
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            <span className="status status-good">
                              Complete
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
                    <h4 style={{ margin: '20px 0 10px', fontSize: '14px' }}>
                      Conduct Familiarization (for New Joiners)
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Crew Member
                        </label>
                        <select>
                          <option>
                            Select new joiner...
                          </option>
                          <option>
                            AB Nguyen, Tuan (joining Busan)
                          </option>
                          <option>
                            OS Garcia, Carlos (joining Busan)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Topic
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            LSA Equipment Locations & Operation
                          </option>
                          <option>
                            FFA Equipment & Fire Stations
                          </option>
                          <option>
                            Emergency Duties & Muster Station
                          </option>
                          <option>
                            EEBD & BA Set Operation
                          </option>
                          <option>
                            Safety Equipment Locations
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Conducted By
                        </label>
                        <input type="text" value="3/O Park, Min-jun" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Notes / Topics Covered
                      </label>
                      <textarea placeholder="Details of familiarization conducted..."></textarea>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Record Familiarization
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-appraisal' ? ' active' : ''}`} id="s-appraisal">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Appraisal
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div style={{ padding: '20px 22px' }}>
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-star"></i>
                      <div>
                        <strong>
                          Performance Review:
                        </strong>
                        Appraisals are conducted by C/O and Master. View your latest appraisal and training recommendations below.
                      </div>
                    </div>
                    <div className="kpi-grid">
                      <div className="kpi-card green">
                        <h4>
                          Overall Rating
                        </h4>
                        <div className="value">
                          4.2/5
                        </div>
                        <div className="sub">
                          Above Average
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Contract Period
                        </h4>
                        <div className="value">
                          6 months
                        </div>
                        <div className="sub">
                          Jun 2026 — Dec 2026
                        </div>
                      </div>
                      <div className="kpi-card teal">
                        <h4>
                          Sea Service
                        </h4>
                        <div className="value">
                          18 months
                        </div>
                        <div className="sub">
                          Total as 3/O
                        </div>
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Latest Appraisal — Q2 2026
                    </h4>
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
                            Safety Equipment Knowledge
                          </td>
                          <td>
                            <span className="status status-good">
                              Excellent
                            </span>
                          </td>
                          <td>
                            Thorough knowledge of all LSA/FFA equipment
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Drill Conduct & Planning
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
                            </span>
                          </td>
                          <td>
                            Well-organized drills, good crew engagement
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Navigation Watch-keeping
                          </td>
                          <td>
                            <span className="status status-good">
                              Good
                            </span>
                          </td>
                          <td>
                            Competent and vigilant OOW
                          </td>
                        </tr>
                        <tr>
                          <td>
                            ISPS Security Duties
                          </td>
                          <td>
                            <span className="status status-good">
                              Very Good
                            </span>
                          </td>
                          <td>
                            Diligent in security rounds and documentation
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Leadership & Communication
                          </td>
                          <td>
                            <span className="status status-info">
                              Satisfactory
                            </span>
                          </td>
                          <td>
                            Improving — continue developing crew management skills
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Emergency Response
                          </td>
                          <td>
                            <span className="status status-good">
                              Very Good
                            </span>
                          </td>
                          <td>
                            Quick and appropriate response in emergency scenarios
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <h4 style={{ margin: '20px 0 10px', fontSize: '14px' }}>
                      Training Recommendations
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Course
                          </th>
                          <th>
                            Priority
                          </th>
                          <th>
                            Recommended By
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
                            Bridge Resource Management (BRM) Refresher
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
                          </td>
                          <td>
                            Master Anderson
                          </td>
                          <td>
                            Dec-2026
                          </td>
                          <td>
                            <span className="status status-info">
                              Planned
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Leadership & Teamwork Course
                          </td>
                          <td>
                            <span className="status status-info">
                              Low
                            </span>
                          </td>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            2027
                          </td>
                          <td>
                            <span className="status status-info">
                              Recommended
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-deficiency' ? ' active' : ''}`} id="s-deficiency">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Deficiency Log
                    </h3>
                    <div className="ca">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-plus"></i>
                        Report Deficiency
                      </button>
                    </div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('df', 0)}>
                      Open
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('df', 1)}>
                      Closed
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('df', 2)}>
                      Report New
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['df'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => portalHandlers.onTab('df', 3)}>
                      Close Deficiency
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 0 ? ' active' : ''}`} id="df-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Def. No.
                          </th>
                          <th>
                            Category
                          </th>
                          <th>
                            Description
                          </th>
                          <th>
                            Location
                          </th>
                          <th>
                            Reported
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
                            DEF-2026-045
                          </td>
                          <td>
                            <span className="status status-warning">
                              FFA
                            </span>
                          </td>
                          <td>
                            Fire extinguisher bracket loose — CO2 ext. #18
                          </td>
                          <td>
                            E/R Upper Platform
                          </td>
                          <td>
                            18-Jun-2026
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
                          </td>
                          <td>
                            <span className="status status-">
                              Open
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                            <button className="btn btn-sm btn-primary">
                              Update
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            DEF-2026-042
                          </td>
                          <td>
                            <span className="status status-info">
                              LSA
                            </span>
                          </td>
                          <td>
                            Immersion suit #14 zipper needs repair
                          </td>
                          <td>
                            Cabin 14
                          </td>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
                          </td>
                          <td>
                            <span className="status status-">
                              Open
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                            <button className="btn btn-sm btn-primary">
                              Update
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            DEF-2026-038
                          </td>
                          <td>
                            <span className="status status-danger">
                              Safety
                            </span>
                          </td>
                          <td>
                            Handrail loose on boat deck stbd side
                          </td>
                          <td>
                            Boat Deck Stbd
                          </td>
                          <td>
                            10-Jun-2026
                          </td>
                          <td>
                            <span className="status status-danger">
                              High
                            </span>
                          </td>
                          <td>
                            <span className="status status-warning">
                              In Progress
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                            <button className="btn btn-sm btn-primary">
                              Update
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 1 ? ' active' : ''}`} id="df-1">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Def. No.
                          </th>
                          <th>
                            Category
                          </th>
                          <th>
                            Description
                          </th>
                          <th>
                            Reported
                          </th>
                          <th>
                            Closed
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            DEF-2026-035
                          </td>
                          <td>
                            <span className="status status-info">
                              EEBD
                            </span>
                          </td>
                          <td>
                            EEBD location sign faded — E/R lower platform
                          </td>
                          <td>
                            05-Jun-2026
                          </td>
                          <td>
                            08-Jun-2026
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            DEF-2026-030
                          </td>
                          <td>
                            <span className="status status-warning">
                              FFA
                            </span>
                          </td>
                          <td>
                            Fire hose nozzle damaged — station #8
                          </td>
                          <td>
                            28-May-2026
                          </td>
                          <td>
                            02-Jun-2026
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            DEF-2026-028
                          </td>
                          <td>
                            <span className="status status-info">
                              Security
                            </span>
                          </td>
                          <td>
                            CCTV camera #3 image quality poor
                          </td>
                          <td>
                            25-May-2026
                          </td>
                          <td>
                            30-May-2026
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
                  <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 2 ? ' active' : ''}`} id="df-2">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Deficiency No.
                        </label>
                        <input type="text" value="DEF-2026-046" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Category
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            LSA
                          </option>
                          <option>
                            FFA
                          </option>
                          <option>
                            Safety — General
                          </option>
                          <option>
                            EEBD / BA
                          </option>
                          <option>
                            Security
                          </option>
                          <option>
                            Navigation
                          </option>
                          <option>
                            Structural
                          </option>
                          <option>
                            PPE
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
                        <input type="text" placeholder="Exact location on vessel" />
                      </div>
                      <div className="form-group">
                        <label>
                          Priority
                        </label>
                        <select>
                          <option>
                            Low
                          </option>
                          <option selected>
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
                      <div className="form-group">
                        <label>
                          Date Found
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Reported By
                        </label>
                        <input type="text" value="3/O Park, Min-jun" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Description
                      </label>
                      <textarea placeholder="Describe the deficiency in detail..." style={{ minHeight: '80px' }}></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Immediate Action Taken
                      </label>
                      <textarea placeholder="Any immediate corrective action..."></textarea>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Submit Deficiency
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-camera"></i>
                        Attach Photo
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['df'] ?? 0) === 3 ? ' active' : ''}`} id="df-3">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-clipboard-check"></i>
                      <div>
                        <strong>
                          Close Deficiency:
                        </strong>
                        When a deficiency has been rectified, close it with evidence, notes on the corrective action taken, and submit to C/O for acknowledgment.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Deficiency No.
                        </label>
                        <select>
                          <option>
                            Select open deficiency...
                          </option>
                          <option>
                            DEF-2026-045 — Fire extinguisher bracket loose
                          </option>
                          <option>
                            DEF-2026-042 — Immersion suit #14 zipper
                          </option>
                          <option>
                            DEF-2026-038 — Handrail loose boat deck
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Closed By
                        </label>
                        <input type="text" value="3/O Park, Min-jun" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Date Rectified
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Rectified By
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            Bosun Tanaka
                          </option>
                          <option>
                            AB Kim Seung-ho
                          </option>
                          <option>
                            AB Lee Dong-wook
                          </option>
                          <option>
                            ETO (electrical items)
                          </option>
                          <option>
                            Shore contractor
                          </option>
                        </select>
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Closure Details
                    </h4>
                    <div className="form-group">
                      <label>
                        Corrective Action Taken
                      </label>
                      <textarea placeholder="Describe exactly what was done to rectify the deficiency..." style={{ minHeight: '80px' }}></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Verification Notes
                      </label>
                      <textarea placeholder="How was the repair verified? Was it tested/inspected after repair?"></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Parts / Materials Used
                      </label>
                      <textarea placeholder="List any spare parts or materials used for the repair..."></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Evidence
                      </label>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Before Photo
                        </label>
                        <button className="btn btn-outline">
                          <i className="fa-solid fa-camera"></i>
                          Upload Before
                        </button>
                      </div>
                      <div className="form-group">
                        <label>
                          After Photo
                        </label>
                        <button className="btn btn-outline">
                          <i className="fa-solid fa-camera"></i>
                          Upload After
                        </button>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Submit Closure To
                      </label>
                      <select>
                        <option>
                          Select officer...
                        </option>
                        <option>
                          C/O — Mr. Williams
                        </option>
                        <option>
                          Master — Capt. Anderson
                        </option>
                      </select>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Deficiency Closure
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-incidents' ? ' active' : ''}`} id="s-incidents">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Incident Reporting
                    </h3>
                    <div className="ca">
                      <button className="btn btn-danger">
                        <i className="fa-solid fa-plus"></i>
                        Report Incident
                      </button>
                    </div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ir'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('ir', 0)}>
                      Recent Incidents
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ir'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('ir', 1)}>
                      Report New
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['ir'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => portalHandlers.onTab('ir', 2)}>
                      Close Incident
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ir'] ?? 0) === 0 ? ' active' : ''}`} id="ir-0">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Inc. No.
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
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            INC-2026-008
                          </td>
                          <td>
                            17-Jun-2026
                          </td>
                          <td>
                            <span className="status status-warning">
                              Near Miss
                            </span>
                          </td>
                          <td>
                            Crew member slipped on wet deck — no injury
                          </td>
                          <td>
                            <span className="status status-info">
                              Low
                            </span>
                          </td>
                          <td>
                            <span className="status status-">
                              Open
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
                            INC-2026-007
                          </td>
                          <td>
                            12-Jun-2026
                          </td>
                          <td>
                            <span className="status status-warning">
                              Near Miss
                            </span>
                          </td>
                          <td>
                            Unsecured tool fell from height during mast work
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
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            INC-2026-006
                          </td>
                          <td>
                            05-Jun-2026
                          </td>
                          <td>
                            <span className="status status-danger">
                              Injury
                            </span>
                          </td>
                          <td>
                            AB cut hand while splicing wire — first aid given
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
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ir'] ?? 0) === 1 ? ' active' : ''}`} id="ir-1">
                    <div className="alert-box alert-danger">
                      <i className="fa-solid fa-triangle-exclamation"></i>
                      <div>
                        <strong>
                          Report ALL incidents
                        </strong>
                        including near misses. Early reporting prevents serious injuries. No blame culture — your safety matters.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Incident No.
                        </label>
                        <input type="text" value="INC-2026-009" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Date & Time
                        </label>
                        <input type="datetime-local" value="2026-06-19T10:00" />
                      </div>
                      <div className="form-group">
                        <label>
                          Type
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            Near Miss
                          </option>
                          <option>
                            Minor Injury
                          </option>
                          <option>
                            Serious Injury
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
                          <option>
                            Navigational
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Location
                        </label>
                        <input type="text" placeholder="Where did it happen?" />
                      </div>
                      <div className="form-group">
                        <label>
                          Person(s) Involved
                        </label>
                        <input type="text" placeholder="Names and ranks" />
                      </div>
                      <div className="form-group">
                        <label>
                          Severity
                        </label>
                        <select>
                          <option>
                            Low
                          </option>
                          <option selected>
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
                    <div className="form-group">
                      <label>
                        Description
                      </label>
                      <textarea placeholder="Describe what happened..." style={{ minHeight: '100px' }}></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Immediate Actions Taken
                      </label>
                      <textarea placeholder="What was done immediately after the incident?"></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Root Cause (if known)
                      </label>
                      <textarea placeholder="What caused the incident?"></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Corrective Actions Proposed
                      </label>
                      <textarea placeholder="What should be done to prevent recurrence?"></textarea>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-danger">
                        <i className="fa-solid fa-save"></i>
                        Submit Report
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-camera"></i>
                        Attach Photos
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['ir'] ?? 0) === 2 ? ' active' : ''}`} id="ir-2">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-clipboard-check"></i>
                      <div>
                        <strong>
                          Close Incident:
                        </strong>
                        After investigation and corrective actions are completed, close the incident with full documentation and submit to C/O for acknowledgment.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Incident No.
                        </label>
                        <select>
                          <option>
                            Select open incident...
                          </option>
                          <option>
                            INC-2026-008 — Crew slipped on wet deck
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Closed By
                        </label>
                        <input type="text" value="3/O Park, Min-jun" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Investigation Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Closure Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Investigation Summary
                    </h4>
                    <div className="form-group">
                      <label>
                        Root Cause Analysis
                      </label>
                      <textarea placeholder="What was the confirmed root cause of the incident?" style={{ minHeight: '80px' }}></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Corrective Actions Taken
                      </label>
                      <textarea placeholder="What corrective actions were implemented to prevent recurrence?"></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Preventive Measures
                      </label>
                      <textarea placeholder="What additional preventive measures were put in place?"></textarea>
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Root cause analysis completed
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" checked />
                      Corrective actions implemented
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Safety bulletin issued to crew (if applicable)
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Lessons learned shared at safety meeting
                    </div>
                    <div className="checklist-item">
                      <input type="checkbox" />
                      Follow-up inspection completed
                    </div>
                    <div className="form-group" style={{ marginTop: '14px' }}>
                      <label>
                        Evidence
                      </label>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Investigation Report
                        </label>
                        <button className="btn btn-outline">
                          <i className="fa-solid fa-paperclip"></i>
                          Attach Report
                        </button>
                      </div>
                      <div className="form-group">
                        <label>
                          Photo Evidence
                        </label>
                        <button className="btn btn-outline">
                          <i className="fa-solid fa-camera"></i>
                          Upload Photos
                        </button>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Submit Closure To
                      </label>
                      <select>
                        <option>
                          Select officer...
                        </option>
                        <option>
                          C/O — Mr. Williams
                        </option>
                        <option>
                          Master — Capt. Anderson
                        </option>
                      </select>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit Incident Closure
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-dailyreport' ? ' active' : ''}`} id="s-dailyreport">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Daily Report (3/O)
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['dy'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('dy', 0)}>
                      Today's Report
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['dy'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('dy', 1)}>
                      History
                    </button>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['dy'] ?? 0) === 0 ? ' active' : ''}`} id="dy-0">
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-file-lines"></i>
                      <div>
                        <strong>
                          3/O Daily Safety Report:
                        </strong>
                        Submit daily to C/O and Master summarizing safety activities, drills, inspections, and any issues.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Report Date
                        </label>
                        <input type="date" value="2026-06-19" />
                      </div>
                      <div className="form-group">
                        <label>
                          Reported By
                        </label>
                        <input type="text" value="3/O Park, Min-jun" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Vessel
                        </label>
                        <input type="text" value="MV Pacific Voyager" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Voyage
                        </label>
                        <input type="text" value="Busan → Shanghai" readOnly />
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Safety Activities Today
                    </h4>
                    <div className="form-group">
                      <label>
                        Inspections Completed
                      </label>
                      <textarea placeholder="e.g. Monthly LSA inspection — all items satisfactory. Fire hydrant check — all clear."></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Drills Conducted / Planned
                      </label>
                      <textarea placeholder="e.g. Abandon ship drill preparation for 22-Jun. Toolbox talk held for enclosed space entry."></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Safety Equipment Status
                      </label>
                      <textarea placeholder="e.g. All LSA/FFA in good order. CO2 system hydro test due Jul-2026. 4 pyro flares expiring."></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Security Status
                      </label>
                      <textarea placeholder="e.g. ISPS Level 1. Security rounds at 0600 — all clear. 2 visitors embarked (KR surveyor, Nav tech)."></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Incidents / Near Misses
                      </label>
                      <textarea placeholder="e.g. No incidents today. OR: Near miss — crew slipped on wet deck, area cordoned for cleaning."></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Permit to Work Status
                      </label>
                      <textarea placeholder="e.g. 3 active PTWs: Hot work deck repair, cold work lighting, enclosed space DB tank."></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Issues / Concerns
                      </label>
                      <textarea placeholder="e.g. Immersion suit #14 still pending repair. Handrail repair in progress — expected completion tomorrow."></textarea>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Submit Daily Report
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-eye"></i>
                        Preview
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['dy'] ?? 0) === 1 ? ' active' : ''}`} id="dy-1">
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
                            Incidents
                          </th>
                          <th>
                            PTW Active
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
                            18-Jun-2026
                          </td>
                          <td>
                            Fire hydrant inspection, visitor escort
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            2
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
                            17-Jun-2026
                          </td>
                          <td>
                            EEBD check, enclosed space permit issued
                          </td>
                          <td>
                            1 near miss
                          </td>
                          <td>
                            1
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
                            16-Jun-2026
                          </td>
                          <td>
                            BA set pressure checks, security drill prep
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            2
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
                            15-Jun-2026
                          </td>
                          <td>
                            Full LSA + FFA monthly inspection
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            1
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
                            14-Jun-2026
                          </td>
                          <td>
                            Pyrotechnics inventory, PPE issue to new AB
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            0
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
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-shorecomm' ? ' active' : ''}`} id="s-shorecomm">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Shore Communication
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(portalHandlers.activeTabs['sc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => portalHandlers.onTab('sc', 0)}>
                      Inbox
                    </button>
                    <button type="button" className={`tb${(portalHandlers.activeTabs['sc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => portalHandlers.onTab('sc', 1)}>
                      Compose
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
                            19-Jun-2026
                          </td>
                          <td>
                            DPA Office
                          </td>
                          <td>
                            Safety Bulletin #2026-15: Fire Detection System Update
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
                              View
                            </button>
                            <button className="btn btn-sm btn-outline">
                              Reply
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            18-Jun-2026
                          </td>
                          <td>
                            Fleet Safety Manager
                          </td>
                          <td>
                            Monthly Safety Report Template — Updated Jun 2026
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
                              View
                            </button>
                            <button className="btn btn-sm btn-outline">
                              Reply
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            17-Jun-2026
                          </td>
                          <td>
                            Classification Society (KR)
                          </td>
                          <td>
                            Annual Survey Schedule — Confirm LSA/FFA inspection dates
                          </td>
                          <td>
                            <span className="status status-warning">
                              Important
                            </span>
                          </td>
                          <td>
                            <span className="status status-good">
                              Read
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                            <button className="btn btn-sm btn-outline">
                              Reply
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            15-Jun-2026
                          </td>
                          <td>
                            Crewing Office
                          </td>
                          <td>
                            Crew Change Busan — Safety familiarization checklist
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
                              View
                            </button>
                            <button className="btn btn-sm btn-outline">
                              Reply
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['sc'] ?? 0) === 1 ? ' active' : ''}`} id="sc-1">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          To
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            DPA Office
                          </option>
                          <option>
                            Fleet Safety Manager
                          </option>
                          <option>
                            Crewing Office
                          </option>
                          <option>
                            Technical Superintendent
                          </option>
                          <option>
                            Classification Society
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          CC
                        </label>
                        <select>
                          <option>
                            None
                          </option>
                          <option>
                            Master — Capt. Anderson
                          </option>
                          <option>
                            C/O Williams
                          </option>
                        </select>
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
                            Important
                          </option>
                          <option>
                            Urgent
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Subject
                        </label>
                        <input type="text" placeholder="Message subject" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Message
                      </label>
                      <textarea placeholder="Type your message..." style={{ minHeight: '120px' }}></textarea>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-paper-plane"></i>
                        Send
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-paperclip"></i>
                        Attach File
                      </button>
                      <button className="btn btn-outline">
                        <i className="fa-solid fa-save"></i>
                        Save Draft
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-emergency' ? ' active' : ''}`} id="s-emergency">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Emergency Situations
                    </h3>
                    <div className="ca">
                      <button className="btn btn-danger">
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
                      <i className="fa-solid fa-exclamation-triangle"></i>
                      <div>
                        <strong>
                          EMERGENCY:
                        </strong>
                        Use this form to raise an emergency situation. Master and all officers will be immediately notified. For immediate danger, sound the General Alarm first.
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Emergency Type
                        </label>
                        <select>
                          <option>
                            Select...
                          </option>
                          <option>
                            Fire / Explosion
                          </option>
                          <option>
                            Flooding / Water Ingress
                          </option>
                          <option>
                            Collision
                          </option>
                          <option>
                            Grounding
                          </option>
                          <option>
                            Man Overboard
                          </option>
                          <option>
                            Abandon Ship
                          </option>
                          <option>
                            Cargo Emergency
                          </option>
                          <option>
                            Oil Spill / Pollution
                          </option>
                          <option>
                            Medical Emergency
                          </option>
                          <option>
                            Piracy / Armed Robbery
                          </option>
                          <option>
                            Security Threat (SSAS)
                          </option>
                          <option>
                            Steering Failure
                          </option>
                          <option>
                            Main Engine Failure
                          </option>
                          <option>
                            Structural Failure
                          </option>
                          <option>
                            Search & Rescue
                          </option>
                          <option>
                            Other
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Severity Level
                        </label>
                        <select>
                          <option>
                            Level 3 — Potential Threat
                          </option>
                          <option>
                            Level 2 — Developing Situation
                          </option>
                          <option>
                            Level 1 — Immediate Danger
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Location on Vessel
                        </label>
                        <input type="text" placeholder="e.g. Engine Room, Cargo Hold 2" />
                      </div>
                      <div className="form-group">
                        <label>
                          Date / Time
                        </label>
                        <input type="datetime-local" value="2026-06-19T12:00" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Description of Situation
                      </label>
                      <textarea placeholder="Describe the emergency situation in detail..." style={{ minHeight: '100px' }}></textarea>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Injuries Reported
                        </label>
                        <select>
                          <option>
                            No Injuries
                          </option>
                          <option>
                            Minor Injury
                          </option>
                          <option>
                            Serious Injury
                          </option>
                          <option>
                            Multiple Injuries
                          </option>
                          <option>
                            Fatal
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Number of Persons Affected
                        </label>
                        <input type="number" placeholder="0" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>
                        Immediate Actions Taken
                      </label>
                      <textarea placeholder="What actions have been taken so far?"></textarea>
                    </div>
                    <div className="form-group">
                      <label>
                        Assistance Required
                      </label>
                      <textarea placeholder="What assistance is needed? (medical, tug, salvage, coast guard, etc.)"></textarea>
                    </div>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Master Notified
                        </label>
                        <select>
                          <option>
                            Yes — Notified
                          </option>
                          <option>
                            No — Notify Now
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          General Alarm Sounded
                        </label>
                        <select>
                          <option>
                            No
                          </option>
                          <option>
                            Yes
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-danger">
                        <i className="fa-solid fa-exclamation-triangle"></i>
                        RAISE EMERGENCY
                      </button>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['em'] ?? 0) === 1 ? ' active' : ''}`} id="em-1">
                    <div className="pms-launch" style={{ padding: '40px' }}>
                      <i className="fa-solid fa-check-circle" style={{ color: 'var(--gn)' }}></i>
                      <h3>
                        No Active Emergencies
                      </h3>
                      <p>
                        All systems normal. Maintain readiness and ensure emergency equipment is accessible.
                      </p>
                    </div>
                    <h4 style={{ margin: '10px 22px', fontSize: '14px' }}>
                      Emergency Readiness Checklist
                    </h4>
                    <div style={{ padding: '0 22px 20px' }}>
                      <div className="checklist-item">
                        <input type="checkbox" checked />
                        General alarm system — tested and operational
                      </div>
                      <div className="checklist-item">
                        <input type="checkbox" checked />
                        PA system — functional on all decks
                      </div>
                      <div className="checklist-item">
                        <input type="checkbox" checked />
                        Emergency generator — auto-start tested
                      </div>
                      <div className="checklist-item">
                        <input type="checkbox" checked />
                        EPIRB & SART — in position, batteries valid
                      </div>
                      <div className="checklist-item">
                        <input type="checkbox" checked />
                        Lifeboats — ready for immediate lowering
                      </div>
                      <div className="checklist-item">
                        <input type="checkbox" checked />
                        Fire fighting equipment — all stations manned
                      </div>
                      <div className="checklist-item">
                        <input type="checkbox" checked />
                        SSAS — tested monthly, operational
                      </div>
                      <div className="checklist-item">
                        <input type="checkbox" checked />
                        Emergency contact list — posted on bridge and E/R
                      </div>
                    </div>
                  </div>
                  <div className={`tp${(portalHandlers.activeTabs['em'] ?? 0) === 2 ? ' active' : ''}`} id="em-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Contact
                          </th>
                          <th>
                            Organization
                          </th>
                          <th>
                            Phone / MMSI
                          </th>
                          <th>
                            Email
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            DPA (24/7)
                          </td>
                          <td>
                            Company Office
                          </td>
                          <td>
                            +1-555-0199
                          </td>
                          <td>
                            dpa@pacific-shipping.com
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            MRCC Busan
                          </td>
                          <td>
                            Korea Coast Guard
                          </td>
                          <td>
                            +82-51-999-3333
                          </td>
                          <td>
                            mrcc@kcg.go.kr
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            MRCC Shanghai
                          </td>
                          <td>
                            China MSA
                          </td>
                          <td>
                            +86-21-12395
                          </td>
                          <td>
                            mrcc@msa.gov.cn
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            P&I Club
                          </td>
                          <td>
                            Japan P&I Club
                          </td>
                          <td>
                            +81-3-5533-0021
                          </td>
                          <td>
                            claims@japanpandi.com
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Class Society (KR)
                          </td>
                          <td>
                            Korean Register
                          </td>
                          <td>
                            +82-70-8799-8000
                          </td>
                          <td>
                            emergency@krs.co.kr
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Flag State (Panama)
                          </td>
                          <td>
                            Panama Maritime Auth.
                          </td>
                          <td>
                            +507-501-5000
                          </td>
                          <td>
                            segumar@amp.gob.pa
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Salvage (SCOPIC)
                          </td>
                          <td>
                            International Salvage Union
                          </td>
                          <td>
                            +44-20-7623-3772
                          </td>
                          <td>
                            info@marine-salvage.com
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
                  <div className={`tp${(portalHandlers.activeTabs['em'] ?? 0) === 3 ? ' active' : ''}`} id="em-3">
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
                            Summary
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
                            10-May-2026
                          </td>
                          <td>
                            Fire Alarm
                          </td>
                          <td>
                            <span className="status status-warning">
                              Level 3
                            </span>
                          </td>
                          <td>
                            Smoke detector activated in galley — false alarm from cooking
                          </td>
                          <td>
                            8 min
                          </td>
                          <td>
                            <span className="status status-good">
                              Resolved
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
                            22-Mar-2026
                          </td>
                          <td>
                            MOB Scare
                          </td>
                          <td>
                            <span className="status status-danger">
                              Level 2
                            </span>
                          </td>
                          <td>
                            Crew member missing from muster — found in engine room (UMS)
                          </td>
                          <td>
                            15 min
                          </td>
                          <td>
                            <span className="status status-good">
                              Resolved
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
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-musterlist' ? ' active' : ''}`} id="s-musterlist">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Muster List
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div style={{ padding: '20px 22px' }}>
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-users-rectangle"></i>
                      <div>
                        <strong>
                          Muster List:
                        </strong>
                        Posted at all muster stations. Updated whenever crew changes occur. 3/O is responsible for maintaining muster list accuracy as Safety Officer.
                      </div>
                    </div>
                    <div className="kpi-grid">
                      <div className="kpi-card blue">
                        <h4>
                          Total Crew
                        </h4>
                        <div className="value">
                          28
                        </div>
                        <div className="sub">
                          Officers: 8 / Ratings: 20
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Muster Stations
                        </h4>
                        <div className="value">
                          2
                        </div>
                        <div className="sub">
                          Port & Starboard
                        </div>
                      </div>
                      <div className="kpi-card teal">
                        <h4>
                          Last Updated
                        </h4>
                        <div className="value">
                          01-Jun
                        </div>
                        <div className="sub">
                          After crew change
                        </div>
                      </div>
                      <div className="kpi-card amber">
                        <h4>
                          Next Update
                        </h4>
                        <div className="value">
                          Busan
                        </div>
                        <div className="sub">
                          Crew change pending
                        </div>
                      </div>
                    </div>
                    <h4 style={{ margin: '14px 0 10px', fontSize: '14px' }}>
                      Emergency Duties Assignment
                    </h4>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Rank/Name
                          </th>
                          <th>
                            Muster Station
                          </th>
                          <th>
                            Emergency Duty
                          </th>
                          <th>
                            Alternate Duty
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Master — Capt. Anderson
                          </td>
                          <td>
                            Bridge
                          </td>
                          <td>
                            Overall Command
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            C/O Williams
                          </td>
                          <td>
                            Lifeboat No.1
                          </td>
                          <td>
                            Lifeboat Commander (Port)
                          </td>
                          <td>
                            Fire Team Leader
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            2/O Johnson
                          </td>
                          <td>
                            Bridge
                          </td>
                          <td>
                            Communications / GMDSS
                          </td>
                          <td>
                            Lifeboat No.2
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: '600', color: 'var(--brand)' }}>
                            3/O Park
                          </td>
                          <td style={{ fontWeight: '600' }}>
                            Lifeboat No.2
                          </td>
                          <td style={{ fontWeight: '600' }}>
                            Lifeboat Commander (Stbd)
                          </td>
                          <td style={{ fontWeight: '600' }}>
                            Fire Team No.2
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            C/E Thompson
                          </td>
                          <td>
                            Engine Room
                          </td>
                          <td>
                            E/R Emergency Team
                          </td>
                          <td>
                            Fire Pump Operation
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            2/E Martinez
                          </td>
                          <td>
                            Engine Room
                          </td>
                          <td>
                            E/R Emergency Team
                          </td>
                          <td>
                            Emergency Generator
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            ETO Yamamoto
                          </td>
                          <td>
                            Bridge
                          </td>
                          <td>
                            Communication Equipment
                          </td>
                          <td>
                            Emergency Lighting
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Bosun Tanaka
                          </td>
                          <td>
                            Lifeboat No.1
                          </td>
                          <td>
                            Deck Team — Boat Launching
                          </td>
                          <td>
                            Mooring Emergency
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            AB Kim
                          </td>
                          <td>
                            Lifeboat No.2
                          </td>
                          <td>
                            Fire Party No.2
                          </td>
                          <td>
                            Boat Crew
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            AB Lee
                          </td>
                          <td>
                            Lifeboat No.1
                          </td>
                          <td>
                            Fire Party No.1
                          </td>
                          <td>
                            Boat Crew
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cook — Chef Domingo
                          </td>
                          <td>
                            Lifeboat No.1
                          </td>
                          <td>
                            First Aid / Provisions
                          </td>
                          <td>
                            Boat Crew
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
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-aialerts' ? ' active' : ''}`} id="s-aialerts">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      AI Alerts
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div style={{ padding: '20px 22px' }}>
                    <div className="kpi-grid">
                      <div className="kpi-card red">
                        <h4>
                          Critical Alerts
                        </h4>
                        <div className="value">
                          1
                        </div>
                        <div className="sub">
                          Action required
                        </div>
                      </div>
                      <div className="kpi-card amber">
                        <h4>
                          Warnings
                        </h4>
                        <div className="value">
                          3
                        </div>
                        <div className="sub">
                          Review recommended
                        </div>
                      </div>
                      <div className="kpi-card blue">
                        <h4>
                          Info
                        </h4>
                        <div className="value">
                          5
                        </div>
                        <div className="sub">
                          For awareness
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
                            Alert Type
                          </th>
                          <th>
                            Message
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
                            19-Jun-2026
                          </td>
                          <td>
                            <span className="status status-danger">
                              Expiry
                            </span>
                          </td>
                          <td>
                            Pyrotechnics (4 parachute flares) expiring in 26 days — order replacements
                          </td>
                          <td>
                            <span className="status status-danger">
                              Critical
                            </span>
                          </td>
                          <td>
                            <span className="status status-">
                              Active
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
                            19-Jun-2026
                          </td>
                          <td>
                            <span className="status status-warning">
                              Schedule
                            </span>
                          </td>
                          <td>
                            CO2 system hydrostatic test due in 14 days — coordinate with Class
                          </td>
                          <td>
                            <span className="status status-warning">
                              High
                            </span>
                          </td>
                          <td>
                            <span className="status status-">
                              Active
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
                            18-Jun-2026
                          </td>
                          <td>
                            <span className="status status-warning">
                              Compliance
                            </span>
                          </td>
                          <td>
                            Abandon ship drill overdue — schedule within 3 days
                          </td>
                          <td>
                            <span className="status status-warning">
                              High
                            </span>
                          </td>
                          <td>
                            <span className="status status-">
                              Active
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
                            18-Jun-2026
                          </td>
                          <td>
                            <span className="status status-warning">
                              HoR
                            </span>
                          </td>
                          <td>
                            Rest hours review: AB Santos approaching 14h work on 16-Jun — monitor
                          </td>
                          <td>
                            <span className="status status-warning">
                              Medium
                            </span>
                          </td>
                          <td>
                            <span className="status status-good">
                              Acknowledged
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
                            17-Jun-2026
                          </td>
                          <td>
                            <span className="status status-info">
                              Reminder
                            </span>
                          </td>
                          <td>
                            Security drill due within 13 days (30-Jun deadline)
                          </td>
                          <td>
                            <span className="status status-info">
                              Normal
                            </span>
                          </td>
                          <td>
                            <span className="status status-good">
                              Noted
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
                            16-Jun-2026
                          </td>
                          <td>
                            <span className="status status-info">
                              AI Insight
                            </span>
                          </td>
                          <td>
                            Drill performance trend: response times improving over last 3 months
                          </td>
                          <td>
                            <span className="status status-info">
                              Low
                            </span>
                          </td>
                          <td>
                            <span className="status status-good">
                              Read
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
                </div>
              </div>
              <div className={`screen${portalHandlers.activeScreen === 's-settings' ? ' active' : ''}`} id="s-settings">
                <div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-shield-halved"></i>
                      Settings
                    </h3>
                    <div className="ca"></div>
                  </div>
                  <div style={{ padding: '20px 22px' }}>
                    <h4 style={{ marginBottom: '14px', fontSize: '14px' }}>
                      Profile
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Name
                        </label>
                        <input type="text" value="Park, Min-jun" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Rank
                        </label>
                        <input type="text" value="3rd Officer (Safety)" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Vessel
                        </label>
                        <input type="text" value="MV Pacific Voyager" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Company
                        </label>
                        <input type="text" value="Pacific Shipping Co. Ltd" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Employee ID
                        </label>
                        <input type="text" value="PSC-2024-0887" readOnly />
                      </div>
                      <div className="form-group">
                        <label>
                          Email
                        </label>
                        <input type="text" value="park.minjun@pacific-shipping.com" readOnly />
                      </div>
                    </div>
                    <h4 style={{ margin: '20px 0 14px', fontSize: '14px' }}>
                      Notification Preferences
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Equipment Expiry Alerts
                        </label>
                        <select>
                          <option selected>
                            30 days before
                          </option>
                          <option>
                            14 days before
                          </option>
                          <option>
                            7 days before
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Drill Schedule Reminders
                        </label>
                        <select>
                          <option selected>
                            7 days before
                          </option>
                          <option>
                            3 days before
                          </option>
                          <option>
                            1 day before
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          PTW Expiry Warning
                        </label>
                        <select>
                          <option>
                            2 hours before
                          </option>
                          <option selected>
                            1 hour before
                          </option>
                          <option>
                            30 minutes before
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Security Round Reminders
                        </label>
                        <select>
                          <option selected>
                            15 minutes before
                          </option>
                          <option>
                            30 minutes before
                          </option>
                          <option>
                            Off
                          </option>
                        </select>
                      </div>
                    </div>
                    <h4 style={{ margin: '20px 0 14px', fontSize: '14px' }}>
                      Display Settings
                    </h4>
                    <div className="form-grid">
                      <div className="form-group">
                        <label>
                          Time Format
                        </label>
                        <select>
                          <option selected>
                            24-hour (UTC)
                          </option>
                          <option>
                            24-hour (Local)
                          </option>
                          <option>
                            12-hour (Local)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Date Format
                        </label>
                        <select>
                          <option selected>
                            DD-MMM-YYYY
                          </option>
                          <option>
                            YYYY-MM-DD
                          </option>
                          <option>
                            MM/DD/YYYY
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Language
                        </label>
                        <select>
                          <option selected>
                            English
                          </option>
                          <option>
                            Korean (한국어)
                          </option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>
                          Theme
                        </label>
                        <select>
                          <option selected>
                            Teal (Safety)
                          </option>
                          <option>
                            Dark Mode
                          </option>
                        </select>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button className="btn btn-primary">
                        <i className="fa-solid fa-save"></i>
                        Save Settings
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
        <div className={`modal${portalHandlers.activeModal === 'm-confirm' ? ' active' : ''}`} id="m-confirm">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-question-circle" style={{ color: 'var(--brand)' }}></i>
              Confirm Action
            </h3>
            <p>
              Are you sure you want to proceed with this action?
            </p>
            <div className="form-actions" style={{ marginTop: '20px' }}>
              <button className="btn btn-primary" data-close-modal="m-confirm" data-open-modal="m-success">
                Confirm
              </button>
              <button className="btn btn-outline">
                Cancel
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-success' ? ' active' : ''}`} id="m-success">
          <div className="modal-overlay"></div>
          <div className="modal-content" style={{ textAlign: 'center', padding: '40px' }}>
            <i className="fa-solid fa-check-circle" style={{ fontSize: '56px', color: 'var(--gn)' }}></i>
            <h3 style={{ justifyContent: 'center', marginTop: '16px' }}>
              Success!
            </h3>
            <p style={{ color: 'var(--text2)', marginBottom: '20px' }}>
              Your action has been completed successfully.
            </p>
            <button className="btn btn-primary">
              OK
            </button>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-emergency' ? ' active' : ''}`} id="m-emergency">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-exclamation-triangle" style={{ color: 'var(--rd)' }}></i>
              Emergency Alert
            </h3>
            <div className="alert-box alert-danger">
              <i className="fa-solid fa-bell"></i>
              <div>
                <strong>
                  Emergency Notification:
                </strong>
                This will immediately alert the Master, all officers, and shore-side DPA. Confirm to proceed.
              </div>
            </div>
            <div className="form-group">
              <label>
                Emergency Type
              </label>
              <select>
                <option>
                  Fire / Explosion
                </option>
                <option>
                  Flooding
                </option>
                <option>
                  Collision
                </option>
                <option>
                  Man Overboard
                </option>
                <option>
                  Medical Emergency
                </option>
                <option>
                  Security Threat
                </option>
                <option>
                  Other
                </option>
              </select>
            </div>
            <div className="form-group">
              <label>
                Brief Description
              </label>
              <textarea placeholder="Describe the emergency..."></textarea>
            </div>
            <div className="form-actions" style={{ marginTop: '16px' }}>
              <button className="btn btn-danger" data-close-modal="m-emergency" data-open-modal="m-success">
                <i className="fa-solid fa-exclamation-triangle"></i>
                CONFIRM EMERGENCY
              </button>
              <button className="btn btn-outline">
                Cancel
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-raiseemergency' ? ' active' : ''}`} id="m-raiseemergency">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-exclamation-triangle" style={{ color: 'var(--rd)' }}></i>
              Raise Emergency Situation
            </h3>
            <div className="alert-box alert-danger">
              <i className="fa-solid fa-bell"></i>
              <div>
                <strong>
                  This will raise a formal emergency alert.
                </strong>
                Master, all officers, and DPA will be immediately notified.
              </div>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>
                  Emergency Type
                </label>
                <select>
                  <option>
                    Fire / Explosion
                  </option>
                  <option>
                    Flooding / Water Ingress
                  </option>
                  <option>
                    Collision
                  </option>
                  <option>
                    Grounding
                  </option>
                  <option>
                    Man Overboard
                  </option>
                  <option>
                    Abandon Ship
                  </option>
                  <option>
                    Medical Emergency
                  </option>
                  <option>
                    Oil Spill / Pollution
                  </option>
                  <option>
                    Security Threat
                  </option>
                </select>
              </div>
              <div className="form-group">
                <label>
                  Severity
                </label>
                <select>
                  <option>
                    Level 3 — Potential
                  </option>
                  <option>
                    Level 2 — Developing
                  </option>
                  <option>
                    Level 1 — Immediate
                  </option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>
                Location
              </label>
              <input type="text" placeholder="Where on the vessel?" />
            </div>
            <div className="form-group">
              <label>
                Description
              </label>
              <textarea placeholder="Describe the situation..."></textarea>
            </div>
            <div className="form-actions" style={{ marginTop: '16px' }}>
              <button className="btn btn-danger" data-close-modal="m-raiseemergency" data-open-modal="m-success">
                <i className="fa-solid fa-exclamation-triangle"></i>
                RAISE EMERGENCY
              </button>
              <button className="btn btn-outline">
                Cancel
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-viewjob' ? ' active' : ''}`} id="m-viewjob">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-gears" style={{ color: 'var(--brand)' }}></i>
              PMS Job Details
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>
                  Job ID
                </label>
                <input type="text" value="PMS-3O-0441" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Equipment
                </label>
                <input type="text" value="Lifeboat No.1" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Task
                </label>
                <input type="text" value="Monthly inspection & test" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Due Date
                </label>
                <input type="text" value="22-Jun-2026" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Status
                </label>
                <input type="text" value="Overdue" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Assigned To
                </label>
                <input type="text" value="3/O Park, Min-jun" readOnly />
              </div>
            </div>
            <div className="form-group">
              <label>
                Instructions
              </label>
              <textarea readOnly>
                Conduct monthly inspection per SOLAS Ch. III Reg. 20. Check davit mechanism, engine start, provisions, equipment inventory. Record results in PMS and LSA inspection log.
              </textarea>
            </div>
            <div className="form-actions">
              <button className="btn btn-primary">
                Close
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-viewlsa' ? ' active' : ''}`} id="m-viewlsa">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-life-ring" style={{ color: 'var(--brand)' }}></i>
              LSA Equipment Details
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>
                  Equipment
                </label>
                <input type="text" value="Lifeboat No.1 (Enclosed)" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Location
                </label>
                <input type="text" value="Port Side" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Capacity
                </label>
                <input type="text" value="30 persons" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Manufacturer
                </label>
                <input type="text" value="Norsafe AS" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Last Service
                </label>
                <input type="text" value="Mar-2026 (Annual)" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Next Service
                </label>
                <input type="text" value="Mar-2027" readOnly />
              </div>
            </div>
            <div className="form-actions">
              <button className="btn btn-primary">
                Close
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-viewffa' ? ' active' : ''}`} id="m-viewffa">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-fire-extinguisher" style={{ color: 'var(--rd)' }}></i>
              FFA Equipment Details
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>
                  Equipment
                </label>
                <input type="text" value="Portable CO2 Extinguisher" readOnly />
              </div>
              <div className="form-group">
                <label>
                  ID
                </label>
                <input type="text" value="CO2-EXT-012" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Location
                </label>
                <input type="text" value="E/R Upper Platform" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Weight
                </label>
                <input type="text" value="5 kg" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Last Inspected
                </label>
                <input type="text" value="01-Jun-2026" readOnly />
              </div>
              <div className="form-group">
                <label>
                  Service Due
                </label>
                <input type="text" value="Jun-2031 (5-yearly)" readOnly />
              </div>
            </div>
            <div className="form-actions">
              <button className="btn btn-primary">
                Close
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-newdrill' ? ' active' : ''}`} id="m-newdrill">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-person-running" style={{ color: 'var(--brand)' }}></i>
              Propose New Drill
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>
                  Drill Type
                </label>
                <select>
                  <option>
                    Select...
                  </option>
                  <option>
                    Abandon Ship
                  </option>
                  <option>
                    Fire Drill
                  </option>
                  <option>
                    Man Overboard (MOB)
                  </option>
                  <option>
                    Oil Spill Response
                  </option>
                  <option>
                    Enclosed Space Rescue
                  </option>
                  <option>
                    Security Drill (ISPS)
                  </option>
                  <option>
                    Steering Gear Failure
                  </option>
                  <option>
                    Lifeboat Lowering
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
                  Time
                </label>
                <input type="time" />
              </div>
              <div className="form-group">
                <label>
                  Participants
                </label>
                <select>
                  <option>
                    All Crew
                  </option>
                  <option>
                    Deck Team
                  </option>
                  <option>
                    Engine Team
                  </option>
                  <option>
                    Rescue Team
                  </option>
                  <option>
                    Fire Party
                  </option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>
                Scenario Description
              </label>
              <textarea placeholder="Describe the drill scenario..."></textarea>
            </div>
            <div className="form-actions">
              <button className="btn btn-primary" data-close-modal="m-newdrill" data-open-modal="m-success">
                <i className="fa-solid fa-paper-plane"></i>
                Submit Proposal to C/O
              </button>
              <button className="btn btn-outline">
                Cancel
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-newra' ? ' active' : ''}`} id="m-newra">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-clipboard-check" style={{ color: 'var(--brand)' }}></i>
              New Risk Assessment
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>
                  Task / Activity
                </label>
                <input type="text" placeholder="What task requires assessment?" />
              </div>
              <div className="form-group">
                <label>
                  Location
                </label>
                <input type="text" placeholder="Where on the vessel?" />
              </div>
              <div className="form-group">
                <label>
                  Date
                </label>
                <input type="date" />
              </div>
              <div className="form-group">
                <label>
                  Persons Involved
                </label>
                <input type="text" placeholder="Who will be doing the work?" />
              </div>
            </div>
            <div className="form-group">
              <label>
                Main Hazards
              </label>
              <textarea placeholder="List the key hazards..."></textarea>
            </div>
            <div className="form-actions">
              <button className="btn btn-primary" data-close-modal="m-newra" data-open-modal="m-success">
                <i className="fa-solid fa-paper-plane"></i>
                Submit for C/O Review
              </button>
              <button className="btn btn-outline">
                Cancel
              </button>
            </div>
          </div>
        </div>
        <div className={`modal${portalHandlers.activeModal === 'm-newptw' ? ' active' : ''}`} id="m-newptw">
          <div className="modal-overlay"></div>
          <div className="modal-content">
            <h3>
              <i className="fa-solid fa-file-shield" style={{ color: 'var(--brand)' }}></i>
              Request Permit to Work
            </h3>
            <div className="alert-box alert-info">
              <i className="fa-solid fa-info-circle"></i>
              <div>
                You are preparing a permit request. C/O or Master must approve before work commences.
              </div>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>
                  Permit Type
                </label>
                <select>
                  <option>
                    Hot Work
                  </option>
                  <option>
                    Cold Work
                  </option>
                  <option>
                    Enclosed Space Entry
                  </option>
                  <option>
                    Working Aloft
                  </option>
                  <option>
                    Electrical Isolation
                  </option>
                </select>
              </div>
              <div className="form-group">
                <label>
                  Work Description
                </label>
                <input type="text" placeholder="What work will be done?" />
              </div>
              <div className="form-group">
                <label>
                  Location
                </label>
                <input type="text" placeholder="Where?" />
              </div>
              <div className="form-group">
                <label>
                  Person in Charge
                </label>
                <input type="text" placeholder="Name and rank" />
              </div>
              <div className="form-group">
                <label>
                  Request Approval From
                </label>
                <select>
                  <option>
                    C/O — Mr. Williams
                  </option>
                  <option>
                    Master — Capt. Anderson
                  </option>
                </select>
              </div>
            </div>
            <div className="form-actions">
              <button className="btn btn-primary" data-close-modal="m-newptw" data-open-modal="m-success">
                <i className="fa-solid fa-paper-plane"></i>
                Submit Request
              </button>
              <button className="btn btn-outline">
                Cancel
              </button>
            </div>
          </div>
        </div>
    </div>
);

export default ThirdOfficerPortalMainArea;
