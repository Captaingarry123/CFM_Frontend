import React from 'react';
import { ETO_REPORT_DATE_DEFAULT } from '../shared/data/etoPortalData';

const DailyReportScreen = ({ portalHandlers, sessionInfo }) => {
  const { activeTabs, onTab, onOpenModal } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-file-lines" style={{ color: 'var(--brand)' }}></i>
                  ETO Daily Report
                </h3>
                <div className="ca">
                  <button type="button" className="btn btn-primary" onClick={() => onOpenModal('modal-eto-daily-report')}>
                    <i className="fa-solid fa-paper-plane"></i> Submit Report
                  </button>
                </div>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['dr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('dr', 0)}>
                  Report History
                </button>
              </div>
              <div className={`tp${(activeTabs['dr'] ?? 0) === 0 ? ' active' : ''}`} id="dr-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Date
                      </th>
                      <th>
                        Status
                      </th>
                      <th>
                        Key Items
                      </th>
                      <th>
                        Sent To
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        13 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Sent
                        </span>
                      </td>
                      <td>
                        DG4 returned to service, ER Vent Fan #2 IR low
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Sent
                        </span>
                      </td>
                      <td>
                        DG4 AVR replacement completed, IR testing motors
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        11 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Sent
                        </span>
                      </td>
                      <td>
                        Routine — all systems normal
                      </td>
                      <td>
                        Tech Supt
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        <span className="status status-good">
                          Sent
                        </span>
                      </td>
                      <td>
                        ECDIS charts updated, nav light replaced
                      </td>
                      <td>
                        Tech Supt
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
                        <span className="status status-good">
                          Sent
                        </span>
                      </td>
                      <td>
                        Routine — all systems normal
                      </td>
                      <td>
                        Tech Supt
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

export default DailyReportScreen;
