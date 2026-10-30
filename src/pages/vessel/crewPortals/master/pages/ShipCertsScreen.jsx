import React from 'react';

const ShipCertsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-certificate" style={{ color: 'var(--gn)' }}></i>
                        Ship Certificates & Statutory Documents
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-s tbtn-sm">
                          <i className="fa-solid fa-file-export"></i>
                          Export List
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['sc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('sc', 0)}>
                        Certificate Register
                      </button>
                      <button type="button" className={`tb${(activeTabs['sc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('sc', 1)}>
                        Expiring Soon
                      </button>
                      <button type="button" className={`tb${(activeTabs['sc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('sc', 2)}>
                        Survey Schedule
                      </button>
                      <button type="button" className={`tb${(activeTabs['sc'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('sc', 3)}>
                        Upload Document
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['sc'] ?? 0) === 0 ? ' active' : ''}`} id="sc-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Ship Certificate Register — MV DexCentral Pioneer
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Certificate
                          </th>
                          <th>
                            Issuing Authority
                          </th>
                          <th>
                            Number
                          </th>
                          <th>
                            Issued
                          </th>
                          <th>
                            Expiry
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
                            Safety Management Certificate (SMC)
                          </td>
                          <td>
                            DNV GL
                          </td>
                          <td>
                            SMC-2024-1234
                          </td>
                          <td>
                            Mar 2024
                          </td>
                          <td>
                            Mar 2027
                          </td>
                          <td>
                            <span className="b gn">
                              Valid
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
                            Safety Equipment Certificate
                          </td>
                          <td>
                            Marshall Islands
                          </td>
                          <td>
                            SE-2023-567
                          </td>
                          <td>
                            Jun 2023
                          </td>
                          <td>
                            Jun 2028
                          </td>
                          <td>
                            <span className="b gn">
                              Valid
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
                            Safety Radio Certificate
                          </td>
                          <td>
                            Marshall Islands
                          </td>
                          <td>
                            SR-2023-890
                          </td>
                          <td>
                            Jun 2023
                          </td>
                          <td>
                            Jun 2028
                          </td>
                          <td>
                            <span className="b gn">
                              Valid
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
                            Safety Construction Certificate
                          </td>
                          <td>
                            Marshall Islands
                          </td>
                          <td>
                            SC-2023-432
                          </td>
                          <td>
                            Jun 2023
                          </td>
                          <td>
                            Jun 2028
                          </td>
                          <td>
                            <span className="b gn">
                              Valid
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
                            IOPP Certificate
                          </td>
                          <td>
                            DNV GL
                          </td>
                          <td>
                            IOPP-2024-765
                          </td>
                          <td>
                            May 2024
                          </td>
                          <td>
                            May 2029
                          </td>
                          <td>
                            <span className="b gn">
                              Valid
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
                            ISPP Certificate
                          </td>
                          <td>
                            Marshall Islands
                          </td>
                          <td>
                            ISPP-2024-321
                          </td>
                          <td>
                            May 2024
                          </td>
                          <td>
                            May 2029
                          </td>
                          <td>
                            <span className="b gn">
                              Valid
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
                            Class Certificate
                          </td>
                          <td>
                            DNV GL
                          </td>
                          <td>
                            CL-2023-888
                          </td>
                          <td>
                            Jun 2023
                          </td>
                          <td>
                            Jun 2028
                          </td>
                          <td>
                            <span className="b gn">
                              Valid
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
                            MLC Certificate (DMLC Part I & II)
                          </td>
                          <td>
                            Marshall Islands
                          </td>
                          <td>
                            MLC-2024-456
                          </td>
                          <td>
                            Jan 2024
                          </td>
                          <td>
                            Jan 2029
                          </td>
                          <td>
                            <span className="b gn">
                              Valid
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
                            ISSC Certificate (ISPS)
                          </td>
                          <td>
                            Marshall Islands
                          </td>
                          <td>
                            ISSC-2024-789
                          </td>
                          <td>
                            Feb 2024
                          </td>
                          <td>
                            Feb 2029
                          </td>
                          <td>
                            <span className="b gn">
                              Valid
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
                            BWM Certificate
                          </td>
                          <td>
                            DNV GL
                          </td>
                          <td>
                            BWM-2024-111
                          </td>
                          <td>
                            Apr 2024
                          </td>
                          <td>
                            Apr 2029
                          </td>
                          <td>
                            <span className="b gn">
                              Valid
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
                        Quick Certificate Action
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Certificate
                          </label>
                          <select>
                            <option>
                              Select certificate...
                            </option>
                            <option>
                              SMC — Safety Management Certificate
                            </option>
                            <option>
                              Safety Equipment Certificate
                            </option>
                            <option>
                              Class Certificate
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
                              Request Renewal
                            </option>
                            <option>
                              Print Copy
                            </option>
                            <option>
                              Flag to Shore Office
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-s">
                        <i className="fa-solid fa-eye"></i>
                        Proceed
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['sc'] ?? 0) === 1 ? ' active' : ''}`} id="sc-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Certificates Expiring Within 6 Months
                      </h4>
                      <div className="info-bar" style={{ background: '#E8F5E9', borderColor: '#4CAF50' }}>
                        <i className="fa-solid fa-check-circle" style={{ color: '#2E7D32' }}></i>
                        No ship certificates expiring within 6 months. All statutory documents are current.
                      </div>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Certificate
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
                          <th>
                            Status
                          </th>
                        </tr>
                        <tr>
                          <td colSpan="5" style={{ textAlign: 'center', color: 'var(--text2)' }}>
                            No certificates expiring within 6 months.
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '14px' }}>
                        Crew Certificate Alerts
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Crew
                          </th>
                          <th>
                            Certificate
                          </th>
                          <th>
                            Expiry
                          </th>
                          <th>
                            Days Left
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                        <tr>
                          <td>
                            2/O K. Tanaka
                          </td>
                          <td>
                            GMDSS GOC
                          </td>
                          <td>
                            Jun 15, 2026
                          </td>
                          <td>
                            12
                          </td>
                          <td>
                            <span className="b rd">
                              Critical — Renewal Pending
                            </span>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['sc'] ?? 0) === 2 ? ' active' : ''}`} id="sc-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Survey Schedule
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Survey
                          </th>
                          <th>
                            Type
                          </th>
                          <th>
                            Authority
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
                            Annual Safety Equipment
                          </td>
                          <td>
                            Annual
                          </td>
                          <td>
                            DNV GL
                          </td>
                          <td>
                            Jun 2026
                          </td>
                          <td>
                            <span className="b yl">
                              Due This Month
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm">
                              Schedule
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Bottom Survey
                          </td>
                          <td>
                            Intermediate
                          </td>
                          <td>
                            DNV GL
                          </td>
                          <td>
                            Dec 2026
                          </td>
                          <td>
                            <span className="b bl">
                              Planned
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
                            Dry Dock
                          </td>
                          <td>
                            Special
                          </td>
                          <td>
                            DNV GL
                          </td>
                          <td>
                            Jun 2028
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
                        Request Survey
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Survey Type
                          </label>
                          <select>
                            <option>
                              Annual — Safety Equipment
                            </option>
                            <option>
                              Annual — Safety Construction
                            </option>
                            <option>
                              Intermediate — Bottom Survey
                            </option>
                            <option>
                              Special Survey
                            </option>
                            <option>
                              Class Condition of Class
                            </option>
                            <option>
                              Flag State Audit
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Preferred Port
                          </label>
                          <input type="text" placeholder="e.g., Fujairah" />
                        </div>
                        <div className="fi">
                          <label>
                            Preferred Date
                          </label>
                          <input type="date" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Remarks
                          </label>
                          <textarea placeholder="Any specific items to be covered during survey..."></textarea>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-paper-plane"></i>
                        Request to Shore Office
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['sc'] ?? 0) === 3 ? ' active' : ''}`} id="sc-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Upload / Update Document
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Document Type
                          </label>
                          <select>
                            <option>
                              Ship Certificate
                            </option>
                            <option>
                              Class Survey Report
                            </option>
                            <option>
                              Flag State Endorsement
                            </option>
                            <option>
                              Insurance Document
                            </option>
                            <option>
                              P&I Certificate
                            </option>
                            <option>
                              Cargo Worthiness
                            </option>
                            <option>
                              Other
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Document Name
                          </label>
                          <input type="text" placeholder="e.g., Safety Equipment Certificate" />
                        </div>
                        <div className="fi">
                          <label>
                            Reference Number
                          </label>
                          <input type="text" placeholder="Certificate/Document number" />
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
                          <input type="text" placeholder="e.g., DNV GL, Marshall Islands" />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            File Upload
                          </label>
                          <input type="file" accept=".pdf,.jpg,.png" />
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-upload"></i>
                        Upload Document
                      </button>
                    </div>
                  </div>
    </>
  );
};

export default ShipCertsScreen;
