import React from 'react';

const CrewChangeScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-people-arrows" style={{ color: 'var(--yl)' }}></i>
                        Crew Change Planning
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-p tbtn-sm" onClick={() => onOpenModal('modal-request-change')}>
                          <i className="fa-solid fa-paper-plane"></i>
                          Request Change
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['cc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('cc', 0)}>
                        Upcoming Changes
                      </button>
                      <button type="button" className={`tb${(activeTabs['cc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('cc', 1)}>
                        Handover Checklist
                      </button>
                      <button type="button" className={`tb${(activeTabs['cc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('cc', 2)}>
                        Familiarization Plan
                      </button>
                      <button type="button" className={`tb${(activeTabs['cc'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('cc', 3)}>
                        Crew Change History
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['cc'] ?? 0) === 0 ? ' active' : ''}`} id="cc-0">
                      <div className="info-bar" style={{ background: '#FFF3E0', borderColor: '#FF9800' }}>
                        <i className="fa-solid fa-people-arrows" style={{ color: '#E65100' }}></i>
                        <strong>
                          3 crew changes scheduled
                        </strong>
                        in the next 30 days. All confirmed by Crewing Office (L7).
                      </div>
                      <table className="tbl">
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Port
                          </th>
                          <th>
                            Sign-Off
                          </th>
                          <th>
                            Sign-On
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Itinerary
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
                            Jun 4
                          </td>
                          <td>
                            Fujairah
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            Ramesh Kumar
                          </td>
                          <td>
                            2nd Engineer
                          </td>
                          <td>
                            <span className="b gn">
                              Issued
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Confirmed
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                            <button type="button" className="tbtn tbtn-g tbtn-sm">
                              Prep
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 8
                          </td>
                          <td>
                            Fujairah
                          </td>
                          <td>
                            P. Rajendra
                          </td>
                          <td>
                            C/E Prakash
                          </td>
                          <td>
                            Chief Engineer
                          </td>
                          <td>
                            <span className="b gn">
                              Issued
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Confirmed
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                            <button type="button" className="tbtn tbtn-g tbtn-sm">
                              Prep
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 25
                          </td>
                          <td>
                            TBD
                          </td>
                          <td>
                            K. Tanaka
                          </td>
                          <td>
                            2/O TBD
                          </td>
                          <td>
                            2nd Officer
                          </td>
                          <td>
                            <span className="b yl">
                              Pending
                            </span>
                          </td>
                          <td>
                            <span className="b yl">
                              Searching
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['cc'] ?? 0) === 1 ? ' active' : ''}`} id="cc-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Crew Change Handover Checklist — C/E Rajendra → C/E Prakash (Jun 8)
                      </h4>
                      <div className="info-bar" style={{ background: '#E8F5E9', borderColor: '#4CAF50' }}>
                        <i className="fa-solid fa-clipboard-check" style={{ color: '#2E7D32' }}></i>
                        Handover progress:
                        <strong>
                          65% complete
                        </strong>
                      </div>
                      <div className="pbar" style={{ marginBottom: '16px' }}>
                        <div className="pfill" style={{ width: '65%', background: 'var(--gn)' }}></div>
                      </div>
                      <ul className="checklist">
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Engine room standing orders reviewed
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          PMS status handed over — pending jobs list
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Spare parts inventory checked
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Class survey status briefed
                        </li>
                        <li>
                          <div className="ck done">
                            <i className="fa-solid fa-check"></i>
                          </div>
                          Bunkering records reviewed
                        </li>
                        <li>
                          <div className="ck pending">
                            <i className="fa-solid fa-clock"></i>
                          </div>
                          Running hour logs for all machinery
                        </li>
                        <li>
                          <div className="ck pending">
                            <i className="fa-solid fa-clock"></i>
                          </div>
                          Safety equipment status walkthrough
                        </li>
                        <li>
                          <div className="ck"></div>
                          Engine room deficiency list
                        </li>
                        <li>
                          <div className="ck"></div>
                          Port authority/class correspondence handover
                        </li>
                        <li>
                          <div className="ck"></div>
                          Final handover certificate signed by both parties
                        </li>
                      </ul>
                      <h4 style={{ marginTop: '16px' }}>
                        Update Handover Item
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Checklist Item
                          </label>
                          <select>
                            <option>
                              Running hour logs
                            </option>
                            <option>
                              Safety equipment walkthrough
                            </option>
                            <option>
                              Deficiency list
                            </option>
                            <option>
                              Correspondence handover
                            </option>
                            <option>
                              Final certificate
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Status
                          </label>
                          <select>
                            <option>
                              Completed
                            </option>
                            <option>
                              In Progress
                            </option>
                            <option>
                              Not Started
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Date Completed
                          </label>
                          <input type="date" />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-check"></i>
                        Update Status
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['cc'] ?? 0) === 2 ? ' active' : ''}`} id="cc-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Onboard Familiarization Plan — New Joiners
                      </h4>
                      <div className="info-bar" style={{ background: '#E3F2FD', borderColor: '#0F2C5A' }}>
                        <i className="fa-solid fa-chalkboard-user" style={{ color: '#06122B' }}></i>
                        ISM Code requires familiarization for every new joiner within 24 hours of boarding. Vessel-specific safety training within first week.
                      </div>
                      <table className="tbl">
                        <tr>
                          <th>
                            New Joiner
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Joining Date
                          </th>
                          <th>
                            Familiarization Status
                          </th>
                          <th>
                            Assigned To
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Ramesh Kumar
                          </td>
                          <td>
                            2/E
                          </td>
                          <td>
                            Jun 4
                          </td>
                          <td>
                            <span className="b bl">
                              Planned
                            </span>
                          </td>
                          <td>
                            C/E (or relief)
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View Plan
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            C/E Prakash
                          </td>
                          <td>
                            C/E
                          </td>
                          <td>
                            Jun 8
                          </td>
                          <td>
                            <span className="b bl">
                              Planned
                            </span>
                          </td>
                          <td>
                            Master + 2/E
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View Plan
                            </button>
                          </td>
                        </tr>
                      </table>
                      <h4 style={{ marginTop: '16px' }}>
                        Standard Familiarization Checklist
                      </h4>
                      <ul className="checklist">
                        <li>
                          <div className="ck"></div>
                          Ship's safety plan and muster list
                        </li>
                        <li>
                          <div className="ck"></div>
                          Emergency escape routes and assembly stations
                        </li>
                        <li>
                          <div className="ck"></div>
                          Fire-fighting equipment locations
                        </li>
                        <li>
                          <div className="ck"></div>
                          LSA locations (lifeboats, rafts, life rings)
                        </li>
                        <li>
                          <div className="ck"></div>
                          SOPEP locker and oil spill equipment
                        </li>
                        <li>
                          <div className="ck"></div>
                          Bridge equipment familiarization
                        </li>
                        <li>
                          <div className="ck"></div>
                          Engine room layout (if engine officer)
                        </li>
                        <li>
                          <div className="ck"></div>
                          Ship's SMS procedures (ISM manual)
                        </li>
                        <li>
                          <div className="ck"></div>
                          Vessel-specific hazards briefing
                        </li>
                        <li>
                          <div className="ck"></div>
                          PPE requirements and locations
                        </li>
                        <li>
                          <div className="ck"></div>
                          Communication equipment operation
                        </li>
                        <li>
                          <div className="ck"></div>
                          Drug & alcohol policy acknowledgment
                        </li>
                      </ul>
                    </div>
                    <div className={`tp${(activeTabs['cc'] ?? 0) === 3 ? ' active' : ''}`} id="cc-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Crew Change History — MV DexCentral Pioneer
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Port
                          </th>
                          <th>
                            Off-Signer
                          </th>
                          <th>
                            On-Signer
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Reason
                          </th>
                          <th>
                            Handover
                          </th>
                        </tr>
                        <tr>
                          <td>
                            May 1
                          </td>
                          <td>
                            Fujairah
                          </td>
                          <td>
                            2/O prev.
                          </td>
                          <td>
                            R. Fernandez
                          </td>
                          <td>
                            3/O
                          </td>
                          <td>
                            Contract
                          </td>
                          <td>
                            <span className="b gn">
                              Complete
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Apr 15
                          </td>
                          <td>
                            Singapore
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            A. Petrov
                          </td>
                          <td>
                            3/E
                          </td>
                          <td>
                            New Assignment
                          </td>
                          <td>
                            <span className="b gn">
                              Complete
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Apr 2
                          </td>
                          <td>
                            Jebel Ali
                          </td>
                          <td>
                            C/O prev.
                          </td>
                          <td>
                            S. Raghavan
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            Contract
                          </td>
                          <td>
                            <span className="b gn">
                              Complete
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Mar 15
                          </td>
                          <td>
                            Mumbai
                          </td>
                          <td>
                            Master prev.
                          </td>
                          <td>
                            Capt. V. Mehta
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            Promotion
                          </td>
                          <td>
                            <span className="b gn">
                              Complete
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Mar 1
                          </td>
                          <td>
                            Singapore
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            J. Santos
                          </td>
                          <td>
                            ETO
                          </td>
                          <td>
                            New Assignment
                          </td>
                          <td>
                            <span className="b gn">
                              Complete
                            </span>
                          </td>
                        </tr>
                      </table>
                    </div>
                  </div>
    </>
  );
};

export default CrewChangeScreen;
