import React from 'react';
import ExampleNote from '../../shared/ExampleNote';

const SecondEngineerAiAlertsScreen = ({ portalHandlers, activeScreen }) => {
  const tab = portalHandlers.activeTabs['ai'] ?? 0;

  return (
    <div className={`screen${activeScreen === 's-aialerts' ? ' active' : ''}`} id="s-aialerts">
      <ExampleNote />
      <div className="card">
        <div className="ch">
          <h3>
            <i className="fa-solid fa-robot" style={{ color: 'var(--brand)' }} aria-hidden />
            AI Smart Alerts
          </h3>
        </div>
        <div className="tabs">
          <button type="button" className={`tb${tab === 0 ? ' active' : ''}`} data-tabindex="0">
            Active Alerts
          </button>
          <button type="button" className={`tb${tab === 1 ? ' active' : ''}`} data-tabindex="1">
            Predictive Insights
          </button>
          <button type="button" className={`tb${tab === 2 ? ' active' : ''}`} data-tabindex="2">
            Alert History
          </button>
          <button type="button" className={`tb${tab === 3 ? ' active' : ''}`} data-tabindex="3">
            AI Chat
          </button>
        </div>
        <div className={`tp${tab === 0 ? ' active' : ''}`} id="ai-0">
          <div className="kpi-grid">
            <div className="kpi-card red">
              <h4>Critical Alerts</h4>
              <div className="value">1</div>
              <div className="sub">Requires immediate action</div>
            </div>
            <div className="kpi-card amber">
              <h4>Warnings</h4>
              <div className="value">3</div>
              <div className="sub">Monitor closely</div>
            </div>
            <div className="kpi-card blue">
              <h4>Informational</h4>
              <div className="value">5</div>
              <div className="sub">For awareness</div>
            </div>
          </div>
          <div className="alert-box alert-danger">
            <i className="fa-solid fa-robot" aria-hidden />
            <strong>AI Alert:</strong> Cyl #3 exhaust temp deviation +25°C detected. Pattern analysis suggests
            injector nozzle wear (85% confidence). Recommend inspection within 24 hours.
          </div>
          <div className="alert-box alert-warning">
            <i className="fa-solid fa-robot" aria-hidden />
            <strong>AI Alert:</strong> A/E #3 bearing vibration trending upward (3.8 mm/s). If trend continues,
            alarm threshold reached in ~14 days. Schedule bearing inspection.
          </div>
          <div className="alert-box alert-warning">
            <i className="fa-solid fa-robot" aria-hidden />
            <strong>AI Alert:</strong> Scavenge air cooler ΔP increasing — fouling trend detected. Performance
            impact estimated at 2% SFOC increase. Clean at next opportunity.
          </div>
          <div className="alert-box alert-warning">
            <i className="fa-solid fa-robot" aria-hidden />
            <strong>AI Alert:</strong> T/C efficiency declining gradually (75% → 72.5% over 90 days). Recommend
            water wash and assessment.
          </div>
          <div className="alert-box alert-info">
            <i className="fa-solid fa-robot" aria-hidden />
            <strong>AI Insight:</strong> PMS compliance at 94.2% — 3 overdue items preventing target achievement.
            Prioritize DEF-089 (boiler safety valve).
          </div>
        </div>
        <div className={`tp${tab === 1 ? ' active' : ''}`} id="ai-1">
          <table>
            <thead>
              <tr>
                <th>Prediction</th>
                <th>Equipment</th>
                <th>Estimated Time</th>
                <th>Confidence</th>
                <th>Recommended Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Injector failure risk</td>
                <td>M/E Cyl #3</td>
                <td>7-14 days</td>
                <td>85%</td>
                <td>Inspect injector, check compression</td>
              </tr>
              <tr>
                <td>Bearing degradation</td>
                <td>A/E #3 NDE bearing</td>
                <td>14-21 days</td>
                <td>72%</td>
                <td>Schedule bearing inspection</td>
              </tr>
              <tr>
                <td>Air cooler fouling critical</td>
                <td>M/E Scav Air Cooler</td>
                <td>30 days</td>
                <td>80%</td>
                <td>Chemical clean at next port</td>
              </tr>
              <tr>
                <td>FO pump seal wear</td>
                <td>M/E FO Pump (Port)</td>
                <td>60 days</td>
                <td>65%</td>
                <td>Monitor for leaks, order seal kit</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={`tp${tab === 2 ? ' active' : ''}`} id="ai-2">
          <div className="form-grid" style={{ marginBottom: '12px' }}>
            <div className="form-group">
              <label>Period</label>
              <select>
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>Last 90 Days</option>
              </select>
            </div>
            <div className="form-group">
              <label>Type</label>
              <select>
                <option>All</option>
                <option>Critical</option>
                <option>Warning</option>
                <option>Info</option>
              </select>
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Alert</th>
                <th>Type</th>
                <th>Action Taken</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>8 Jun</td>
                <td>A/E #2 LO filter ΔP high trend</td>
                <td><span className="status status-warning">Warning</span></td>
                <td>Filter changed</td>
                <td>Resolved</td>
              </tr>
              <tr>
                <td>5 Jun</td>
                <td>Stern tube seal minor vibration</td>
                <td><span className="status status-info">Info</span></td>
                <td>Monitored — stable</td>
                <td>OK</td>
              </tr>
              <tr>
                <td>1 Jun</td>
                <td>HFO viscosity variation detected</td>
                <td><span className="status status-warning">Warning</span></td>
                <td>Purifier adjusted</td>
                <td>Resolved</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={`tp${tab === 3 ? ' active' : ''}`} id="ai-3">
          <div
            style={{
              background: '#F5F5F5',
              borderRadius: '8px',
              padding: '16px',
              marginBottom: '12px',
              minHeight: '200px'
            }}
          >
            <div
              style={{
                marginBottom: '12px',
                padding: '10px',
                background: 'var(--card)',
                borderRadius: '8px',
                borderLeft: '3px solid var(--brand)'
              }}
            >
              <strong style={{ fontSize: '11px', color: 'var(--brand)' }}>DexCopilot</strong>
              <br />
              <span style={{ fontSize: '13px' }}>
                Hello 2/E! I can help with machinery diagnostics, maintenance planning, and performance analysis.
                What would you like to know?
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              placeholder="Ask DexCopilot about engine room operations..."
              style={{
                flex: 1,
                padding: '10px',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                fontSize: '13px'
              }}
            />
            <button type="button" className="btn btn-primary">
              <i className="fa-solid fa-paper-plane" aria-hidden />
            </button>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-sm btn-outline">
              Why is Cyl #3 temp high?
            </button>
            <button type="button" className="btn btn-sm btn-outline">
              Maintenance priority for this week
            </button>
            <button type="button" className="btn btn-sm btn-outline">
              SFOC optimization tips
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecondEngineerAiAlertsScreen;
