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
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-s tbtn-sm">
                          <i className="fa-solid fa-print"></i>
                          Print
                        </button>
                        <button type="button" className="tbtn tbtn-d tbtn-sm">
                          <i className="fa-solid fa-bell"></i>
                          Test Alarm
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['ep'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ep', 0)}>
                        <i className="fa-solid fa-clipboard-list"></i>
                        Overview
                      </button>
                      <button type="button" className={`tb${(activeTabs['ep'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ep', 1)}>
                        <i className="fa-solid fa-life-ring"></i>
                        Abandon Ship
                      </button>
                      <button type="button" className={`tb${(activeTabs['ep'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ep', 2)}>
                        <i className="fa-solid fa-fire"></i>
                        Fire Alarm
                      </button>
                      <button type="button" className={`tb${(activeTabs['ep'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ep', 3)}>
                        <i className="fa-solid fa-person-drowning"></i>
                        Man Overboard
                      </button>
                      <button type="button" className={`tb${(activeTabs['ep'] ?? 0) === 4 ? ' active' : ''}`} data-tabindex="4" onClick={() => onTab('ep', 4)}>
                        <i className="fa-solid fa-people-arrows"></i>
                        Crew Substitutes
                      </button>
                      <button type="button" className={`tb${(activeTabs['ep'] ?? 0) === 5 ? ' active' : ''}`} data-tabindex="5" onClick={() => onTab('ep', 5)}>
                        <i className="fa-solid fa-pen-to-square"></i>
                        Edit Plan
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['ep'] ?? 0) === 0 ? ' active' : ''}`} id="ep-0">
                      <div style={{ textAlign: 'center', padding: '12px', background: 'linear-gradient(135deg,#B71C1C,#D32F2F)', color: 'white', borderRadius: '8px', marginBottom: '16px' }}>
                        <h2 style={{ margin: '0', fontSize: '22px', letterSpacing: '1px' }}>
                          <i className="fa-solid fa-bell"></i>
                          EMERGENCY PLAN
                        </h2>
                        <p style={{ margin: '4px 0 0', fontSize: '14px', fontWeight: '600' }}>
                          MV DexCentral Pioneer
                        </p>
                        <p style={{ margin: '2px 0 0', fontSize: '12px', opacity: '0.9' }}>
                          Call Sign: VRBT7 &nbsp;·&nbsp; IMO No.: 9876543
                        </p>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                        <div style={{ padding: '14px', background: '#FFF3E0', border: '2px solid #EF6C00', borderRadius: '8px' }}>
                          <h4 style={{ margin: '0 0 6px', color: '#E65100' }}>
                            <i className="fa-solid fa-bullhorn"></i>
                            GENERAL ALARM
                          </h4>
                          <p style={{ margin: '0', fontSize: '13px', fontWeight: '600' }}>
                            SEVEN SHORT BLASTS FOLLOWED BY ONE LONG BLAST
                          </p>
                          <p style={{ margin: '4px 0 0', fontSize: '12px', color: '#795548' }}>
                            Repeated on whistle and ship's horn
                          </p>
                        </div>
                        <div style={{ padding: '14px', background: '#FFEBEE', border: '2px solid #C62828', borderRadius: '8px' }}>
                          <h4 style={{ margin: '0 0 6px', color: '#B71C1C' }}>
                            <i className="fa-solid fa-fire"></i>
                            FIRE ALARM
                          </h4>
                          <p style={{ margin: '0', fontSize: '13px', fontWeight: '600' }}>
                            CONTINUOUS SOUNDING OF ALARM BELLS
                          </p>
                          <p style={{ margin: '4px 0 0', fontSize: '12px', color: '#795548' }}>
                            All fire detection zones activated
                          </p>
                        </div>
                      </div>
                      <div style={{ padding: '10px 14px', background: '#E3F2FD', borderLeft: '4px solid #1565C0', borderRadius: '4px', marginBottom: '16px', fontSize: '12px', color: '#0D47A1' }}>
                        <i className="fa-solid fa-ship"></i>
                        <strong>
                          THE VESSEL IS EQUIPPED WITH:
                        </strong>
                        Inflatable Life Rafts (Port & Starboard) and One (1) Fast Rescue Craft (FRC)
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '20px 0 12px' }}>
                        <div style={{ width: '4px', height: '22px', background: '#C62828', borderRadius: '2px' }}></div>
                        <i className="fa-solid fa-clipboard-list" style={{ color: '#C62828', fontSize: '15px' }}></i>
                        <h4 style={{ margin: '0', fontSize: '14px', fontWeight: '700', color: '#1a1a1a', letterSpacing: '0.2px' }}>
                          Preparation Duties — General Emergency
                        </h4>
                        <span style={{ marginLeft: 'auto', fontSize: '11px', color: '#757575', padding: '3px 10px', background: '#FAFAFA', border: '1px solid #E0E0E0', borderRadius: '12px' }}>
                          <i className="fa-solid fa-users"></i>
                          13 roles
                        </span>
                      </div>
                      <table className="tbl"><tbody>
                        <tr>
                          <th style={{ width: '150px' }}>
                            Rate
                          </th>
                          <th>
                            Preparation Duties
                          </th>
                        </tr>
                        <tr style={{ background: '#FFF3E0' }}>
                          <td>
                            <strong>
                              Master
                            </strong>
                          </td>
                          <td>
                            On Bridge. Overall command. Decision to abandon. Activate EPIRB/GMDSS distress.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Chief Officer (C/O)
                            </strong>
                          </td>
                          <td>
                            Team leader at muster station. Launch life rafts on Master's order. Head count of all crew.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              2/O (on duty)
                            </strong>
                          </td>
                          <td>
                            Bring emergency GMDSS equipment and pyrotechnics to the muster station.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Chief Engineer
                            </strong>
                          </td>
                          <td>
                            Launch FRC. Engine room emergency shutdown if ordered. Report to bridge on E/R status.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              2/E
                            </strong>
                          </td>
                          <td>
                            Emergency fire pump operation. Assist C/E with FRC launch.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              3/E
                            </strong>
                          </td>
                          <td>
                            Ventilation and fuel shutoff. Assist with fire/flooding response.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Bosun
                            </strong>
                          </td>
                          <td>
                            FRC crew. Prepare life raft boarding arrangements.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              AB 1
                            </strong>
                          </td>
                          <td>
                            Assist with launching FRC.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              AB 2 / AB 3
                            </strong>
                          </td>
                          <td>
                            Prepare life raft ladder. Assist at muster station.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              2/O (off duty)
                            </strong>
                          </td>
                          <td>
                            FRC crew — to man FRC if needed. Backup bridge communications.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              3/O
                            </strong>
                          </td>
                          <td>
                            Muster check. Account for all persons on board.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              ETO
                            </strong>
                          </td>
                          <td>
                            Muster and assist as required. Emergency power systems.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Cook
                            </strong>
                          </td>
                          <td>
                            First aid and assist passengers/crew. Prepare hospital if casualties.
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Extra Crew
                            </strong>
                          </td>
                          <td>
                            Muster and assist as required.
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['ep'] ?? 0) === 1 ? ' active' : ''}`} id="ep-1">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '0 0 16px', padding: '12px 14px', background: 'linear-gradient(90deg,#FFEBEE,#fff 70%)', borderLeft: '4px solid #C62828', borderRadius: '6px' }}>
                        <div style={{ width: '38px', height: '38px', borderRadius: '8px', background: '#C62828', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: '0' }}>
                          <i className="fa-solid fa-life-ring"></i>
                        </div>
                        <div>
                          <h4 style={{ margin: '0', fontSize: '15px', fontWeight: '700', color: '#B71C1C' }}>
                            General Alarm Instructions &mdash; Abandon Ship
                          </h4>
                          <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#795548' }}>
                            SOLAS Chapter III &middot; Muster & survival craft procedures
                          </p>
                        </div>
                      </div>
                      <div style={{ padding: '14px', background: '#FFEBEE', border: '2px solid #C62828', borderRadius: '8px', marginBottom: '16px' }}>
                        <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.8' }}>
                          <strong>
                            1.
                          </strong>
                          When the alarm signal sounds, all crew muster at the muster station. All to bring their survival suits.
                          <br />
                          <strong>
                            2.
                          </strong>
                          Chief Mate counts if all are present and informs the bridge.
                          <br />
                          <strong>
                            3.
                          </strong>
                          Master commands abandon ship order through UHF or similar.
                          <br />
                          <strong>
                            4.
                          </strong>
                          Rafts to be launched on order from bridge. Chief Mate decides which rafts to be launched.
                          <br />
                          <strong>
                            5.
                          </strong>
                          Main engines to be stopped before launching.
                          <br />
                          <strong>
                            6.
                          </strong>
                          Release line to be kept onboard until the last person has entered the raft.
                          <br />
                          <strong>
                            7.
                          </strong>
                          Bring onboard all emergency equipment if possible. All crew perform according to responsibility.
                        </p>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '20px 0 12px' }}>
                        <div style={{ width: '4px', height: '22px', background: '#EF6C00', borderRadius: '2px' }}></div>
                        <i className="fa-solid fa-map-location-dot" style={{ color: '#EF6C00', fontSize: '15px' }}></i>
                        <h4 style={{ margin: '0', fontSize: '14px', fontWeight: '700', color: '#1a1a1a', letterSpacing: '0.2px' }}>
                          Muster Station Layout
                        </h4>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr', gap: '12px', alignItems: 'center', marginBottom: '16px' }}>
                        <div style={{ padding: '14px', background: '#E3F2FD', border: '2px solid #1565C0', borderRadius: '8px', textAlign: 'center' }}>
                          <p style={{ fontSize: '11px', color: '#0D47A1', margin: '0' }}>
                            <strong>
                              Instruction
                            </strong>
                          </p>
                          <p style={{ fontSize: '12px', margin: '4px 0 0' }}>
                            Keep ship in best possible position
                          </p>
                          <div style={{ marginTop: '8px', padding: '6px', background: '#BBDEFB', borderRadius: '4px', fontSize: '11px' }}>
                            <strong>
                              BRIDGE
                            </strong>
                            <br />
                            Master
                          </div>
                        </div>
                        <div style={{ padding: '14px', background: '#FFF3E0', border: '2px solid #EF6C00', borderRadius: '8px', textAlign: 'center' }}>
                          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg,#F44336,#FF9800,#4CAF50,#2196F3)', margin: '0 auto 8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '10px', color: '#333' }}>
                              MASTER
                              <br />
                              STATION
                            </div>
                          </div>
                          <p style={{ fontSize: '14px', fontWeight: '700', margin: '0', color: '#E65100' }}>
                            MUSTER STATION
                          </p>
                          <p style={{ fontSize: '12px', margin: '4px 0 0' }}>
                            BRIDGE
                          </p>
                        </div>
                        <div style={{ padding: '14px', background: '#E8F5E9', border: '2px solid #2E7D32', borderRadius: '8px', textAlign: 'center' }}>
                          <p style={{ fontSize: '11px', color: '#1B5E20', margin: '0' }}>
                            <strong>
                              Instructions
                            </strong>
                          </p>
                          <p style={{ fontSize: '12px', margin: '4px 0 0' }}>
                            Prepare emergency transmission
                          </p>
                          <div style={{ marginTop: '8px', padding: '6px', background: '#C8E6C9', borderRadius: '4px', fontSize: '11px' }}>
                            <strong>
                              RADIOSTATION
                            </strong>
                            <br />
                            2nd Mate on duty
                          </div>
                        </div>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '18px' }}>
                        <div style={{ padding: '14px', background: '#F8F9FB', border: '1px solid #E0E0E0', borderLeft: '4px solid #1565C0', borderRadius: '6px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                            <i className="fa-solid fa-map-pin" style={{ color: '#1565C0', fontSize: '14px' }}></i>
                            <strong style={{ fontSize: '13px', color: '#0D47A1' }}>
                              Location of Equipment
                            </strong>
                          </div>
                          <p style={{ margin: '0', fontSize: '12px', color: '#444', lineHeight: '1.6' }}>
                            Study the fire and safety plan. All life-saving appliances are stowed at marked stations and clearly visible on the General Arrangement.
                          </p>
                        </div>
                        <div style={{ padding: '14px', background: '#F8F9FB', border: '1px solid #E0E0E0', borderLeft: '4px solid #2E7D32', borderRadius: '6px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                            <i className="fa-solid fa-screwdriver-wrench" style={{ color: '#2E7D32', fontSize: '14px' }}></i>
                            <strong style={{ fontSize: '13px', color: '#1B5E20' }}>
                              Maintenance of Equipment
                            </strong>
                          </div>
                          <p style={{ margin: '0', fontSize: '12px', color: '#444', lineHeight: '1.6' }}>
                            Chief Mate is responsible for ensuring all LSA are maintained in good condition and ready for immediate use. Weekly inspections, monthly tests per
                            <strong>
                              SOLAS III/20
                            </strong>
                            .
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['ep'] ?? 0) === 2 ? ' active' : ''}`} id="ep-2">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '0 0 16px', padding: '12px 14px', background: 'linear-gradient(90deg,#FFEBEE,#fff 70%)', borderLeft: '4px solid #C62828', borderRadius: '6px' }}>
                        <div style={{ width: '38px', height: '38px', borderRadius: '8px', background: '#C62828', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: '0' }}>
                          <i className="fa-solid fa-fire"></i>
                        </div>
                        <div>
                          <h4 style={{ margin: '0', fontSize: '15px', fontWeight: '700', color: '#B71C1C' }}>
                            Assignment on Fire Alarm
                          </h4>
                          <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#795548' }}>
                            SOLAS Chapter II-2 &middot; Fire team organisation & party leaders
                          </p>
                        </div>
                      </div>
                      <div style={{ padding: '14px', background: '#FFEBEE', border: '2px solid #C62828', borderRadius: '8px', marginBottom: '16px' }}>
                        <h4 style={{ margin: '0 0 6px', color: '#B71C1C' }}>
                          Fire Alarm Instruction
                        </h4>
                        <p style={{ fontSize: '13px', margin: '0', lineHeight: '1.7' }}>
                          Anyone discovering a fire or other hazards shall push nearest alarm button. Notify bridge and inform about location. If possible try to put out the fire with equipment at hand.
                          <br />
                          When the alarm signal sounds all crew muster at the muster station. Firefighting team is to be dressed in firefighting equipment.
                          <br />
                          Chief Mate counts if all are present and informs bridge.
                        </p>
                        <p style={{ fontSize: '13px', margin: '8px 0 0', lineHeight: '1.7' }}>
                          <strong>
                            Water mist alarm:
                          </strong>
                          Abandon immediately. Chief Engineer decides when to release full flooding. Decision is to be confirmed by Master.
                        </p>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                        <div style={{ border: '2px solid #C62828', borderRadius: '8px', overflow: 'hidden' }}>
                          <div style={{ padding: '10px', background: '#C62828', color: 'white', textAlign: 'center', fontWeight: '700' }}>
                            <i className="fa-solid fa-fire-extinguisher"></i>
                            FIRE PARTY — Chief Mate
                          </div>
                          <div style={{ padding: '12px', fontSize: '12px', lineHeight: '1.7' }}>
                            <strong>
                              Team:
                            </strong>
                            2nd Mate off duty, 2nd Engineer, Bosun, AB 1, AB 2, AB 3
                            <br />
                            <strong>
                              Duties:
                            </strong>
                            BA team donning and standby. Hose party deploy.
                            <br />
                            <strong style={{ color: '#C62828' }}>
                              Special Duties:
                            </strong>
                            <br />
                            &bull; AB 1 to then act as BA Controller
                            <br />
                            &bull; Bosun to then assist Chief Mate
                            <br />
                            &bull; 2nd Mate off duty is leading BA team on main deck and above
                            <br />
                            &bull; 1st Engineer is leading BA team below main deck
                          </div>
                        </div>
                        <div style={{ border: '2px solid #EF6C00', borderRadius: '8px', overflow: 'hidden' }}>
                          <div style={{ padding: '10px', background: '#EF6C00', color: 'white', textAlign: 'center', fontWeight: '700' }}>
                            <i className="fa-solid fa-kit-medical"></i>
                            MEDIC PARTY — Cook
                          </div>
                          <div style={{ padding: '12px', fontSize: '12px', lineHeight: '1.7' }}>
                            <strong>
                              Location:
                            </strong>
                            Muster at muster station on main deck.
                            <br />
                            <strong style={{ color: '#EF6C00' }}>
                              Special Duties:
                            </strong>
                            <br />
                            &bull; Prepare hospital
                            <br />
                            &bull; Take care of injured persons
                            <br />
                            &bull; Assist as required
                          </div>
                        </div>
                        <div style={{ border: '2px solid #1565C0', borderRadius: '8px', overflow: 'hidden' }}>
                          <div style={{ padding: '10px', background: '#1565C0', color: 'white', textAlign: 'center', fontWeight: '700' }}>
                            <i className="fa-solid fa-bolt"></i>
                            TECHNICAL PARTY — ETO
                          </div>
                          <div style={{ padding: '12px', fontSize: '12px', lineHeight: '1.7' }}>
                            <strong>
                              Team:
                            </strong>
                            Motorman — assist as required
                            <br />
                            <strong>
                              Location:
                            </strong>
                            Muster at muster station on main deck.
                            <br />
                            <strong style={{ color: '#1565C0' }}>
                              Special Duties:
                            </strong>
                            <br />
                            &bull; Isolate electric equipment/supply to fire zone
                            <br />
                            &bull; Close all air supply to spaces on fire
                            <br />
                            &bull; Fire dampers, hatches etc. on Master's orders
                          </div>
                        </div>
                        <div style={{ border: '2px solid #2E7D32', borderRadius: '8px', overflow: 'hidden' }}>
                          <div style={{ padding: '10px', background: '#2E7D32', color: 'white', textAlign: 'center', fontWeight: '700' }}>
                            <i className="fa-solid fa-gear"></i>
                            ENGINE CONTROL PARTY — Chief Engineer
                          </div>
                          <div style={{ padding: '12px', fontSize: '12px', lineHeight: '1.7' }}>
                            <strong>
                              Team:
                            </strong>
                            1st Engineer — assist as required
                            <br />
                            <strong>
                              Location:
                            </strong>
                            Muster at muster station on main deck.
                            <br />
                            <strong style={{ color: '#2E7D32' }}>
                              Special Duties:
                            </strong>
                            <br />
                            &bull; Close fuel supply etc. to spaces on fire
                            <br />
                            &bull; Run fire pumps
                            <br />
                            &bull; Prepare engine room water mist system
                            <br />
                            &bull; Prepare deck foam system
                            <br />
                            &bull; Prepare water spray system
                            <br />
                            &bull; Fire party leader if fire below main deck
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['ep'] ?? 0) === 3 ? ' active' : ''}`} id="ep-3">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '0 0 16px', padding: '12px 14px', background: 'linear-gradient(90deg,#FFEBEE,#fff 70%)', borderLeft: '4px solid #C62828', borderRadius: '6px' }}>
                        <div style={{ width: '38px', height: '38px', borderRadius: '8px', background: '#C62828', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: '0' }}>
                          <i className="fa-solid fa-person-drowning"></i>
                        </div>
                        <div>
                          <h4 style={{ margin: '0', fontSize: '15px', fontWeight: '700', color: '#B71C1C' }}>
                            Man Overboard (MOB) Instructions
                          </h4>
                          <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#795548' }}>
                            SOLAS V/22 &middot; Williamson turn &middot; FRC launch &middot; Recovery procedures
                          </p>
                        </div>
                      </div>
                      <div style={{ padding: '14px', background: '#FFEBEE', border: '2px solid #C62828', borderRadius: '8px', marginBottom: '16px', lineHeight: '1.8', fontSize: '13px' }}>
                        <strong>
                          1.
                        </strong>
                        Throw lifebuoy overboard, inform bridge and activate alarm.
                        <br />
                        <strong>
                          2.
                        </strong>
                        On duty ABs and Bosun on duty to dress up and man the FRC.
                        <br />
                        <strong>
                          3.
                        </strong>
                        On duty Engineer to remove lashings and launch the FRC.
                        <br />
                        <strong>
                          4.
                        </strong>
                        Mate on duty to keep permanent lookout on bridge.
                        <br />
                        <strong>
                          5.
                        </strong>
                        Use portable VHF for communication.
                        <br />
                        <strong>
                          6.
                        </strong>
                        Lower FRC on order from Master.
                        <br />
                        <strong>
                          7.
                        </strong>
                        Chief Mate and Cook to prepare hospital.
                        <br />
                        <strong>
                          8.
                        </strong>
                        Chief Engineer to relieve in ECR. Remaining crew muster and assist as ordered.
                        <br />
                        <strong>
                          9.
                        </strong>
                        3 long blasts on the whistle.
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '20px 0 12px' }}>
                        <div style={{ width: '4px', height: '22px', background: '#1565C0', borderRadius: '2px' }}></div>
                        <i className="fa-solid fa-list-check" style={{ color: '#1565C0', fontSize: '15px' }}></i>
                        <h4 style={{ margin: '0', fontSize: '14px', fontWeight: '700', color: '#1a1a1a', letterSpacing: '0.2px' }}>
                          MOB Response Summary
                        </h4>
                        <span style={{ marginLeft: 'auto', fontSize: '11px', color: '#757575', padding: '3px 10px', background: '#FAFAFA', border: '1px solid #E0E0E0', borderRadius: '12px' }}>
                          <i className="fa-solid fa-bolt"></i>
                          Immediate actions by role
                        </span>
                      </div>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Role
                          </th>
                          <th>
                            Immediate Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Witness / Discoverer
                            </strong>
                          </td>
                          <td>
                            Shout "MAN OVERBOARD PORT/STARBOARD!" — throw lifebuoy — press MOB alarm — do NOT lose sight
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              OOW (Bridge)
                            </strong>
                          </td>
                          <td>
                            Hard rudder towards casualty side — release MOB marker — note GPS position — Williamson turn — 3 long blasts
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Master
                            </strong>
                          </td>
                          <td>
                            Take the conn — coordinate rescue — notify MRCC if needed
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              C/O + Bosun + AB
                            </strong>
                          </td>
                          <td>
                            Dress up — man FRC — launch on Master's order
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Duty Engineer
                            </strong>
                          </td>
                          <td>
                            Remove lashings — prepare davit — launch FRC
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              C/E
                            </strong>
                          </td>
                          <td>
                            ECR standby — engines on manual for manoeuvring
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Cook
                            </strong>
                          </td>
                          <td>
                            Prepare hospital — first aid — hypothermia kit
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Remaining Crew
                            </strong>
                          </td>
                          <td>
                            Muster — assist as directed — lookout duties
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['ep'] ?? 0) === 4 ? ' active' : ''}`} id="ep-4">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '0 0 16px', padding: '12px 14px', background: 'linear-gradient(90deg,#E3F2FD,#fff 70%)', borderLeft: '4px solid #1565C0', borderRadius: '6px' }}>
                        <div style={{ width: '38px', height: '38px', borderRadius: '8px', background: '#1565C0', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: '0' }}>
                          <i className="fa-solid fa-people-arrows"></i>
                        </div>
                        <div>
                          <h4 style={{ margin: '0', fontSize: '15px', fontWeight: '700', color: '#0D47A1' }}>
                            Crew Substitute Chain
                          </h4>
                          <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#546E7A' }}>
                            Designated backup for every role if the primary is incapacitated
                          </p>
                        </div>
                      </div>
                      <div style={{ padding: '10px 14px', background: '#E3F2FD', borderLeft: '4px solid #1565C0', borderRadius: '4px', marginBottom: '14px', fontSize: '12px', color: '#0D47A1' }}>
                        <i className="fa-solid fa-info-circle"></i>
                        If any crew member is incapacitated or absent during an emergency, the designated substitute takes over their duties immediately.
                      </div>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Crew
                          </th>
                          <th>
                            Substitute
                          </th>
                          <th>
                            Crew
                          </th>
                          <th>
                            Substitute
                          </th>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Master
                            </strong>
                          </td>
                          <td>
                            Chief Mate (C/O)
                          </td>
                          <td>
                            <strong>
                              Chief Engineer
                            </strong>
                          </td>
                          <td>
                            2nd Engineer
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Chief Mate
                            </strong>
                          </td>
                          <td>
                            2nd Mate
                          </td>
                          <td>
                            <strong>
                              2nd Engineer
                            </strong>
                          </td>
                          <td>
                            3rd Engineer
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              2nd Mate
                            </strong>
                          </td>
                          <td>
                            3rd Mate
                          </td>
                          <td>
                            <strong>
                              3rd Engineer
                            </strong>
                          </td>
                          <td>
                            ETO
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              3rd Mate
                            </strong>
                          </td>
                          <td>
                            Bosun
                          </td>
                          <td>
                            <strong>
                              ETO
                            </strong>
                          </td>
                          <td>
                            Motorman
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Bosun
                            </strong>
                          </td>
                          <td>
                            AB 1
                          </td>
                          <td>
                            <strong>
                              Motorman
                            </strong>
                          </td>
                          <td>
                            Oiler
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              AB 1
                            </strong>
                          </td>
                          <td>
                            AB 2
                          </td>
                          <td>
                            <strong>
                              Oiler
                            </strong>
                          </td>
                          <td>
                            Wiper
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              AB 2
                            </strong>
                          </td>
                          <td>
                            AB 3
                          </td>
                          <td>
                            <strong>
                              Cook
                            </strong>
                          </td>
                          <td>
                            Steward
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              AB 3
                            </strong>
                          </td>
                          <td>
                            OS
                          </td>
                          <td>
                            <strong>
                              Steward
                            </strong>
                          </td>
                          <td>
                            Any available crew
                          </td>
                        </tr>
                      </tbody></table>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '24px 0 12px' }}>
                        <div style={{ width: '4px', height: '22px', background: '#C62828', borderRadius: '2px' }}></div>
                        <i className="fa-solid fa-phone-volume" style={{ color: '#C62828', fontSize: '15px' }}></i>
                        <h4 style={{ margin: '0', fontSize: '14px', fontWeight: '700', color: '#1a1a1a', letterSpacing: '0.2px' }}>
                          Emergency Contact Numbers
                        </h4>
                        <span style={{ marginLeft: 'auto', fontSize: '11px', color: '#C62828', padding: '3px 10px', background: '#FFEBEE', border: '1px solid #FFCDD2', borderRadius: '12px' }}>
                          <i className="fa-solid fa-circle-exclamation"></i>
                          24/7 — Verify before sailing
                        </span>
                      </div>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Contact
                          </th>
                          <th>
                            Number / Channel
                          </th>
                          <th>
                            When to Contact
                          </th>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              MRCC (nearest)
                            </strong>
                          </td>
                          <td>
                            VHF Ch 16 / DSC 2187.5 kHz
                          </td>
                          <td>
                            SAR, MOB, abandon ship, collision
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Port Authority
                            </strong>
                          </td>
                          <td>
                            VHF Ch 12/14 (port dependent)
                          </td>
                          <td>
                            Fire in port, pollution, collision
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              DPA (Company)
                            </strong>
                          </td>
                          <td>
                            +65 6789 0123
                          </td>
                          <td>
                            All emergencies — ISM Code requirement
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              P&I Club
                            </strong>
                          </td>
                          <td>
                            +44 20 7234 5678
                          </td>
                          <td>
                            Pollution, collision, injury, death, stowaway
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Flag State (Marshall Is.)
                            </strong>
                          </td>
                          <td>
                            +1 703 620 4880
                          </td>
                          <td>
                            Casualty report, death, pollution
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <strong>
                              Class Society (DNV)
                            </strong>
                          </td>
                          <td>
                            +47 67 57 99 00
                          </td>
                          <td>
                            Structural damage, machinery failure
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['ep'] ?? 0) === 5 ? ' active' : ''}`} id="ep-5">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '0 0 16px', padding: '12px 14px', background: 'linear-gradient(90deg,#EDE7F6,#fff 70%)', borderLeft: '4px solid #5E35B1', borderRadius: '6px' }}>
                        <div style={{ width: '38px', height: '38px', borderRadius: '8px', background: '#5E35B1', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: '0' }}>
                          <i className="fa-solid fa-pen-to-square"></i>
                        </div>
                        <div>
                          <h4 style={{ margin: '0', fontSize: '15px', fontWeight: '700', color: '#311B92' }}>
                            Edit Emergency Plan
                          </h4>
                          <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#5E35B1' }}>
                            Revision control &middot; Master approval required &middot; SOLAS posted-plan
                          </p>
                        </div>
                      </div>
                      <div style={{ padding: '10px 14px', background: '#FFF3E0', borderLeft: '4px solid #EF6C00', borderRadius: '4px', marginBottom: '14px', fontSize: '12px', color: '#E65100' }}>
                        <i className="fa-solid fa-triangle-exclamation"></i>
                        Changes to the Emergency Plan must be approved by the Master. Updated plan must be posted at Bridge, ECR, Crew Mess, and all accommodation corridors per SOLAS.
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Plan Revision
                          </label>
                          <input type="text" value="Rev. 8 — 03 Jun 2026" readOnly style={{ background: '#f5f5f5' }} />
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
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '22px 0 12px' }}>
                        <div style={{ width: '4px', height: '22px', background: '#5E35B1', borderRadius: '2px' }}></div>
                        <i className="fa-solid fa-user-pen" style={{ color: '#5E35B1', fontSize: '15px' }}></i>
                        <h4 style={{ margin: '0', fontSize: '14px', fontWeight: '700', color: '#1a1a1a', letterSpacing: '0.2px' }}>
                          Update Crew Assignment
                        </h4>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Select Role
                          </label>
                          <select>
                            <option>
                              Select role to update...
                            </option>
                            <option>
                              Fire Party Leader
                            </option>
                            <option>
                              FRC Crew
                            </option>
                            <option>
                              Medic Party
                            </option>
                            <option>
                              Technical Party
                            </option>
                            <option>
                              Engine Control Party
                            </option>
                            <option>
                              Bridge Team
                            </option>
                            <option>
                              Muster Station Lead
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Current Assignee
                          </label>
                          <input type="text" placeholder="Auto-filled" readOnly style={{ background: '#f5f5f5' }} />
                        </div>
                        <div className="fi">
                          <label>
                            New Assignee
                          </label>
                          <select>
                            <option>
                              Select crew member...
                            </option>
                            <option>
                              C/O S. Raghavan
                            </option>
                            <option>
                              2/O K. Tanaka
                            </option>
                            <option>
                              3/O R. Fernandez
                            </option>
                            <option>
                              C/E P. Rajendra
                            </option>
                            <option>
                              2/E M. Hassan
                            </option>
                            <option>
                              3/E A. Petrov
                            </option>
                            <option>
                              Bosun B. Osei
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Reason for Change
                          </label>
                          <textarea placeholder="e.g. Crew rotation — 2/E signed off, new 2/E assigned to Engine Control Party..."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-save"></i>
                          Save & Submit for Approval
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-print"></i>
                          Print Updated Plan
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-file-pdf"></i>
                          Export Emergency Plan PDF
                        </button>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '24px 0 12px' }}>
                        <div style={{ width: '4px', height: '22px', background: '#5E35B1', borderRadius: '2px' }}></div>
                        <i className="fa-solid fa-clock-rotate-left" style={{ color: '#5E35B1', fontSize: '15px' }}></i>
                        <h4 style={{ margin: '0', fontSize: '14px', fontWeight: '700', color: '#1a1a1a', letterSpacing: '0.2px' }}>
                          Revision History
                        </h4>
                      </div>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Rev.
                          </th>
                          <th>
                            Date
                          </th>
                          <th>
                            Change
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
                            C/O
                          </td>
                          <td>
                            <span className="b gn">
                              Approved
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
                            3/O R. Fernandez assigned — Muster check duties
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            <span className="b gn">
                              Approved
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Rev. 6
                          </td>
                          <td>
                            01 Apr 2026
                          </td>
                          <td>
                            Annual review — all assignments verified
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            <span className="b gn">
                              Approved
                            </span>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                  </div>
    </>
  );
};

export default EmergencyScreen;
