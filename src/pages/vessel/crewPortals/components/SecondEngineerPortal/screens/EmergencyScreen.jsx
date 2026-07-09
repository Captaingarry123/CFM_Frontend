import React from 'react';

const EmergencyScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-bell" style={{ color: 'var(--rd)' }}></i>
                  Emergency Plan
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['ep'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  2/E Emergency Role
                </button>
                <button type="button" className={`tb${(activeTabs['ep'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Engine Room Fire
                </button>
                <button type="button" className={`tb${(activeTabs['ep'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Flooding
                </button>
                <button type="button" className={`tb${(activeTabs['ep'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3">
                  Blackout Recovery
                </button>
                <button type="button" className={`tb${(activeTabs['ep'] ?? 0) === 4 ? ' active' : ''}`} data-tabindex="4">
                  Emergency Contacts
                </button>
              </div>
              <div className={`tp${(activeTabs['ep'] ?? 0) === 0 ? ' active' : ''}`} id="ep-0">
                <div className="alert-box alert-danger">
                  <i className="fa-solid fa-user-shield"></i>
                  <strong>
                    2/E Emergency Duties:
                  </strong>
                  Engine Room Fire Party, Emergency Generator, ER Flooding Response
                </div>
                <table>
                  <thead>
                    <tr>
                      <th>
                        Emergency
                      </th>
                      <th>
                        2/E Role
                      </th>
                      <th>
                        Primary Action
                      </th>
                      <th>
                        Report To
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Fire in Engine Room
                      </td>
                      <td>
                        ER Fire Party Leader
                      </td>
                      <td>
                        Lead firefighting team, control ventilation, isolate fuel
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Flooding in ER
                      </td>
                      <td>
                        Damage Control — Engine
                      </td>
                      <td>
                        Start emergency bilge pump, identify source, isolate
                      </td>
                      <td>
                        C/E → Master
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Blackout
                      </td>
                      <td>
                        Power Restoration Lead
                      </td>
                      <td>
                        Start emergency generator, restore main power
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Abandon Ship
                      </td>
                      <td>
                        Engine Room Shutdown
                      </td>
                      <td>
                        Stop M/E, stop all fuel pumps, secure ER
                      </td>
                      <td>
                        C/E
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Man Overboard
                      </td>
                      <td>
                        Standby in ECR
                      </td>
                      <td>
                        Prepare for manoeuvring orders, full speed readiness
                      </td>
                      <td>
                        Bridge via C/E
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['ep'] ?? 0) === 1 ? ' active' : ''}`} id="ep-1">
                <h4 style={{ marginBottom: '8px' }}>
                  Engine Room Fire — 2/E Actions
                </h4>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    1. Sound ER fire alarm, report to C/E and bridge
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    2. Muster ER fire party at fire station
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    3. Identify fire location and type
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    4. Stop ER ventilation fans (from outside ER)
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    5. Isolate fuel supply to affected area
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    6. Deploy appropriate extinguishing medium
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    7. If uncontrollable: evacuate ER, seal, prepare CO₂ release
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    8. Boundary cooling from outside
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    9. Maintain communication with bridge and C/E
                  </span>
                </div>
              </div>
              <div className={`tp${(activeTabs['ep'] ?? 0) === 2 ? ' active' : ''}`} id="ep-2">
                <h4 style={{ marginBottom: '8px' }}>
                  Engine Room Flooding — 2/E Actions
                </h4>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    1. Report flooding to C/E and bridge immediately
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    2. Start emergency bilge pump
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    3. Identify source of flooding
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    4. Attempt to isolate / reduce ingress
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    5. Monitor water level — protect critical equipment
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    6. If water reaches M/E level — prepare for controlled shutdown
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    7. Prepare emergency generator
                  </span>
                </div>
              </div>
              <div className={`tp${(activeTabs['ep'] ?? 0) === 3 ? ' active' : ''}`} id="ep-3">
                <h4 style={{ marginBottom: '8px' }}>
                  Blackout Recovery — 2/E Procedure
                </h4>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    1. Start emergency generator (auto-start should trigger within 45 sec)
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    2. Verify emergency lighting and essential services
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    3. Investigate cause of blackout
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    4. Clear fault on tripped generator
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    5. Restart A/E — synchronize and connect to bus
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    6. Gradually restore load — essential equipment first
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    7. Restart M/E LO pump → M/E CW pump → M/E FO pump
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    8. Restart M/E when bridge ready
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    9. Transfer from emergency generator to main power
                  </span>
                </div>
                <div className="checklist-item">
                  <input type="checkbox" />
                  <span>
                    10. Record all actions and times in ER log
                  </span>
                </div>
              </div>
              <div className={`tp${(activeTabs['ep'] ?? 0) === 4 ? ' active' : ''}`} id="ep-4">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Contact
                      </th>
                      <th>
                        Name / Office
                      </th>
                      <th>
                        Phone
                      </th>
                      <th>
                        Available
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Chief Engineer
                      </td>
                      <td>
                        Capt. R. Mendes
                      </td>
                      <td>
                        Ext 201
                      </td>
                      <td>
                        24/7
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bridge
                      </td>
                      <td>
                        Officer on Watch
                      </td>
                      <td>
                        Ext 101
                      </td>
                      <td>
                        24/7
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Superintendent
                      </td>
                      <td>
                        Tech. Supt. Office
                      </td>
                      <td>
                        SAT: +XXX
                      </td>
                      <td>
                        Office hours + emergency
                      </td>
                    </tr>
                    <tr>
                      <td>
                        DPA
                      </td>
                      <td>
                        DPA Office
                      </td>
                      <td>
                        SAT: +XXX
                      </td>
                      <td>
                        24/7 emergency line
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Class Surveyor
                      </td>
                      <td>
                        Lloyd's Register
                      </td>
                      <td>
                        +44 XXX
                      </td>
                      <td>
                        Office hours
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
