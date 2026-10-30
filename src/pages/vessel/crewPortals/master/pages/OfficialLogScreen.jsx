import React from 'react';

const OfficialLogScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-book" style={{ color: 'var(--bl)' }}></i>
                        Official Log Book
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-p tbtn-sm">
                          <i className="fa-solid fa-plus"></i>
                          New Entry
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['olb'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('olb', 0)}>
                        Log Entries
                      </button>
                      <button type="button" className={`tb${(activeTabs['olb'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('olb', 1)}>
                        New Entry
                      </button>
                      <button type="button" className={`tb${(activeTabs['olb'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('olb', 2)}>
                        Births, Deaths & Discipline
                      </button>
                      <button type="button" className={`tb${(activeTabs['olb'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('olb', 3)}>
                        Stowaways & Castaways
                      </button>
                      <button type="button" className={`tb${(activeTabs['olb'] ?? 0) === 4 ? ' active' : ''}`} data-tabindex="4" onClick={() => onTab('olb', 4)}>
                        Monthly Summary
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['olb'] ?? 0) === 0 ? ' active' : ''}`} id="olb-0">
                      <h4 style={{ marginBottom: '10px' }}>
                        <i className="fa-solid fa-book" style={{ color: 'var(--bl)' }}></i>
                        Official Log Book — Part I (Deck)
                      </h4>
                      <div className="info-bar" style={{ background: '#E3F2FD', borderColor: '#1565C0' }}>
                        <i className="fa-solid fa-gavel" style={{ color: '#0D47A1' }}></i>
                        <strong>
                          Merchant Shipping Act / Flag State Requirements:
                        </strong>
                        The Official Log Book is a legal document. All entries must be signed by the Master and witnessed. Entries cannot be altered — corrections must be made by new entries referencing the original.
                      </div>
                      <div className="form-row" style={{ marginTop: '12px' }}>
                        <div className="fi">
                          <label>
                            Filter by Category
                          </label>
                          <select>
                            <option>
                              All Entries
                            </option>
                            <option>
                              Arrivals & Departures
                            </option>
                            <option>
                              Crew Changes
                            </option>
                            <option>
                              Births, Deaths & Illness
                            </option>
                            <option>
                              Discipline & Misconduct
                            </option>
                            <option>
                              Casualties & Incidents
                            </option>
                            <option>
                              Drills & Musters
                            </option>
                            <option>
                              Official Inspections
                            </option>
                            <option>
                              General Entries
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Date Range
                          </label>
                          <input type="date" defaultValue="2026-06-01" />
                        </div>
                        <div className="fi">
                          <label>
                            To
                          </label>
                          <input type="date" defaultValue="2026-06-06" />
                        </div>
                      </div>
                      <table className="tbl" style={{ marginTop: '12px' }}><tbody>
                        <tr>
                          <th>
                            Entry No.
                          </th>
                          <th>
                            Date/Time
                          </th>
                          <th>
                            Category
                          </th>
                          <th>
                            Entry
                          </th>
                          <th>
                            Signed By
                          </th>
                          <th>
                            Witnessed
                          </th>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: '600' }}>
                            OLB/2026/247
                          </td>
                          <td>
                            06 Jun 09:00
                          </td>
                          <td>
                            <span className="b bl">
                              Arrival
                            </span>
                          </td>
                          <td>
                            Arrived Singapore anchorage. Anchor down pos 01°18.2'N 103°47.5'E. Pilot disembarked 0845. Draft F: 12.2m A: 12.8m. All fast.
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            C/O
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: '600' }}>
                            OLB/2026/246
                          </td>
                          <td>
                            05 Jun 22:00
                          </td>
                          <td>
                            <span className="b gn">
                              Drill
                            </span>
                          </td>
                          <td>
                            Fire drill conducted as per SOLAS. All crew mustered. Fire party deployed to simulated fire in galley. Time to muster: 3 min 45 sec. Satisfactory.
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            C/O, C/E
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: '600' }}>
                            OLB/2026/245
                          </td>
                          <td>
                            04 Jun 06:15
                          </td>
                          <td>
                            <span className="b bl">
                              Departure
                            </span>
                          </td>
                          <td>
                            Departed Port Klang berth WW4. Pilot onboard 0545, lines let go 0600, pilot disembarked 0615. Draft F: 11.8m A: 12.5m. Bound Singapore.
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            C/O
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: '600' }}>
                            OLB/2026/244
                          </td>
                          <td>
                            03 Jun 14:00
                          </td>
                          <td>
                            <span className="b yl">
                              Crew
                            </span>
                          </td>
                          <td>
                            2/E M. Hassan signed on articles. CDC No. IND/CDC/2024/45678. Replacing 2/E J. Park (contract completed). Familiarization started.
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            C/O
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: '600' }}>
                            OLB/2026/243
                          </td>
                          <td>
                            03 Jun 14:00
                          </td>
                          <td>
                            <span className="b yl">
                              Crew
                            </span>
                          </td>
                          <td>
                            2/E J. Park signed off articles. Contract completed. Repatriation arranged via KUL-ICN. Service: satisfactory.
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            C/O
                          </td>
                        </tr>
                        <tr>
                          <td style={{ fontWeight: '600' }}>
                            OLB/2026/242
                          </td>
                          <td>
                            01 Jun 12:00
                          </td>
                          <td>
                            <span className="b">
                              General
                            </span>
                          </td>
                          <td>
                            Clocks advanced 1 hour to UTC+8. Ship's time now Singapore Time. Crew notified.
                          </td>
                          <td>
                            Master
                          </td>
                          <td>
                            C/O
                          </td>
                        </tr>
                      </tbody></table>
                      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-print"></i>
                          Print Log
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-file-pdf"></i>
                          Export for Flag State
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['olb'] ?? 0) === 1 ? ' active' : ''}`} id="olb-1">
                      <h4 style={{ marginBottom: '10px' }}>
                        Create New Official Log Entry
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Entry Number
                          </label>
                          <input type="text" value="OLB/2026/248" readOnly style={{ background: '#f5f5f5' }} />
                        </div>
                        <div className="fi">
                          <label>
                            Date
                            <span className="req">
                              *
                            </span>
                          </label>
                          <input type="date" defaultValue="2026-06-06" />
                        </div>
                        <div className="fi">
                          <label>
                            Time
                            <span className="req">
                              *
                            </span>
                          </label>
                          <input type="time" defaultValue="12:00" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Category
                            <span className="req">
                              *
                            </span>
                          </label>
                          <select>
                            <option>
                              Select category...
                            </option>
                            <option>
                              Arrival at Port / Anchorage
                            </option>
                            <option>
                              Departure from Port / Anchorage
                            </option>
                            <option>
                              Crew Sign On Articles
                            </option>
                            <option>
                              Crew Sign Off Articles
                            </option>
                            <option>
                              Birth on Board
                            </option>
                            <option>
                              Death on Board
                            </option>
                            <option>
                              Illness / Injury
                            </option>
                            <option>
                              Discipline / Misconduct
                            </option>
                            <option>
                              Casualty / Incident
                            </option>
                            <option>
                              Drill / Muster Conducted
                            </option>
                            <option>
                              Official Inspection (PSC/Flag/Class)
                            </option>
                            <option>
                              Stowaway Found
                            </option>
                            <option>
                              Castaway / Rescue at Sea
                            </option>
                            <option>
                              Change of Master
                            </option>
                            <option>
                              Time Zone Change
                            </option>
                            <option>
                              Protest — Weather / Cargo
                            </option>
                            <option>
                              General Entry
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Position (if applicable)
                          </label>
                          <input type="text" placeholder="e.g., 01°18.2'N 103°47.5'E" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Entry Text
                            <span className="req">
                              *
                            </span>
                          </label>
                          <textarea rows="5" placeholder="Provide full details of the event. Include names, times, positions, draft readings, and all relevant particulars. This is a legal document — be precise and factual."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Draft Forward (m)
                          </label>
                          <input type="number" step="0.1" placeholder="e.g., 12.2" />
                        </div>
                        <div className="fi">
                          <label>
                            Draft Aft (m)
                          </label>
                          <input type="number" step="0.1" placeholder="e.g., 12.8" />
                        </div>
                        <div className="fi">
                          <label>
                            Weather
                          </label>
                          <select>
                            <option>
                              Fair
                            </option>
                            <option>
                              Overcast
                            </option>
                            <option>
                              Rain
                            </option>
                            <option>
                              Rough Seas
                            </option>
                            <option>
                              Fog
                            </option>
                            <option>
                              Storm
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Witnessed By
                            <span className="req">
                              *
                            </span>
                          </label>
                          <select>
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
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Attachments
                          </label>
                          <input type="file" style={{ fontSize: '12px' }} />
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-save"></i>
                          Sign & Record Entry
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-save"></i>
                          Save Draft
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['olb'] ?? 0) === 2 ? ' active' : ''}`} id="olb-2">
                      <h4 style={{ marginBottom: '10px' }}>
                        Special Entries — Births, Deaths & Disciplinary
                      </h4>
                      <div className="info-bar" style={{ background: '#FFF3E0', borderColor: '#EF6C00' }}>
                        <i className="fa-solid fa-exclamation-triangle" style={{ color: '#E65100' }}></i>
                        <strong>
                          Legal Requirement:
                        </strong>
                        These entries have specific statutory requirements. Deaths must be reported to Flag State immediately. Disciplinary entries must include the crew member's right to reply. All must be witnessed by an officer.
                      </div>
                      <h4 style={{ marginTop: '14px' }}>
                        Deaths & Serious Illness
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Person
                          </th>
                          <th>
                            Details
                          </th>
                          <th>
                            Reported To
                          </th>
                          <th>
                            Entry Ref
                          </th>
                        </tr>
                        <tr>
                          <td colSpan="6" style={{ textAlign: 'center', color: 'var(--text2)', padding: '20px' }}>
                            No entries in current voyage period.
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Disciplinary Entries
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Crew Member
                          </th>
                          <th>
                            Offence
                          </th>
                          <th>
                            Master's Record
                          </th>
                          <th>
                            Crew Reply
                          </th>
                          <th>
                            Action
                          </th>
                          <th>
                            Entry Ref
                          </th>
                        </tr>
                        <tr>
                          <td colSpan="7" style={{ textAlign: 'center', color: 'var(--text2)', padding: '20px' }}>
                            No disciplinary entries in current voyage period.
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Record Special Entry
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Type
                            <span className="req">
                              *
                            </span>
                          </label>
                          <select>
                            <option>
                              Select...
                            </option>
                            <option>
                              Birth on Board
                            </option>
                            <option>
                              Death on Board
                            </option>
                            <option>
                              Serious Illness
                            </option>
                            <option>
                              Misconduct — Absence without Leave
                            </option>
                            <option>
                              Misconduct — Insubordination
                            </option>
                            <option>
                              Misconduct — Intoxication
                            </option>
                            <option>
                              Misconduct — Damage to Property
                            </option>
                            <option>
                              Misconduct — Other
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Crew Member
                            <span className="req">
                              *
                            </span>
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
                        <div className="fi">
                          <label>
                            Date/Time
                          </label>
                          <input type="datetime-local" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Master's Statement
                            <span className="req">
                              *
                            </span>
                          </label>
                          <textarea rows="3" placeholder="Detailed factual account of the event..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Crew Member's Reply (right to respond)
                          </label>
                          <textarea rows="3" placeholder="Crew member's statement in response. They have the right to add their own account."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Witnessed By
                          </label>
                          <select>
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
                            Action Taken
                          </label>
                          <select>
                            <option>
                              Verbal Warning
                            </option>
                            <option>
                              Written Warning
                            </option>
                            <option>
                              Logged in OLB
                            </option>
                            <option>
                              Referred to Company
                            </option>
                            <option>
                              Wages Deduction
                            </option>
                            <option>
                              Repatriation
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Record Special Entry
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['olb'] ?? 0) === 3 ? ' active' : ''}`} id="olb-3">
                      <h4 style={{ marginBottom: '10px' }}>
                        Stowaways & Castaways / Rescued Persons
                      </h4>
                      <div className="info-bar" style={{ background: '#E3F2FD', borderColor: '#1565C0' }}>
                        <i className="fa-solid fa-gavel" style={{ color: '#0D47A1' }}></i>
                        <strong>
                          IMO FAL Convention / SOLAS:
                        </strong>
                        All stowaways found and persons rescued at sea must be recorded in the Official Log Book. Immediate notification required to Flag State, P&I Club, and next port authorities.
                      </div>
                      <h4 style={{ marginTop: '14px' }}>
                        Stowaway Records
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date Found
                          </th>
                          <th>
                            Name
                          </th>
                          <th>
                            Nationality
                          </th>
                          <th>
                            Location Found
                          </th>
                          <th>
                            Disembarked
                          </th>
                          <th>
                            Authorities Notified
                          </th>
                          <th>
                            Entry Ref
                          </th>
                        </tr>
                        <tr>
                          <td colSpan="7" style={{ textAlign: 'center', color: 'var(--text2)', padding: '20px' }}>
                            No stowaway incidents recorded.
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Persons Rescued at Sea
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Position
                          </th>
                          <th>
                            Persons
                          </th>
                          <th>
                            Circumstances
                          </th>
                          <th>
                            Condition
                          </th>
                          <th>
                            Handed Over To
                          </th>
                          <th>
                            Entry Ref
                          </th>
                        </tr>
                        <tr>
                          <td colSpan="7" style={{ textAlign: 'center', color: 'var(--text2)', padding: '20px' }}>
                            No rescue at sea incidents recorded.
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['olb'] ?? 0) === 4 ? ' active' : ''}`} id="olb-4">
                      <h4 style={{ marginBottom: '10px' }}>
                        Monthly Entry Summary — June 2026
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Month
                          </label>
                          <select defaultValue={"June 2026"}>
                            <option>
                              June 2026
                            </option>
                            <option>
                              May 2026
                            </option>
                            <option>
                              April 2026
                            </option>
                            <option>
                              March 2026
                            </option>
                          </select>
                        </div>
                      </div>
                      <table className="tbl" style={{ marginTop: '12px' }}><tbody>
                        <tr>
                          <th>
                            Category
                          </th>
                          <th>
                            Count
                          </th>
                          <th>
                            Last Entry
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Arrivals / Departures
                          </td>
                          <td>
                            4
                          </td>
                          <td>
                            06 Jun — Arrival Singapore
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Crew Changes
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            03 Jun — 2/E sign on/off
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Drills & Musters
                          </td>
                          <td>
                            3
                          </td>
                          <td>
                            05 Jun — Fire drill
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Time Zone Changes
                          </td>
                          <td>
                            1
                          </td>
                          <td>
                            01 Jun — UTC+8
                          </td>
                        </tr>
                        <tr>
                          <td>
                            General Entries
                          </td>
                          <td>
                            2
                          </td>
                          <td>
                            Various
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Disciplinary
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            —
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Deaths / Births
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            —
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Stowaways / Castaways
                          </td>
                          <td>
                            0
                          </td>
                          <td>
                            —
                          </td>
                        </tr>
                        <tr style={{ fontWeight: '600', background: '#E3F2FD' }}>
                          <td>
                            Total Entries
                          </td>
                          <td>
                            12
                          </td>
                          <td></td>
                        </tr>
                      </tbody></table>
                      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-paper-plane"></i>
                          Submit Monthly Log to Shore
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-print"></i>
                          Print Monthly Summary
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-file-pdf"></i>
                          Export Full Log (PDF)
                        </button>
                      </div>
                    </div>
                  </div>
    </>
  );
};

export default OfficialLogScreen;
