import React from 'react';

const EmergencyScreen = ({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal, onCloseModal } = portalHandlers;

  return (
    <>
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
                    <button type="button" className={`tb${(activeTabs['em'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('em', 0)}>
                      Raise Emergency
                    </button>
                    <button type="button" className={`tb${(activeTabs['em'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('em', 1)}>
                      Active Emergencies
                    </button>
                    <button type="button" className={`tb${(activeTabs['em'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('em', 2)}>
                      Emergency Contacts
                    </button>
                    <button type="button" className={`tb${(activeTabs['em'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('em', 3)}>
                      Emergency Log
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['em'] ?? 0) === 0 ? ' active' : ''}`} id="em-0">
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
                  <div className={`tp${(activeTabs['em'] ?? 0) === 1 ? ' active' : ''}`} id="em-1">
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
                  <div className={`tp${(activeTabs['em'] ?? 0) === 2 ? ' active' : ''}`} id="em-2">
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
                  <div className={`tp${(activeTabs['em'] ?? 0) === 3 ? ' active' : ''}`} id="em-3">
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
    </>
  );
};

export default EmergencyScreen;
