import React from 'react';

const SuptLinkScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-link" style={{ color: 'var(--brand)' }}></i>
                  Superintendent Link
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['sl'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('sl', 0)}>
                  Pending Items
                </button>
                <button type="button" className={`tb${(activeTabs['sl'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('sl', 1)}>
                  Instructions
                </button>
                <button type="button" className={`tb${(activeTabs['sl'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('sl', 2)}>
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
                        From
                      </th>
                      <th>
                        Priority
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
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Provide ER Vent Fan motor assessment report
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        <span className="status status-danger">
                          Urgent
                        </span>
                      </td>
                      <td>
                        15 Jun
                      </td>
                      <td>
                        <span className="status status-warning">
                          In Progress
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Update
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Submit PLC backup verification report
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        <span className="status status-info">
                          Normal
                        </span>
                      </td>
                      <td>
                        30 Jun
                      </td>
                      <td>
                        <span className="status status-info">
                          Pending
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          Start
                        </button>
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
                        From
                      </th>
                      <th>
                        Deadline
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        For ER Vent Fan motor: if IR below 0.5MÎ© after drying, arrange shore rewind at Busan. If recoverable above 1.0MÎ©, continue monitoring weekly.
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        16 Jun
                      </td>
                      <td>
                        <span className="status status-warning">
                          In Progress
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Verify all PLC backups are current and restorable. Submit verification report.
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        30 Jun
                      </td>
                      <td>
                        <span className="status status-info">
                          Pending
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Update cyber security risk assessment per IMO MSC.428 â€” new template attached.
                      </td>
                      <td>
                        Fleet IT Mgr
                      </td>
                      <td>
                        30 Jun
                      </td>
                      <td>
                        <span className="status status-info">
                          Pending
                        </span>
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
                        Visitor
                      </th>
                      <th>
                        Purpose
                      </th>
                      <th>
                        Port
                      </th>
                      <th>
                        Duration
                      </th>
                      <th>
                        Key Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Mr. J. Lee (Tech Supt)
                      </td>
                      <td>
                        Routine vessel visit
                      </td>
                      <td>
                        Singapore
                      </td>
                      <td>
                        2 days
                      </td>
                      <td>
                        Reviewed AMS, inspected MSB, discussed PMS compliance
                      </td>
                    </tr>
                    <tr>
                      <td>
                        1 May
                      </td>
                      <td>
                        Mr. K. Wong (ABB Service)
                      </td>
                      <td>
                        Protection relay testing
                      </td>
                      <td>
                        Singapore
                      </td>
                      <td>
                        1 day
                      </td>
                      <td>
                        All relay tests passed, certificates issued
                      </td>
                    </tr>
                    <tr>
                      <td>
                        15 Mar
                      </td>
                      <td>
                        Mr. T. Sato (Class NK)
                      </td>
                      <td>
                        Annual survey â€” electrical
                      </td>
                      <td>
                        Yokohama
                      </td>
                      <td>
                        1 day
                      </td>
                      <td>
                        No findings, condition satisfactory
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
