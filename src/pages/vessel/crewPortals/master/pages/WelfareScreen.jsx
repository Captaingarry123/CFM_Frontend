import React from 'react';

const WelfareScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-heart" style={{ color: 'var(--pk)' }}></i>
                        Crew Welfare & Recreation
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-s tbtn-sm">
                          <i className="fa-solid fa-plus"></i>
                          Record
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['wlf'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('wlf', 0)}>
                        Welfare Overview
                      </button>
                      <button type="button" className={`tb${(activeTabs['wlf'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('wlf', 1)}>
                        Activities Log
                      </button>
                      <button type="button" className={`tb${(activeTabs['wlf'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('wlf', 2)}>
                        Ship's Fund
                      </button>
                      <button type="button" className={`tb${(activeTabs['wlf'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('wlf', 3)}>
                        Welfare Requests
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['wlf'] ?? 0) === 0 ? ' active' : ''}`} id="wlf-0">
                      <div className="info-bar" style={{ background: '#FCE4EC', borderColor: '#EC407A' }}>
                        <i className="fa-solid fa-heart" style={{ color: '#AD1457' }}></i>
                        <strong>
                          MLC 2006 Standard A4.4:
                        </strong>
                        Recreational facilities, mail services, shore leave, and internet access must be provided to all seafarers.
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--gn)' }}>
                            Good
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Crew Morale
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--bl)' }}>
                            $1,250
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Ship's Fund Balance
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--gn)' }}>
                            Yes
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Internet Available
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--gn)' }}>
                            Yes
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Shore Leave (Fujairah)
                          </div>
                        </div>
                      </div>
                      <h4>
                        Welfare Facilities Status
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Facility
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Notes
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Crew Recreation Room
                          </td>
                          <td>
                            <span className="b gn">
                              Operational
                            </span>
                          </td>
                          <td>
                            TV, DVD, books, games available
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Gym / Exercise
                          </td>
                          <td>
                            <span className="b gn">
                              Operational
                            </span>
                          </td>
                          <td>
                            Treadmill, weights, bench
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Internet / Wi-Fi
                          </td>
                          <td>
                            <span className="b gn">
                              Available
                            </span>
                          </td>
                          <td>
                            250 MB/month per crew (company policy)
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Laundry
                          </td>
                          <td>
                            <span className="b gn">
                              Operational
                            </span>
                          </td>
                          <td>
                            2 washing machines, 1 dryer
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Library
                          </td>
                          <td>
                            <span className="b gn">
                              Available
                            </span>
                          </td>
                          <td>
                            Books updated Apr 2026
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['wlf'] ?? 0) === 1 ? ' active' : ''}`} id="wlf-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Welfare Activities Log
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Activity
                          </th>
                          <th>
                            Participants
                          </th>
                          <th>
                            Notes
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            BBQ on deck (Sunday)
                          </td>
                          <td>
                            All crew — 24
                          </td>
                          <td>
                            Good turnout, positive feedback
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 25
                          </td>
                          <td>
                            Movie night
                          </td>
                          <td>
                            18
                          </td>
                          <td>
                            Crew recreation room
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 20
                          </td>
                          <td>
                            Cricket match (in port)
                          </td>
                          <td>
                            14
                          </td>
                          <td>
                            Shore leave activity at Jebel Ali
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Record Activity
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Activity
                          </label>
                          <input type="text" placeholder="e.g., BBQ, movie night, sports" />
                        </div>
                        <div className="fi">
                          <label>
                            Date
                          </label>
                          <input type="date" defaultValue="2026-06-03" />
                        </div>
                        <div className="fi">
                          <label>
                            Participants
                          </label>
                          <input type="number" placeholder="Number" />
                        </div>
                        <div className="fi">
                          <label>
                            Cost from Ship's Fund
                          </label>
                          <input type="number" step="0.01" placeholder="USD" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Notes
                          </label>
                          <textarea placeholder="Activity details and crew feedback..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Record Activity
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['wlf'] ?? 0) === 2 ? ' active' : ''}`} id="wlf-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Ship's Welfare Fund
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Description
                          </th>
                          <th>
                            Credit
                          </th>
                          <th>
                            Debit
                          </th>
                          <th>
                            Balance
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            Monthly company contribution
                          </td>
                          <td>
                            $500
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            $1,250
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            BBQ supplies
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            $120
                          </td>
                          <td>
                            $750
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 25
                          </td>
                          <td>
                            Movie night snacks
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            $30
                          </td>
                          <td>
                            $870
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 1
                          </td>
                          <td>
                            Monthly company contribution
                          </td>
                          <td>
                            $500
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            $900
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Record Fund Transaction
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Date
                          </label>
                          <input type="date" defaultValue="2026-06-03" />
                        </div>
                        <div className="fi">
                          <label>
                            Type
                          </label>
                          <select>
                            <option>
                              Expense
                            </option>
                            <option>
                              Company Contribution
                            </option>
                            <option>
                              Crew Contribution
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Amount (USD)
                          </label>
                          <input type="number" step="0.01" />
                        </div>
                        <div className="fi">
                          <label>
                            Description
                          </label>
                          <input type="text" placeholder="e.g., BBQ supplies" />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Record Transaction
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['wlf'] ?? 0) === 3 ? ' active' : ''}`} id="wlf-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Crew Welfare Requests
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
                            Request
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
                            Bosun Osei
                          </td>
                          <td>
                            Request additional Wi-Fi data for family video calls
                          </td>
                          <td>
                            <span className="b yl">
                              Pending
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm">
                              Review
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 28
                          </td>
                          <td>
                            Cook Reyes
                          </td>
                          <td>
                            Request new recipes and ingredients from next port
                          </td>
                          <td>
                            <span className="b gn">
                              Approved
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
                        Process Welfare Request
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Request
                          </label>
                          <select>
                            <option>
                              Bosun Osei — Additional Wi-Fi data
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Decision
                          </label>
                          <select>
                            <option>
                              Approved
                            </option>
                            <option>
                              Approved — Modified
                            </option>
                            <option>
                              Denied — Explain Below
                            </option>
                            <option>
                              Forwarded to Shore
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Cost (if any)
                          </label>
                          <input type="number" step="0.01" placeholder="USD" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Master's Remarks
                          </label>
                          <textarea placeholder="Your decision and reasoning..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-check"></i>
                        Process Request
                      </button>
                    </div>
                  </div>
    </>
  );
};

export default WelfareScreen;
