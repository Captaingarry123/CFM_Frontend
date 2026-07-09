import React from 'react';

const EmergencyScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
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
                  <div className={`tp${(activeTabs['em'] ?? 0) === 1 ? ' active' : ''}`} id="em-1">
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
                  <div className={`tp${(activeTabs['em'] ?? 0) === 2 ? ' active' : ''}`} id="em-2">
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
                  <div className={`tp${(activeTabs['em'] ?? 0) === 3 ? ' active' : ''}`} id="em-3">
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
    </>
  );
};

export default EmergencyScreen;
