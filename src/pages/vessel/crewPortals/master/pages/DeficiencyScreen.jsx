import React from 'react';

const DeficiencyScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-list-check" style={{ color: 'var(--rd)' }}></i>
                        Deficiency Tracker
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-p tbtn-sm">
                          <i className="fa-solid fa-plus"></i>
                          Log Deficiency
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['def'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('def', 0)}>
                        Open Deficiencies
                      </button>
                      <button type="button" className={`tb${(activeTabs['def'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('def', 1)}>
                        Close Deficiency
                      </button>
                      <button type="button" className={`tb${(activeTabs['def'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('def', 2)}>
                        Statistics
                      </button>
                      <button type="button" className={`tb${(activeTabs['def'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('def', 3)}>
                        All Records
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['def'] ?? 0) === 0 ? ' active' : ''}`} id="def-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Open Deficiencies
                      </h4>
                      <div className="info-bar" style={{ background: '#FFF3E0', borderColor: '#FF9800' }}>
                        <i className="fa-solid fa-exclamation-triangle" style={{ color: '#E65100' }}></i>
                        <strong>
                          4 open deficiencies
                        </strong>
                        across all sources (PSC, SIRE, Class, Internal). 2 overdue.
                      </div>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Ref
                          </th>
                          <th>
                            Source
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
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            DEF-042
                          </td>
                          <td>
                            <span className="b vt">
                              SIRE
                            </span>
                          </td>
                          <td>
                            BRM checklist missing night order acknowledgment
                          </td>
                          <td>
                            Feb 15
                          </td>
                          <td>
                            Jun 10
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            <span className="b yl">
                              In Progress
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm">
                              Close
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            DEF-041
                          </td>
                          <td>
                            <span className="b vt">
                              SIRE
                            </span>
                          </td>
                          <td>
                            Cargo hose markings faded on manifold
                          </td>
                          <td>
                            Feb 15
                          </td>
                          <td>
                            Jun 10
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            <span className="b yl">
                              In Progress
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm">
                              Close
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            DEF-040
                          </td>
                          <td>
                            <span className="b bl">
                              Internal
                            </span>
                          </td>
                          <td>
                            ER bilge alarm sensor sensitivity — recalibrate
                          </td>
                          <td>
                            May 20
                          </td>
                          <td>
                            Jun 20
                          </td>
                          <td>
                            C/E
                          </td>
                          <td>
                            <span className="b yl">
                              Planned
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Update
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            DEF-039
                          </td>
                          <td>
                            <span className="b bl">
                              Class
                            </span>
                          </td>
                          <td>
                            Ballast tank coating deterioration — FP tank
                          </td>
                          <td>
                            Apr 10
                          </td>
                          <td>
                            Jul 30
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            <span className="b bl">
                              Monitoring
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Update
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Quick Deficiency Action
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Deficiency
                          </label>
                          <select>
                            <option>
                              DEF-042 — SIRE: BRM checklist
                            </option>
                            <option>
                              DEF-041 — SIRE: Cargo hose markings
                            </option>
                            <option>
                              DEF-040 — Internal: Bilge alarm
                            </option>
                            <option>
                              DEF-039 — Class: FP tank coating
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Action
                          </label>
                          <select>
                            <option>
                              Update Progress
                            </option>
                            <option>
                              Request Parts
                            </option>
                            <option>
                              Escalate to Supt
                            </option>
                            <option>
                              Mark Completed
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Notes
                          </label>
                          <input type="text" placeholder="Progress notes..." />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-check"></i>
                        Update
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['def'] ?? 0) === 1 ? ' active' : ''}`} id="def-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Close Deficiency
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Deficiency Reference
                          </label>
                          <select>
                            <option>
                              DEF-042 — SIRE: BRM checklist
                            </option>
                            <option>
                              DEF-041 — SIRE: Cargo hose markings
                            </option>
                            <option>
                              DEF-040 — Internal: Bilge alarm sensor
                            </option>
                            <option>
                              DEF-039 — Class: Ballast tank coating
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Corrective Action
                          </label>
                          <select>
                            <option>
                              Repaired / Fixed
                            </option>
                            <option>
                              Replaced
                            </option>
                            <option>
                              Procedure Updated
                            </option>
                            <option>
                              Training Conducted
                            </option>
                            <option>
                              Class Approved Plan
                            </option>
                            <option>
                              Shore Intervention Required
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Date Closed
                          </label>
                          <input type="date" defaultValue="2026-06-03" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Closure Details & Evidence
                          </label>
                          <textarea placeholder="Describe what was done to close this deficiency. Include photo references if applicable..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Verified By
                          </label>
                          <select>
                            <option>
                              Master
                            </option>
                            <option>
                              C/O
                            </option>
                            <option>
                              C/E
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Effectiveness Verified?
                          </label>
                          <select>
                            <option>
                              Yes
                            </option>
                            <option>
                              Pending Verification
                            </option>
                          </select>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-check"></i>
                          Close Deficiency
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-paper-plane"></i>
                          Notify Shore
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-camera"></i>
                          Attach Photo
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['def'] ?? 0) === 2 ? ' active' : ''}`} id="def-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Deficiency Statistics — 2026
                      </h4>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--bl)' }}>
                            42
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Total (2026)
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--gn)' }}>
                            38
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Closed
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--yl)' }}>
                            4
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Open
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--gn)' }}>
                            14 days
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Avg Close Time
                          </div>
                        </div>
                      </div>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Source
                          </th>
                          <th>
                            Total
                          </th>
                          <th>
                            Closed
                          </th>
                          <th>
                            Open
                          </th>
                          <th>
                            Avg Close (days)
                          </th>
                        </tr>
                        <tr>
                          <td>
                            SIRE / CDI
                          </td>
                          <td>
                            15
                          </td>
                          <td>
                            13
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            18
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PSC
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            7
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Class Survey
                          </td>
                          <td>
                            5
                          </td>
                          <td>
                            4
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            25
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Internal Audit
                          </td>
                          <td>
                            12
                          </td>
                          <td>
                            11
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            10
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Superintendent
                          </td>
                          <td>
                            8
                          </td>
                          <td>
                            8
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            12
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['def'] ?? 0) === 3 ? ' active' : ''}`} id="def-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        All Deficiency Records — Last 12 Months
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Ref
                          </th>
                          <th>
                            Source
                          </th>
                          <th>
                            Description
                          </th>
                          <th>
                            Raised
                          </th>
                          <th>
                            Closed
                          </th>
                          <th>
                            Days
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
                            DEF-042
                          </td>
                          <td>
                            SIRE
                          </td>
                          <td>
                            BRM checklist night order ack
                          </td>
                          <td>
                            Feb 15
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            108
                          </td>
                          <td>
                            <span className="b yl">
                              Open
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
                            DEF-041
                          </td>
                          <td>
                            SIRE
                          </td>
                          <td>
                            Cargo hose markings
                          </td>
                          <td>
                            Feb 15
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            108
                          </td>
                          <td>
                            <span className="b yl">
                              Open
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
                            DEF-040
                          </td>
                          <td>
                            Internal
                          </td>
                          <td>
                            Bilge alarm sensor
                          </td>
                          <td>
                            May 20
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            14
                          </td>
                          <td>
                            <span className="b yl">
                              Open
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
                            DEF-039
                          </td>
                          <td>
                            Class
                          </td>
                          <td>
                            FP tank coating
                          </td>
                          <td>
                            Apr 10
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            54
                          </td>
                          <td>
                            <span className="b bl">
                              Monitoring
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
                            DEF-038
                          </td>
                          <td>
                            PSC
                          </td>
                          <td>
                            Fire hose nozzle
                          </td>
                          <td>
                            Dec 15
                          </td>
                          <td>
                            Dec 22
                          </td>
                          <td>
                            7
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
                            DEF-037
                          </td>
                          <td>
                            Internal
                          </td>
                          <td>
                            Deck scupper plug condition
                          </td>
                          <td>
                            Nov 10
                          </td>
                          <td>
                            Nov 15
                          </td>
                          <td>
                            5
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
                    </div>
                  </div>
    </>
  );
};

export default DeficiencyScreen;
