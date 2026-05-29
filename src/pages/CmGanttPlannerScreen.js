import React from 'react';

const GANTT_TABS = [
  { id: 'vessel', label: 'Vessel-Wise View' },
  { id: 'officer', label: 'Crewing Officer View' },
  { id: 'timeline', label: 'Rotation Timeline' },
  { id: 'gap', label: 'Gap Analysis' },
  { id: 'intervention', label: 'Intervention Log' },
];

export function CmGanttPlannerScreen({
  activeTabs,
  setActiveTabs,
  screenRootId = 's-gantt',
  wrapClassName = '',
  onOpenModal,
}) {
  const ganttTab = activeTabs?.gantt || 'vessel';
  const setGanttTab = (tabId) => {
    setActiveTabs((prev) => ({ ...prev, gantt: tabId }));
  };

  const openModal = (modalId) => {
    if (typeof onOpenModal === 'function') onOpenModal(modalId);
  };

  const rootClass = ['screen', 'active', wrapClassName].filter(Boolean).join(' ');

  return (
    <div className={rootClass} id={screenRootId}>
      <div className="tabs">
        {GANTT_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`tb ${ganttTab === tab.id ? 'active' : ''}`}
            onClick={() => setGanttTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {ganttTab === 'vessel' && (
        <div className="card">
          <div className="ch">
            <h3>Fleet Rotation Gantt — Vessel Wise</h3>
            <div className="ca">
              <button type="button" className="tbtn">
                <i className="fa-solid fa-filter" aria-hidden /> Filter Vessel
              </button>
              <button type="button" className="tbtn brand">
                <i className="fa-solid fa-robot" aria-hidden /> AI Optimize
              </button>
              <button type="button" className="tbtn">
                <i className="fa-solid fa-download" aria-hidden /> Export
              </button>
            </div>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <div style={{ minWidth: 900 }}>
              <div style={{ display: 'flex', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ width: 180, fontSize: 11, fontWeight: 700, color: 'var(--text2)' }}>VESSEL / RANK</div>
                <div style={{ flex: 1, display: 'flex' }}>
                  {['MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT'].map((month) => (
                    <div key={month} style={{ flex: 1, textAlign: 'center', fontSize: 9, color: 'var(--text2)' }}>
                      {month}
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, padding: '10px 0 4px', color: 'var(--brand-light)' }}>
                <i className="fa-solid fa-ship" aria-hidden /> MV Pacific Star
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}>
                <div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>Master — J. Smith</div>
                <div style={{ flex: 1, padding: '0 4px' }}>
                  <div className="gantt-bar" style={{ width: '33%', background: 'linear-gradient(90deg,#2ecc71,#27ae60)' }}>
                    J. Smith (→Jul)
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}>
                <div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>Master — M. Brown</div>
                <div style={{ flex: 1, padding: '0 4px' }}>
                  <div className="gantt-bar" style={{ width: '50%', marginLeft: '33%', background: 'linear-gradient(90deg,#1a8fe3,#1565c0)' }}>
                    M. Brown (Jul→Oct)
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}>
                <div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>C/O — P. Jensen</div>
                <div style={{ flex: 1, padding: '0 4px' }}>
                  <div className="gantt-bar" style={{ width: '55%', background: 'linear-gradient(90deg,#2ecc71,#27ae60)' }}>
                    P. Jensen (→Aug)
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}>
                <div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>C/E — I. Petrov</div>
                <div style={{ flex: 1, padding: '0 4px' }}>
                  <div className="gantt-bar" style={{ width: '25%', background: 'linear-gradient(90deg,#f39c12,#e67e22)' }}>
                    I. Petrov (→Jun) <i className="fa-solid fa-triangle-exclamation" style={{ fontSize: 8 }} aria-hidden />
                  </div>
                </div>
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, padding: '10px 0 4px', color: 'var(--brand-light)' }}>
                <i className="fa-solid fa-ship" aria-hidden /> MV Dragon Bulk
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}>
                <div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>Master — K. Andersen</div>
                <div style={{ flex: 1, padding: '0 4px' }}>
                  <div className="gantt-bar" style={{ width: '66%', background: 'linear-gradient(90deg,#2ecc71,#27ae60)' }}>
                    K. Andersen (→Sep)
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}>
                <div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>C/E — VACANT</div>
                <div style={{ flex: 1, padding: '0 4px' }}>
                  <div className="gantt-bar" style={{ width: '100%', background: 'linear-gradient(90deg,#e84545,#c0392b)' }}>
                    <i className="fa-solid fa-exclamation-circle" aria-hidden /> GAP — No reliever assigned
                  </div>
                </div>
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, padding: '10px 0 4px', color: 'var(--brand-light)' }}>
                <i className="fa-solid fa-ship" aria-hidden /> MV Horizon Trader
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}>
                <div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>Master — EMERGENCY</div>
                <div style={{ flex: 1, padding: '0 4px' }}>
                  <div className="gantt-bar" style={{ width: '100%', background: 'linear-gradient(90deg,#e84545,#c0392b)' }}>
                    <i className="fa-solid fa-triangle-exclamation" aria-hidden /> Emergency repatriation — needs immediate replacement
                  </div>
                </div>
              </div>
            </div>
          </div>
          <hr className="section-divider" />
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 10, display: 'flex', alignItems: 'center', gap: 4 }}>
              <div style={{ width: 12, height: 12, borderRadius: 3, background: '#2ecc71' }} /> On Board
            </span>
            <span style={{ fontSize: 10, display: 'flex', alignItems: 'center', gap: 4 }}>
              <div style={{ width: 12, height: 12, borderRadius: 3, background: '#1a8fe3' }} /> Reliever Assigned
            </span>
            <span style={{ fontSize: 10, display: 'flex', alignItems: 'center', gap: 4 }}>
              <div style={{ width: 12, height: 12, borderRadius: 3, background: '#f39c12' }} /> Approaching End
            </span>
            <span style={{ fontSize: 10, display: 'flex', alignItems: 'center', gap: 4 }}>
              <div style={{ width: 12, height: 12, borderRadius: 3, background: '#e84545' }} /> Gap / Emergency
            </span>
          </div>
        </div>
      )}

      {ganttTab === 'officer' && (
        <div className="card">
          <h3>Crewing Officer View</h3>
          <div className="tw">
            <table>
              <tbody>
                <tr style={{ background: 'var(--navy3)' }}>
                  <th>Crewing Officer</th>
                  <th>Vessels</th>
                  <th>CCs (30d)</th>
                  <th>Pending</th>
                  <th>Overdue</th>
                  <th>Workload</th>
                  <th>Status</th>
                </tr>
                <tr>
                  <td>Anna Kim</td>
                  <td>Pacific Star, Dragon Bulk, Nordic Wave</td>
                  <td>4</td>
                  <td>2</td>
                  <td>1</td>
                  <td><span className="b b-orange">High</span></td>
                  <td>Managing</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {ganttTab === 'timeline' && (
        <div className="card">
          <h3>Rotation Timeline</h3>
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>Vessel</th>
                  <th>Rank</th>
                  <th>Current</th>
                  <th>Sign-On</th>
                  <th>Contract End</th>
                  <th>Reliever</th>
                  <th>Status</th>
                  <th>Days</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>MV Pacific Star</td>
                  <td>Master</td>
                  <td>John Smith</td>
                  <td>01-Jan-26</td>
                  <td>01-Jul-26</td>
                  <td>Michael Brown</td>
                  <td><span className="b b-green">Available</span></td>
                  <td>54</td>
                </tr>
                <tr>
                  <td>MV Pacific Star</td>
                  <td>C/E</td>
                  <td>Hans Mueller</td>
                  <td>15-Feb-26</td>
                  <td>15-Aug-26</td>
                  <td>—</td>
                  <td><span className="b b-red">Not Assigned</span></td>
                  <td>99</td>
                </tr>
                <tr>
                  <td>MV Dragon Bulk</td>
                  <td>C/E</td>
                  <td>—</td>
                  <td>—</td>
                  <td>—</td>
                  <td>Kim Sung-Ho</td>
                  <td><span className="b b-gold">In Process</span></td>
                  <td>Vacant</td>
                </tr>
                <tr>
                  <td>MV Atlantic</td>
                  <td>2/O</td>
                  <td>Li Wei</td>
                  <td>01-Oct-25</td>
                  <td>01-Apr-26</td>
                  <td>Kim Jong</td>
                  <td><span className="b b-green">Confirmed</span></td>
                  <td><span className="b b-red">Overdue</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {ganttTab === 'gap' && (
        <div className="card">
          <h3>Gap Analysis</h3>
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>Vessel</th>
                  <th>Rank</th>
                  <th>Gap Type</th>
                  <th>Severity</th>
                  <th>Days</th>
                  <th>Impact</th>
                  <th>Recommendation</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>MV Horizon</td>
                  <td>Master</td>
                  <td>Unplanned</td>
                  <td>Critical</td>
                  <td>3</td>
                  <td>Ops halted</td>
                  <td>Michael Brown avail — assign now</td>
                  <td>
                    <button type="button" className="tbtn danger" onClick={() => openModal('m-emergency')}>
                      <i className="fa-solid fa-triangle-exclamation" aria-hidden /> URGENT
                    </button>
                  </td>
                </tr>
                <tr>
                  <td>MV Dragon</td>
                  <td>C/E</td>
                  <td>Contract End</td>
                  <td>High</td>
                  <td>0</td>
                  <td>Engine risk</td>
                  <td>Kim Sung-Ho 94% match</td>
                  <td>
                    <button type="button" className="tbtn green" onClick={() => openModal('m-approve')}>
                      <i className="fa-solid fa-check" aria-hidden /> Approve CC
                    </button>
                  </td>
                </tr>
                <tr>
                  <td>MV Atlantic</td>
                  <td>2/O</td>
                  <td>Overdue</td>
                  <td>Medium</td>
                  <td>37</td>
                  <td>Fatigue risk</td>
                  <td>Kim Jong confirmed, flights booked</td>
                  <td>
                    <button type="button" className="tbtn green" onClick={() => openModal('m-approve')}>
                      <i className="fa-solid fa-check-double" aria-hidden /> Complete
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {ganttTab === 'intervention' && (
        <div className="card">
          <h3>Intervention Log</h3>
          <p style={{ color: 'var(--text2)', fontSize: 12, marginTop: 8 }}>
            Log of all Crewing Manager interventions — plan changes, overrides, and emergency decisions
          </p>
        </div>
      )}
    </div>
  );
}
