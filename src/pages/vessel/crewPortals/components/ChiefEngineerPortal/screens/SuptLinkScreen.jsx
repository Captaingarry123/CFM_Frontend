import React from 'react';

const SuptLinkScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-headset" style={{ color: 'var(--brand)' }}></i>
                        Superintendent Link
                      </h3>
                      <div className="ca">
                        <span className="sts sts-y">
                          3 Pending
                        </span>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['sl'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('sl', 0)}>
                        Live Chat
                      </button>
                      <button type="button" className={`tb${(activeTabs['sl'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('sl', 1)}>
                        Pending Approvals
                      </button>
                      <button type="button" className={`tb${(activeTabs['sl'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('sl', 2)}>
                        Technical Advisories
                      </button>
                      <button type="button" className={`tb${(activeTabs['sl'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('sl', 3)}>
                        Meeting Schedule
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['sl'] ?? 0) === 0 ? ' active' : ''}`} id="sl-0">
                      <div className="chat-panel chat-panel--supt">
                        <div className="chat-header">
                          <div className="chat-header-ava" aria-hidden="">
                            DC
                          </div>
                          <div className="chat-header-info">
                            <div className="chat-header-name">
                              Supt. David Chen
                            </div>
                            <div className="chat-header-sub">
                              Technical Superintendent ·
                              <span className="chat-online">
                                <i className="fa-solid fa-circle"></i>
                                Online
                              </span>
                            </div>
                          </div>
                          <div className="chat-header-actions">
                            <button type="button" className="chat-header-btn" type="button" title="Voice call">
                              <i className="fa-solid fa-phone"></i>
                            </button>
                            <button type="button" className="chat-header-btn" type="button" title="Video call">
                              <i className="fa-solid fa-video"></i>
                            </button>
                            <button type="button" className="chat-header-btn" type="button" title="View profile">
                              <i className="fa-solid fa-user"></i>
                            </button>
                          </div>
                        </div>
                        <div className="chat-thread">
                          <div className="chat-msg chat-msg--in">
                            <div className="chat-meta">
                              <span className="chat-role">
                                Supt. David Chen
                              </span>
                              · 05 Jun, 16:00
                            </div>
                            <div className="chat-bubble">
                              Acknowledged FO Sep #2 defect. Gasket kit PO approved — delivering Fujairah. Run on Sep #1 until then. If #1 trips, use DO settling as backup.
                            </div>
                          </div>
                          <div className="chat-msg chat-msg--out">
                            <div className="chat-meta">
                              Today, 08:30 ·
                              <span className="chat-role">
                                C/E Rajesh Kumar
                              </span>
                            </div>
                            <div className="chat-bubble">
                              Good morning David. Sending latest T/C vibration readings. Trend is increasing — now 4.2 mm/s (advisory at 3.5, alarm at 5.0). Projecting alarm breach ~22 Jun. Plan to inspect at Fujairah 12-14 Jun. Bearing kit REQ already submitted. Please expedite.
                            </div>
                          </div>
                          <div className="chat-msg chat-msg--in">
                            <div className="chat-meta">
                              <span className="chat-role">
                                Supt. David Chen
                              </span>
                              · Today, 10:30
                            </div>
                            <div className="chat-bubble">
                              Rajesh, I've reviewed the T/C vibration data you sent. Our condition monitoring team agrees this needs attention at Fujairah. We'll arrange the bearing kit delivery. MAN's representative in Fujairah can provide technical support if needed. Please confirm if you want their attendance.
                            </div>
                          </div>
                        </div>
                        <div className="chat-compose">
                          <button type="button" className="chat-compose-extra" type="button" title="Attach file">
                            <i className="fa-solid fa-paperclip"></i>
                          </button>
                          <input type="text" placeholder="Type message to Superintendent..." />
                          <button type="button" className="tbtn tbtn-p chat-send-btn" type="button" title="Send message">
                            <i className="fa-solid fa-paper-plane"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['sl'] ?? 0) === 1 ? ' active' : ''}`} id="sl-1">
                      <div className="section-title">
                        <i className="fa-solid fa-clock-rotate-left"></i>
                        Pending Shore Approvals
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Item
                            </th>
                            <th>
                              Type
                            </th>
                            <th>
                              Submitted
                            </th>
                            <th>
                              Value
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Approver
                            </th>
                            <th>
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ background: '#FFF8E1' }}>
                            <td>
                              REQ-2026-0231 — ME T/C Bearing Kit
                            </td>
                            <td>
                              Requisition
                            </td>
                            <td>
                              02 Jun
                            </td>
                            <td>
                              $12,800
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Pending Supt. Approval
                              </span>
                            </td>
                            <td>
                              David Chen
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Follow Up
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              CDX/DMO/2026-0003 — ME Fuel Injector OVH
                            </td>
                            <td>
                              DMO Approval
                            </td>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              €8,500
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Pending Technical Review
                              </span>
                            </td>
                            <td>
                              Technical Dept
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                View
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Deviation — 6-monthly ME LO filter (defer 30d)
                            </td>
                            <td>
                              Deviation
                            </td>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              N/A
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Pending Approval
                              </span>
                            </td>
                            <td>
                              David Chen
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Follow Up
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['sl'] ?? 0) === 2 ? ' active' : ''}`} id="sl-2">
                      <div className="section-title">
                        <i className="fa-solid fa-file-circle-info"></i>
                        Technical Advisories from Shore
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              Ref
                            </th>
                            <th>
                              Subject
                            </th>
                            <th>
                              From
                            </th>
                            <th>
                              Action Required
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              05 Jun
                            </td>
                            <td>
                              TA-2026-028
                            </td>
                            <td>
                              MAN SB-2026-014: ME Fuel Pump Cam Follower Inspection
                            </td>
                            <td>
                              Technical Dept
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Review & Confirm by 15 Jun
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              01 Jun
                            </td>
                            <td>
                              TA-2026-027
                            </td>
                            <td>
                              Revised CII Target — H2 2026 Guidance
                            </td>
                            <td>
                              Fleet Director
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Acknowledged
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              25 May
                            </td>
                            <td>
                              TA-2026-026
                            </td>
                            <td>
                              DNV: New BWM sampling requirements effective Jul 2026
                            </td>
                            <td>
                              DPA
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Acknowledged
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['sl'] ?? 0) === 3 ? ' active' : ''}`} id="sl-3">
                      <div className="section-title">
                        <i className="fa-solid fa-calendar"></i>
                        Shore-Vessel Meetings
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              Time
                            </th>
                            <th>
                              Meeting
                            </th>
                            <th>
                              Attendees
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ background: '#E8F5E9' }}>
                            <td>
                              10 Jun
                            </td>
                            <td>
                              10:00 UTC
                            </td>
                            <td>
                              Pre-Fujairah Port Call Planning
                            </td>
                            <td>
                              C/E, Supt. Chen, Purchasing
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Scheduled
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              15 Jun
                            </td>
                            <td>
                              09:00 UTC
                            </td>
                            <td>
                              Monthly Technical Review
                            </td>
                            <td>
                              C/E, Master, Supt. Chen, Technical Dept
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Scheduled
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              01 Jul
                            </td>
                            <td>
                              10:00 UTC
                            </td>
                            <td>
                              Q3 DD Planning Kick-off
                            </td>
                            <td>
                              C/E, Master, Supt., Fleet Dir., DD Team
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Tentative
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
    </>
  );
};

export default SuptLinkScreen;
