import React from 'react';

const IsmScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-shield-halved" style={{ color: 'var(--gn)' }}></i>
                        ISM Safety Management System
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-g tbtn-sm">
                          <i className="fa-solid fa-shield-halved"></i>
                          SMS Manual
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['ism'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ism', 0)}>
                        SMS Overview
                      </button>
                      <button type="button" className={`tb${(activeTabs['ism'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ism', 1)}>
                        Non-Conformities
                      </button>
                      <button type="button" className={`tb${(activeTabs['ism'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ism', 2)}>
                        Safety Meetings
                      </button>
                      <button type="button" className={`tb${(activeTabs['ism'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ism', 3)}>
                        Management Review
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['ism'] ?? 0) === 0 ? ' active' : ''}`} id="ism-0">
                      <div className="info-bar" style={{ background: '#E8F5E9', borderColor: '#4CAF50' }}>
                        <i className="fa-solid fa-shield-halved" style={{ color: '#2E7D32' }}></i>
                        <strong>
                          ISM Code Compliance:
                        </strong>
                        MV DexCentral Pioneer operates under the company SMS. DOC holder: DexCentral Maritime Pvt Ltd. SMC valid until Mar 2027.
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--gn)' }}>
                            0
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Open NCRs
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--bl)' }}>
                            2
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            Open Observations
                          </div>
                        </div>
                        <div className="card" style={{ margin: '0', padding: '14px', textAlign: 'center' }}>
                          <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--gn)' }}>
                            95%
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--text2)' }}>
                            SMS Compliance Score
                          </div>
                        </div>
                      </div>
                      <h4>
                        Key SMS Documents Status
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Document
                          </th>
                          <th>
                            Reference
                          </th>
                          <th>
                            Revision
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
                            Safety Management Manual
                          </td>
                          <td>
                            SMM-001
                          </td>
                          <td>
                            Rev 12 (Jan 2026)
                          </td>
                          <td>
                            <span className="b gn">
                              Current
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
                            Emergency Procedures Manual
                          </td>
                          <td>
                            EPM-001
                          </td>
                          <td>
                            Rev 8 (Mar 2026)
                          </td>
                          <td>
                            <span className="b gn">
                              Current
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
                            Shipboard Oil Pollution Emergency Plan
                          </td>
                          <td>
                            SOPEP-001
                          </td>
                          <td>
                            Rev 5 (Dec 2025)
                          </td>
                          <td>
                            <span className="b gn">
                              Current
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
                            Ship Security Plan
                          </td>
                          <td>
                            SSP-001
                          </td>
                          <td>
                            Rev 4 (Nov 2025)
                          </td>
                          <td>
                            <span className="b gn">
                              Current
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
                            Garbage Management Plan
                          </td>
                          <td>
                            GMP-001
                          </td>
                          <td>
                            Rev 3 (Sep 2025)
                          </td>
                          <td>
                            <span className="b gn">
                              Current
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
                        Quick SMS Action
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Document
                          </label>
                          <select>
                            <option>
                              Safety Management Manual
                            </option>
                            <option>
                              Emergency Procedures Manual
                            </option>
                            <option>
                              SOPEP
                            </option>
                            <option>
                              Ship Security Plan
                            </option>
                            <option>
                              Garbage Management Plan
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Action
                          </label>
                          <select>
                            <option>
                              View Document
                            </option>
                            <option>
                              Request Update from Shore
                            </option>
                            <option>
                              Print Copy
                            </option>
                            <option>
                              Distribute to Officers
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-s">
                        <i className="fa-solid fa-eye"></i>
                        Proceed
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['ism'] ?? 0) === 1 ? ' active' : ''}`} id="ism-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Non-Conformities & Observations
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            NCR/OBS
                          </th>
                          <th>
                            Date Raised
                          </th>
                          <th>
                            Source
                          </th>
                          <th>
                            Description
                          </th>
                          <th>
                            Due Date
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
                            OBS-2024-07
                          </td>
                          <td>
                            May 15
                          </td>
                          <td>
                            Internal Audit
                          </td>
                          <td>
                            Enclosed space entry checklist — entry #4 not consistently filled
                          </td>
                          <td>
                            Jun 15
                          </td>
                          <td>
                            <span className="b yl">
                              Open
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm" onClick={() => onOpenModal('modal-close-ncr')}>
                              Close
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            OBS-2024-06
                          </td>
                          <td>
                            Apr 20
                          </td>
                          <td>
                            DPA Review
                          </td>
                          <td>
                            Navigation checklist — BRM section needs update
                          </td>
                          <td>
                            May 30
                          </td>
                          <td>
                            <span className="b yl">
                              Overdue
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-d tbtn-sm" onClick={() => onOpenModal('modal-close-ncr')}>
                              Action
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            NCR-2024-03
                          </td>
                          <td>
                            Mar 10
                          </td>
                          <td>
                            ISM Audit
                          </td>
                          <td>
                            Fire fighting equipment maintenance log gaps
                          </td>
                          <td>
                            Apr 10
                          </td>
                          <td>
                            <span className="b gn">
                              Closed
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['ism'] ?? 0) === 2 ? ' active' : ''}`} id="ism-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Safety Committee Meeting Minutes
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Meeting #
                          </th>
                          <th>
                            Attendees
                          </th>
                          <th>
                            Key Items
                          </th>
                          <th>
                            Actions
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            SCM-06/2026
                          </td>
                          <td>
                            Master, C/O, C/E, Bosun, Pumpman
                          </td>
                          <td>
                            5 items discussed
                          </td>
                          <td>
                            3 open actions
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 1
                          </td>
                          <td>
                            SCM-05/2026
                          </td>
                          <td>
                            Master, C/O, C/E, Bosun
                          </td>
                          <td>
                            4 items discussed
                          </td>
                          <td>
                            All closed
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Apr 1
                          </td>
                          <td>
                            SCM-04/2026
                          </td>
                          <td>
                            Master, All Officers
                          </td>
                          <td>
                            6 items discussed
                          </td>
                          <td>
                            All closed
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Record New Safety Meeting
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Meeting Date
                          </label>
                          <input type="date" defaultValue="2026-06-03" />
                        </div>
                        <div className="fi">
                          <label>
                            Meeting Type
                          </label>
                          <select>
                            <option>
                              Monthly Safety Committee
                            </option>
                            <option>
                              Pre-Arrival Meeting
                            </option>
                            <option>
                              Pre-Cargo Operations
                            </option>
                            <option>
                              Emergency Meeting
                            </option>
                            <option>
                              Toolbox Talk
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Chaired By
                          </label>
                          <select>
                            <option>
                              Master — Capt. Mehta
                            </option>
                            <option>
                              C/O Raghavan
                            </option>
                            <option>
                              C/E Rajendra
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Agenda / Items Discussed
                          </label>
                          <textarea rows="4" placeholder="1. Review of last meeting actions
            2. Safety observations
            3. Near miss review
            4. Upcoming operations safety briefing
            5. AOB"></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Action Items
                          </label>
                          <textarea placeholder="1. [Who] — [Action] — [Due Date]
            2. [Who] — [Action] — [Due Date]"></textarea>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-save"></i>
                          Save Minutes
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          Submit to Shore
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['ism'] ?? 0) === 3 ? ' active' : ''}`} id="ism-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Management Review Items from Shore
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
                            Due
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
                            May 20
                          </td>
                          <td>
                            DPA (L4)
                          </td>
                          <td>
                            Close NCR-2024-07 — evidence required
                          </td>
                          <td>
                            Jun 15
                          </td>
                          <td>
                            <span className="b yl">
                              Pending
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm" onClick={() => onOpenModal('modal-mr-respond')}>
                              Respond
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 10
                          </td>
                          <td>
                            Fleet Dir (L2)
                          </td>
                          <td>
                            Q2 safety objectives — target zero LTI
                          </td>
                          <td>
                            Ongoing
                          </td>
                          <td>
                            <span className="b gn">
                              Noted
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
                            Apr 30
                          </td>
                          <td>
                            Supt (L6)
                          </td>
                          <td>
                            Review and update bridge procedures for ECDIS
                          </td>
                          <td>
                            May 30
                          </td>
                          <td>
                            <span className="b gn">
                              Completed
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                  </div>
    </>
  );
};

export default IsmScreen;
