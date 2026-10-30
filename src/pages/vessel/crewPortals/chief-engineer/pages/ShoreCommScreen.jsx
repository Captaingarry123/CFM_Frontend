import React from 'react';

const ShoreCommScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-satellite-dish" style={{ color: 'var(--info)' }}></i>
                        Shore Comm Hub
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['sc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('sc', 0)}>
                        Inbox
                      </button>
                      <button type="button" className={`tb${(activeTabs['sc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('sc', 1)}>
                        Compose
                      </button>
                      <button type="button" className={`tb${(activeTabs['sc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('sc', 2)}>
                        Sent Messages
                      </button>
                      <button type="button" className={`tb${(activeTabs['sc'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('sc', 3)}>
                        Shore Contacts
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['sc'] ?? 0) === 0 ? ' active' : ''}`} id="sc-0">
                      <div className="section-title">
                        <i className="fa-solid fa-inbox"></i>
                        Shore Communication — Inbox
                      </div>
                      <table className="tbl">
                        <thead>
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
                              Priority
                            </th>
                            <th>
                              Status
                            </th>
                            <th>
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr style={{ background: '#E8F5E9', fontWeight: '600' }}>
                            <td>
                              06 Jun 10:30
                            </td>
                            <td>
                              Supt. David Chen
                            </td>
                            <td>
                              RE: ME T/C Vibration — Shore Analysis
                            </td>
                            <td>
                              <span className="sts sts-r">
                                High
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Unread
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Open
                              </button>
                            </td>
                          </tr>
                          <tr style={{ fontWeight: '600' }}>
                            <td>
                              06 Jun 09:00
                            </td>
                            <td>
                              Purchasing — Singapore
                            </td>
                            <td>
                              PO-2026-0198 Confirmation — FO Sep Parts
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Normal
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-y">
                                Unread
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Open
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun 16:45
                            </td>
                            <td>
                              Technical Dept
                            </td>
                            <td>
                              Monthly PMS Compliance Report — May 2026
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Normal
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Read
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Open
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun 14:00
                            </td>
                            <td>
                              Class — DNV Maritime
                            </td>
                            <td>
                              RE: Intermediate Survey Schedule Confirmation
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Normal
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Read
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Open
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              04 Jun 11:20
                            </td>
                            <td>
                              DPA — Capt. Maria Santos
                            </td>
                            <td>
                              Monthly Safety Compliance Acknowledgement
                            </td>
                            <td>
                              <span className="sts sts-b">
                                Normal
                              </span>
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Read
                              </span>
                            </td>
                            <td>
                              <button type="button" className="tbtn tbtn-s tbtn-sm">
                                Open
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['sc'] ?? 0) === 1 ? ' active' : ''}`} id="sc-1">
                      <div className="section-title">
                        <i className="fa-solid fa-pen-to-square"></i>
                        Compose Message
                      </div>
                      <div className="fg-row">
                        <div className="fg">
                          <label>
                            To
                            <span className="req">
                              *
                            </span>
                          </label>
                          <select>
                            <option value="">
                              Select recipient...
                            </option>
                            <option>
                              Supt. David Chen — Technical Superintendent
                            </option>
                            <option>
                              Technical Department
                            </option>
                            <option>
                              Purchasing Department
                            </option>
                            <option>
                              DPA — Capt. Maria Santos
                            </option>
                            <option>
                              Crewing Department
                            </option>
                            <option>
                              Class — DNV Maritime
                            </option>
                            <option>
                              Fleet Director
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            CC
                          </label>
                          <select>
                            <option value="">
                              None
                            </option>
                            <option>
                              Master
                            </option>
                            <option>
                              Technical Dept
                            </option>
                            <option>
                              DPA
                            </option>
                            <option>
                              Master, Technical Dept
                            </option>
                            <option>
                              Master, DPA
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Subject
                          <span className="req">
                            *
                          </span>
                        </label>
                        <input type="text" placeholder="Message subject" />
                      </div>
                      <div className="fg-row">
                        <div className="fg">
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
                              Urgent
                            </option>
                          </select>
                        </div>
                        <div className="fg">
                          <label>
                            Category
                          </label>
                          <select>
                            <option>
                              General
                            </option>
                            <option>
                              Technical
                            </option>
                            <option>
                              Procurement
                            </option>
                            <option>
                              Safety / ISM
                            </option>
                            <option>
                              Defect Report
                            </option>
                            <option>
                              Emergency
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="fg">
                        <label>
                          Message
                          <span className="req">
                            *
                          </span>
                        </label>
                        <textarea rows="8" placeholder="Type your message..."></textarea>
                      </div>
                      <div className="fg">
                        <label>
                          Attachments
                        </label>
                        <input type="file" multiple />
                      </div>
                      <div className="fg-check">
                        <input type="checkbox" id="sc-link-wo" />
                        <label htmlFor="sc-link-wo">
                          Link to Work Order or Defect
                        </label>
                      </div>
                      <div className="fg">
                        <label>
                          Reference ID
                        </label>
                        <input type="text" placeholder="CDX/JOB/ or CDX/DEF/" />
                      </div>
                      <div className="compose-actions">
                        <button type="button" className="tbtn tbtn-p">
                          <i className="fa-solid fa-paper-plane"></i>
                          Send Message
                        </button>
                        <button type="button" className="tbtn tbtn-s">
                          <i className="fa-solid fa-floppy-disk"></i>
                          Save Draft
                        </button>
                      </div>
                    </div>
                    <div className={`tp${(activeTabs['sc'] ?? 0) === 2 ? ' active' : ''}`} id="sc-2">
                      <div className="section-title">
                        <i className="fa-solid fa-paper-plane"></i>
                        Sent Messages
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Date
                            </th>
                            <th>
                              To
                            </th>
                            <th>
                              Subject
                            </th>
                            <th>
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              06 Jun 08:30
                            </td>
                            <td>
                              Supt. David Chen
                            </td>
                            <td>
                              ME T/C Vibration Update — Readings & Action Plan
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Delivered
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun 19:00
                            </td>
                            <td>
                              Purchasing
                            </td>
                            <td>
                              REQ-2026-0234 — FO Sep #2 Gasket Kit (URGENT)
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Delivered
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              05 Jun 15:00
                            </td>
                            <td>
                              DPA — Capt. Santos
                            </td>
                            <td>
                              Defect Report — FO Sep #2 Bowl Gasket Leak
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Delivered
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              04 Jun 10:00
                            </td>
                            <td>
                              Technical Dept
                            </td>
                            <td>
                              Monthly Fuel Consumption Report — May 2026
                            </td>
                            <td>
                              <span className="sts sts-g">
                                Delivered
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className={`tp${(activeTabs['sc'] ?? 0) === 3 ? ' active' : ''}`} id="sc-3">
                      <div className="section-title">
                        <i className="fa-solid fa-address-book"></i>
                        Shore Contacts
                      </div>
                      <table className="tbl">
                        <thead>
                          <tr>
                            <th>
                              Name
                            </th>
                            <th>
                              Role
                            </th>
                            <th>
                              Department
                            </th>
                            <th>
                              Email
                            </th>
                            <th>
                              Phone
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              David Chen
                            </td>
                            <td>
                              Technical Superintendent
                            </td>
                            <td>
                              Technical
                            </td>
                            <td>
                              d.chen@DexCentral-mgmt.com
                            </td>
                            <td>
                              +65 9123 4567
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Capt. Maria Santos
                            </td>
                            <td>
                              DPA / CSO
                            </td>
                            <td>
                              HSEQ
                            </td>
                            <td>
                              m.santos@DexCentral-mgmt.com
                            </td>
                            <td>
                              +65 9234 5678
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Alex Popov
                            </td>
                            <td>
                              Fleet Director
                            </td>
                            <td>
                              Management
                            </td>
                            <td>
                              a.popov@DexCentral-mgmt.com
                            </td>
                            <td>
                              +65 9345 6789
                            </td>
                          </tr>
                          <tr>
                            <td>
                              Sarah Kim
                            </td>
                            <td>
                              Purchasing Manager
                            </td>
                            <td>
                              Purchasing
                            </td>
                            <td>
                              s.kim@DexCentral-mgmt.com
                            </td>
                            <td>
                              +65 9456 7890
                            </td>
                          </tr>
                          <tr>
                            <td>
                              DNV Class Surveyor
                            </td>
                            <td>
                              Class Representative
                            </td>
                            <td>
                              DNV Maritime
                            </td>
                            <td>
                              singapore.survey@dnv.com
                            </td>
                            <td>
                              +65 6508 3000
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
    </>
  );
};

export default ShoreCommScreen;
