import React from 'react';

const AiAlertsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
<div className="card">
              <div className="ch">
                <h3>
                  <i className="fa-solid fa-robot" style={{ color: 'var(--brand)' }}></i>
                  AI Smart Alerts
                </h3>
              </div>
              <div className="tabs">
                <button type="button" className={`tb${(activeTabs['ai'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('ai', 0)}>
                  Active Alerts
                </button>
                <button type="button" className={`tb${(activeTabs['ai'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('ai', 1)}>
                  Predictive Insights
                </button>
                <button type="button" className={`tb${(activeTabs['ai'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('ai', 2)}>
                  Alert History
                </button>
                <button type="button" className={`tb${(activeTabs['ai'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('ai', 3)}>
                  AI Chat
                </button>
              </div>
              <div className={`tp${(activeTabs['ai'] ?? 0) === 0 ? ' active' : ''}`} id="ai-0">
                <div className="kpi-grid">
                  <div className="kpi-card red">
                    <h4>
                      Critical Alerts
                    </h4>
                    <div className="value">
                      1
                    </div>
                    <div className="sub">
                      Requires immediate action
                    </div>
                  </div>
                  <div className="kpi-card amber">
                    <h4>
                      Warnings
                    </h4>
                    <div className="value">
                      2
                    </div>
                    <div className="sub">
                      Monitor closely
                    </div>
                  </div>
                  <div className="kpi-card blue">
                    <h4>
                      Informational
                    </h4>
                    <div className="value">
                      3
                    </div>
                    <div className="sub">
                      For awareness
                    </div>
                  </div>
                </div>
                <div className="alert-box alert-danger">
                  <i className="fa-solid fa-robot"></i>
                  <strong>
                    AI Alert:
                  </strong>
                  ER Vent Fan Motor #2 insulation resistance 0.8MÎ© â€” below Class minimum. Pattern analysis suggests winding moisture ingress (70% confidence) or insulation breakdown (30%). Recommend: dry out attempt before deciding on rewind.
                </div>
                <div className="alert-box alert-warning">
                  <i className="fa-solid fa-robot"></i>
                  <strong>
                    AI Alert:
                  </strong>
                  UPS-05 Battery Bank B showing accelerated capacity decline (was 85% â†’ 72% in 60 days). Predicted to reach 50% within 90 days. Replace at next opportunity.
                </div>
                <div className="alert-box alert-warning">
                  <i className="fa-solid fa-robot"></i>
                  <strong>
                    AI Alert:
                  </strong>
                  X-band radar magnetron output at 82% â€” approaching replacement threshold (75%). Magnetron in transit. Performance adequate but monitor.
                </div>
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-robot"></i>
                  <strong>
                    AI Insight:
                  </strong>
                  PMS compliance trending up (94.2% â†’ 96.1% over 3 months). Recommend maintaining weekly planning cadence.
                </div>
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-robot"></i>
                  <strong>
                    AI Insight:
                  </strong>
                  DG4 returned to service. Load sharing parameters stable. Monitor for 72 hours.
                </div>
                <div className="alert-box alert-info">
                  <i className="fa-solid fa-robot"></i>
                  <strong>
                    AI Insight:
                  </strong>
                  Vibration meter calibration due 30 Jun â€” arrange at Busan (18 Jun arrival).
                </div>
              </div>
              <div className={`tp${(activeTabs['ai'] ?? 0) === 1 ? ' active' : ''}`} id="ai-1">
                <table>
                  <thead>
                    <tr>
                      <th>
                        Prediction
                      </th>
                      <th>
                        Equipment
                      </th>
                      <th>
                        Estimated Time
                      </th>
                      <th>
                        Confidence
                      </th>
                      <th>
                        Recommended Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        Motor winding failure risk
                      </td>
                      <td>
                        ER Vent Fan #2
                      </td>
                      <td>
                        7-14 days (if not repaired)
                      </td>
                      <td>
                        85%
                      </td>
                      <td>
                        Dry out attempt â†’ rewind or replace
                      </td>
                    </tr>
                    <tr>
                      <td>
                        UPS battery failure
                      </td>
                      <td>
                        UPS-05 Bank B
                      </td>
                      <td>
                        60-90 days
                      </td>
                      <td>
                        78%
                      </td>
                      <td>
                        Replace batteries at next port
                      </td>
                    </tr>
                    <tr>
                      <td>
                        Radar magnetron end-of-life
                      </td>
                      <td>
                        X-band Radar
                      </td>
                      <td>
                        3-6 months
                      </td>
                      <td>
                        70%
                      </td>
                      <td>
                        Magnetron ordered, replace at Busan
                      </td>
                    </tr>
                    <tr>
                      <td>
                        MSB terminal hotspot
                      </td>
                      <td>
                        MCCB-11
                      </td>
                      <td>
                        Low risk after re-torque
                      </td>
                      <td>
                        90%
                      </td>
                      <td>
                        Re-torque today, re-survey in 1 month
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['ai'] ?? 0) === 2 ? ' active' : ''}`} id="ai-2">
                <div className="form-grid" style={{ marginBottom: '12px' }}>
                  <div className="form-group">
                    <label>
                      Period
                    </label>
                    <select>
                      <option>
                        Last 7 Days
                      </option>
                      <option>
                        Last 30 Days
                      </option>
                      <option>
                        Last 90 Days
                      </option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>
                      Type
                    </label>
                    <select>
                      <option>
                        All
                      </option>
                      <option>
                        Critical
                      </option>
                      <option>
                        Warning
                      </option>
                      <option>
                        Info
                      </option>
                    </select>
                  </div>
                </div>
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
                        Type
                      </th>
                      <th>
                        Action Taken
                      </th>
                      <th>
                        Result
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        12 Jun
                      </td>
                      <td>
                        DG4 AVR parameters drifting
                      </td>
                      <td>
                        <span className="status status-warning">
                          Warning
                        </span>
                      </td>
                      <td>
                        AVR replaced
                      </td>
                      <td>
                        Resolved
                      </td>
                    </tr>
                    <tr>
                      <td>
                        10 Jun
                      </td>
                      <td>
                        Nav light intermittent â€” Masthead Fwd
                      </td>
                      <td>
                        <span className="status status-info">
                          Info
                        </span>
                      </td>
                      <td>
                        LED unit replaced
                      </td>
                      <td>
                        Resolved
                      </td>
                    </tr>
                    <tr>
                      <td>
                        5 Jun
                      </td>
                      <td>
                        Unusual USB activity detected â€” bridge PC
                      </td>
                      <td>
                        <span className="status status-warning">
                          Warning
                        </span>
                      </td>
                      <td>
                        Scanned & quarantined, crew warned
                      </td>
                      <td>
                        Resolved
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className={`tp${(activeTabs['ai'] ?? 0) === 3 ? ' active' : ''}`} id="ai-3">
                <div style={{ background: '#F5F5F5', borderRadius: '8px', padding: '16px', marginBottom: '12px', minHeight: '200px' }}>
                  <div style={{ marginBottom: '12px', padding: '10px', background: 'var(--card)', borderRadius: '8px', borderLeft: '3px solid var(--brand)' }}>
                    <strong style={{ fontSize: '11px', color: 'var(--brand)' }}>
                      DexCopilot
                    </strong>
                    <br />
                    <span style={{ fontSize: '13px' }}>
                      Hello ETO! I can help with electrical diagnostics, automation troubleshooting, IT issues, and navigation electronics. What would you like to know?
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input type="text" placeholder="Ask DexCopilot about electrical systems, IT, or navigation electronics..." style={{ flex: '1', padding: '10px', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '13px' }} />
                  <button className="btn btn-primary">
                    <i className="fa-solid fa-paper-plane"></i>
                  </button>
                </div>
                <div style={{ display: 'flex', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }}>
                  <button className="btn btn-sm btn-outline">
                    Why is Fan #2 IR low?
                  </button>
                  <button className="btn btn-sm btn-outline">
                    UPS battery replacement guide
                  </button>
                  <button className="btn btn-sm btn-outline">
                    PLC backup verification steps
                  </button>
                </div>
              </div>
            </div>
    </>
  );
};

export default AiAlertsScreen;
