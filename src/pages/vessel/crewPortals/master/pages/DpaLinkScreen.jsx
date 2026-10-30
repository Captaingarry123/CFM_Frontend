import React from 'react';

const DpaLinkScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-shield" style={{ color: 'var(--rd)' }}></i>
                        DPA Safety Channel — Capt. Rao (L4)
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['dpa'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('dpa', 0)}>
                        Safety Messages
                      </button>
                      <button type="button" className={`tb${(activeTabs['dpa'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('dpa', 1)}>
                        Report Safety Concern
                      </button>
                      <button type="button" className={`tb${(activeTabs['dpa'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('dpa', 2)}>
                        ISM Follow-ups
                      </button>
                      <button type="button" className={`tb${(activeTabs['dpa'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('dpa', 3)}>
                        Emergency Contact
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['dpa'] ?? 0) === 0 ? ' active' : ''}`} id="dpa-0">
                      <div className="info-bar" style={{ background: '#FFEBEE', borderColor: '#E53935' }}>
                        <i className="fa-solid fa-shield" style={{ color: '#C62828' }}></i>
                        <strong>
                          DPA:
                        </strong>
                        Capt. S.K. Rao (L4) — Designated Person Ashore under ISM Code. Direct line for safety matters. Available 24/7 for emergencies.
                      </div>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Direction
                          </th>
                          <th>
                            Subject
                          </th>
                          <th>
                            Priority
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
                            <span className="b bl">
                              Received
                            </span>
                          </td>
                          <td>
                            Close NC-2024-07 — evidence required
                          </td>
                          <td>
                            <span className="b rd">
                              High
                            </span>
                          </td>
                          <td>
                            <span className="b yl">
                              Reply Due
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm">
                              Respond
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 20
                          </td>
                          <td>
                            <span className="b gn">
                              Sent
                            </span>
                          </td>
                          <td>
                            Near miss report — crane shackle drop
                          </td>
                          <td>
                            <span className="b yl">
                              Medium
                            </span>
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
                        Message DPA
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Subject
                          </label>
                          <input type="text" placeholder="Safety-related subject" />
                        </div>
                        <div className="fi">
                          <label>
                            Priority
                          </label>
                          <select>
                            <option>
                              Normal
                            </option>
                            <option>
                              High
                            </option>
                            <option>
                              Urgent — Emergency
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Message
                          </label>
                          <textarea rows="4" placeholder="Safety report / ISM matter..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-paper-plane"></i>
                        Send to DPA
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['dpa'] ?? 0) === 1 ? ' active' : ''}`} id="dpa-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Report Safety Concern to DPA
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Concern Category
                          </label>
                          <select>
                            <option>
                              Near Miss / Incident
                            </option>
                            <option>
                              Unsafe Condition
                            </option>
                            <option>
                              Equipment Failure — Safety Critical
                            </option>
                            <option>
                              Procedure Gap
                            </option>
                            <option>
                              Crew Competency Concern
                            </option>
                            <option>
                              Environmental Risk
                            </option>
                            <option>
                              Security Concern
                            </option>
                            <option>
                              Fatigue / Rest Hour Issue
                            </option>
                            <option>
                              Other Safety Concern
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Severity
                          </label>
                          <select>
                            <option>
                              Low
                            </option>
                            <option>
                              Medium
                            </option>
                            <option>
                              High
                            </option>
                            <option>
                              Critical
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Date
                          </label>
                          <input type="date" defaultValue="2026-06-03" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Description
                          </label>
                          <textarea rows="4" placeholder="Describe the safety concern in detail..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Immediate Action Taken
                          </label>
                          <textarea placeholder="What actions have been taken on board..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Shore Support Required?
                          </label>
                          <select>
                            <option>
                              No — Managed on board
                            </option>
                            <option>
                              Yes — Technical support
                            </option>
                            <option>
                              Yes — Survey/Inspection
                            </option>
                            <option>
                              Yes — Class attendance
                            </option>
                            <option>
                              Yes — Emergency response
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-d">
                        <i className="fa-solid fa-exclamation-triangle"></i>
                        Submit Safety Report to DPA
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['dpa'] ?? 0) === 2 ? ' active' : ''}`} id="dpa-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        ISM Audit Follow-ups
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Ref
                          </th>
                          <th>
                            Source
                          </th>
                          <th>
                            Finding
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
                            NC-2024-07
                          </td>
                          <td>
                            ISM Internal Audit
                          </td>
                          <td>
                            Fire fighting equipment log gaps
                          </td>
                          <td>
                            Jun 15
                          </td>
                          <td>
                            <span className="b yl">
                              Evidence Due
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm">
                              Submit Evidence
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Submit Audit Evidence
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            NCR Reference
                          </label>
                          <select>
                            <option>
                              NC-2024-07 — Fire fighting log gaps
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Action Type
                          </label>
                          <select>
                            <option>
                              Evidence of Closure
                            </option>
                            <option>
                              Status Update
                            </option>
                            <option>
                              Request Extension
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Evidence Description
                          </label>
                          <textarea placeholder="Describe the corrective actions taken and evidence..."></textarea>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Attachments
                          </label>
                          <input type="file" multiple />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-paper-plane"></i>
                        Submit to DPA
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['dpa'] ?? 0) === 3 ? ' active' : ''}`} id="dpa-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Emergency Contact — DPA
                      </h4>
                      <div className="card" style={{ margin: '0', border: '2px solid var(--rd)', padding: '16px' }}>
                        <h4 style={{ color: 'var(--rd)', marginBottom: '10px' }}>
                          <i className="fa-solid fa-phone-volume"></i>
                          24/7 Emergency Contact
                        </h4>
                        <table className="tbl"><tbody>
                          <tr>
                            <td style={{ fontWeight: '600' }}>
                              DPA Name
                            </td>
                            <td>
                              Capt. S.K. Rao
                            </td>
                          </tr>
                          <tr>
                            <td style={{ fontWeight: '600' }}>
                              Direct Phone
                            </td>
                            <td>
                              +91-22-XXXX-1234
                            </td>
                          </tr>
                          <tr>
                            <td style={{ fontWeight: '600' }}>
                              Mobile (24/7)
                            </td>
                            <td>
                              +91-98XXXXXXX
                            </td>
                          </tr>
                          <tr>
                            <td style={{ fontWeight: '600' }}>
                              Email
                            </td>
                            <td>
                              dpa@dexcentral.net
                            </td>
                          </tr>
                          <tr>
                            <td style={{ fontWeight: '600' }}>
                              Alternate DPA
                            </td>
                            <td>
                              Capt. Menon — +91-22-XXXX-5678
                            </td>
                          </tr>
                          <tr>
                            <td style={{ fontWeight: '600' }}>
                              MRCC
                            </td>
                            <td>
                              +91-22-2431-6558 (Mumbai MRCC)
                            </td>
                          </tr>
                        </tbody></table>
                        <div style={{ marginTop: '14px' }}>
                          <button type="button" className="tbtn tbtn-d">
                            <i className="fa-solid fa-phone"></i>
                            Emergency Call — Contact DPA Now
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
    </>
  );
};

export default DpaLinkScreen;
