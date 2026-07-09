import React from 'react';

const FamiliarizationScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-graduation-cap" style={{ color: 'var(--gn)' }}></i>
                    Familiarization & Safety Induction
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['fm'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('fm', 0)}>
                    Pending Inductions
                  </button>
                  <button type="button" className={`tb${(activeTabs['fm'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('fm', 1)}>
                    Familiarization Checklist
                  </button>
                  <button type="button" className={`tb${(activeTabs['fm'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('fm', 2)}>
                    Completed Records
                  </button>
                </div>
                <div className={`tp${(activeTabs['fm'] ?? 0) === 0 ? ' active' : ''}`} id="fm-0">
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
                <div className={`tp${(activeTabs['fm'] ?? 0) === 1 ? ' active' : ''}`} id="fm-1">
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
                <div className={`tp${(activeTabs['fm'] ?? 0) === 2 ? ' active' : ''}`} id="fm-2">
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
    </>
  );
};

export default FamiliarizationScreen;
