import React from 'react';

const MusterListScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-list-check" style={{ color: 'var(--gn)' }}></i>
                    Muster List
                    <span className="owner-badge">
                      <i className="fa-solid fa-crown"></i>
                      OWNER
                    </span>
                  </h3>
                  <div className="ca">
                    <button className="tbtn tbtn-p tbtn-sm">
                      <i className="fa-solid fa-pen"></i>
                      Edit
                    </button>
                    <button className="tbtn tbtn-s tbtn-sm">
                      <i className="fa-solid fa-print"></i>
                      Print
                    </button>
                  </div>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['ml'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ml', 0)}>
                    Muster List Overview
                  </button>
                  <button type="button" className={`tb${(activeTabs['ml'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ml', 1)}>
                    Edit Assignments
                  </button>
                  <button type="button" className={`tb${(activeTabs['ml'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ml', 2)}>
                    Emergency Duties Matrix
                  </button>
                  <button type="button" className={`tb${(activeTabs['ml'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ml', 3)}>
                    Drill Attendance
                  </button>
                  <button type="button" className={`tb${(activeTabs['ml'] ?? 0) === 4 ? ' active' : ''}`} data-tabindex="4" onClick={() => onTab('ml', 4)}>
                    Revision History
                  </button>
                </div>
                <div className={`tp${(activeTabs['ml'] ?? 0) === 0 ? ' active' : ''}`} id="ml-0">
                  <div className="info-bar" style={{ background: '#FFF3E0', borderColor: 'var(--am)' }}>
                    <i className="fa-solid fa-crown" style={{ color: 'var(--am)' }}></i>
                    <strong>
                      You are the Muster List Owner.
                    </strong>
                    C/O is responsible for maintaining and updating the muster list. All changes require Master approval before posting.
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
                    Current Muster List — Rev. 8 (03 Jun 2026)
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        No.
                      </th>
                      <th>
                        Rank
                      </th>
                      <th>
                        Name
                      </th>
                      <th>
                        General Alarm
                      </th>
                      <th>
                        Fire Alarm
                      </th>
                      <th>
                        MOB
                      </th>
                      <th>
                        Muster Station
                      </th>
                    </tr>
                    <tr>
                      <td>
                        1
                      </td>
                      <td>
                        Master
                      </td>
                      <td>
                        Capt. V. Mehta
                      </td>
                      <td>
                        Bridge — overall command
                      </td>
                      <td>
                        Bridge — command
                      </td>
                      <td>
                        Bridge — command
                      </td>
                      <td>
                        Bridge
                      </td>
                    </tr>
                    <tr style={{ background: '#FFF3E0' }}>
                      <td>
                        2
                      </td>
                      <td>
                        C/O
                      </td>
                      <td>
                        S. Raghavan
                      </td>
                      <td>
                        Muster station leader
                      </td>
                      <td>
                        Fire Party Leader
                      </td>
                      <td>
                        FRC crew
                      </td>
                      <td>
                        Muster Station
                      </td>
                    </tr>
                    <tr>
                      <td>
                        3
                      </td>
                      <td>
                        2/O
                      </td>
                      <td>
                        K. Tanaka
                      </td>
                      <td>
                        GMDSS equipment
                      </td>
                      <td>
                        BA team leader (deck)
                      </td>
                      <td>
                        Bridge lookout
                      </td>
                      <td>
                        Bridge
                      </td>
                    </tr>
                    <tr>
                      <td>
                        4
                      </td>
                      <td>
                        3/O
                      </td>
                      <td>
                        R. Fernandez
                      </td>
                      <td>
                        Head count
                      </td>
                      <td>
                        Muster check
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Muster Station
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5
                      </td>
                      <td>
                        C/E
                      </td>
                      <td>
                        P. Rajendra
                      </td>
                      <td>
                        FRC launch
                      </td>
                      <td>
                        Engine Control Party
                      </td>
                      <td>
                        ECR standby
                      </td>
                      <td>
                        ECR
                      </td>
                    </tr>
                    <tr>
                      <td>
                        6
                      </td>
                      <td>
                        2/E
                      </td>
                      <td>
                        M. Hassan
                      </td>
                      <td>
                        Fire pump
                      </td>
                      <td>
                        Fire Party
                      </td>
                      <td>
                        FRC launch
                      </td>
                      <td>
                        Muster Station
                      </td>
                    </tr>
                    <tr>
                      <td>
                        7
                      </td>
                      <td>
                        3/E
                      </td>
                      <td>
                        A. Petrov
                      </td>
                      <td>
                        Ventilation shutoff
                      </td>
                      <td>
                        Fire Party
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Muster Station
                      </td>
                    </tr>
                    <tr>
                      <td>
                        8
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        J. Santos
                      </td>
                      <td>
                        Emergency power
                      </td>
                      <td>
                        Technical Party
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Muster Station
                      </td>
                    </tr>
                    <tr>
                      <td>
                        9
                      </td>
                      <td>
                        Bosun
                      </td>
                      <td>
                        B. Osei
                      </td>
                      <td>
                        FRC crew
                      </td>
                      <td>
                        Hose party
                      </td>
                      <td>
                        FRC crew
                      </td>
                      <td>
                        Muster Station
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10
                      </td>
                      <td>
                        AB 1
                      </td>
                      <td>
                        M. Volkov
                      </td>
                      <td>
                        FRC assist
                      </td>
                      <td>
                        BA Controller
                      </td>
                      <td>
                        Lookout
                      </td>
                      <td>
                        Muster Station
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11
                      </td>
                      <td>
                        AB 2
                      </td>
                      <td>
                        J. Santos
                      </td>
                      <td>
                        Life raft ladder
                      </td>
                      <td>
                        Hose team
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Muster Station
                      </td>
                    </tr>
                    <tr>
                      <td>
                        12
                      </td>
                      <td>
                        AB 3
                      </td>
                      <td>
                        A. Popov
                      </td>
                      <td>
                        Life raft ladder
                      </td>
                      <td>
                        Hose team
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Muster Station
                      </td>
                    </tr>
                    <tr>
                      <td>
                        13
                      </td>
                      <td>
                        Cook
                      </td>
                      <td>
                        R. Perera
                      </td>
                      <td>
                        First aid
                      </td>
                      <td>
                        Medic Party
                      </td>
                      <td>
                        Hospital prep
                      </td>
                      <td>
                        Muster Station
                      </td>
                    </tr>
                  </table>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-print"></i>
                      Print Muster List
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-file-pdf"></i>
                      Export PDF
                    </button>
                  </div>
                </div>
                <div className={`tp${(activeTabs['ml'] ?? 0) === 1 ? ' active' : ''}`} id="ml-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Edit Muster List Assignments
                  </h4>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        Select Crew Member
                      </label>
                      <select>
                        <option>
                          Select...
                        </option>
                        <option>
                          Master — Capt. V. Mehta
                        </option>
                        <option>
                          C/O — S. Raghavan
                        </option>
                        <option>
                          2/O — K. Tanaka
                        </option>
                        <option>
                          3/O — R. Fernandez
                        </option>
                        <option>
                          C/E — P. Rajendra
                        </option>
                        <option>
                          2/E — M. Hassan
                        </option>
                        <option>
                          3/E — A. Petrov
                        </option>
                        <option>
                          ETO — J. Santos
                        </option>
                        <option>
                          Bosun — B. Osei
                        </option>
                        <option>
                          AB 1 — M. Volkov
                        </option>
                        <option>
                          AB 2 — J. Santos
                        </option>
                        <option>
                          AB 3 — A. Popov
                        </option>
                        <option>
                          Cook — R. Perera
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        General Alarm Duty
                      </label>
                      <input type="text" placeholder="e.g., Muster station leader, FRC crew..." />
                    </div>
                    <div className="fi">
                      <label>
                        Fire Alarm Duty
                      </label>
                      <input type="text" placeholder="e.g., Fire Party Leader, BA team..." />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi">
                      <label>
                        MOB Duty
                      </label>
                      <input type="text" placeholder="e.g., FRC crew, lookout, hospital prep..." />
                    </div>
                    <div className="fi">
                      <label>
                        Muster Station
                      </label>
                      <select>
                        <option>
                          Muster Station
                        </option>
                        <option>
                          Bridge
                        </option>
                        <option>
                          ECR
                        </option>
                        <option>
                          Engine Room
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="fi" style={{ gridColumn: '1/-1' }}>
                      <label>
                        Reason for Change
                      </label>
                      <textarea placeholder="e.g., Crew rotation — new AB assigned to hose team..."></textarea>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                    <button className="tbtn tbtn-p">
                      <i className="fa-solid fa-save"></i>
                      Save & Submit to Master
                    </button>
                    <button className="tbtn tbtn-s">
                      <i className="fa-solid fa-eye"></i>
                      Preview Changes
                    </button>
                  </div>
                </div>
                <div className={`tp${(activeTabs['ml'] ?? 0) === 2 ? ' active' : ''}`} id="ml-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Emergency Duties Matrix
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Emergency
                      </th>
                      <th>
                        Fire Party
                      </th>
                      <th>
                        Medic Party
                      </th>
                      <th>
                        Technical Party
                      </th>
                      <th>
                        Engine Control
                      </th>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Fire Alarm
                        </strong>
                      </td>
                      <td>
                        C/O, 2/O, 2/E, Bosun, ABs
                      </td>
                      <td>
                        Cook
                      </td>
                      <td>
                        ETO, Motorman
                      </td>
                      <td>
                        C/E, 1/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Abandon Ship
                        </strong>
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        Cook
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        C/E (FRC)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          MOB
                        </strong>
                      </td>
                      <td>
                        C/O, Bosun, AB (FRC)
                      </td>
                      <td>
                        Cook, C/O (hospital)
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        C/E (ECR)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Flooding
                        </strong>
                      </td>
                      <td>
                        All deck crew
                      </td>
                      <td>
                        Cook
                      </td>
                      <td>
                        ETO (power)
                      </td>
                      <td>
                        C/E, 2/E (pumps)
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Pollution
                        </strong>
                      </td>
                      <td>
                        Bosun, ABs (containment)
                      </td>
                      <td>
                        —
                      </td>
                      <td>
                        ETO
                      </td>
                      <td>
                        C/E (valves)
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['ml'] ?? 0) === 3 ? ' active' : ''}`} id="ml-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    Drill Attendance vs. Muster List
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Drill
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Required
                      </th>
                      <th>
                        Present
                      </th>
                      <th>
                        Absent
                      </th>
                      <th>
                        Compliance
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Fire Drill
                      </td>
                      <td>
                        05 Jun 2026
                      </td>
                      <td>
                        13
                      </td>
                      <td>
                        13
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="b gn">
                          100%
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Abandon Ship
                      </td>
                      <td>
                        28 May 2026
                      </td>
                      <td>
                        13
                      </td>
                      <td>
                        12
                      </td>
                      <td>
                        1 (OS Nguyen — on watch)
                      </td>
                      <td>
                        <span className="b am">
                          92%
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MOB Drill
                      </td>
                      <td>
                        20 May 2026
                      </td>
                      <td>
                        13
                      </td>
                      <td>
                        13
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="b gn">
                          100%
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['ml'] ?? 0) === 4 ? ' active' : ''}`} id="ml-4">
                  <h4 style={{ marginBottom: '10px' }}>
                    Muster List Revision History
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Rev.
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Change Description
                      </th>
                      <th>
                        Updated By
                      </th>
                      <th>
                        Approved
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Rev. 8
                      </td>
                      <td>
                        03 Jun 2026
                      </td>
                      <td>
                        2/E M. Hassan assigned — Engine Control Party updated
                      </td>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        <span className="b gn">
                          Master Approved
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Rev. 7
                      </td>
                      <td>
                        15 May 2026
                      </td>
                      <td>
                        3/O R. Fernandez assigned — muster check duties
                      </td>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        <span className="b gn">
                          Master Approved
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Rev. 6
                      </td>
                      <td>
                        01 May 2026
                      </td>
                      <td>
                        AB A. Popov joined — replaced V. Kozlov on muster list
                      </td>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        <span className="b gn">
                          Master Approved
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Rev. 5
                      </td>
                      <td>
                        01 Apr 2026
                      </td>
                      <td>
                        Annual review — all assignments verified and approved
                      </td>
                      <td>
                        C/O S. Raghavan
                      </td>
                      <td>
                        <span className="b gn">
                          Master Approved
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default MusterListScreen;
