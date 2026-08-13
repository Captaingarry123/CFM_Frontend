import React from 'react';

const IncidentsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-file-circle-exclamation" style={{ color: 'var(--rd)' }}></i>
                    Incident Reporting
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['ir'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ir', 0)}>
                    Recent Incidents
                  </button>
                  <button type="button" className={`tb${(activeTabs['ir'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ir', 1)}>
                    Report Incident
                  </button>
                  <button type="button" className={`tb${(activeTabs['ir'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ir', 2)}>
                    Near-Miss Log
                  </button>
                  <button type="button" className={`tb${(activeTabs['ir'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ir', 3)}>
                    Investigation
                  </button>
                </div>
                <div className={`tp${(activeTabs['ir'] ?? 0) === 0 ? ' active' : ''}`} id="ir-0">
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
                <div className={`tp${(activeTabs['ir'] ?? 0) === 1 ? ' active' : ''}`} id="ir-1">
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
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Photo Evidence
                      </label>
                      <button type="button" className="tbtn tbtn-s" style={{ width: '100%' }}>
                        <i className="fa-solid fa-camera"></i>
                        Upload Photos
                      </button>
                    </div>
                    <div className="fi">
                      <label>
                        Documents
                      </label>
                      <button type="button" className="tbtn tbtn-s" style={{ width: '100%' }}>
                        <i className="fa-solid fa-paperclip"></i>
                        Attach Documents
                      </button>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Submit To
                      </label>
                      <select defaultValue="Master — Capt. Anderson">
                        <option>Master — Capt. Anderson</option>
                        <option>DPA / Company</option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Severity
                      </label>
                      <select defaultValue="Medium">
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                        <option>Critical</option>
                      </select>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }}>
                    <button className="tbtn tbtn-d">
                      <i className="fa-solid fa-paper-plane"></i>
                      Submit Incident Report
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-save"></i>
                      Save Draft
                    </button>
                  </div>
                </div>
                <div className={`tp${(activeTabs['ir'] ?? 0) === 2 ? ' active' : ''}`} id="ir-2">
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
                <div className={`tp${(activeTabs['ir'] ?? 0) === 3 ? ' active' : ''}`} id="ir-3">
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
    </>
  );
};

export default IncidentsScreen;
