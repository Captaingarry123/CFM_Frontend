import React from 'react';

const IncidentsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-burst" style={{ color: 'var(--rd)' }}></i>
                        Incidents & Near Miss Reporting
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['inc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('inc', 0)}>
                        Report Incident
                      </button>
                      <button type="button" className={`tb${(activeTabs['inc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('inc', 1)}>
                        Active Reports
                      </button>
                      <button type="button" className={`tb${(activeTabs['inc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('inc', 2)}>
                        Near Miss Log
                      </button>
                      <button type="button" className={`tb${(activeTabs['inc'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('inc', 3)}>
                        Investigation
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['inc'] ?? 0) === 0 ? ' active' : ''}`} id="inc-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Report New Incident / Near Miss
                      </h4>
                      <div className="info-bar" style={{ background: '#FFEBEE', borderColor: '#E53935' }}>
                        <i className="fa-solid fa-exclamation-circle" style={{ color: '#C62828' }}></i>
                        <strong>
                          Report immediately:
                        </strong>
                        Any injury, illness, property damage, pollution, or near miss event. Near misses are critical learning opportunities — no blame policy in effect.
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Report Type
                          </label>
                          <select>
                            <option>
                              Near Miss
                            </option>
                            <option>
                              First Aid Case
                            </option>
                            <option>
                              Medical Treatment Case
                            </option>
                            <option>
                              Lost Time Injury (LTI)
                            </option>
                            <option>
                              Property Damage
                            </option>
                            <option>
                              Environmental (Spill)
                            </option>
                            <option>
                              Security Incident
                            </option>
                            <option>
                              Collision / Grounding
                            </option>
                            <option>
                              Fire / Explosion
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Date & Time
                          </label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fi">
                          <label>
                            Location
                          </label>
                          <input type="text" placeholder="e.g., Main deck, Engine Room, Bridge" />
                        </div>
                        <div className="fi">
                          <label>
                            Severity
                          </label>
                          <select>
                            <option>
                              Negligible
                            </option>
                            <option>
                              Minor
                            </option>
                            <option>
                              Moderate
                            </option>
                            <option>
                              Serious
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
                            Person(s) Involved
                          </label>
                          <input type="text" placeholder="Name(s) and rank(s)" />
                        </div>
                        <div className="fi">
                          <label>
                            Activity at Time
                          </label>
                          <select>
                            <option>
                              Routine Duties
                            </option>
                            <option>
                              Maintenance Work
                            </option>
                            <option>
                              Cargo Operations
                            </option>
                            <option>
                              Navigation
                            </option>
                            <option>
                              Mooring / Unmooring
                            </option>
                            <option>
                              Drilling / Exercise
                            </option>
                            <option>
                              Recreation
                            </option>
                            <option>
                              Other
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Weather / Sea Conditions
                          </label>
                          <select>
                            <option>
                              Calm
                            </option>
                            <option>
                              Moderate
                            </option>
                            <option>
                              Rough
                            </option>
                            <option>
                              Heavy Weather
                            </option>
                            <option>
                              Night
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Description of Incident / Near Miss
                          </label>
                          <textarea rows="4" placeholder="Describe what happened, what could have happened, and the immediate actions taken..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Immediate Corrective Action Taken
                          </label>
                          <textarea placeholder="What was done immediately to address the situation..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Root Cause Category
                          </label>
                          <select>
                            <option>
                              Human Error
                            </option>
                            <option>
                              Procedural Gap
                            </option>
                            <option>
                              Equipment Failure
                            </option>
                            <option>
                              Environmental
                            </option>
                            <option>
                              Design Deficiency
                            </option>
                            <option>
                              Training Gap
                            </option>
                            <option>
                              Communication Failure
                            </option>
                            <option>
                              Management System
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Injury Type (if applicable)
                          </label>
                          <select>
                            <option>
                              N/A — Near Miss
                            </option>
                            <option>
                              Cut / Laceration
                            </option>
                            <option>
                              Bruise / Contusion
                            </option>
                            <option>
                              Fracture
                            </option>
                            <option>
                              Burn
                            </option>
                            <option>
                              Sprain / Strain
                            </option>
                            <option>
                              Eye Injury
                            </option>
                            <option>
                              Chemical Exposure
                            </option>
                            <option>
                              Other
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Body Part (if injury)
                          </label>
                          <select>
                            <option>
                              N/A
                            </option>
                            <option>
                              Head
                            </option>
                            <option>
                              Eyes
                            </option>
                            <option>
                              Hand / Fingers
                            </option>
                            <option>
                              Arm
                            </option>
                            <option>
                              Back
                            </option>
                            <option>
                              Leg
                            </option>
                            <option>
                              Foot
                            </option>
                            <option>
                              Multiple
                            </option>
                          </select>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-paper-plane"></i>
                          Submit Report
                        </button>
                        <button type="button" className="tbtn tbtn-d">
                          <i className="fa-solid fa-exclamation-triangle"></i>
                          Emergency — Notify DPA Immediately
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          Save Draft
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['inc'] ?? 0) === 1 ? ' active' : ''}`} id="inc-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Active Incident Reports
                      </h4>
                      <div className="info-bar" style={{ background: '#E8F5E9', borderColor: '#4CAF50' }}>
                        <i className="fa-solid fa-check-circle" style={{ color: '#2E7D32' }}></i>
                        <strong>
                          Safety Record:
                        </strong>
                        0 LTIs in 2026. Last LTI: None. Near misses reported: 5 (good reporting culture).
                      </div>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Report #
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
                        <tr>
                          <td>
                            INC-2026-05
                          </td>
                          <td>
                            May 28
                          </td>
                          <td>
                            <span className="b yl">
                              Near Miss
                            </span>
                          </td>
                          <td>
                            Loose shackle fell from crane during maintenance
                          </td>
                          <td>
                            <span className="b yl">
                              Moderate
                            </span>
                          </td>
                          <td>
                            <span className="b bl">
                              Under Investigation
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm">
                              Investigate
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            INC-2026-04
                          </td>
                          <td>
                            May 20
                          </td>
                          <td>
                            <span className="b bl">
                              Near Miss
                            </span>
                          </td>
                          <td>
                            Slip on wet deck during washing — no injury
                          </td>
                          <td>
                            <span className="b bl">
                              Minor
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Closed
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            INC-2026-03
                          </td>
                          <td>
                            Apr 15
                          </td>
                          <td>
                            <span className="b gn">
                              First Aid
                            </span>
                          </td>
                          <td>
                            Minor cut — AB hand injury during mooring
                          </td>
                          <td>
                            <span className="b bl">
                              Minor
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Closed
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Quick Incident Action
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Report
                          </label>
                          <select>
                            <option>
                              INC-2026-05 — Loose shackle from crane
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Action
                          </label>
                          <select>
                            <option>
                              Start Investigation
                            </option>
                            <option>
                              Update Status
                            </option>
                            <option>
                              Escalate to DPA
                            </option>
                            <option>
                              Close Report
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Notes
                          </label>
                          <input type="text" placeholder="Action notes..." />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-check"></i>
                        Process
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['inc'] ?? 0) === 2 ? ' active' : ''}`} id="inc-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Near Miss Log — 2026
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            #
                          </th>
                          <th>
                            Date
                          </th>
                          <th>
                            Location
                          </th>
                          <th>
                            Description
                          </th>
                          <th>
                            Root Cause
                          </th>
                          <th>
                            Action Taken
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                        <tr>
                          <td>
                            NM-05
                          </td>
                          <td>
                            May 28
                          </td>
                          <td>
                            Main deck crane
                          </td>
                          <td>
                            Loose shackle dropped from 8m height
                          </td>
                          <td>
                            Inspection gap
                          </td>
                          <td>
                            Pre-use crane inspection enforced
                          </td>
                          <td>
                            <span className="b bl">
                              Investigation
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            NM-04
                          </td>
                          <td>
                            May 20
                          </td>
                          <td>
                            Main deck
                          </td>
                          <td>
                            Slip on wet surface — no injury
                          </td>
                          <td>
                            Housekeeping
                          </td>
                          <td>
                            Non-skid mats placed, safety briefing
                          </td>
                          <td>
                            <span className="b gn">
                              Closed
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            NM-03
                          </td>
                          <td>
                            Apr 22
                          </td>
                          <td>
                            Engine Room
                          </td>
                          <td>
                            Steam leak from valve gland
                          </td>
                          <td>
                            Wear & tear
                          </td>
                          <td>
                            Valve repacked, PMS updated
                          </td>
                          <td>
                            <span className="b gn">
                              Closed
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            NM-02
                          </td>
                          <td>
                            Mar 15
                          </td>
                          <td>
                            Bridge
                          </td>
                          <td>
                            Small target not detected on radar — ARPA
                          </td>
                          <td>
                            Equipment
                          </td>
                          <td>
                            Radar performance check, lookout alert
                          </td>
                          <td>
                            <span className="b gn">
                              Closed
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            NM-01
                          </td>
                          <td>
                            Feb 10
                          </td>
                          <td>
                            Cargo manifold
                          </td>
                          <td>
                            Minor drip at manifold connection
                          </td>
                          <td>
                            Gasket wear
                          </td>
                          <td>
                            Gasket replaced, connection procedure reviewed
                          </td>
                          <td>
                            <span className="b gn">
                              Closed
                            </span>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['inc'] ?? 0) === 3 ? ' active' : ''}`} id="inc-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Incident Investigation Form
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Incident Reference
                          </label>
                          <select>
                            <option>
                              INC-2026-05 — Loose shackle dropped from crane
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Investigation Team
                          </label>
                          <input type="text" placeholder="e.g., Master, C/O, Bosun" />
                        </div>
                        <div className="fi">
                          <label>
                            Investigation Date
                          </label>
                          <input type="date" defaultValue="2026-06-03" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Investigation Findings
                          </label>
                          <textarea rows="4" placeholder="Detail the findings of the investigation including root cause analysis..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Root Cause Analysis (5-Why)
                          </label>
                          <textarea rows="3" placeholder="Why 1: ...
            Why 2: ...
            Why 3: ...
            Why 4: ...
            Why 5: (Root cause)"></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Corrective Actions
                          </label>
                          <textarea placeholder="1. [Action] — [Responsible] — [Due Date]
            2. [Action] — [Responsible] — [Due Date]"></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Preventive Actions
                          </label>
                          <textarea placeholder="Actions to prevent recurrence..."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-save"></i>
                          Save Investigation
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-paper-plane"></i>
                          Submit to DPA
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          Share with Fleet
                        </button>
                      </div>
                    </div>
                  </div>
    </>
  );
};

export default IncidentsScreen;
