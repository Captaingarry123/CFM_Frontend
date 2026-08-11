import React from 'react';

const NoonScreen = ({ portalHandlers }) => {
  const { activeTabs, onOpenModal } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-file-lines" style={{ color: 'var(--brand)' }}></i>
                  Noon Report (Engine)
                </h3>
                <div className="ca">
                  <button type="button" className="btn btn-primary" onClick={() => onOpenModal('modal-submit-noon-report')}>
                    <i className="fa-solid fa-paper-plane"></i> Submit Report
                  </button>
                </div>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['nr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Report History
                </button>
              </div>
              <div className={`tp${(activeTabs['nr'] ?? 0) === 0 ? ' active' : ''}`} id="nr-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        ME RPM
                      </th>
                      <th>
                        HFO (MT)
                      </th>
                      <th>
                        MDO (MT)
                      </th>
                      <th>
                        HFO ROB
                      </th>
                      <th>
                        FW Prod
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        View
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        85
                      </td>
                      <td>
                        25.1
                      </td>
                      <td>
                        3.8
                      </td>
                      <td>
                        409.7
                      </td>
                      <td>
                        8.2
                      </td>
                      <td>
                        <span className="status status-good">
                          Submitted
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        9 Jun
                      </td>
                      <td>
                        85
                      </td>
                      <td>
                        24.8
                      </td>
                      <td>
                        4.2
                      </td>
                      <td>
                        434.8
                      </td>
                      <td>
                        8.5
                      </td>
                      <td>
                        <span className="status status-good">
                          Submitted
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        82
                      </td>
                      <td>
                        23.5
                      </td>
                      <td>
                        4.0
                      </td>
                      <td>
                        459.6
                      </td>
                      <td>
                        0
                      </td>
                      <td>
                        <span className="status status-good">
                          Submitted
                        </span>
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

export default NoonScreen;
