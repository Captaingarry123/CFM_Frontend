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
                    <button className="tbtn tbtn-s tbtn-sm">
                      <i className="fa-solid fa-print"></i>
                      Print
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
                </div>
                <div className={`tp${(activeTabs['ep'] ?? 0) === 0 ? ' active' : ''}`} id="ep-0">
                  <div style={{ textAlign: 'center', padding: '12px', background: 'linear-gradient(135deg', color: 'white', borderRadius: '8px', marginBottom: '16px' }}>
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
                    </div>
                    <div style={{ padding: '14px', background: '#FFEBEE', border: '2px solid #C62828', borderRadius: '8px' }}>
                      <h4 style={{ margin: '0 0 6px', color: '#B71C1C' }}>
                        <i className="fa-solid fa-fire"></i>
                        FIRE ALARM
                      </h4>
                      <p style={{ margin: '0', fontSize: '13px', fontWeight: '600' }}>
                        CONTINUOUS SOUNDING OF ALARM BELLS
                      </p>
                    </div>
                  </div>
                  <div style={{ padding: '10px 14px', background: '#FFF3E0', borderLeft: '4px solid var(--am)', borderRadius: '4px', marginBottom: '16px', fontSize: '12px', color: 'var(--brand-dark)' }}>
                    <i className="fa-solid fa-anchor"></i>
                    <strong>
                      C/O ROLE:
                    </strong>
                    Muster station team leader. Fire party leader. FRC crew for MOB. Head count of all crew.
                  </div>
                  <h4 style={{ marginBottom: '10px' }}>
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
                    <tr>
                      <td>
                        <strong>
                          Master
                        </strong>
                      </td>
                      <td>
                        On Bridge. Overall command. Decision to abandon.
                      </td>
                    </tr>
                    <tr style={{ background: '#FFF3E0' }}>
                      <td>
                        <strong>
                          Chief Officer
                        </strong>
                      </td>
                      <td>
                        <strong>
                          Team leader at muster station. Launch life rafts on Master's order. Head count of all crew.
                        </strong>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          2/O
                        </strong>
                      </td>
                      <td>
                        Bring emergency GMDSS equipment and pyrotechnics to muster station.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Chief Engineer
                        </strong>
                      </td>
                      <td>
                        Launch FRC. Engine room emergency shutdown if ordered.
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
                          ABs
                        </strong>
                      </td>
                      <td>
                        Assist FRC, life raft ladder, muster station duties.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          Cook
                        </strong>
                      </td>
                      <td>
                        First aid. Prepare hospital if casualties.
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['ep'] ?? 0) === 1 ? ' active' : ''}`} id="ep-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    <i className="fa-solid fa-life-ring" style={{ color: 'var(--rd)' }}></i>
                    Abandon Ship Instructions
                  </h4>
                  <div style={{ padding: '14px', background: '#FFEBEE', border: '2px solid #C62828', borderRadius: '8px', marginBottom: '16px', lineHeight: '1.8', fontSize: '13px' }}>
                    <strong>
                      1.
                    </strong>
                    All crew muster with survival suits.
                    <br />
                    <strong>
                      2.
                    </strong>
                    Chief Mate counts all present, informs bridge.
                    <br />
                    <strong>
                      3.
                    </strong>
                    Master commands abandon ship via UHF.
                    <br />
                    <strong>
                      4.
                    </strong>
                    Rafts launched on bridge order. Chief Mate decides which rafts.
                    <br />
                    <strong>
                      5.
                    </strong>
                    Main engines stopped before launching.
                    <br />
                    <strong>
                      6.
                    </strong>
                    Release line kept onboard until last person enters raft.
                    <br />
                    <strong>
                      7.
                    </strong>
                    Bring all emergency equipment if possible.
                  </div>
                  <div style={{ padding: '12px', background: '#FFF3E0', border: '2px solid var(--am)', borderRadius: '8px' }}>
                    <h4 style={{ margin: '0 0 6px', color: 'var(--brand-dark)' }}>
                      <i className="fa-solid fa-anchor"></i>
                      C/O Specific — Abandon Ship
                    </h4>
                    <p style={{ fontSize: '13px', margin: '0', lineHeight: '1.7' }}>
                      &bull; Take charge at muster station
                      <br />
                      &bull; Verify head count — all personnel accounted for
                      <br />
                      &bull; Direct life raft launching sequence
                      <br />
                      &bull; Ensure embarkation ladder rigged
                      <br />
                      &bull; Last to leave (after Master)
                    </p>
                  </div>
                </div>
                <div className={`tp${(activeTabs['ep'] ?? 0) === 2 ? ' active' : ''}`} id="ep-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    <i className="fa-solid fa-fire" style={{ color: 'var(--rd)' }}></i>
                    Fire Alarm Assignment
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                    <div style={{ border: '3px solid #C62828', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 0 8px rgba(198' }}>
                      <div style={{ padding: '10px', background: '#C62828', color: 'white', textAlign: 'center', fontWeight: '700' }}>
                        <i className="fa-solid fa-fire-extinguisher"></i>
                        FIRE PARTY — Chief Mate ★
                      </div>
                      <div style={{ padding: '12px', fontSize: '12px', lineHeight: '1.7', background: '#FFF5F5' }}>
                        <strong>
                          YOUR PARTY — Team:
                        </strong>
                        2/O, 2/E, Bosun, ABs
                        <br />
                        <strong style={{ color: '#C62828' }}>
                          Duties:
                        </strong>
                        BA team, hose party deploy, fire boundary cooling
                        <br />
                        &bull; BA Controller: AB 1
                        <br />
                        &bull; Bosun assists you
                        <br />
                        &bull; 2/O leads BA team on main deck & above
                      </div>
                    </div>
                    <div style={{ border: '2px solid #EF6C00', borderRadius: '8px', overflow: 'hidden' }}>
                      <div style={{ padding: '10px', background: '#EF6C00', color: 'white', textAlign: 'center', fontWeight: '700' }}>
                        <i className="fa-solid fa-kit-medical"></i>
                        MEDIC PARTY — Cook
                      </div>
                      <div style={{ padding: '12px', fontSize: '12px', lineHeight: '1.7' }}>
                        &bull; Prepare hospital
                        <br />
                        &bull; Take care of injured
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
                        &bull; Isolate electric supply to fire zone
                        <br />
                        &bull; Close air supply to spaces on fire
                        <br />
                        &bull; Fire dampers on Master's orders
                      </div>
                    </div>
                    <div style={{ border: '2px solid #2E7D32', borderRadius: '8px', overflow: 'hidden' }}>
                      <div style={{ padding: '10px', background: '#2E7D32', color: 'white', textAlign: 'center', fontWeight: '700' }}>
                        <i className="fa-solid fa-gear"></i>
                        ENGINE CONTROL — C/E
                      </div>
                      <div style={{ padding: '12px', fontSize: '12px', lineHeight: '1.7' }}>
                        &bull; Close fuel supply to fire zone
                        <br />
                        &bull; Run fire pumps
                        <br />
                        &bull; Prepare water mist & foam systems
                      </div>
                    </div>
                  </div>
                </div>
                <div className={`tp${(activeTabs['ep'] ?? 0) === 3 ? ' active' : ''}`} id="ep-3">
                  <h4 style={{ marginBottom: '10px' }}>
                    <i className="fa-solid fa-person-drowning" style={{ color: 'var(--rd)' }}></i>
                    Man Overboard Instructions
                  </h4>
                  <div style={{ padding: '14px', background: '#FFEBEE', border: '2px solid #C62828', borderRadius: '8px', marginBottom: '16px', lineHeight: '1.8', fontSize: '13px' }}>
                    <strong>
                      1.
                    </strong>
                    Throw lifebuoy, inform bridge, activate alarm.
                    <br />
                    <strong>
                      2.
                    </strong>
                    ABs and Bosun dress up and man FRC.
                    <br />
                    <strong>
                      3.
                    </strong>
                    Duty Engineer remove lashings, launch FRC.
                    <br />
                    <strong>
                      4.
                    </strong>
                    Use portable VHF for communication.
                    <br />
                    <strong>
                      5.
                    </strong>
                    Lower FRC on Master's order.
                    <br />
                    <strong>
                      6.
                    </strong>
                    Chief Mate and Cook prepare hospital.
                    <br />
                    <strong>
                      7.
                    </strong>
                    3 long blasts on the whistle.
                  </div>
                  <div style={{ padding: '12px', background: '#FFF3E0', border: '2px solid var(--am)', borderRadius: '8px' }}>
                    <h4 style={{ margin: '0 0 6px', color: 'var(--brand-dark)' }}>
                      <i className="fa-solid fa-anchor"></i>
                      C/O Specific — MOB
                    </h4>
                    <p style={{ fontSize: '13px', margin: '0', lineHeight: '1.7' }}>
                      &bull; Dress up and man FRC as crew leader
                      <br />
                      &bull; Direct Bosun and AB in FRC operations
                      <br />
                      &bull; Prepare hospital with Cook
                      <br />
                      &bull; Coordinate rescue from water
                    </p>
                  </div>
                </div>
                <div className={`tp${(activeTabs['ep'] ?? 0) === 4 ? ' active' : ''}`} id="ep-4">
                  <h4 style={{ marginBottom: '10px' }}>
                    <i className="fa-solid fa-people-arrows" style={{ color: 'var(--bl)' }}></i>
                    Crew Substitute Chain
                  </h4>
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
                      <td>
                        <strong>
                          Chief Engineer
                        </strong>
                      </td>
                      <td>
                        2nd Engineer
                      </td>
                    </tr>
                    <tr style={{ background: '#FFF3E0' }}>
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
                          Cook
                        </strong>
                      </td>
                      <td>
                        Steward
                      </td>
                    </tr>
                  </table>
                  <h4 style={{ marginTop: '16px' }}>
                    Emergency Contacts
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Contact
                      </th>
                      <th>
                        Number / Channel
                      </th>
                    </tr>
                    <tr>
                      <td>
                        <strong>
                          MRCC
                        </strong>
                      </td>
                      <td>
                        VHF Ch 16 / DSC 2187.5 kHz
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
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default EmergencyScreen;
