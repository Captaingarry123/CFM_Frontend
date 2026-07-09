import React from 'react';

const CrewChangeScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-right-left" style={{ color: 'var(--tl)' }}></i>
                    Crew Change — Deck Dept.
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-plus"></i>
                      New Change
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['cx'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('cx', 0)}>
                    Upcoming Changes
                  </button>
                  <button type="button" className={`tb${(activeTabs['cx'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('cx', 1)}>
                    Handover Checklist
                  </button>
                  <button type="button" className={`tb${(activeTabs['cx'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('cx', 2)}>
                    Sign-On/Off Log
                  </button>
                </div>
                <div className={`tp${(activeTabs['cx'] ?? 0) === 0 ? ' active' : ''}`} id="cx-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Upcoming Crew Changes — Deck Department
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
                        Contract End
                      </th>
                      <th>
                        Relief Due
                      </th>
                      <th>
                        Relief Name
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        B. Osei
                      </td>
                      <td>
                        Bosun
                      </td>
                      <td>
                        10 Jul 2026
                      </td>
                      <td>
                        08 Jul 2026
                      </td>
                      <td>
                        P. Asante (Ghanaian)
                      </td>
                      <td>
                        <span className="b gn">
                          Confirmed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        M. Volkov
                      </td>
                      <td>
                        AB 1
                      </td>
                      <td>
                        05 Oct 2026
                      </td>
                      <td>
                        03 Oct 2026
                      </td>
                      <td>
                        TBD
                      </td>
                      <td>
                        <span className="b am">
                          Pending
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        J. Santos
                      </td>
                      <td>
                        AB 2
                      </td>
                      <td>
                        12 Sep 2026
                      </td>
                      <td>
                        10 Sep 2026
                      </td>
                      <td>
                        TBD
                      </td>
                      <td>
                        <span className="b gy">
                          Not Started
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['cx'] ?? 0) === 1 ? ' active' : ''}`} id="cx-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Handover Checklist — Departing Crew
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Departing Crew
                      </label>
                      <select>
                        <option>
                          Select...
                        </option>
                        <option>
                          Bosun B. Osei
                        </option>
                        <option>
                          AB M. Volkov
                        </option>
                      </select>
                    </div>
                    <div className="fi">
                      <label>
                        Relief Crew
                      </label>
                      <input type="text" placeholder="Auto-filled from crew change plan" />
                    </div>
                  </div>
                  <table className="tbl">
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Completed
                      </th>
                      <th>
                        Verified By
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Cabin handover & inventory
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Tools & equipment returned
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Outstanding work orders briefed
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Watch handover completed
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        OOW
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Safety equipment location briefed
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        C/O
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Personal effects packed
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Sign-off papers completed
                      </td>
                      <td>
                        <input type="checkbox" />
                      </td>
                      <td>
                        Master
                      </td>
                    </tr>
                  </table>
                  <button className="tbtn tbtn-p" style={{ marginTop: '8px' }}>
                    <i className="fa-solid fa-check"></i>
                    Complete Handover
                  </button>
                </div>
                <div className={`tp${(activeTabs['cx'] ?? 0) === 2 ? ' active' : ''}`} id="cx-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Sign-On / Sign-Off Log — Deck Department
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Crew
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Port
                      </th>
                      <th>
                        Remarks
                      </th>
                    </tr>
                    <tr>
                      <td>
                        01 May 2026
                      </td>
                      <td>
                        A. Popov
                      </td>
                      <td>
                        AB 3
                      </td>
                      <td>
                        <span className="b gn">
                          Sign-On
                        </span>
                      </td>
                      <td>
                        Rotterdam
                      </td>
                      <td>
                        Joined vessel — familiarization completed
                      </td>
                    </tr>
                    <tr>
                      <td>
                        01 May 2026
                      </td>
                      <td>
                        V. Kozlov
                      </td>
                      <td>
                        AB 3
                      </td>
                      <td>
                        <span className="b rd">
                          Sign-Off
                        </span>
                      </td>
                      <td>
                        Rotterdam
                      </td>
                      <td>
                        Contract completed — good performance
                      </td>
                    </tr>
                    <tr>
                      <td>
                        20 May 2026
                      </td>
                      <td>
                        L. Nguyen
                      </td>
                      <td>
                        OS 2
                      </td>
                      <td>
                        <span className="b gn">
                          Sign-On
                        </span>
                      </td>
                      <td>
                        Singapore
                      </td>
                      <td>
                        First voyage — extra supervision assigned
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default CrewChangeScreen;
