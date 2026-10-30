import React from 'react';

const AiAlertsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-robot" style={{ color: 'var(--bl)' }}></i>
                        AI Smart Alerts & Predictions
                      </h3>
                      <div className="ca">
                        <button type="button" className="tbtn tbtn-s tbtn-sm">
                          <i className="fa-solid fa-gear"></i>
                          Configure
                        </button>
                      </div>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['aia'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('aia', 0)}>
                        Active Alerts
                      </button>
                      <button type="button" className={`tb${(activeTabs['aia'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('aia', 1)}>
                        Predictions
                      </button>
                      <button type="button" className={`tb${(activeTabs['aia'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('aia', 2)}>
                        Alert History
                      </button>
                      <button type="button" className={`tb${(activeTabs['aia'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('aia', 3)}>
                        Configure Alerts
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['aia'] ?? 0) === 0 ? ' active' : ''}`} id="aia-0">
                      <div className="info-bar" style={{ background: '#E3F2FD', borderColor: '#0F2C5A' }}>
                        <i className="fa-solid fa-robot" style={{ color: '#06122B' }}></i>
                        <strong>
                          DexCentral AI
                        </strong>
                        analyzes vessel data, crew patterns, and regulatory requirements to generate smart alerts and predictions.
                      </div>
                      <h4 style={{ marginBottom: '10px' }}>
                        Active AI Alerts
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Priority
                          </th>
                          <th>
                            Category
                          </th>
                          <th>
                            Alert
                          </th>
                          <th>
                            Confidence
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            <span className="b rd">
                              High
                            </span>
                          </td>
                          <td>
                            Document
                          </td>
                          <td>
                            2/O Tanaka GMDSS GOC expires Jun 15 — renewal not yet confirmed by shore. Risk of non-compliance at next PSC.
                          </td>
                          <td>
                            98%
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-p tbtn-sm">
                              Act
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <span className="b yl">
                              Medium
                            </span>
                          </td>
                          <td>
                            Crew
                          </td>
                          <td>
                            C/E Rajendra at 5.8 months — fatigue risk elevated. Relief confirmed Jun 8. Monitor workload.
                          </td>
                          <td>
                            85%
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Note
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <span className="b yl">
                              Medium
                            </span>
                          </td>
                          <td>
                            Maintenance
                          </td>
                          <td>
                            ME cylinder liner wear trend suggests replacement needed within 2,000 running hours.
                          </td>
                          <td>
                            78%
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              Plan
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <span className="b bl">
                              Low
                            </span>
                          </td>
                          <td>
                            Safety
                          </td>
                          <td>
                            SIRE inspection Jun 20 — Ch.4 Navigation readiness at 70%. Recommend focused prep session.
                          </td>
                          <td>
                            92%
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <span className="b bl">
                              Info
                            </span>
                          </td>
                          <td>
                            Weather
                          </td>
                          <td>
                            Possible wind shift to NW 20-25 kts at Fujairah anchorage Jun 5-6. Plan mooring accordingly.
                          </td>
                          <td>
                            72%
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                      <h4 style={{ marginTop: '16px' }}>
                        Bulk Alert Action
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Filter Alerts
                          </label>
                          <select>
                            <option>
                              All Active
                            </option>
                            <option>
                              High Priority Only
                            </option>
                            <option>
                              Document Alerts
                            </option>
                            <option>
                              Maintenance Alerts
                            </option>
                            <option>
                              Crew Alerts
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Bulk Action
                          </label>
                          <select>
                            <option>
                              Acknowledge All
                            </option>
                            <option>
                              Escalate Selected
                            </option>
                            <option>
                              Dismiss Low Priority
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-check-double"></i>
                        Apply
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['aia'] ?? 0) === 1 ? ' active' : ''}`} id="aia-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        AI Predictions
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Category
                          </th>
                          <th>
                            Prediction
                          </th>
                          <th>
                            Timeframe
                          </th>
                          <th>
                            Confidence
                          </th>
                          <th>
                            Recommendation
                          </th>
                        </tr>
                        <tr>
                          <td>
                            <i className="fa-solid fa-gears" style={{ color: 'var(--yl)' }}></i>
                            PMS
                          </td>
                          <td>
                            FO Purifier #1 may require overhaul based on running hours and vibration trend
                          </td>
                          <td>
                            Next 60 days
                          </td>
                          <td>
                            75%
                          </td>
                          <td>
                            Schedule during next port call with spare parts
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <i className="fa-solid fa-users" style={{ color: 'var(--bl)' }}></i>
                            Crew
                          </td>
                          <td>
                            Bosun Osei approaching 6-month mark — performance may decline per fleet data
                          </td>
                          <td>
                            Jul 2026
                          </td>
                          <td>
                            70%
                          </td>
                          <td>
                            Plan relief or discuss contract extension
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <i className="fa-solid fa-leaf" style={{ color: 'var(--gn)' }}></i>
                            CII
                          </td>
                          <td>
                            Current trajectory maintains CII Rating B through Q3. Speed reduction to 11.5 kts could achieve A rating.
                          </td>
                          <td>
                            Q3 2026
                          </td>
                          <td>
                            82%
                          </td>
                          <td>
                            Discuss with charterer for slow steaming
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <i className="fa-solid fa-clipboard-check" style={{ color: 'var(--vt)' }}></i>
                            PSC
                          </td>
                          <td>
                            Fujairah PSC probability: 35% based on vessel age, flag, and port targeting
                          </td>
                          <td>
                            Jun 4-10
                          </td>
                          <td>
                            68%
                          </td>
                          <td>
                            Maintain readiness score above 90%
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['aia'] ?? 0) === 2 ? ' active' : ''}`} id="aia-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Alert History — Last 30 Days
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Alert
                          </th>
                          <th>
                            Priority
                          </th>
                          <th>
                            Action Taken
                          </th>
                          <th>
                            Outcome
                          </th>
                        </tr>
                        <tr>
                          <td>
                            May 28
                          </td>
                          <td>
                            Near miss trend: 2 crane-related incidents in 30 days
                          </td>
                          <td>
                            <span className="b yl">
                              Medium
                            </span>
                          </td>
                          <td>
                            Pre-use crane inspection enforced
                          </td>
                          <td>
                            <span className="b gn">
                              Resolved
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 20
                          </td>
                          <td>
                            2/E Hassan rest hours approaching marginal
                          </td>
                          <td>
                            <span className="b yl">
                              Medium
                            </span>
                          </td>
                          <td>
                            Watch schedule adjusted
                          </td>
                          <td>
                            <span className="b gn">
                              Resolved
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 15
                          </td>
                          <td>
                            ORB entry gap detected — May 12-14
                          </td>
                          <td>
                            <span className="b bl">
                              Low
                            </span>
                          </td>
                          <td>
                            Entries backdated with explanation
                          </td>
                          <td>
                            <span className="b gn">
                              Resolved
                            </span>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['aia'] ?? 0) === 3 ? ' active' : ''}`} id="aia-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Configure AI Alert Preferences
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Certificate Expiry Warning (days)
                          </label>
                          <select defaultValue={"90 days"}>
                            <option>
                              30 days
                            </option>
                            <option>
                              60 days
                            </option>
                            <option>
                              90 days
                            </option>
                            <option>
                              120 days
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Rest Hour Marginal Threshold
                          </label>
                          <select defaultValue={"Within 0.5 hrs of limit"}>
                            <option>
                              At limit (10 hrs)
                            </option>
                            <option>
                              Within 0.5 hrs of limit
                            </option>
                            <option>
                              Within 1 hr of limit
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            PMS Overdue Tolerance (days)
                          </label>
                          <select defaultValue={"3 days"}>
                            <option>
                              0 (Immediate)
                            </option>
                            <option>
                              3 days
                            </option>
                            <option>
                              7 days
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Weather Alert Threshold
                          </label>
                          <select defaultValue={"BF 6+"}>
                            <option>
                              BF 5+
                            </option>
                            <option>
                              BF 6+
                            </option>
                            <option>
                              BF 7+
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Crew Fatigue Monitoring
                          </label>
                          <select defaultValue={"Enabled"}>
                            <option>
                              Enabled
                            </option>
                            <option>
                              Disabled
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            AI Daily Briefing
                          </label>
                          <select defaultValue={"Enabled — 0600 daily"}>
                            <option>
                              Enabled — 0600 daily
                            </option>
                            <option>
                              Disabled
                            </option>
                          </select>
                        </div>
                      </div>
                      <button type="button" className="tbtn tbtn-p">
                        <i className="fa-solid fa-save"></i>
                        Save Preferences
                      </button>
                    </div>
                  </div>
    </>
  );
};

export default AiAlertsScreen;
