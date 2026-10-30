import React from 'react';

const RiskScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-triangle-exclamation" style={{ color: 'var(--yl)' }}></i>
                        Risk Assessment & Toolbox Talks
                      </h3>
                      <div className="ca">
                        <button
                          type="button"
                          className="tbtn tbtn-p tbtn-sm"
                          onClick={() => onOpenModal('modal-new-risk')}
                        >
                          <i className="fa-solid fa-plus"></i>
                          New Assessment
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['rsk'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('rsk', 0)}>
                        Active Assessments
                      </button>
                      <button type="button" className={`tb${(activeTabs['rsk'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('rsk', 1)}>
                        Toolbox Talks
                      </button>
                      <button type="button" className={`tb${(activeTabs['rsk'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('rsk', 2)}>
                        Risk Register
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['rsk'] ?? 0) === 0 ? ' active' : ''}`} id="rsk-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Active Risk Assessments
                      </h4>
                      <table className="tbl"><tbody>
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
                            Controls
                          </th>
                          <th>
                            Approved By
                          </th>
                          <th>
                            Valid
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            RA-062
                          </td>
                          <td>
                            Cargo loading — HSFO at Fujairah
                          </td>
                          <td>
                            <span className="b yl">
                              Medium
                            </span>
                          </td>
                          <td>
                            Scupper plugs, fire watch, SOPEP ready
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            Jun 4–6
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Review
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            RA-061
                          </td>
                          <td>
                            Purifier overhaul — hot work
                          </td>
                          <td>
                            <span className="b rd">
                              High
                            </span>
                          </td>
                          <td>
                            PTW, gas free, fire watch, ventilation
                          </td>
                          <td>
                            C/E
                          </td>
                          <td>
                            Jun 3
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Review
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            RA-060
                          </td>
                          <td>
                            Ballast tank inspection
                          </td>
                          <td>
                            <span className="b rd">
                              High
                            </span>
                          </td>
                          <td>
                            Enclosed space PTW, standby man, gas test
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            Jun 3
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Review
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>

                    <div className={`tp${(activeTabs['rsk'] ?? 0) === 1 ? ' active' : ''}`} id="rsk-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Toolbox Talk Records
                      </h4>
                      <table className="tbl"><tbody>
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
                            Before Activity
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Jun 3
                          </td>
                          <td>
                            Enclosed Space Entry — Ballast Tank 4P
                          </td>
                          <td>
                            C/O Raghavan
                          </td>
                          <td>
                            Bosun, 2 ABs
                          </td>
                          <td>
                            Tank inspection
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 3
                          </td>
                          <td>
                            Hot Work Safety — Purifier Overhaul
                          </td>
                          <td>
                            C/E Rajendra
                          </td>
                          <td>
                            3/E, Fitter
                          </td>
                          <td>
                            Purifier repair
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 2
                          </td>
                          <td>
                            Working Aloft — Crane Maintenance
                          </td>
                          <td>
                            Bosun Osei
                          </td>
                          <td>
                            2 ABs
                          </td>
                          <td>
                            Crane work
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Record Toolbox Talk
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Topic
                          </label>
                          <input type="text" placeholder="e.g., Mooring operations safety" />
                        </div>
                        <div className="fi">
                          <label>
                            Date & Time
                          </label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fi">
                          <label>
                            Conducted By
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
                            <option>
                              2/O
                            </option>
                            <option>
                              3/O
                            </option>
                            <option>
                              Bosun
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Attendees Count
                          </label>
                          <input type="number" placeholder="e.g., 6" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Key Points Discussed
                          </label>
                          <textarea placeholder="List the key safety points discussed..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Save Record
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['rsk'] ?? 0) === 2 ? ' active' : ''}`} id="rsk-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Vessel Risk Register
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Risk Area
                          </th>
                          <th>
                            Description
                          </th>
                          <th>
                            Current Level
                          </th>
                          <th>
                            Controls in Place
                          </th>
                          <th>
                            Last Review
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Navigation
                          </td>
                          <td>
                            Restricted waters — Persian Gulf traffic
                          </td>
                          <td>
                            <span className="b yl">
                              Medium
                            </span>
                          </td>
                          <td>
                            ECDIS monitoring, extra lookout, UKC calc
                          </td>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Review
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cargo
                          </td>
                          <td>
                            HSFO loading — flash point monitoring
                          </td>
                          <td>
                            <span className="b yl">
                              Medium
                            </span>
                          </td>
                          <td>
                            Cargo procedures, gas detection, IG system
                          </td>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Review
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Engineering
                          </td>
                          <td>
                            ME running hours — cylinder liner wear
                          </td>
                          <td>
                            <span className="b bl">
                              Low
                            </span>
                          </td>
                          <td>
                            PMS schedule, oil analysis
                          </td>
                          <td>
                            May 28
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Review
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Security
                          </td>
                          <td>
                            Gulf region — ISPS Level 1
                          </td>
                          <td>
                            <span className="b bl">
                              Low
                            </span>
                          </td>
                          <td>
                            ISPS procedures, gangway watch
                          </td>
                          <td>
                            May 25
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Review
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Environmental
                          </td>
                          <td>
                            Ballast water management
                          </td>
                          <td>
                            <span className="b bl">
                              Low
                            </span>
                          </td>
                          <td>
                            BWMS operational, exchange records
                          </td>
                          <td>
                            May 20
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Review
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                  </div>
    </>
  );
};

export default RiskScreen;
