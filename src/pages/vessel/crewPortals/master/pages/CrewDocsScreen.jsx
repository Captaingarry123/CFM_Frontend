import React from 'react';

const CrewDocsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-folder-open" style={{ color: 'var(--bl)' }}></i>
                        Crew Documents Verification
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-s tbtn-sm">
                          <i className="fa-solid fa-file-export"></i>
                          Export
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['cd'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('cd', 0)}>
                        Document Status
                      </button>
                      <button type="button" className={`tb${(activeTabs['cd'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('cd', 1)}>
                        Verify Documents
                      </button>
                      <button type="button" className={`tb${(activeTabs['cd'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('cd', 2)}>
                        Expiry Alerts
                      </button>
                      <button type="button" className={`tb${(activeTabs['cd'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('cd', 3)}>
                        Submit to Shore
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['cd'] ?? 0) === 0 ? ' active' : ''}`} id="cd-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Crew Document Status — On Board
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Crew
                          </th>
                          <th>
                            Rank
                          </th>
                          <th>
                            Passport
                          </th>
                          <th>
                            CDC
                          </th>
                          <th>
                            COC
                          </th>
                          <th>
                            GMDSS
                          </th>
                          <th>
                            Medical
                          </th>
                          <th>
                            Flag End.
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Capt. V. Mehta
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View All
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            S. Raghavan
                          </td>
                          <td>
                            C/O
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View All
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            K. Tanaka
                          </td>
                          <td>
                            2/O
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b rd">
                              ⚠ Jun 15
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View All
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            R. Fernandez
                          </td>
                          <td>
                            3/O
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View All
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            P. Rajendra
                          </td>
                          <td>
                            C/E
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gy">
                              N/A
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View All
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            M. Hassan
                          </td>
                          <td>
                            2/E
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gy">
                              N/A
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              ✓
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View All
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Quick Document Check
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Crew
                          </label>
                          <select>
                            <option>
                              All Crew — Generate Summary
                            </option>
                            <option>
                              2/O K. Tanaka — GMDSS Issue
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Action
                          </label>
                          <select>
                            <option>
                              Generate Doc Status Report
                            </option>
                            <option>
                              Flag Expiring to Shore
                            </option>
                            <option>
                              Print Doc Matrix
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-s">
                        <i className="fa-solid fa-file-export"></i>
                        Generate
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['cd'] ?? 0) === 1 ? ' active' : ''}`} id="cd-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Verify Crew Document
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Crew Member
                          </label>
                          <select>
                            <option>
                              Select crew...
                            </option>
                            <option>
                              Capt. V. Mehta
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
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Document Type
                          </label>
                          <select>
                            <option>
                              Passport
                            </option>
                            <option>
                              CDC / Seaman Book
                            </option>
                            <option>
                              COC
                            </option>
                            <option>
                              GMDSS
                            </option>
                            <option>
                              Medical Certificate
                            </option>
                            <option>
                              Flag Endorsement
                            </option>
                            <option>
                              STCW Certificate
                            </option>
                            <option>
                              Tanker Endorsement
                            </option>
                            <option>
                              Drug & Alcohol Test
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Document Number
                          </label>
                          <input type="text" placeholder="Document reference number" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Issued Date
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fi">
                          <label>
                            Expiry Date
                          </label>
                          <input type="date" />
                        </div>
                        <div className="fi">
                          <label>
                            Issuing Authority
                          </label>
                          <input type="text" placeholder="e.g., DG Shipping, MARINA" />
                        </div>
                        <div className="fi">
                          <label>
                            Verification Status
                          </label>
                          <select>
                            <option>
                              Verified — Original Sighted
                            </option>
                            <option>
                              Copy Verified — Original Pending
                            </option>
                            <option>
                              Not Yet Verified
                            </option>
                            <option>
                              Discrepancy Found
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Master's Remarks
                          </label>
                          <textarea placeholder="Any observations on document authenticity or condition..."></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-check"></i>
                          Verify & Record
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          Flag Discrepancy to Shore
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['cd'] ?? 0) === 2 ? ' active' : ''}`} id="cd-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Crew Document Expiry Alerts
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Alert Level
                          </th>
                          <th>
                            Crew
                          </th>
                          <th>
                            Document
                          </th>
                          <th>
                            Expiry
                          </th>
                          <th>
                            Days Left
                          </th>
                          <th>
                            Action Required
                          </th>
                        </tr>
                        <tr>
                          <td>
                            <span className="b rd">
                              Critical
                            </span>
                          </td>
                          <td>
                            2/O K. Tanaka
                          </td>
                          <td>
                            GMDSS GOC
                          </td>
                          <td>
                            Jun 15
                          </td>
                          <td>
                            12
                          </td>
                          <td>
                            Shore office processing renewal. Monitor.
                          </td>
                        </tr>
                      </tbody></table>
                      <div className="info-bar" style={{ background: '#E8F5E9', borderColor: '#4CAF50', marginTop: '14px' }}>
                        <i className="fa-solid fa-check-circle" style={{ color: '#2E7D32' }}></i>
                        No other crew documents expiring within 90 days.
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['cd'] ?? 0) === 3 ? ' active' : ''}`} id="cd-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Submit Document Scan to Shore
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Crew Member
                          </label>
                          <select>
                            <option>
                              Select crew...
                            </option>
                            <option>
                              Capt. V. Mehta
                            </option>
                            <option>
                              C/O S. Raghavan
                            </option>
                            <option>
                              2/O K. Tanaka
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Document Type
                          </label>
                          <select>
                            <option>
                              Passport
                            </option>
                            <option>
                              CDC
                            </option>
                            <option>
                              COC
                            </option>
                            <option>
                              Medical Certificate
                            </option>
                            <option>
                              Flag Endorsement
                            </option>
                            <option>
                              STCW Certificate
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Recipient
                          </label>
                          <select>
                            <option>
                              Crewing Coordinator (L9) — Rajesh Kumar
                            </option>
                            <option>
                              Crewing Officer (L7) — Priya Sharma
                            </option>
                            <option>
                              Superintendent (L6) — Capt. Nair
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Scan / Photo Upload
                          </label>
                          <input type="file" accept=".pdf,.jpg,.png" multiple />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Notes
                          </label>
                          <textarea placeholder="Any notes about the document..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-paper-plane"></i>
                        Send to Shore Office
                      </button>
                    </div>
                  </div>
    </>
  );
};

export default CrewDocsScreen;
