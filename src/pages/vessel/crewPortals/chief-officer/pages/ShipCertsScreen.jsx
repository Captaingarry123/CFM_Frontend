import React from 'react';

const ShipCertsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                <div className="ch">
                  <h3>
                    <i className="fa-solid fa-certificate" style={{ color: 'var(--gn)' }}></i>
                    Ship Certificates
                  </h3>
                </div>
                <div className="tabs">
                  <button type="button" className={`tb${(activeTabs['sc'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('sc', 0)}>
                    Certificate Register
                  </button>
                  <button type="button" className={`tb${(activeTabs['sc'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('sc', 1)}>
                    Expiry Alerts
                  </button>
                  <button type="button" className={`tb${(activeTabs['sc'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('sc', 2)}>
                    Survey Status
                  </button>
                </div>
                <div className={`tp${(activeTabs['sc'] ?? 0) === 0 ? ' active' : ''}`} id="sc-0">
                  <h4 style={{ marginBottom: '10px' }}>
                    Certificate Register
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Certificate
                      </th>
                      <th>
                        Issued
                      </th>
                      <th>
                        Expires
                      </th>
                      <th>
                        Status
                      </th>
                    </tr>
                    <tr>
                      <td>
                        Safety Management Certificate (SMC)
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        Feb 2029
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Document of Compliance (DOC)
                      </td>
                      <td>
                        Mar 2024
                      </td>
                      <td>
                        Feb 2028
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Cargo Ship Safety Construction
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
                    </tr>
                    <tr>
                      <td>
                        Cargo Ship Safety Equipment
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
                    </tr>
                    <tr>
                      <td>
                        IOPP Certificate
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
                    </tr>
                    <tr>
                      <td>
                        ISPS Certificate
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
                    </tr>
                    <tr>
                      <td>
                        Load Line Certificate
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
                    </tr>
                    <tr>
                      <td>
                        BWM Certificate
                      </td>
                      <td>
                        Jan 2025
                      </td>
                      <td>
                        Jan 2030
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        P&I Certificate
                      </td>
                      <td>
                        Feb 2026
                      </td>
                      <td>
                        Feb 2027
                      </td>
                      <td>
                        <span className="b gn">
                          Valid
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
                <div className={`tp${(activeTabs['sc'] ?? 0) === 1 ? ' active' : ''}`} id="sc-1">
                  <h4 style={{ marginBottom: '10px' }}>
                    Certificates Expiring in Next 6 Months
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Certificate
                      </th>
                      <th>
                        Expires
                      </th>
                      <th>
                        Days Remaining
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                    <tr>
                      <td>
                        P&I Certificate
                      </td>
                      <td>
                        Feb 2027
                      </td>
                      <td>
                        241
                      </td>
                      <td>
                        <span className="b gn">
                          On Track
                        </span>
                      </td>
                    </tr>
                  </table>
                  <div className="info-bar" style={{ background: '#E8F5E9', borderColor: 'var(--gn)' }}>
                    <i className="fa-solid fa-check-circle" style={{ color: 'var(--gn)' }}></i>
                    No certificates expiring within 90 days.
                  </div>
                </div>
                <div className={`tp${(activeTabs['sc'] ?? 0) === 2 ? ' active' : ''}`} id="sc-2">
                  <h4 style={{ marginBottom: '10px' }}>
                    Survey Status
                  </h4>
                  <table className="tbl">
                    <tr>
                      <th>
                        Survey
                      </th>
                      <th>
                        Type
                      </th>
                      <th>
                        Last
                      </th>
                      <th>
                        Next Window
                      </th>
                      <th>
                        Status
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
                        Jun 2025
                      </td>
                      <td>
                        Mar–Sep 2026
                      </td>
                      <td>
                        <span className="b am">
                          Due soon
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Intermediate Hull
                      </td>
                      <td>
                        Intermediate
                      </td>
                      <td>
                        Jun 2025
                      </td>
                      <td>
                        2027–2028
                      </td>
                      <td>
                        <span className="b gn">
                          On track
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Bottom Survey
                      </td>
                      <td>
                        In-water
                      </td>
                      <td>
                        Dec 2024
                      </td>
                      <td>
                        2027
                      </td>
                      <td>
                        <span className="b gn">
                          On track
                        </span>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
    </>
  );
};

export default ShipCertsScreen;
