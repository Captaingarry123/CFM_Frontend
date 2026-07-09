import React from 'react';

const SuptLinkScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-link" style={{ color: 'var(--tl)' }}></i>
                  Superintendent Link
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['sl'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Pending Items
                </button>
                <button type="button" className={`tb${(activeTabs['sl'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Supt. Instructions
                </button>
                <button type="button" className={`tb${(activeTabs['sl'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Visit Log
                </button>
              </div>
              <div className={`tp${(activeTabs['sl'] ?? 0) === 0 ? ' active' : ''}`} id="sl-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Item
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Submitted
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Supt. Response
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Cyl #3 high exhaust temp investigation
                      </td>
                      <td>
                        Technical Query
                      </td>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Responded
                        </span>
                      </td>
                      <td>
                        Advise check injector timing & compression. Report back.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        REQ-2847 ME spares approval
                      </td>
                      <td>
                        Procurement
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        <span className="status status-pending">
                          Pending
                        </span>
                      </td>
                      <td>
                        —
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Monthly report — May 2026
                      </td>
                      <td>
                        Reporting
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Acknowledged
                        </span>
                      </td>
                      <td>
                        Good report. Improve NM reporting.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['sl'] ?? 0) === 1 ? ' active' : ''}`} id="sl-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Instruction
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
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Submit performance data for Cyl #3 — last 30 days trend
                      </td>
                      <td>
                        <span className="status status-warning">
                          High
                        </span>
                      </td>
                      <td>
                        <span className="status status-warning">
                          In Progress
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">
                          Respond
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Prepare DD job list — engine dept items first draft
                      </td>
                      <td>
                        Normal
                      </td>
                      <td>
                        <span className="status status-warning">
                          In Progress
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-primary">
                          Update
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['sl'] ?? 0) === 2 ? ' active' : ''}`} id="sl-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Superintendent
                      </th>
                      <th>
                        Port
                      </th>
                      <th>
                        Items Discussed
                      </th>
                      <th>
                        Report
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Mr. K. Tanaka
                      </td>
                      <td>
                        Fujairah
                      </td>
                      <td>
                        PMS review, bunker quality, DD planning
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        18 May
                      </td>
                      <td>
                        Mr. K. Tanaka
                      </td>
                      <td>
                        Colombo
                      </td>
                      <td>
                        A/E #3 overspeed investigation, spare parts
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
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
