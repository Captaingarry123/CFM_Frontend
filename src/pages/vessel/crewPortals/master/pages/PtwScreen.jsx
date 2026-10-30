import React from 'react';

const PtwScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-helmet-safety" style={{ color: 'var(--yl)' }}></i>
                        Permit to Work System
                      </h3>
                      <div className="ca">
                        <button
                          type="button"
                          className="tbtn tbtn-p tbtn-sm"
                          onClick={() => onOpenModal('modal-issue-ptw')}
                        >
                          <i className="fa-solid fa-file-signature"></i>
                          Issue New Permit
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['ptw'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ptw', 0)}>
                        Active Permits
                      </button>
                      <button type="button" className={`tb${(activeTabs['ptw'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ptw', 1)}>
                        Closed Permits
                      </button>
                      <button type="button" className={`tb${(activeTabs['ptw'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ptw', 2)}>
                        PTW Statistics
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['ptw'] ?? 0) === 0 ? ' active' : ''}`} id="ptw-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Active Permits
                      </h4>
                      <div className="info-bar" style={{ background: '#FFF3E0', borderColor: '#FF9800' }}>
                        <i className="fa-solid fa-exclamation-triangle" style={{ color: '#E65100' }}></i>
                        <strong>
                          2 active permits.
                        </strong>
                        All permits must be signed by the Master before work commences. Permits expire at end of watch or as stated.
                      </div>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Permit #
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Location
                          </th>
                          <th>
                            Issued To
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
                        <tr>
                          <td>
                            PTW-2026-042
                          </td>
                          <td>
                            <span className="b rd">
                              Hot Work
                            </span>
                          </td>
                          <td>
                            Engine Room — Purifier platform
                          </td>
                          <td>
                            3/E Petrov + Fitter
                          </td>
                          <td>
                            Jun 3, 1800
                          </td>
                          <td>
                            <span className="b gn">
                              Active
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-w tbtn-sm">
                              Monitor
                            </button>
                            <button type="button" className="tbtn tbtn-d tbtn-sm">
                              Cancel
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            PTW-2026-041
                          </td>
                          <td>
                            <span className="b vt">
                              Enclosed Space
                            </span>
                          </td>
                          <td>
                            Ballast Tank 4P
                          </td>
                          <td>
                            Bosun + 2 ABs
                          </td>
                          <td>
                            Jun 3, 1600
                          </td>
                          <td>
                            <span className="b gn">
                              Active
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-w tbtn-sm">
                              Monitor
                            </button>
                            <button type="button" className="tbtn tbtn-d tbtn-sm">
                              Cancel
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Quick Permit Action
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Permit
                          </label>
                          <select>
                            <option>
                              PTW-042 — Hot Work (ER Purifier)
                            </option>
                            <option>
                              PTW-041 — Enclosed Space (BT 4P)
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Action
                          </label>
                          <select>
                            <option>
                              Extend Duration
                            </option>
                            <option>
                              Close Permit
                            </option>
                            <option>
                              Suspend — Safety Concern
                            </option>
                            <option>
                              Cancel
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Closure Date
                          </label>
                          <input type="date" defaultValue="2026-06-19" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Work Summary / Remarks
                          </label>
                          <textarea placeholder="Describe work completed, any deviations, and final status..."></textarea>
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
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-check"></i>
                          Process Action
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-save"></i>
                          Save Draft
                        </button>
                      </div>
                    </div>

                    <div className={`tp${(activeTabs['ptw'] ?? 0) === 1 ? ' active' : ''}`} id="ptw-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Closed Permits — Last 30 Days
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Permit #
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Location
                          </th>
                          <th>
                            Date
                          </th>
                          <th>
                            Duration
                          </th>
                          <th>
                            Incidents
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            PTW-2026-040
                          </td>
                          <td>
                            Working Aloft
                          </td>
                          <td>
                            Forecastle crane
                          </td>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            4 hrs
                          </td>
                          <td>
                            <span className="b gn">
                              None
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
                            PTW-2026-039
                          </td>
                          <td>
                            Hot Work
                          </td>
                          <td>
                            Bosun store pipe repair
                          </td>
                          <td>
                            May 28
                          </td>
                          <td>
                            6 hrs
                          </td>
                          <td>
                            <span className="b gn">
                              None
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
                            PTW-2026-038
                          </td>
                          <td>
                            Electrical
                          </td>
                          <td>
                            Cargo pump motor
                          </td>
                          <td>
                            May 25
                          </td>
                          <td>
                            3 hrs
                          </td>
                          <td>
                            <span className="b gn">
                              None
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
                            PTW-2026-037
                          </td>
                          <td>
                            Enclosed Space
                          </td>
                          <td>
                            FP tank inspection
                          </td>
                          <td>
                            May 20
                          </td>
                          <td>
                            5 hrs
                          </td>
                          <td>
                            <span className="b gn">
                              None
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
                            PTW-2026-036
                          </td>
                          <td>
                            Working Over Side
                          </td>
                          <td>
                            Hull marking painting
                          </td>
                          <td>
                            May 18
                          </td>
                          <td>
                            4 hrs
                          </td>
                          <td>
                            <span className="b gn">
                              None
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
                    <div className={`tp${(activeTabs['ptw'] ?? 0) === 2 ? ' active' : ''}`} id="ptw-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Permit to Work Statistics
                      </h4>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--bl)' }}>
                            42
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Total Permits (2026)
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--rd)' }}>
                            12
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Hot Work
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--vt)' }}>
                            8
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Enclosed Space
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--gn)' }}>
                            0
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Incidents
                          </div>
                        </div>
                      </div>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Month
                          </th>
                          <th>
                            Hot Work
                          </th>
                          <th>
                            Enclosed Space
                          </th>
                          <th>
                            Working Aloft
                          </th>
                          <th>
                            Electrical
                          </th>
                          <th>
                            Other
                          </th>
                          <th>
                            Total
                          </th>
                          <th>
                            Incidents
                          </th>
                        </tr>
                        <tr>
                          <td>
                            June
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            3
                          </td>
                          <td>
                            0
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May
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
                            1
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            10
                          </td>
                          <td>
                            0
                          </td>
                        </tr>
                        <tr>
                          <td>
                            April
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
                            1
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            9
                          </td>
                          <td>
                            0
                          </td>
                        </tr>
                        <tr>
                          <td>
                            March
                          </td>
                          <td>
                            3
                          </td>
                          <td>
                            3
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            8
                          </td>
                          <td>
                            0
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                  </div>
    </>
  );
};

export default PtwScreen;
