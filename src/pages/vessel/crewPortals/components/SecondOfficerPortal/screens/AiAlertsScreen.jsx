import React from 'react';

const AiAlertsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                  <div className="ch">
                    <h3>
                      <i className="fa-solid fa-robot" style={{ color: 'var(--brand)' }}></i>
                      AI Alerts & Recommendations
                    </h3>
                  </div>
                  <div className="tabs">
                    <button type="button" className={`tb${(activeTabs['ai'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ai', 0)}>
                      Active Alerts
                    </button>
                    <button type="button" className={`tb${(activeTabs['ai'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ai', 1)}>
                      Recommendations
                    </button>
                    <button type="button" className={`tb${(activeTabs['ai'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ai', 2)}>
                      Alert History
                    </button>
                  </div>
                  <div className={`tp${(activeTabs['ai'] ?? 0) === 0 ? ' active' : ''}`} id="ai-0">
                    <div className="alert-box alert-danger">
                      <i className="fa-solid fa-exclamation-circle"></i>
                      <strong>
                        CRITICAL:
                      </strong>
                      EPIRB battery expiry — immediate renewal required before next PSC inspection.
                    </div>
                    <div className="alert-box alert-warning">
                      <i className="fa-solid fa-exclamation-triangle"></i>
                      <strong>
                        CHARTS:
                      </strong>
                      NTM Week 24/2024 corrections pending — 2 charts must be updated before arrival Busan.
                    </div>
                    <div className="alert-box alert-warning">
                      <i className="fa-solid fa-wind"></i>
                      <strong>
                        WEATHER:
                      </strong>
                      Heavy weather advisory for Korean Strait from 17 Jun. NE swell 2-3m expected.
                    </div>
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-calendar-check"></i>
                      <strong>
                        DRILL:
                      </strong>
                      ISPS security drill due 20 Jun — coordinate with Master and CSO.
                    </div>
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-stethoscope"></i>
                      <strong>
                        MEDICAL:
                      </strong>
                      AB Santos — 48-hour follow-up due tomorrow.
                    </div>
                    <div className="alert-box alert-info">
                      <i className="fa-solid fa-people-arrows"></i>
                      <strong>
                        CREW CHANGE:
                      </strong>
                      2 sign-on, 1 sign-off at Busan — cabin preparation and handover required.
                    </div>
                  </div>
                  <div className={`tp${(activeTabs['ai'] ?? 0) === 1 ? ' active' : ''}`} id="ai-1">
                    <div className="kpi-grid">
                      <div className="kpi-card blue">
                        <h4>
                          Charts
                        </h4>
                        <div className="value">
                          Update NTMs
                        </div>
                        <div className="sub">
                          Apply W24/2024 corrections before Busan approach
                        </div>
                      </div>
                      <div className="kpi-card amber">
                        <h4>
                          Weather
                        </h4>
                        <div className="value">
                          Route Review
                        </div>
                        <div className="sub">
                          Consider speed reduction in Korean Strait
                        </div>
                      </div>
                      <div className="kpi-card green">
                        <h4>
                          Medical
                        </h4>
                        <div className="value">
                          Stock Check
                        </div>
                        <div className="sub">
                          Medical stores inventory before Busan
                        </div>
                      </div>
                      <div className="kpi-card purple">
                        <h4>
                          Crew Change
                        </h4>
                        <div className="value">
                          Prepare
                        </div>
                        <div className="sub">
                          Cabins, familiarization, handover docs ready
                        </div>
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Area
                          </th>
                          <th>
                            Recommendation
                          </th>
                          <th>
                            Priority
                          </th>
                          <th>
                            Due
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Navigation
                          </td>
                          <td>
                            Complete NTM corrections before Busan pilotage
                          </td>
                          <td>
                            <span className="status status-warning">
                              High
                            </span>
                          </td>
                          <td>
                            17 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-arrow-right"></i>
                              Go
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Crew Ops
                          </td>
                          <td>
                            Prepare cabin for incoming AB — Busan
                          </td>
                          <td>
                            <span className="status status-info">
                              Medium
                            </span>
                          </td>
                          <td>
                            18 Jun
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-arrow-right"></i>
                              Go
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Safety
                          </td>
                          <td>
                            Lifebuoy light #7 battery replacement
                          </td>
                          <td>
                            <span className="status status-info">
                              Medium
                            </span>
                          </td>
                          <td>
                            Next convenient
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-arrow-right"></i>
                              Go
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className={`tp${(activeTabs['ai'] ?? 0) === 2 ? ' active' : ''}`} id="ai-2">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Alert
                          </th>
                          <th>
                            Category
                          </th>
                          <th>
                            Action Taken
                          </th>
                          <th>
                            Result
                          </th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            14 Jun
                          </td>
                          <td>
                            EPIRB battery expiry
                          </td>
                          <td>
                            Safety
                          </td>
                          <td>
                            Battery ordered via Busan agent
                          </td>
                          <td>
                            <span className="status status-warning">
                              In Progress
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            12 Jun
                          </td>
                          <td>
                            NTM W23 corrections due
                          </td>
                          <td>
                            Navigation
                          </td>
                          <td>
                            All corrections applied same day
                          </td>
                          <td>
                            <span className="status status-good">
                              Resolved
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            10 Jun
                          </td>
                          <td>
                            Crew injury notification
                          </td>
                          <td>
                            Medical
                          </td>
                          <td>
                            OS Chen treated, shore office notified
                          </td>
                          <td>
                            <span className="status status-good">
                              Resolved
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            5 Jun
                          </td>
                          <td>
                            Drill schedule reminder
                          </td>
                          <td>
                            Safety
                          </td>
                          <td>
                            Combined abandon ship & fire drill
                          </td>
                          <td>
                            <span className="status status-good">
                              Resolved
                            </span>
                          </td>
                          <td>
                            <button className="btn btn-sm btn-outline">
                              <i className="fa-solid fa-eye"></i>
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

export default AiAlertsScreen;
