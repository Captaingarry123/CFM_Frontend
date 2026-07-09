import React from 'react';

const CircularsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-bullhorn" style={{ color: 'var(--tl)' }}></i>
                  Circulars
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['cr'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0">
                  Company Circulars
                </button>
                <button type="button" className={`tb${(activeTabs['cr'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1">
                  Flag State Notices
                </button>
                <button type="button" className={`tb${(activeTabs['cr'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2">
                  Class Circulars
                </button>
              </div>
              <div className={`tp${(activeTabs['cr'] ?? 0) === 0 ? ' active' : ''}`} id="cr-0">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Circular #
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Subject
                      </th>
                      <th>
                        Category
                      </th>
                      <th>
                        Read
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        CC-2026-048
                      </td>
                      <td>
                        8 Jun
                      </td>
                      <td>
                        Updated fuel changeover procedure for EU ETS compliance
                      </td>
                      <td>
                        Operations
                      </td>
                      <td>
                        <i className="fa-solid fa-check" style={{ color: 'var(--gn)' }}></i>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CC-2026-045
                      </td>
                      <td>
                        1 Jun
                      </td>
                      <td>
                        Revised PMS compliance targets — Q3 2026
                      </td>
                      <td>
                        Maintenance
                      </td>
                      <td>
                        <i className="fa-solid fa-check" style={{ color: 'var(--gn)' }}></i>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        CC-2026-042
                      </td>
                      <td>
                        25 May
                      </td>
                      <td>
                        Engine room fire prevention — enhanced procedures
                      </td>
                      <td>
                        Safety
                      </td>
                      <td>
                        <i className="fa-solid fa-check" style={{ color: 'var(--gn)' }}></i>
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
              <div className={`tp${(activeTabs['cr'] ?? 0) === 1 ? ' active' : ''}`} id="cr-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Notice #
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Subject
                      </th>
                      <th>
                        Flag
                      </th>
                      <th>
                        Applicable
                      </th>
                      <th>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        MSC.1-Circ.1624
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        Guidelines on fatigue mitigation
                      </td>
                      <td>
                        IMO
                      </td>
                      <td>
                        Yes
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline">
                          View
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MGN 680
                      </td>
                      <td>
                        Apr 2026
                      </td>
                      <td>
                        MARPOL Annex VI — EU MRV updates
                      </td>
                      <td>
                        UK MCA
                      </td>
                      <td>
                        Yes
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
              <div className={`tp${(activeTabs['cr'] ?? 0) === 2 ? ' active' : ''}`} id="cr-2">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Circular #
                      </th>
                      <th>
                        Date
                      </th>
                      <th>
                        Subject
                      </th>
                      <th>
                        Class
                      </th>
                      <th>
                        Action Required
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        LR-TC-2026-05
                      </td>
                      <td>
                        May 2026
                      </td>
                      <td>
                        Updated requirements for condition monitoring
                      </td>
                      <td>
                        Lloyd's Register
                      </td>
                      <td>
                        Review & implement
                      </td>
                    </tr>
                    <tr>
                      <td>
                        LR-TC-2026-03
                      </td>
                      <td>
                        Mar 2026
                      </td>
                      <td>
                        Revised survey requirements for engine components
                      </td>
                      <td>
                        Lloyd's Register
                      </td>
                      <td>
                        Noted for next survey
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
    </>
  );
};

export default CircularsScreen;
