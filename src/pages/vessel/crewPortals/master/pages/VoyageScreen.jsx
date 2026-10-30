import React from 'react';

const VoyageScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-route" style={{ color: 'var(--bl)' }}></i>
                        Voyage Planning & Port Rotation
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-p tbtn-sm">
                          <i className="fa-solid fa-plus"></i>
                          New Voyage
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['voy'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('voy', 0)}>
                        Current Voyage
                      </button>
                      <button type="button" className={`tb${(activeTabs['voy'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('voy', 1)}>
                        Port Rotation
                      </button>
                      <button type="button" className={`tb${(activeTabs['voy'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('voy', 2)}>
                        Passage Plan
                      </button>
                      <button type="button" className={`tb${(activeTabs['voy'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('voy', 3)}>
                        Charterer Instructions
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['voy'] ?? 0) === 0 ? ' active' : ''}`} id="voy-0">
                      <div className="info-bar" style={{ background: '#E3F2FD', borderColor: '#0F2C5A' }}>
                        <i className="fa-solid fa-route" style={{ color: '#06122B' }}></i>
                        <strong>
                          Voyage V-2026/14:
                        </strong>
                        Jebel Ali → Fujairah OPL | Dep: Jun 2, 1400 | ETA: Jun 4, 0600 | Distance: 65 NM | Cargo: Ballast to load HSFO
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '14px' }}>
                        <div>
                          <h4 style={{ marginBottom: '10px' }}>
                            Voyage Details
                          </h4>
                          <table className="tbl"><tbody>
                            <tr>
                              <td style={{ fontWeight: '600' }}>
                                Voyage No
                              </td>
                              <td>
                                V-2026/14
                              </td>
                            </tr>
                            <tr>
                              <td style={{ fontWeight: '600' }}>
                                From
                              </td>
                              <td>
                                Jebel Ali, UAE
                              </td>
                            </tr>
                            <tr>
                              <td style={{ fontWeight: '600' }}>
                                To
                              </td>
                              <td>
                                Fujairah OPL, UAE
                              </td>
                            </tr>
                            <tr>
                              <td style={{ fontWeight: '600' }}>
                                Departed
                              </td>
                              <td>
                                Jun 2, 1400 LT
                              </td>
                            </tr>
                            <tr>
                              <td style={{ fontWeight: '600' }}>
                                ETA
                              </td>
                              <td>
                                Jun 4, 0600 LT
                              </td>
                            </tr>
                            <tr>
                              <td style={{ fontWeight: '600' }}>
                                Distance
                              </td>
                              <td>
                                65 NM
                              </td>
                            </tr>
                            <tr>
                              <td style={{ fontWeight: '600' }}>
                                Avg Speed
                              </td>
                              <td>
                                12.4 kts
                              </td>
                            </tr>
                            <tr>
                              <td style={{ fontWeight: '600' }}>
                                Charter Party
                              </td>
                              <td>
                                Time Charter — Shell Trading
                              </td>
                            </tr>
                            <tr>
                              <td style={{ fontWeight: '600' }}>
                                Cargo
                              </td>
                              <td>
                                To Load: 45,000 MT HSFO
                              </td>
                            </tr>
                          </tbody></table>
                        </div>
                        <div>
                          <h4 style={{ marginBottom: '10px' }}>
                            Bunker Status
                          </h4>
                          <table className="tbl"><tbody>
                            <tr>
                              <th>
                                Type
                              </th>
                              <th>
                                ROB (MT)
                              </th>
                              <th>
                                Capacity
                              </th>
                              <th>
                                % Full
                              </th>
                            </tr>
                            <tr>
                              <td>
                                HFO (380 cSt)
                              </td>
                              <td>
                                1,245
                              </td>
                              <td>
                                2,500
                              </td>
                              <td>
                                50%
                              </td>
                            </tr>
                            <tr>
                              <td>
                                LSMGO
                              </td>
                              <td>
                                180
                              </td>
                              <td>
                                350
                              </td>
                              <td>
                                51%
                              </td>
                            </tr>
                            <tr>
                              <td>
                                VLSFO
                              </td>
                              <td>
                                320
                              </td>
                              <td>
                                800
                              </td>
                              <td>
                                40%
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Lube Oil (ME)
                              </td>
                              <td>
                                12.5
                              </td>
                              <td>
                                25
                              </td>
                              <td>
                                50%
                              </td>
                            </tr>
                            <tr>
                              <td>
                                Fresh Water
                              </td>
                              <td>
                                85
                              </td>
                              <td>
                                150
                              </td>
                              <td>
                                57%
                              </td>
                            </tr>
                          </tbody></table>
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['voy'] ?? 0) === 1 ? ' active' : ''}`} id="voy-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Port Rotation — V-2026/14 Onwards
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            #
                          </th>
                          <th>
                            Port
                          </th>
                          <th>
                            Country
                          </th>
                          <th>
                            ETA
                          </th>
                          <th>
                            ETD
                          </th>
                          <th>
                            Operations
                          </th>
                          <th>
                            Agent
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                        <tr>
                          <td>
                            1
                          </td>
                          <td>
                            Jebel Ali
                          </td>
                          <td>
                            UAE
                          </td>
                          <td>
                            May 28
                          </td>
                          <td>
                            Jun 2
                          </td>
                          <td>
                            Discharge + Repairs
                          </td>
                          <td>
                            Gulf Agency Co.
                          </td>
                          <td>
                            <span className="b gn">
                              Completed
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            2
                          </td>
                          <td>
                            <strong>
                              Fujairah OPL
                            </strong>
                          </td>
                          <td>
                            UAE
                          </td>
                          <td>
                            Jun 4
                          </td>
                          <td>
                            Jun 10
                          </td>
                          <td>
                            Load HSFO 45K MT
                          </td>
                          <td>
                            Sharaf Shipping
                          </td>
                          <td>
                            <span className="b bl">
                              Next Port
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            3
                          </td>
                          <td>
                            Khalifa Port
                          </td>
                          <td>
                            UAE
                          </td>
                          <td>
                            Jun 12
                          </td>
                          <td>
                            Jun 15
                          </td>
                          <td>
                            Part Discharge
                          </td>
                          <td>
                            TBD
                          </td>
                          <td>
                            <span className="b gy">
                              Planned
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            4
                          </td>
                          <td>
                            Ruwais
                          </td>
                          <td>
                            UAE
                          </td>
                          <td>
                            Jun 16
                          </td>
                          <td>
                            Jun 18
                          </td>
                          <td>
                            Final Discharge
                          </td>
                          <td>
                            TBD
                          </td>
                          <td>
                            <span className="b gy">
                              Planned
                            </span>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Update Port Rotation
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Port
                          </label>
                          <input type="text" placeholder="e.g., Singapore" />
                        </div>
                        <div className="fi">
                          <label>
                            Country
                          </label>
                          <input type="text" placeholder="e.g., Singapore" />
                        </div>
                        <div className="fi">
                          <label>
                            ETA
                          </label>
                          <input type="datetime-local" />
                        </div>
                        <div className="fi">
                          <label>
                            ETD
                          </label>
                          <input type="datetime-local" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Operations
                          </label>
                          <select>
                            <option>
                              Load
                            </option>
                            <option>
                              Discharge
                            </option>
                            <option>
                              Load + Discharge
                            </option>
                            <option>
                              Bunkering
                            </option>
                            <option>
                              STS
                            </option>
                            <option>
                              Repairs
                            </option>
                            <option>
                              Crew Change
                            </option>
                            <option>
                              Survey
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Agent
                          </label>
                          <input type="text" placeholder="Agent name" />
                        </div>
                        <div className="fi">
                          <label>
                            Agent Contact
                          </label>
                          <input type="text" placeholder="Phone / Email" />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-plus"></i>
                        Add Port to Rotation
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['voy'] ?? 0) === 2 ? ' active' : ''}`} id="voy-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Passage Plan — Jebel Ali to Fujairah OPL
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            WP
                          </th>
                          <th>
                            Position
                          </th>
                          <th>
                            Course
                          </th>
                          <th>
                            Dist (NM)
                          </th>
                          <th>
                            Speed
                          </th>
                          <th>
                            ETA
                          </th>
                          <th>
                            Notes
                          </th>
                        </tr>
                        <tr>
                          <td>
                            1
                          </td>
                          <td>
                            25°04.0'N 055°06.0'E
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            Jun 2, 1400
                          </td>
                          <td>
                            Departure Jebel Ali fairway buoy
                          </td>
                        </tr>
                        <tr>
                          <td>
                            2
                          </td>
                          <td>
                            25°10.0'N 055°20.0'E
                          </td>
                          <td>
                            060°T
                          </td>
                          <td>
                            12.5
                          </td>
                          <td>
                            12 kts
                          </td>
                          <td>
                            Jun 2, 1500
                          </td>
                          <td>
                            Clear of Jebel Ali anchorage
                          </td>
                        </tr>
                        <tr>
                          <td>
                            3
                          </td>
                          <td>
                            25°18.0'N 055°40.0'E
                          </td>
                          <td>
                            070°T
                          </td>
                          <td>
                            17.0
                          </td>
                          <td>
                            12 kts
                          </td>
                          <td>
                            Jun 2, 1630
                          </td>
                          <td>
                            Approaching Sharjah waters
                          </td>
                        </tr>
                        <tr>
                          <td>
                            4
                          </td>
                          <td>
                            25°20.0'N 056°10.0'E
                          </td>
                          <td>
                            085°T
                          </td>
                          <td>
                            24.5
                          </td>
                          <td>
                            12 kts
                          </td>
                          <td>
                            Jun 2, 1830
                          </td>
                          <td>
                            Khor Fakkan approach
                          </td>
                        </tr>
                        <tr>
                          <td>
                            5
                          </td>
                          <td>
                            25°12.0'N 056°20.0'E
                          </td>
                          <td>
                            145°T
                          </td>
                          <td>
                            11.0
                          </td>
                          <td>
                            12 kts
                          </td>
                          <td>
                            Jun 2, 1930
                          </td>
                          <td>
                            Strait of Hormuz TSS entry
                          </td>
                        </tr>
                        <tr>
                          <td>
                            6
                          </td>
                          <td>
                            25°12.0'N 056°22.0'E
                          </td>
                          <td>
                            145°T
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            Jun 4, 0600
                          </td>
                          <td>
                            Fujairah OPL — pilot boarding
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Add Waypoint
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            WP #
                          </label>
                          <input type="number" />
                        </div>
                        <div className="fi">
                          <label>
                            Latitude
                          </label>
                          <input type="text" placeholder="e.g., 25°12.0'N" />
                        </div>
                        <div className="fi">
                          <label>
                            Longitude
                          </label>
                          <input type="text" placeholder="e.g., 056°22.0'E" />
                        </div>
                        <div className="fi">
                          <label>
                            Course (°T)
                          </label>
                          <input type="number" placeholder="e.g., 145" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Speed (kts)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                        <div className="fi">
                          <label>
                            UKC Min (m)
                          </label>
                          <input type="number" step="0.1" />
                        </div>
                        <div className="fi">
                          <label>
                            Notes
                          </label>
                          <input type="text" placeholder="Navigation notes..." />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-plus"></i>
                        Add Waypoint
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['voy'] ?? 0) === 3 ? ' active' : ''}`} id="voy-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Charterer Instructions
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            From
                          </th>
                          <th>
                            Subject
                          </th>
                          <th>
                            Instructions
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
                            Jun 2
                          </td>
                          <td>
                            Shell Trading
                          </td>
                          <td>
                            Loading Orders — Fujairah
                          </td>
                          <td>
                            Load 45,000 MT HSFO. Max loading rate 2,500 MT/hr. Specific gravity 0.98.
                          </td>
                          <td>
                            <span className="b gn">
                              Acknowledged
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
                            Jun 1
                          </td>
                          <td>
                            Shell Trading
                          </td>
                          <td>
                            Voyage Orders
                          </td>
                          <td>
                            Proceed Fujairah OPL at economical speed. ETA not before Jun 4.
                          </td>
                          <td>
                            <span className="b gn">
                              Acknowledged
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Reply to Charterer Instructions
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Reference
                          </label>
                          <select>
                            <option>
                              Shell Trading — Loading Orders Jun 2
                            </option>
                            <option>
                              Shell Trading — Voyage Orders Jun 1
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Response Type
                          </label>
                          <select>
                            <option>
                              Acknowledged & Complying
                            </option>
                            <option>
                              Noted — Clarification Required
                            </option>
                            <option>
                              Cannot Comply — Safety Concern
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Response / Remarks
                          </label>
                          <textarea placeholder="Your response to charterer..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-paper-plane"></i>
                        Send Reply
                      </button>
                    </div>
                  </div>
    </>
  );
};

export default VoyageScreen;
