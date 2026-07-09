import React from 'react';

const CabinsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-door-open" style={{ color: 'var(--bl)' }}></i>
                        Cabin Assignment
                      </h3>
                      <div className="ca">
                        <span style={{ fontSize: '11px', color: 'var(--text2)', padding: '6px 10px', background: '#FFF3E0', borderRadius: '4px' }}>
                          <i className="fa-solid fa-eye"></i>
                          View Only
                        </span>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['cab'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('cab', 0)}>
                        Cabin Overview
                      </button>
                      <button type="button" className={`tb${(activeTabs['cab'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('cab', 1)}>
                        Deck Layout
                      </button>
                      <button type="button" className={`tb${(activeTabs['cab'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('cab', 2)}>
                        Cabin History
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['cab'] ?? 0) === 0 ? ' active' : ''}`} id="cab-0">
                      <h4 style={{ marginBottom: '10px' }}>
                        <i className="fa-solid fa-door-open" style={{ color: 'var(--bl)' }}></i>
                        Cabin Assignment — Current
                      </h4>
                      <div className="info-bar" style={{ background: '#FFF3E0', borderColor: '#EF6C00' }}>
                        <i className="fa-solid fa-eye" style={{ color: '#E65100' }}></i>
                        <strong>
                          View Only:
                        </strong>
                        Cabin assignments are managed by the C/O or 2/O. This screen shows the current assignment overview for Master's reference.
                      </div>
                      <div className="form-row" style={{ marginTop: '12px' }}>
                        <div className="fi">
                          <label>
                            Last Updated
                          </label>
                          <input type="text" value="03 Jun 2026 by C/O S. Raghavan" readOnly style={{ background: '#f5f5f5' }} />
                        </div>
                        <div className="fi">
                          <label>
                            Total Cabins
                          </label>
                          <input type="text" value="28 (24 occupied · 4 vacant)" readOnly style={{ background: '#f5f5f5' }} />
                        </div>
                      </div>
                      <h4 style={{ marginTop: '14px' }}>
                        Officers — Deck A & B
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th>
                            Cabin No.
                          </th>
                          <th>
                            Deck
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Assigned To
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Joined
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                        <tr>
                          <td>
                            A-01
                          </td>
                          <td>
                            A Deck
                          </td>
                          <td>
                            Master Suite
                          </td>
                          <td>
                            V. Mehta
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            15 Jan 2026
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            A-02
                          </td>
                          <td>
                            A Deck
                          </td>
                          <td>
                            Single Officer
                          </td>
                          <td>
                            S. Raghavan
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            10 Mar 2026
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            A-03
                          </td>
                          <td>
                            A Deck
                          </td>
                          <td>
                            Single Officer
                          </td>
                          <td>
                            P. Rajendra
                          </td>
                          <td>
                            C/E
                          </td>
                          <td>
                            01 Feb 2026
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            B-01
                          </td>
                          <td>
                            B Deck
                          </td>
                          <td>
                            Single Officer
                          </td>
                          <td>
                            K. Tanaka
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            20 Dec 2025
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            B-02
                          </td>
                          <td>
                            B Deck
                          </td>
                          <td>
                            Single Officer
                          </td>
                          <td>
                            M. Hassan
                          </td>
                          <td>
                            2/E
                          </td>
                          <td>
                            01 Jun 2026
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            B-03
                          </td>
                          <td>
                            B Deck
                          </td>
                          <td>
                            Single Officer
                          </td>
                          <td>
                            R. Fernandez
                          </td>
                          <td>
                            3/O
                          </td>
                          <td>
                            15 May 2026
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            B-04
                          </td>
                          <td>
                            B Deck
                          </td>
                          <td>
                            Single Officer
                          </td>
                          <td>
                            A. Petrov
                          </td>
                          <td>
                            3/E
                          </td>
                          <td>
                            28 Nov 2025
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            B-05
                          </td>
                          <td>
                            B Deck
                          </td>
                          <td>
                            Single Officer
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            ETO
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="b yl">
                              Vacant
                            </span>
                          </td>
                        </tr>
                      </table>
                      <h4 style={{ marginTop: '14px' }}>
                        Ratings — Deck C & D
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th>
                            Cabin No.
                          </th>
                          <th>
                            Deck
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Assigned To
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Joined
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                        <tr>
                          <td>
                            C-01
                          </td>
                          <td>
                            C Deck
                          </td>
                          <td>
                            Single Rating
                          </td>
                          <td>
                            B. Osei
                          </td>
                          <td>
                            Bosun
                          </td>
                          <td>
                            05 Oct 2025
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            C-02
                          </td>
                          <td>
                            C Deck
                          </td>
                          <td>
                            Single Rating
                          </td>
                          <td>
                            Chief Cook
                          </td>
                          <td>
                            Cook
                          </td>
                          <td>
                            12 Jan 2026
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            C-03
                          </td>
                          <td>
                            C Deck
                          </td>
                          <td>
                            Single Rating
                          </td>
                          <td>
                            Fitter
                          </td>
                          <td>
                            Fitter
                          </td>
                          <td>
                            20 Mar 2026
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            D-01
                          </td>
                          <td>
                            D Deck
                          </td>
                          <td>
                            Shared (2)
                          </td>
                          <td>
                            AB1, AB2
                          </td>
                          <td>
                            AB
                          </td>
                          <td>
                            Various
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            D-02
                          </td>
                          <td>
                            D Deck
                          </td>
                          <td>
                            Shared (2)
                          </td>
                          <td>
                            Oiler1, Oiler2
                          </td>
                          <td>
                            Oiler
                          </td>
                          <td>
                            Various
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            D-03
                          </td>
                          <td>
                            D Deck
                          </td>
                          <td>
                            Shared (2)
                          </td>
                          <td>
                            OS1, Wiper
                          </td>
                          <td>
                            OS/Wiper
                          </td>
                          <td>
                            Various
                          </td>
                          <td>
                            <span className="b gn">
                              Occupied
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            D-04
                          </td>
                          <td>
                            D Deck
                          </td>
                          <td>
                            Shared (2)
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            —
                          </td>
                          <td>
                            <span className="b yl">
                              Vacant
                            </span>
                          </td>
                        </tr>
                      </table>
                      <h4 style={{ marginTop: '14px' }}>
                        Special / Spare
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th>
                            Cabin No.
                          </th>
                          <th>
                            Deck
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Purpose
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                        <tr>
                          <td>
                            A-04
                          </td>
                          <td>
                            A Deck
                          </td>
                          <td>
                            Pilot Cabin
                          </td>
                          <td>
                            Reserved for Pilot / Surveyor / Superintendent
                          </td>
                          <td>
                            <span className="b yl">
                              Available
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            A-05
                          </td>
                          <td>
                            A Deck
                          </td>
                          <td>
                            Owner's Cabin
                          </td>
                          <td>
                            Reserved for Owner / Rider / OCIMF Inspector
                          </td>
                          <td>
                            <span className="b yl">
                              Available
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            B-06
                          </td>
                          <td>
                            B Deck
                          </td>
                          <td>
                            Hospital
                          </td>
                          <td>
                            Medical facility — 1 bed, medical chest
                          </td>
                          <td>
                            <span className="b gn">
                              Ready
                            </span>
                          </td>
                        </tr>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['cab'] ?? 0) === 1 ? ' active' : ''}`} id="cab-1">
                      <h4 style={{ marginBottom: '10px' }}>
                        Accommodation Deck Layout
                      </h4>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '12px' }}>
                        <div style={{ border: '2px solid var(--bl)', borderRadius: '8px', padding: '14px' }}>
                          <h4 style={{ margin: '0 0 10px', color: 'var(--bl)' }}>
                            <i className="fa-solid fa-layer-group"></i>
                            A Deck (Officers — Senior)
                          </h4>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: '8px' }}>
                            <div style={{ padding: '10px', background: '#E8F5E9', borderRadius: '6px', textAlign: 'center', fontSize: '11px', border: '1px solid #C8E6C9' }}>
                              <strong>
                                A-01
                              </strong>
                              <br />
                              Master
                              <br />
                              <span style={{ color: 'var(--text2)' }}>
                                V. Mehta
                              </span>
                            </div>
                            <div style={{ padding: '10px', background: '#E8F5E9', borderRadius: '6px', textAlign: 'center', fontSize: '11px', border: '1px solid #C8E6C9' }}>
                              <strong>
                                A-02
                              </strong>
                              <br />
                              C/O
                              <br />
                              <span style={{ color: 'var(--text2)' }}>
                                S. Raghavan
                              </span>
                            </div>
                            <div style={{ padding: '10px', background: '#E8F5E9', borderRadius: '6px', textAlign: 'center', fontSize: '11px', border: '1px solid #C8E6C9' }}>
                              <strong>
                                A-03
                              </strong>
                              <br />
                              C/E
                              <br />
                              <span style={{ color: 'var(--text2)' }}>
                                P. Rajendra
                              </span>
                            </div>
                            <div style={{ padding: '10px', background: '#FFF8E1', borderRadius: '6px', textAlign: 'center', fontSize: '11px', border: '1px solid #FFF176' }}>
                              <strong>
                                A-04
                              </strong>
                              <br />
                              Pilot Cabin
                              <br />
                              <span style={{ color: 'var(--text2)' }}>
                                Available
                              </span>
                            </div>
                            <div style={{ padding: '10px', background: '#FFF8E1', borderRadius: '6px', textAlign: 'center', fontSize: '11px', border: '1px solid #FFF176' }}>
                              <strong>
                                A-05
                              </strong>
                              <br />
                              Owner's
                              <br />
                              <span style={{ color: 'var(--text2)' }}>
                                Available
                              </span>
                            </div>
                          </div>
                        </div>
                        <div style={{ border: '2px solid var(--bl)', borderRadius: '8px', padding: '14px' }}>
                          <h4 style={{ margin: '0 0 10px', color: 'var(--bl)' }}>
                            <i className="fa-solid fa-layer-group"></i>
                            B Deck (Officers — Junior)
                          </h4>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '8px' }}>
                            <div style={{ padding: '10px', background: '#E8F5E9', borderRadius: '6px', textAlign: 'center', fontSize: '11px', border: '1px solid #C8E6C9' }}>
                              <strong>
                                B-01
                              </strong>
                              <br />
                              2/O
                              <br />
                              <span style={{ color: 'var(--text2)' }}>
                                K. Tanaka
                              </span>
                            </div>
                            <div style={{ padding: '10px', background: '#E8F5E9', borderRadius: '6px', textAlign: 'center', fontSize: '11px', border: '1px solid #C8E6C9' }}>
                              <strong>
                                B-02
                              </strong>
                              <br />
                              2/E
                              <br />
                              <span style={{ color: 'var(--text2)' }}>
                                M. Hassan
                              </span>
                            </div>
                            <div style={{ padding: '10px', background: '#E8F5E9', borderRadius: '6px', textAlign: 'center', fontSize: '11px', border: '1px solid #C8E6C9' }}>
                              <strong>
                                B-03
                              </strong>
                              <br />
                              3/O
                              <br />
                              <span style={{ color: 'var(--text2)' }}>
                                R. Fernandez
                              </span>
                            </div>
                            <div style={{ padding: '10px', background: '#E8F5E9', borderRadius: '6px', textAlign: 'center', fontSize: '11px', border: '1px solid #C8E6C9' }}>
                              <strong>
                                B-04
                              </strong>
                              <br />
                              3/E
                              <br />
                              <span style={{ color: 'var(--text2)' }}>
                                A. Petrov
                              </span>
                            </div>
                            <div style={{ padding: '10px', background: '#FFEBEE', borderRadius: '6px', textAlign: 'center', fontSize: '11px', border: '1px solid #EF9A9A' }}>
                              <strong>
                                B-05
                              </strong>
                              <br />
                              ETO
                              <br />
                              <span style={{ color: 'var(--text2)' }}>
                                Vacant
                              </span>
                            </div>
                            <div style={{ padding: '10px', background: '#E3F2FD', borderRadius: '6px', textAlign: 'center', fontSize: '11px', border: '1px solid #90CAF9' }}>
                              <strong>
                                B-06
                              </strong>
                              <br />
                              Hospital
                              <br />
                              <span style={{ color: 'var(--text2)' }}>
                                Medical
                              </span>
                            </div>
                          </div>
                        </div>
                        <div style={{ border: '2px solid #78909C', borderRadius: '8px', padding: '14px' }}>
                          <h4 style={{ margin: '0 0 10px', color: '#546E7A' }}>
                            <i className="fa-solid fa-layer-group"></i>
                            C & D Deck (Ratings)
                          </h4>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '8px' }}>
                            <div style={{ padding: '10px', background: '#E8F5E9', borderRadius: '6px', textAlign: 'center', fontSize: '11px', border: '1px solid #C8E6C9' }}>
                              <strong>
                                C-01
                              </strong>
                              <br />
                              Bosun
                              <br />
                              <span style={{ color: 'var(--text2)' }}>
                                B. Osei
                              </span>
                            </div>
                            <div style={{ padding: '10px', background: '#E8F5E9', borderRadius: '6px', textAlign: 'center', fontSize: '11px', border: '1px solid #C8E6C9' }}>
                              <strong>
                                C-02
                              </strong>
                              <br />
                              Cook
                              <br />
                              <span style={{ color: 'var(--text2)' }}>
                                Occupied
                              </span>
                            </div>
                            <div style={{ padding: '10px', background: '#E8F5E9', borderRadius: '6px', textAlign: 'center', fontSize: '11px', border: '1px solid #C8E6C9' }}>
                              <strong>
                                C-03
                              </strong>
                              <br />
                              Fitter
                              <br />
                              <span style={{ color: 'var(--text2)' }}>
                                Occupied
                              </span>
                            </div>
                            <div style={{ padding: '10px', background: '#E8F5E9', borderRadius: '6px', textAlign: 'center', fontSize: '11px', border: '1px solid #C8E6C9' }}>
                              <strong>
                                D-01
                              </strong>
                              <br />
                              AB x2
                              <br />
                              <span style={{ color: 'var(--text2)' }}>
                                Occupied
                              </span>
                            </div>
                            <div style={{ padding: '10px', background: '#E8F5E9', borderRadius: '6px', textAlign: 'center', fontSize: '11px', border: '1px solid #C8E6C9' }}>
                              <strong>
                                D-02
                              </strong>
                              <br />
                              Oiler x2
                              <br />
                              <span style={{ color: 'var(--text2)' }}>
                                Occupied
                              </span>
                            </div>
                            <div style={{ padding: '10px', background: '#E8F5E9', borderRadius: '6px', textAlign: 'center', fontSize: '11px', border: '1px solid #C8E6C9' }}>
                              <strong>
                                D-03
                              </strong>
                              <br />
                              OS/Wiper
                              <br />
                              <span style={{ color: 'var(--text2)' }}>
                                Occupied
                              </span>
                            </div>
                            <div style={{ padding: '10px', background: '#FFEBEE', borderRadius: '6px', textAlign: 'center', fontSize: '11px', border: '1px solid #EF9A9A' }}>
                              <strong>
                                D-04
                              </strong>
                              <br />
                              Spare
                              <br />
                              <span style={{ color: 'var(--text2)' }}>
                                Vacant
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div style={{ marginTop: '10px', fontSize: '11px', display: 'flex', gap: '16px' }}>
                        <span>
                          <span style={{ display: 'inline-block', width: '14px', height: '14px', background: '#E8F5E9', border: '1px solid #C8E6C9', borderRadius: '2px', verticalAlign: 'middle' }}></span>
                          Occupied
                        </span>
                        <span>
                          <span style={{ display: 'inline-block', width: '14px', height: '14px', background: '#FFEBEE', border: '1px solid #EF9A9A', borderRadius: '2px', verticalAlign: 'middle' }}></span>
                          Vacant
                        </span>
                        <span>
                          <span style={{ display: 'inline-block', width: '14px', height: '14px', background: '#FFF8E1', border: '1px solid #FFF176', borderRadius: '2px', verticalAlign: 'middle' }}></span>
                          Reserved/Available
                        </span>
                        <span>
                          <span style={{ display: 'inline-block', width: '14px', height: '14px', background: '#E3F2FD', border: '1px solid #90CAF9', borderRadius: '2px', verticalAlign: 'middle' }}></span>
                          Special Purpose
                        </span>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['cab'] ?? 0) === 2 ? ' active' : ''}`} id="cab-2">
                      <h4 style={{ marginBottom: '10px' }}>
                        Cabin Assignment Change Log
                      </h4>
                      <table className="tbl">
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Cabin
                          </th>
                          <th>
                            Previous
                          </th>
                          <th>
                            New Occupant
                          </th>
                          <th>
                            Reason
                          </th>
                          <th>
                            Assigned By
                          </th>
                        </tr>
                        <tr>
                          <td>
                            01 Jun 2026
                          </td>
                          <td>
                            B-02
                          </td>
                          <td>
                            J. Park (2/E)
                          </td>
                          <td>
                            M. Hassan (2/E)
                          </td>
                          <td>
                            Crew rotation — contract end
                          </td>
                          <td>
                            C/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            15 May 2026
                          </td>
                          <td>
                            B-03
                          </td>
                          <td>
                            L. Santos (3/O)
                          </td>
                          <td>
                            R. Fernandez (3/O)
                          </td>
                          <td>
                            Crew rotation — contract end
                          </td>
                          <td>
                            C/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10 Mar 2026
                          </td>
                          <td>
                            A-02
                          </td>
                          <td>
                            D. Krishnan (C/O)
                          </td>
                          <td>
                            S. Raghavan (C/O)
                          </td>
                          <td>
                            Crew rotation — promotion ashore
                          </td>
                          <td>
                            2/O
                          </td>
                        </tr>
                        <tr>
                          <td>
                            01 Feb 2026
                          </td>
                          <td>
                            A-03
                          </td>
                          <td>
                            T. Yamamoto (C/E)
                          </td>
                          <td>
                            P. Rajendra (C/E)
                          </td>
                          <td>
                            Crew rotation — contract end
                          </td>
                          <td>
                            C/O
                          </td>
                        </tr>
                      </table>
                      <div style={{ marginTop: '12px', padding: '10px', background: '#E3F2FD', borderLeft: '4px solid #1565C0', borderRadius: '4px', fontSize: '12px' }}>
                        <i className="fa-solid fa-info-circle" style={{ color: '#0D47A1' }}></i>
                        Cabin assignments are managed by C/O or 2/O. Changes are logged automatically. MLC 2006 Standard A3.1 requires adequate crew accommodation — all cabins meet minimum standards for space, ventilation, and sanitary facilities.
                      </div>
                    </div>
                  </div>
    </>
  );
};

export default CabinsScreen;
