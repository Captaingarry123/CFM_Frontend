import React from 'react';

const EmergencyScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-bell" style={{ color: 'var(--brand-dark)' }}></i>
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
                        Emergency Plan Overview
                      </button>
                      <button type="button" className={`tb${(activeTabs['ep'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ep', 1)}>
                        Abandon Ship
                      </button>
                      <button type="button" className={`tb${(activeTabs['ep'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ep', 2)}>
                        Fire Alarm Assignment
                      </button>
                      <button type="button" className={`tb${(activeTabs['ep'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ep', 3)}>
                        Man Overboard
                      </button>
                      <button type="button" className={`tb${(activeTabs['ep'] ?? 0) === 4 ? ' active' : ''}`} data-tabindex="4" onClick={() => onTab('ep', 4)}>
                        Crew Substitutes
                      </button>
                      <button type="button" className={`tb${(activeTabs['ep'] ?? 0) === 5 ? ' active' : ''}`} data-tabindex="5" onClick={() => onTab('ep', 5)}>
                        Edit Plan
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['ep'] ?? 0) === 0 ? ' active' : ''}`} id="ep-0">
                      <div className="ep-hero">
                        <h2>
                          <i className="fa-solid fa-bell"></i>
                          EMERGENCY PLAN
                        </h2>
                        <p className="ep-vessel">
                          MV DexCentral Pioneer
                        </p>
                        <p className="ep-meta">
                          Call Sign: VRBT7 &nbsp;·&nbsp; IMO No.: 9876543
                        </p>
                      </div>
                      <div className="ep-alarm-grid">
                        <div className="ep-alarm-box ep-alarm-box--general">
                          <h4>
                            <i className="fa-solid fa-bullhorn"></i>
                            GENERAL ALARM
                          </h4>
                          <p className="ep-signal">
                            SEVEN SHORT BLASTS FOLLOWED BY ONE LONG BLAST
                          </p>
                          <p className="ep-detail">
                            Repeated on whistle and ship's horn
                          </p>
                        </div>
                        <div className="ep-alarm-box ep-alarm-box--fire">
                          <h4>
                            <i className="fa-solid fa-fire"></i>
                            FIRE ALARM
                          </h4>
                          <p className="ep-signal">
                            CONTINUOUS SOUNDING OF ALARM BELLS
                          </p>
                          <p className="ep-detail">
                            All fire detection zones activated
                          </p>
                        </div>
                      </div>
                      <div className="ep-callout ep-callout--ce">
                        <i className="fa-solid fa-gear"></i>
                        <strong>
                          C/E RESPONSIBILITIES:
                        </strong>
                        FRC launch, Engine Control Party leader, fire pump operations, E/R emergency shutdown, water mist & foam systems.
                      </div>
                      <div className="ep-callout ep-callout--info">
                        <i className="fa-solid fa-ship"></i>
                        <strong>
                          THE VESSEL IS EQUIPPED WITH:
                        </strong>
                        Inflatable Life Rafts (Port & Starboard) and One (1) Fast Rescue Craft (FRC)
                      </div>
                      <h4 className="ep-subtitle">
                        Preparation Duties — General Emergency
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th style={{ width: '150px' }}>
                            Rate
                          </th>
                          <th>
                            Preparation Duties
                          </th>
                        </tr>
                        <tr className="row-master">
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
                        <tr className="row-ce">
                          <td>
                            <strong>
                              Chief Engineer
                            </strong>
                          </td>
                          <td>
                            <strong>
                              Launch FRC. Engine room emergency shutdown if ordered. Report to bridge on E/R status.
                            </strong>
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
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['ep'] ?? 0) === 1 ? ' active' : ''}`} id="ep-1">
                      <h4 style={{ marginBottom: '10px' }}>
                        <i className="fa-solid fa-life-ring" style={{ color: '#C62828' }}></i>
                        General Alarm Instructions — Abandon Ship
                      </h4>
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
                      <div style={{ padding: '12px', background: '#E8F5E9', border: '2px solid #2E7D32', borderRadius: '8px', marginBottom: '16px' }}>
                        <h4 style={{ margin: '0 0 6px', color: '#1B5E20' }}>
                          <i className="fa-solid fa-gear"></i>
                          C/E Specific Duties — Abandon Ship
                        </h4>
                        <p style={{ fontSize: '13px', margin: '0', lineHeight: '1.7' }}>
                          &bull; Launch FRC on Master's order
                          <br />
                          &bull; Engine room emergency shutdown — stop main engine, generators as ordered
                          <br />
                          &bull; Close all watertight doors
                          <br />
                          &bull; Ensure all engine dept. crew accounted for and at muster station
                          <br />
                          &bull; Bring engine room emergency grab bag
                        </p>
                      </div>
                      <h4 style={{ marginBottom: '10px' }}>
                        Muster Station Layout
                      </h4>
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
                      <h4>
                        Maintenance of Equipment
                      </h4>
                      <p style={{ fontSize: '13px' }}>
                        Chief Mate is responsible for ensuring that all life-saving appliances are maintained in good condition and are ready for immediate use. Weekly inspections, monthly tests per SOLAS III/20.
                      </p>
                    </div>
                    <div className={`tp${(activeTabs['ep'] ?? 0) === 2 ? ' active' : ''}`} id="ep-2">
                      <h4 className="ep-subtitle">
                        <i className="fa-solid fa-fire" style={{ color: '#C62828' }}></i>
                        Assignment on Fire Alarm
                      </h4>
                      <div className="ep-callout ep-callout--warn" style={{ border: '2px solid #C62828', borderRadius: '10px', marginBottom: '16px' }}>
                        <h4 style={{ margin: '0 0 8px', color: '#B71C1C', fontSize: '13px' }}>
                          Fire Alarm Instruction
                        </h4>
                        <p style={{ fontSize: '13px', margin: '0', lineHeight: '1.7' }}>
                          Anyone discovering a fire or other hazards shall push nearest alarm button. Notify bridge and inform about location. If possible try to put out the fire with equipment at hand.
                          <br />
                          When the alarm signal sounds all crew muster at the muster station. Firefighting team is to be dressed in firefighting equipment.
                          <br />
                          Chief Mate counts if all are present and informs bridge.
                        </p>
                        <p style={{ fontSize: '13px', margin: '10px 0 0', lineHeight: '1.7' }}>
                          <strong>
                            Water mist alarm:
                          </strong>
                          Abandon immediately. Chief Engineer decides when to release full flooding. Decision is to be confirmed by Master.
                        </p>
                      </div>
                      <div className="ep-party-grid">
                        <div className="ep-party-card ep-party-card--fire">
                          <div className="ep-party-card__hdr">
                            <i className="fa-solid fa-fire-extinguisher"></i>
                            FIRE PARTY — Chief Mate
                          </div>
                          <div className="ep-party-card__body">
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
                        <div className="ep-party-card ep-party-card--medic">
                          <div className="ep-party-card__hdr">
                            <i className="fa-solid fa-kit-medical"></i>
                            MEDIC PARTY — Cook
                          </div>
                          <div className="ep-party-card__body">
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
                        <div className="ep-party-card ep-party-card--tech">
                          <div className="ep-party-card__hdr">
                            <i className="fa-solid fa-bolt"></i>
                            TECHNICAL PARTY — ETO
                          </div>
                          <div className="ep-party-card__body">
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
                        <div className="ep-party-card ep-party-card--ce">
                          <div className="ep-party-card__hdr">
                            <i className="fa-solid fa-gear"></i>
                            ENGINE CONTROL PARTY — Chief Engineer ★
                          </div>
                          <div className="ep-party-card__body">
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
                              Special Duties (YOUR PARTY):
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
                      <h4 style={{ marginBottom: '10px' }}>
                        <i className="fa-solid fa-person-drowning" style={{ color: '#C62828' }}></i>
                        Man Overboard (MOB) Instructions
                      </h4>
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
                      <div style={{ padding: '12px', background: '#E8F5E9', border: '2px solid #2E7D32', borderRadius: '8px', marginBottom: '16px' }}>
                        <h4 style={{ margin: '0 0 6px', color: '#1B5E20' }}>
                          <i className="fa-solid fa-gear"></i>
                          C/E Specific Duties — MOB
                        </h4>
                        <p style={{ fontSize: '13px', margin: '0', lineHeight: '1.7' }}>
                          &bull; Relieve in Engine Control Room (ECR)
                          <br />
                          &bull; Engines on manual for manoeuvring
                          <br />
                          &bull; Standby for speed/course changes from bridge
                          <br />
                          &bull; Ensure duty engineer assists with FRC launch
                        </p>
                      </div>
                      <h4>
                        MOB Response Summary
                      </h4>
                      <table className="tbl">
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
                        <tr className="row-ce">
                          <td>
                            <strong>
                              C/E
                            </strong>
                          </td>
                          <td>
                            <strong>
                              ECR standby — engines on manual for manoeuvring
                            </strong>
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
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['ep'] ?? 0) === 4 ? ' active' : ''}`} id="ep-4">
                      <h4 style={{ marginBottom: '10px' }}>
                        <i className="fa-solid fa-people-arrows" style={{ color: '#1565C0' }}></i>
                        Crew Substitute Chain
                      </h4>
                      <div style={{ padding: '10px 14px', background: '#E3F2FD', borderLeft: '4px solid #1565C0', borderRadius: '4px', marginBottom: '14px', fontSize: '12px', color: '#0D47A1' }}>
                        <i className="fa-solid fa-info-circle"></i>
                        If any crew member is incapacitated or absent during an emergency, the designated substitute takes over their duties immediately.
                      </div>
                      <table className="tbl">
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
                          <td style={{ background: '#E8F5E9' }}>
                            <strong>
                              Chief Engineer
                            </strong>
                          </td>
                          <td style={{ background: '#E8F5E9' }}>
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
                      </table>
                      <h4 style={{ marginTop: '16px' }}>
                        Emergency Contact Numbers
                      </h4>
                      <table className="tbl">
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
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['ep'] ?? 0) === 5 ? ' active' : ''}`} id="ep-5">
                      <h4 className="ep-subtitle">
                        <i className="fa-solid fa-pen-to-square"></i>
                        Edit Emergency Plan
                      </h4>
                      <div className="ep-callout ep-callout--warn">
                        <i className="fa-solid fa-triangle-exclamation"></i>
                        Changes to the Emergency Plan must be approved by the Master. Updated plan must be posted at Bridge, ECR, Crew Mess, and all accommodation corridors per SOLAS.
                      </div>
                      <div className="ep-form-meta">
                        <div className="fi">
                          <label>
                            Plan Revision
                          </label>
                          <input type="text" value="Rev. 8 — 03 Jun 2026" readOnly />
                        </div>
                        <div className="fi">
                          <label>
                            Last Updated By
                          </label>
                          <input type="text" value="C/O S. Raghavan" readOnly />
                        </div>
                        <div className="fi">
                          <label>
                            Approved By
                          </label>
                          <input type="text" value="Capt. V. Mehta" readOnly />
                        </div>
                      </div>
                      <h4 className="ep-subtitle" style={{ marginTop: '4px' }}>
                        Update Engine Dept. Assignment
                      </h4>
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
                              Engine Control Party Leader
                            </option>
                            <option>
                              FRC Launch Assistant
                            </option>
                            <option>
                              Fire Pump Operator
                            </option>
                            <option>
                              Ventilation Shutoff
                            </option>
                            <option>
                              Emergency Generator
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Current Assignee
                          </label>
                          <input type="text" placeholder="Auto-filled" readOnly />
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
                              2/E M. Hassan
                            </option>
                            <option>
                              3/E A. Petrov
                            </option>
                            <option>
                              ETO J. Santos
                            </option>
                            <option>
                              Motorman R. Cruz
                            </option>
                            <option>
                              Oiler K. Patel
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi fi--full">
                          <label>
                            Reason for Change
                          </label>
                          <textarea placeholder="e.g. Crew rotation — 2/E signed off, new 2/E assigned to Engine Control Party..."></textarea>
                        </div>
                      </div>
                      <div className="ep-actions">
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
                      <h4 className="ep-subtitle" style={{ marginTop: '18px' }}>
                        Revision History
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
                            C/E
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
                            3/E A. Petrov assigned — Ventilation shutoff duties
                          </td>
                          <td>
                            C/E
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
                      </table>
                    </div>
                  </div>
    </>
  );
};

export default EmergencyScreen;
