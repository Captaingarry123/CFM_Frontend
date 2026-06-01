import React from 'react';

const GANTT_TABS = [
  { id: 'vessel', label: 'Vessel-Wise View' },
  { id: 'officer', label: 'Operations Desk View' },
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
  extraTabs = [],
}) {
  const ganttTab = activeTabs?.gantt || 'vessel';
  const setGanttTab = (tabId) => {
    setActiveTabs((prev) => ({ ...prev, gantt: tabId }));
  };

  const openModal = (modalId) => {
    if (typeof onOpenModal === 'function') onOpenModal(modalId);
  };

  const activeExtraTab = extraTabs.find((tab) => tab.key === ganttTab) || null;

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
        {extraTabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`tb ${ganttTab === tab.key ? 'active' : ''}`}
            onClick={() => setGanttTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeExtraTab ? activeExtraTab.render() : null}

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
                <i className="fa-solid fa-ship" aria-hidden /> MV Meridian Star
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}>
                <div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>Master — Capt. R. D&apos;Souza</div>
                <div style={{ flex: 1, padding: '0 4px' }}>
                  <div className="gantt-bar" style={{ width: '33%', background: 'linear-gradient(90deg,#2ecc71,#27ae60)' }}>
                    R. D&apos;Souza (→Jul)
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}>
                <div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>Master — Capt. L. Costa</div>
                <div style={{ flex: 1, padding: '0 4px' }}>
                  <div className="gantt-bar" style={{ width: '50%', marginLeft: '33%', background: 'linear-gradient(90deg,#1a8fe3,#1565c0)' }}>
                    L. Costa (Jul→Oct)
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}>
                <div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>C/O — M. Rahman</div>
                <div style={{ flex: 1, padding: '0 4px' }}>
                  <div className="gantt-bar" style={{ width: '55%', background: 'linear-gradient(90deg,#2ecc71,#27ae60)' }}>
                    M. Rahman (→Aug)
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}>
                <div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>C/E — V. Novik</div>
                <div style={{ flex: 1, padding: '0 4px' }}>
                  <div className="gantt-bar" style={{ width: '25%', background: 'linear-gradient(90deg,#f39c12,#e67e22)' }}>
                    V. Novik (→Jun) <i className="fa-solid fa-triangle-exclamation" style={{ fontSize: 8 }} aria-hidden />
                  </div>
                </div>
              </div>

              <div style={{ fontSize: 12, fontWeight: 700, padding: '10px 0 4px', color: 'var(--brand-light)' }}>
                <i className="fa-solid fa-ship" aria-hidden /> MV Coral Pioneer
              </div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}>
                <div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>Master — A. Fjord</div>
                <div style={{ flex: 1, padding: '0 4px' }}>
                  <div className="gantt-bar" style={{ width: '66%', background: 'linear-gradient(90deg,#2ecc71,#27ae60)' }}>
                    A. Fjord (→Sep)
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
                <i className="fa-solid fa-ship" aria-hidden /> MV Northern Crest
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
          <h3>Operations Desk View</h3>
          <div className="tw">
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11 }}>
              <tbody>
                <tr style={{ background: 'var(--navy3)' }}>
                  <th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Desk Lead</th>
                  <th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Vessels</th>
                  <th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>CCs (30d)</th>
                  <th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Pending</th>
                  <th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Overdue</th>
                  <th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Workload</th>
                  <th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Status</th>
                </tr>
                <tr>
                  <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Nadia Verma</td>
                  <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Meridian Star, Coral Pioneer, Northern Crest</td>
                  <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>4</td>
                  <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>2</td>
                  <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>1</td>
                  <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>
                    <span className="b b-orange">High</span>
                  </td>
                  <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Managing</td>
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
            <table style={{ width: '100%', marginTop: 10 }}>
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
                  <td>MV Meridian Star</td>
                  <td>Master</td>
                  <td>Capt. R. D&apos;Souza</td>
                  <td>01-Jan-26</td>
                  <td>01-Jul-26</td>
                  <td>Capt. L. Costa</td>
                  <td><span className="b b-green">Available</span></td>
                  <td>54</td>
                </tr>
                <tr>
                  <td>MV Meridian Star</td>
                  <td>C/E</td>
                  <td>V. Novik</td>
                  <td>15-Feb-26</td>
                  <td>15-Aug-26</td>
                  <td>—</td>
                  <td><span className="b b-red">Not Assigned</span></td>
                  <td>99</td>
                </tr>
                <tr>
                  <td>MV Coral Pioneer</td>
                  <td>C/E</td>
                  <td>—</td>
                  <td>—</td>
                  <td>—</td>
                  <td>D. Han</td>
                  <td><span className="b b-gold">In Process</span></td>
                  <td>Vacant</td>
                </tr>
                <tr>
                  <td>MV Northern Crest</td>
                  <td>2/O</td>
                  <td>K. Ito</td>
                  <td>01-Oct-25</td>
                  <td>01-Apr-26</td>
                  <td>S. Karim</td>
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
            <table style={{ width: '100%', marginTop: 10 }}>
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
                  <td>MV Northern Crest</td>
                  <td>Master</td>
                  <td>Unplanned</td>
                  <td>Critical</td>
                  <td>3</td>
                  <td>Ops halted</td>
                  <td>Capt. L. Costa available — assign now</td>
                  <td>
                    <button type="button" className="tbtn danger" onClick={() => openModal('m-emergency')}>
                      <i className="fa-solid fa-triangle-exclamation" aria-hidden /> URGENT
                    </button>
                  </td>
                </tr>
                <tr>
                  <td>MV Coral Pioneer</td>
                  <td>C/E</td>
                  <td>Contract End</td>
                  <td>High</td>
                  <td>0</td>
                  <td>Engine risk</td>
                  <td>D. Han 94% match</td>
                  <td>
                    <button type="button" className="tbtn green" onClick={() => openModal('m-approve')}>
                      <i className="fa-solid fa-check" aria-hidden /> Approve CC
                    </button>
                  </td>
                </tr>
                <tr>
                  <td>MV Meridian Star</td>
                  <td>2/O</td>
                  <td>Overdue</td>
                  <td>Medium</td>
                  <td>37</td>
                  <td>Fatigue risk</td>
                  <td>S. Karim confirmed, flights booked</td>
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
            Log of superintendent-level interventions — plan changes, overrides, and emergency actions.
          </p>
        </div>
      )}
    </div>
  );
}
