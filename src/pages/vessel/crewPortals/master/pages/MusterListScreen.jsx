import React from 'react';

const MusterListScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-list-ol" style={{ color: 'var(--vt)' }}></i>
                        Muster List
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-s tbtn-sm">
                          <i className="fa-solid fa-print"></i>
                          Print
                        </button>
                        <button type="button" className="tbtn tbtn-s tbtn-sm">
                          <i className="fa-solid fa-check-circle"></i>
                          Approve Revision
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['ml'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ml', 0)}>
                        Muster Stations
                      </button>
                      <button type="button" className={`tb${(activeTabs['ml'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ml', 1)}>
                        Fire & Emergency
                      </button>
                      <button type="button" className={`tb${(activeTabs['ml'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ml', 2)}>
                        Abandon Ship
                      </button>
                      <button type="button" className={`tb${(activeTabs['ml'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ml', 3)}>
                        MOB & Pollution
                      </button>
                      <button type="button" className={`tb${(activeTabs['ml'] ?? 0) === 4 ? ' active' : ''}`} data-tabindex="4" onClick={() => onTab('ml', 4)}>
                        Muster List History
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['ml'] ?? 0) === 0 ? ' active' : ''}`} id="ml-0">
                      <h4 style={{ marginBottom: '10px' }}>
                        <i className="fa-solid fa-list-ol" style={{ color: 'var(--vt)' }}></i>
                        Muster Stations — Current Assignment
                      </h4>
                      <div className="info-bar" style={{ background: '#E3F2FD', borderColor: '#1565C0' }}>
                        <i className="fa-solid fa-gavel" style={{ color: '#0D47A1' }}></i>
                        <strong>
                          SOLAS Regulation III/37:
                        </strong>
                        Muster list shall be prepared before the ship proceeds to sea. Updated whenever crew changes occur. Posted in conspicuous places including navigation bridge, engine room, and crew accommodation.
                      </div>
                      <div className="form-row" style={{ marginTop: '12px' }}>
                        <div className="fi">
                          <label>
                            Muster List Revision
                          </label>
                          <input type="text" value="Rev. 14 — 03 Jun 2026" readOnly style={{ background: '#f5f5f5' }} />
                        </div>
                        <div className="fi">
                          <label>
                            Last Updated By
                          </label>
                          <input type="text" value="C/O S. Raghavan" readOnly style={{ background: '#f5f5f5' }} />
                        </div>
                        <div className="fi">
                          <label>
                            Approved By
                          </label>
                          <input type="text" value="Capt. V. Mehta" readOnly style={{ background: '#f5f5f5' }} />
                        </div>
                      </div>
                      <table className="tbl" style={{ marginTop: '14px' }}><tbody>
                        <tr>
                          <th>
                            No.
                          </th>
                          <th>
                            Name
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Muster Station
                          </th>
                          <th>
                            Lifeboat / Raft
                          </th>
                          <th>
                            Fire Party
                          </th>
                          <th>
                            Signal / Alarm
                          </th>
                        </tr>
                        <tr>
                          <td>
                            1
                          </td>
                          <td>
                            V. Mehta
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            Navigation Bridge
                          </td>
                          <td>
                            Overall Command
                          </td>
                          <td>
                            Overall Command
                          </td>
                          <td>
                            General Alarm
                          </td>
                        </tr>
                        <tr>
                          <td>
                            2
                          </td>
                          <td>
                            S. Raghavan
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            Muster Station A (Boat Deck P/S)
                          </td>
                          <td>
                            LB No.1 — In Charge
                          </td>
                          <td>
                            Fire Party Leader
                          </td>
                          <td>
                            Boundary Cooling
                          </td>
                        </tr>
                        <tr>
                          <td>
                            3
                          </td>
                          <td>
                            K. Tanaka
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            Navigation Bridge
                          </td>
                          <td>
                            LB No.2 — In Charge
                          </td>
                          <td>
                            Backup Bridge
                          </td>
                          <td>
                            Communications
                          </td>
                        </tr>
                        <tr>
                          <td>
                            4
                          </td>
                          <td>
                            R. Fernandez
                          </td>
                          <td>
                            3/O
                          </td>
                          <td>
                            Muster Station B (Main Deck)
                          </td>
                          <td>
                            Life Raft — In Charge
                          </td>
                          <td>
                            Hose Party #2
                          </td>
                          <td>
                            Muster Check
                          </td>
                        </tr>
                        <tr>
                          <td>
                            5
                          </td>
                          <td>
                            P. Rajendra
                          </td>
                          <td>
                            C/E
                          </td>
                          <td>
                            Engine Control Room
                          </td>
                          <td>
                            LB No.1 — Engineer
                          </td>
                          <td>
                            Emergency Power/Pumps
                          </td>
                          <td>
                            E/R Shutdown
                          </td>
                        </tr>
                        <tr>
                          <td>
                            6
                          </td>
                          <td>
                            M. Hassan
                          </td>
                          <td>
                            2/E
                          </td>
                          <td>
                            Engine Control Room
                          </td>
                          <td>
                            LB No.2 — Engineer
                          </td>
                          <td>
                            Fire Pump Ops
                          </td>
                          <td>
                            Fuel Shutoff
                          </td>
                        </tr>
                        <tr>
                          <td>
                            7
                          </td>
                          <td>
                            A. Petrov
                          </td>
                          <td>
                            3/E
                          </td>
                          <td>
                            Engine Room
                          </td>
                          <td>
                            LB No.1
                          </td>
                          <td>
                            Hose Party #1
                          </td>
                          <td>
                            Ventilation
                          </td>
                        </tr>
                        <tr>
                          <td>
                            8
                          </td>
                          <td>
                            B. Osei
                          </td>
                          <td>
                            Bosun
                          </td>
                          <td>
                            Muster Station A (Boat Deck P/S)
                          </td>
                          <td>
                            LB No.1 — Bowman
                          </td>
                          <td>
                            Hose Party #1
                          </td>
                          <td>
                            Forecastle Party
                          </td>
                        </tr>
                        <tr>
                          <td>
                            9
                          </td>
                          <td>
                            AB Seaman 1
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            Muster Station A
                          </td>
                          <td>
                            LB No.1
                          </td>
                          <td>
                            Hose Party #1
                          </td>
                          <td>
                            Boundary Cooling
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10
                          </td>
                          <td>
                            AB Seaman 2
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            Muster Station A
                          </td>
                          <td>
                            LB No.2
                          </td>
                          <td>
                            Hose Party #2
                          </td>
                          <td>
                            Fire Door Closure
                          </td>
                        </tr>
                        <tr>
                          <td>
                            11
                          </td>
                          <td>
                            OS Rating 1
                          </td>
                          <td>
                            OS
                          </td>
                          <td>
                            Muster Station B
                          </td>
                          <td>
                            Life Raft
                          </td>
                          <td>
                            Backup/Messenger
                          </td>
                          <td>
                            Muster Runner
                          </td>
                        </tr>
                        <tr>
                          <td>
                            12
                          </td>
                          <td>
                            Chief Cook
                          </td>
                          <td>
                            Cook
                          </td>
                          <td>
                            Muster Station B
                          </td>
                          <td>
                            LB No.2
                          </td>
                          <td>
                            Medical/First Aid
                          </td>
                          <td>
                            Provisions/Water
                          </td>
                        </tr>
                      </tbody></table>
                      <div style={{ fontSize: '11px', color: 'var(--text2)', marginTop: '8px' }}>
                        Showing 12 of 24 crew. Full muster list posted at Bridge, ECR, and Crew Mess.
                      </div>
                      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-print"></i>
                          Print Muster List
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-file-pdf"></i>
                          Export PDF
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['ml'] ?? 0) === 1 ? ' active' : ''}`} id="ml-1">
                      <h4 style={{ marginBottom: '10px' }}>
                        Fire & Emergency Duties
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Duty
                          </th>
                          <th>
                            Primary
                          </th>
                          <th>
                            Backup
                          </th>
                          <th>
                            Equipment
                          </th>
                          <th>
                            Location
                          </th>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Overall Command
                            </strong>
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            Radio, PA System
                          </td>
                          <td>
                            Navigation Bridge
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Fire Party Leader
                            </strong>
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            Bosun
                          </td>
                          <td>
                            BA Set, Axe, Torch
                          </td>
                          <td>
                            Scene of Fire
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Hose Team #1
                            </strong>
                          </td>
                          <td>
                            3/E + Bosun + AB1
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            Fire hose, nozzle, BA
                          </td>
                          <td>
                            As directed
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Hose Team #2
                            </strong>
                          </td>
                          <td>
                            3/O + AB2
                          </td>
                          <td>
                            OS1
                          </td>
                          <td>
                            Fire hose, nozzle
                          </td>
                          <td>
                            Boundary cooling
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Emergency Power
                            </strong>
                          </td>
                          <td>
                            C/E
                          </td>
                          <td>
                            2/E
                          </td>
                          <td>
                            Emergency generator
                          </td>
                          <td>
                            Engine Control Room
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Fire Pumps
                            </strong>
                          </td>
                          <td>
                            2/E
                          </td>
                          <td>
                            3/E
                          </td>
                          <td>
                            Main & emergency pumps
                          </td>
                          <td>
                            Engine Room
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Ventilation Control
                            </strong>
                          </td>
                          <td>
                            3/E
                          </td>
                          <td>
                            Oiler
                          </td>
                          <td>
                            Fire dampers, vents
                          </td>
                          <td>
                            Engine Room
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Medical / First Aid
                            </strong>
                          </td>
                          <td>
                            Chief Cook
                          </td>
                          <td>
                            Steward
                          </td>
                          <td>
                            First aid kit, stretcher
                          </td>
                          <td>
                            Hospital / Mess
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Communications
                            </strong>
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            3/O
                          </td>
                          <td>
                            VHF, GMDSS, EPIRB
                          </td>
                          <td>
                            Bridge
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Muster & Head Count
                            </strong>
                          </td>
                          <td>
                            3/O
                          </td>
                          <td>
                            OS1
                          </td>
                          <td>
                            Crew list, torch
                          </td>
                          <td>
                            Muster Station B
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['ml'] ?? 0) === 2 ? ' active' : ''}`} id="ml-2">
                      <h4 style={{ marginBottom: '10px' }}>
                        Abandon Ship Duties
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Assignment
                          </th>
                          <th>
                            Personnel
                          </th>
                          <th>
                            Responsibility
                          </th>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Overall Command
                            </strong>
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            Decision to abandon, distress signals, EPIRB activation, GMDSS alert
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Lifeboat No.1 (P/S)
                            </strong>
                          </td>
                          <td>
                            C/O (In Charge), C/E, 3/E, Bosun, AB1, AB2, Oiler1
                          </td>
                          <td>
                            Launch, embarkation, radio/SART operation
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Lifeboat No.2 (P/S)
                            </strong>
                          </td>
                          <td>
                            2/O (In Charge), 2/E, 3/O, AB3, OS1, Cook, Oiler2
                          </td>
                          <td>
                            Launch, embarkation, provisions/water
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Life Raft (if deployed)
                            </strong>
                          </td>
                          <td>
                            3/O (In Charge), OS1, Wiper
                          </td>
                          <td>
                            Hydrostatic release, manual deploy, boarding
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Bridge — Comms
                            </strong>
                          </td>
                          <td>
                            2/O, Radio Officer (if any)
                          </td>
                          <td>
                            GMDSS Mayday, SART, EPIRB, VHF Ch16
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Documents / Cash
                            </strong>
                          </td>
                          <td>
                            Master + C/O
                          </td>
                          <td>
                            Ship's papers, crew docs, cash box
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Medical Supplies
                            </strong>
                          </td>
                          <td>
                            Chief Cook
                          </td>
                          <td>
                            First aid kit, medical chest, blankets
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Engine Room Shutdown
                            </strong>
                          </td>
                          <td>
                            C/E + 2/E
                          </td>
                          <td>
                            Emergency shutdown, fuel shutoff, ventilation close
                          </td>
                        </tr>
                      </tbody></table>
                      <div style={{ marginTop: '12px', padding: '10px', background: '#FFF3E0', borderLeft: '4px solid #EF6C00', borderRadius: '4px', fontSize: '12px' }}>
                        <i className="fa-solid fa-triangle-exclamation" style={{ color: '#EF6C00' }}></i>
                        <strong>
                          Reminder:
                        </strong>
                        Abandon ship drill required monthly per SOLAS. Last drill: 28 May 2026. Next due: 28 Jun 2026.
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['ml'] ?? 0) === 3 ? ' active' : ''}`} id="ml-3">
                      <h4 style={{ marginBottom: '10px' }}>
                        Man Overboard (MOB) Duties
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Duty
                          </th>
                          <th>
                            Primary
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Bridge — Immediate
                            </strong>
                          </td>
                          <td>
                            OOW (whoever on watch)
                          </td>
                          <td>
                            Hard rudder towards casualty side, release MOB marker, 3 prolonged blasts, Williamson turn
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Overall Command
                            </strong>
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            Take the conn, coordinate rescue, notify MRCC if needed
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Rescue Boat Crew
                            </strong>
                          </td>
                          <td>
                            C/O + Bosun + AB1
                          </td>
                          <td>
                            Launch rescue boat, recover casualty
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Lookout
                            </strong>
                          </td>
                          <td>
                            3/O + AB2
                          </td>
                          <td>
                            Maintain visual on MOB, point continuously
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Engine Standby
                            </strong>
                          </td>
                          <td>
                            C/E / Duty Engineer
                          </td>
                          <td>
                            Engines on manual standby for manoeuvring
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Medical
                            </strong>
                          </td>
                          <td>
                            Chief Cook
                          </td>
                          <td>
                            Prepare hospital, first aid, hypothermia kit
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Pollution Response Duties (SOPEP)
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Duty
                          </th>
                          <th>
                            Primary
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Overall Command
                            </strong>
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            Activate SOPEP, notify Port/Flag State, P&I Club
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Source Control
                            </strong>
                          </td>
                          <td>
                            C/E + 2/E
                          </td>
                          <td>
                            Stop leak, close valves, contain spill at source
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Deck Response
                            </strong>
                          </td>
                          <td>
                            C/O + Bosun
                          </td>
                          <td>
                            Deploy sorbent booms, containment, cleanup
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Documentation
                            </strong>
                          </td>
                          <td>
                            3/O
                          </td>
                          <td>
                            Photographs, time log, ORB entries
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Communications
                            </strong>
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            Notify shore, port authority, flag state, class
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['ml'] ?? 0) === 4 ? ' active' : ''}`} id="ml-4">
                      <h4 style={{ marginBottom: '10px' }}>
                        Muster List Revision History
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Revision
                          </th>
                          <th>
                            Date
                          </th>
                          <th>
                            Reason
                          </th>
                          <th>
                            Updated By
                          </th>
                          <th>
                            Approved By
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Rev. 14
                          </td>
                          <td>
                            03 Jun 2026
                          </td>
                          <td>
                            Crew change — 2/E M. Hassan joined
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            <span className="b gn">
                              Current
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Rev. 13
                          </td>
                          <td>
                            15 May 2026
                          </td>
                          <td>
                            Crew change — 3/O R. Fernandez joined
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Rev. 12
                          </td>
                          <td>
                            01 Apr 2026
                          </td>
                          <td>
                            Annual review — updated fire party assignments
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Rev. 11
                          </td>
                          <td>
                            12 Feb 2026
                          </td>
                          <td>
                            Crew change — 4 ratings rotated
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                      <div style={{ marginTop: '12px', padding: '10px', background: '#E3F2FD', borderLeft: '4px solid #1565C0', borderRadius: '4px', fontSize: '12px' }}>
                        <i className="fa-solid fa-info-circle" style={{ color: '#0D47A1' }}></i>
                        Muster list is updated by C/O and requires Master's approval before posting. Each revision must be posted in Bridge, ECR, Crew Mess, and all accommodation corridors.
                      </div>
                    </div>
                  </div>
    </>
  );
};

export default MusterListScreen;
